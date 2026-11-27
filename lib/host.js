import { homedir } from 'node:os';
import { join, dirname, resolve, relative, isAbsolute } from 'node:path';
import { createMcpToolDefinition } from '@deepseek-ai/dsh-mcp-client';
import { ComfyRuntime, readJson, json } from './runtime.js';
import { connectMcp } from './mcp.js';
import { runWithCompletionJob, resumeCompletionJob } from './completion-job.js';
import { createJobControllerLoader } from './job-controller.js';
import { installComfyExtension } from './extension-install.js';
import { ManualStopGuard } from './manual-stop.js';
import { referenceImages, uploadImage, assertUploadable } from './reference.js';
import { nativeToolSchema } from './tool-definitions.js';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ComfyLauncher, pickWindowsPath } from './launcher.js';

export const name = 'dsh-comfyui-web';
export const inject = ['tools', 'webServer'];
export async function apply(ctx) {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh');
  const runtime = await new ComfyRuntime(join(home, 'comfyui', 'config.json')).start();
  const launcher = await new ComfyLauncher(runtime, { picker: (kind, signal) => {
    const capability = ctx.get?.('directoryPicker')?.capability?.();
    return kind === 'folder' && capability?.kind === 'native' ? capability.pick(signal) : pickWindowsPath(kind, signal);
  }, prepare: async target => {
    const config = JSON.parse(await readFile(runtime.configFile, 'utf8').catch(() => '{}'));
    const customNodesDir = join(target.comfyRoot, 'custom_nodes');
    const frontendRelative = target.python && config.frontendExtensionsDir ? relative(dirname(target.python), config.frontendExtensionsDir) : null;
    const sameFrontend = frontendRelative !== null && !isAbsolute(frontendRelative) && frontendRelative !== '..' && !frontendRelative.startsWith('..\\') && !frontendRelative.startsWith('../');
    if (!(config.customNodesDir && resolve(config.customNodesDir) === resolve(customNodesDir)) && !sameFrontend) {
      delete config.frontendExtensionsDir;
      config.customNodesDir = customNodesDir;
      await writeFile(runtime.configFile, JSON.stringify(config, null, 2) + '\n', { mode: 0o600 });
    }
    runtime.extensionInstallation = await installComfyExtension(config, runtime.frameOrigin);
  } }).init();
  const ensureController = createJobControllerLoader(ctx);
  const sessions = new Map();
  const stopGuard = runtime.manualStopGuard = new ManualStopGuard(runtime,
    id => ctx.get?.('agents')?.get?.(id)?.session || sessions.get(id));
  const captureStops = () => stopGuard.captureAll();
  runtime.taskListeners.add(captureStops);
  ctx.effect(() => () => { runtime.taskListeners.delete(captureStops); sessions.clear(); });
  runtime.completionNotificationsAvailable = !!ctx.get?.('jobs');
  const settings = async () => ({ ...runtime.status(), token: runtime.token, protocol: 'MCP', launcher: await launcher.status(),
    mcp: { enabled: runtime.mcpEnabled, endpoint: runtime.frameOrigin + '/mcp',
      clientConfig: { mcpServers: { comfyui: { command: 'node', args: [fileURLToPath(new URL('../mcp-stdio.mjs', import.meta.url))],
        env: { DSH_HOME: home } } } } } });
  ctx.effect(() => () => runtime.stop());
  const config = JSON.parse(await readFile(runtime.configFile, 'utf8').catch(() => '{}'));
  const resume = agent => {
    sessions.set(agent.session.id, agent.session);
    if (stopGuard.capture(agent.session)) runtime.generations.changed();
    const sessionId = agent.session.id, jobs = agent.ctx?.get?.('jobs') || ctx.get?.('jobs');
    if (!jobs) return;
    for (const record of runtime.generations.records.values()) {
      if (record.sessionId !== sessionId || record.notificationAttached || record.notificationDelivered || record.notificationDisabled) continue;
      try {
        const resumed = resumeCompletionJob(jobs, record, runtime.generations, () => ensureController(agent));
        resumed?.catch(() => { /* Retry a transient startup failure on the next call. */ });
      } catch { /* Agent's job controller may not yet be attached; retry on its next tool call. */ }
    }
  };
  if (ctx.on) ctx.on('agent/created', ({ agent }) => { resume(agent); });
  runtime.extensionInstallation = await installComfyExtension(config, runtime.frameOrigin);
  if (runtime.extensionInstallation.status !== 'installed') ctx.logger?.warn?.(runtime.extensionInstallation.message);
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', path: '/dsh-comfyui/api', handler: async (req, res) => {
      try {
        const origin = req.headers.origin;
        if (origin && origin !== 'http://' + req.headers.host) { json(res, 403, { error: 'Origin mismatch' }); return; }
        if (req.method === 'GET') { json(res, 200, await settings()); return; }
        if (req.method !== 'POST' || origin !== 'http://' + req.headers.host || req.headers['x-dsh-comfy-token'] !== runtime.token) { json(res, 403, { error: 'Authentication failed' }); return; }
        const body = await readJson(req);
        if (body.op === 'connect') { await runtime.setUrl(body.url); json(res, 200, await settings()); }
        else if (body.op === 'setMcpEnabled') { await runtime.setMcpEnabled(body.enabled); json(res, 200, await settings()); }
        else if (body.op === 'launcherDetect') { json(res, 200, await launcher.detect()); }
        else if (body.op === 'launcherInspect') { json(res, 200, await launcher.inspect(body.path)); }
        else if (body.op === 'launcherSelect') { json(res, 200, await launcher.select(body.path, body.kind)); }
        else if (body.op === 'launcherStart') { json(res, 200, await launcher.start()); }
        else if (body.op === 'launcherPick') {
          const controller = new AbortController();
          const closed = () => { if (!res.writableEnded) controller.abort(); };
          res.on?.('close', closed);
          try { json(res, 200, await launcher.pick(body.kind, controller.signal)); }
          finally { res.off?.('close', closed); }
        }
        else if (body.op === 'check') { const stats = await runtime.request('/system_stats'); json(res, 200, { connected: true, system: stats.system }); }
        else if (['galleryList', 'galleryDetails', 'galleryRemove'].includes(body.op)) {
          if (typeof body.sessionId !== 'string' || !body.sessionId || body.sessionId.length > 256) throw new Error('需要当前对话身份');
          const result = body.op === 'galleryList' ? runtime.gallery.list(body.sessionId, body.offset)
            : body.op === 'galleryDetails' ? await runtime.gallery.details(body.sessionId, body.promptId, body.imageId)
            : await runtime.gallery.remove(body.sessionId, body.promptId, body.imageId);
          json(res, 200, result);
        }
        else if (body.op === 'command') { json(res, 200, await runtime.command(body.sessionId, body.action, body.args, undefined, body.clientId)); }
        else throw new Error('Unknown operation');
      } catch(e) { json(res, 400, { error: e.message }); }
    }
  }));
  const client = await connectMcp(runtime.frameOrigin + '/mcp', runtime.token);
  ctx.effect(() => ctx.webServer.register({ kind: 'exact', path: '/dsh-comfyui/events', handler: (req, res) => {
    const query = new URL(req.url, 'http://localhost').searchParams;
    const sessionId = query.get('sessionId');
    if (req.method !== 'GET' || !sessionId || query.get('token') !== runtime.token || req.headers['sec-fetch-site'] === 'cross-site'
      || (req.headers.origin && req.headers.origin !== 'http://' + req.headers.host)) { json(res, 403, { error: 'Authentication failed' }); return; }
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
    const publish = () => { if (!res.destroyed) res.write('data: ' + JSON.stringify({ tasks: runtime.taskResults(sessionId) }) + '\n\n'); };
    runtime.taskListeners.add(publish); publish();
    const heartbeat = setInterval(() => { if (!res.destroyed) res.write(': heartbeat\n\n'); }, 20000);
    const close = () => { clearInterval(heartbeat); runtime.taskListeners.delete(publish); };
    res.on('close', close); ctx.effect(() => () => { close(); res.end(); });
  } }));
  ctx.effect(() => ctx.webServer.register({ kind: 'exact', path: '/dsh-comfyui/media',
    handler: (req, res) => runtime.media.handle(req, res).catch(error => {
      if (!res.headersSent) json(res, 502, { error: error.message }); else res.destroy(error);
    }) }));
  for (const tool of client.tools) {
    ctx.effect(() => ctx.tools.register(createMcpToolDefinition(ctx, {
      name: 'mcp__comfyui__' + tool.name, rawName: tool.name,
      description: tool.description + (!tool.annotations.readOnlyHint ? ' 面板连接不可用时停止操作，勿另写脚本绕过面板修改或提交。' : ''), inputSchema: nativeToolSchema(tool),
      async call(args, exec) {
        const sessionId = exec?.agent?.session?.id;
        if (!sessionId) throw new Error('ComfyUI MCP 未获得 dsh 当前对话身份，请重新加载插件；不要通过扫描硬盘寻找 sessionId。');
        sessions.set(sessionId, exec.agent.session);
        if (tool.name === 'run') stopGuard.check(sessionId);
        resume(exec.agent);
        if (['list_reference_images', 'upload_image'].includes(tool.name) && !args.dataBase64) {
          if (!runtime.mcpEnabled) throw new Error('MCP 已关闭');
          const images = referenceImages(exec.agent.session);
          if (tool.name === 'list_reference_images') {
            const data = { images }; return { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
          }
          const image = args.attachmentId ? images.find(image => image.attachmentId === args.attachmentId) : images[0];
          if (!image) throw new Error('当前对话没有该参考图，请先上传图片并用 list_reference_images 查看');
          const attachments = exec.agent.ctx?.get?.('attachments') || ctx.get?.('attachments');
          if (!attachments) throw new Error('dsh 未提供图片附件存储');
          const stored = await attachments.readImage(image, exec.signal);
          // Refuse an unusable attachment before it can lock the graph: claiming the write lease
          // and then failing on MIME or size would leave the canvas reserved for a call that never
          // writes anything (the reviewer's second ghost-session path).
          assertUploadable(image.mediaType, stored.data);
          // runtime.command() takes the write lease at the dispatch, so the bind_image this path may
          // issue is covered. Claiming it here as well is the pre-flight: an upload of several
          // megabytes should not be paid for when another conversation owns the canvas. It is the
          // same call the dispatch would make for this conversation, so it renews rather than races.
          if (typeof runtime.acquireLease === 'function') runtime.acquireLease(sessionId);
          const data = await uploadImage(runtime, { ...args, sessionId, bytes: stored.data, mediaType: image.mediaType }, exec.signal);
          return { content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data };
        }
        const invoke = signal => client.rpc('tools/call', { name: tool.name, arguments: args, _meta: { dshSessionId: sessionId } }, signal);
        if (tool.name === 'run') {
          const jobs = exec.agent.ctx?.get?.('jobs') || ctx.get?.('jobs');
          const result = await runWithCompletionJob(jobs, sessionId, invoke, runtime.generations, exec.signal,
            () => ensureController(exec.agent));
          if (!result.isError) runtime.completionNotificationStates.set(sessionId, result.structuredContent.completionNotification === true);
          return result;
        }
        return invoke(exec.signal);
      }
    })));
  }
  for (const agent of ctx.get?.('agents')?.list?.() || []) resume(agent);
}
