window.__ModuleLoader__.load({ id: 'dsh-comfyui-web', factory: require => {
  const React = require('react');
  const { ImageLightbox } = require('@deepseek-ai/dsh-client-ui-primitives');
  const h = React.createElement;
  const { useState, useEffect, useRef, useSyncExternalStore } = React;
  const ID = 'dsh-comfyui-web';

  // The shared dsh locale service owns the language preference. Switching it
  // updates these labels without remounting the ComfyUI iframe.
  const EN = {
  "改动历史": "Edit history",
  "图片库": "Gallery",
  "刷新列表": "Refresh list",
  "读取中…": "Loading…",
  "工作流尚未连接。": "The workflow is not connected yet.",
  "开启允许 AI 操作后可查看和恢复还原点。": "Enable AI actions to view and restore checkpoints.",
  "AI 改动前会自动保存还原点。手动编辑前也可以保存一个。": "A checkpoint is created before AI edits. You can also save one before editing manually.",
  "保存还原点": "Save checkpoint",
  "手动还原点": "Manual checkpoint",
  "修改节点参数前": "Before updating node parameters",
  "编辑节点或连线前": "Before editing nodes or links",
  "替换工作流前": "Before replacing the workflow",
  "绑定图片前": "Before binding an image",
  "回退前": "Before restoring a checkpoint",
  "还原点": "Checkpoint",
  "参数 {index}": "Parameter {index}",
  "属性 {name}": "Property {name}",
  "新增节点": "Node added",
  "删除节点": "Node removed",
  "与下一还原点比较": "Compared with the next checkpoint",
  "与当前画布比较": "Compared with the current canvas",
  "未发现节点参数差异": "No node parameter differences found",
  "写入未核实": "Write not verified",
  "另有 {count} 项变化": "{count} more changes",
  "改前": "Before",
  "改后": "After",
  "暂无还原点。": "No checkpoints yet.",
  "回退到此处": "Restore this checkpoint",
  "回退会替换当前画布，当前状态会先保存为还原点。": "Restoring replaces the current canvas after saving a checkpoint of its current state.",
  "确认回退": "Restore checkpoint",
  "取消": "Cancel",
  "还原点已保存。": "Checkpoint saved.",
  "画布已回退，可以检查后再保存工作流。": "Canvas restored. Review it before saving the workflow.",
  "浏览器空间不足，还原点可能在刷新后丢失。": "Browser storage is full. A checkpoint may be lost after reloading.",
  "当前对话还没有生成图片。": "No generated images in this conversation yet.",
  "只显示本对话中通过插件生成并仍有记录的图片。": "Shows images generated through this plugin in this conversation that still have a task record.",
  "提示词和参数": "Prompts and settings",
  "正向提示词": "Positive prompt",
  "负向提示词": "Negative prompt",
  "提示词": "Prompt",
  "这张图片没有保存生成参数。": "Generation metadata is unavailable for this image.",
  "加入对话草稿": "Attach to chat draft",
  "已加入对话草稿。": "Added to the chat draft.",
  "当前对话无法接收图片附件。": "This conversation cannot accept image attachments right now.",
  "无法读取图片，文件可能已移动或删除。": "Could not read the image. The file may have been moved or deleted.",
  "图片超过 20 MB，无法加入草稿。": "The image exceeds 20 MB and cannot be attached.",
  "下载原图": "Download image",
  "从图片库移除": "Remove from gallery",
  "移除这张图片的展示记录？ComfyUI 原文件仍会保留。": "Remove this image from the gallery? The original file will stay in ComfyUI.",
  "确认移除": "Confirm removal",
  "已从图片库移除。": "Removed from gallery.",
  "上一页": "Previous page",
  "下一页": "Next page",
  "共 {count} 张": "{count} images",
  "画布记录": "Canvas records",
  "选择生成图片": "Choose a generated image",
  "DSH 无法引用这种图片格式，可以下载原图。": "DSH cannot attach this image format. You can download the original.",
  "图片": "Image",
  "加载失败，点击重试": "Could not load. Click to retry.",
  "图片已遮挡，点击显示图片": "Image blurred. Click to reveal.",
  "点击查看原图": "Click to view the original",
  "重新加载图片": "Reload image",
  "显示已遮挡图片：": "Reveal blurred image: ",
  "查看原图：": "View original: ",
  "加载图片…": "Loading image…",
  "点击显示图片": "Click to reveal image",
  "显示图片：": "Reveal image: ",
  "模糊图片：": "Blur image: ",
  "显示这张图片": "Reveal this image",
  "模糊这张图片": "Blur this image",
  "原图预览": "Original image",
  "关闭原图预览": "Close original image",
  "视频加载失败，点击重试": "Could not load video. Click to retry.",
  "显示已遮挡视频：": "Reveal blurred video: ",
  "点击显示视频": "Click to reveal video",
  "显示视频：": "Reveal video: ",
  "模糊视频：": "Blur video: ",
  "显示这个视频": "Reveal this video",
  "模糊这个视频": "Blur this video",
  "ComfyUI 视频结果": "ComfyUI video result",
  "ComfyUI 图片结果": "ComfyUI image result",
  "ComfyUI 视频": "ComfyUI video",
  "ComfyUI 图片": "ComfyUI image",
  "读取中…": "Loading…",
  "读取失败": "Could not load",
  "已读取": "Loaded",
  "已完成": "Completed",
  "查看调用": "Inspect tool call",
  "视频": "Video",
  "将在本次回复正文的结果区显示。": " will appear below this reply.",
  "排队中": "Queued",
  "生成中": "Generating",
  "生成失败": "Generation failed",
  "已取消": "Cancelled",
  "已中断": "Interrupted",
  "未找到任务": "Task not found",
  "等待重新连接": "Waiting to reconnect",
  "ComfyUI 生成结果": "ComfyUI generation results",
  "连接失败": "Connection failed",
  "复制失败，请选中下方配置手动复制。": "Could not copy. Select the configuration below and copy it manually.",
  "尚未收到 AI 桥接扩展连接。请确认 ComfyUI 可访问、已安装扩展；首次安装后重启 ComfyUI 并刷新面板。Docker 用户需确认扩展所在目录已持久化挂载。": "The AI bridge has not connected. Check that ComfyUI is reachable and the extension is installed. After first installation, restart ComfyUI and refresh the panel. For Docker, use a persistent mounted extension directory.",
  "安装说明": "Setup guide",
  "ComfyUI 工作台": "ComfyUI workspace",
  "AI 操作已关闭": "AI control off",
  "AI 已连接": "AI connected",
  "AI 尚未连接": "AI not connected",
  "等待 ComfyUI": "Waiting for ComfyUI",
  "ComfyUI 界面缩放": "ComfyUI interface zoom",
  "缩小 ComfyUI 界面": "Zoom out ComfyUI",
  "恢复 100% 大小": "Reset to 100%",
  "当前缩放 {percent}%，点击恢复 100%": "Current zoom {percent}%. Click to reset to 100%.",
  "放大 ComfyUI 界面": "Zoom in ComfyUI",
  "图片对话中模糊": "Blur chat media",
  "只影响本插件在对话中返回的图片和视频；左上角的小眼睛可单独切换。": "Only affects images and videos returned by this plugin. Use the eye icon at the top left to toggle each item.",
  "开": "On",
  "关": "Off",
  "刷新 ComfyUI 页面": "Refresh the ComfyUI page",
  "刷新": "Refresh",
  "连接设置": "Connection settings",
  "启动设置": "Launch settings",
  "本机启动": "Local launch",
  "启动": "Start",
  "手动填写路径": "Enter a path manually",
  "连接与 AI 操作": "Connection and AI control",
  "诊断信息": "Diagnostics",
  "未能读取结果，请重试。": "Could not load the result. Please try again.",
  "生成未完成，请检查工作流后重试。": "Generation did not complete. Check the workflow and try again.",
  "显存不足，请减小图片尺寸或批量后重试。": "Not enough GPU memory. Reduce the image size or batch size and try again.",
  "操作未完成，请重试。": "Could not complete the action. Please try again.",
  "无法使用此路径，请重新选择文件或文件夹。": "Cannot use this path. Choose a file or folder again.",
  "连接失败，请确认 ComfyUI 已启动且地址正确。": "Could not connect. Check that ComfyUI is running and the address is correct.",
  "AI 暂时无法操作，请刷新页面；仍未连接时查看连接设置。": "AI control is unavailable. Refresh the page; if it still cannot connect, check connection settings.",
  "请按照安装说明完成连接设置。": "Follow the setup guide to finish connecting.",
  "页面已更新，请刷新后继续。": "The page has been updated. Refresh it to continue.",
  "正在重新连接，请稍候。": "Reconnecting. Please wait.",
  "另一页面也修改了工作流，已保留本页修改。请确认同步结果。": "Another page changed this workflow. Your edits were kept. Please check the synchronized result.",
  "此地址不支持本机启动，请在对应设备上打开 ComfyUI。": "Open ComfyUI on the device at this address; it cannot be started here.",
  "ComfyUI 未运行": "ComfyUI is offline",
  "ComfyUI 已就绪": "ComfyUI is ready",
  "正在启动 ComfyUI…": "Starting ComfyUI…",
  "正在等待 ComfyUI。如已打开启动器，请在其中点击启动。": "Waiting for ComfyUI. If a launcher opened, click Start there.",
  "启动未完成，请重试或选择其他启动文件。": "Startup did not complete. Try again or choose another launch file.",
  "自动检测": "Auto-detect",
  "选择文件夹…": "Choose folder…",
  "选择启动文件…": "Choose launch file…",
  "安装路径": "Installation path",
  "检测此路径": "Inspect path",
  "请选择启动方式": "Choose how to launch",
  "直接启动 ComfyUI": "Start ComfyUI directly",
  "使用启动器或脚本": "Use a launcher or script",
  "启动方式": "Launch target",
  "未找到安装目录，可选择文件夹或填写路径。": "No installation found. Choose a folder or enter its path.",
  "选择平时使用的启动器，或查找已安装的 ComfyUI。": "Choose your usual launcher or find an installed copy of ComfyUI.",
  "需要沿用原来的启动设置？请选择平时使用的启动器或脚本。": "To keep your existing launch settings, choose your usual launcher or script.",
  "正在处理…": "Working…",
  "启动日志：": "Launch log: ",
  "本机启动目前仅支持 Windows": "Local launch currently supports Windows only",
  "保存中…": "Saving…",
  "允许 AI 操作": "Allow AI control",
  "AI 可读取、修改并运行当前工作流。": "AI can read, edit and run the current workflow.",
  "连接后，AI 即可操作工作流。": "AI can operate the workflow once connected.",
  "已关闭 AI 操作，仍可手动编辑和生成。": "AI control is off. You can still edit and generate manually.",
  "ComfyUI 地址": "ComfyUI URL",
  "连接中…": "Connecting…",
  "保存并连接": "Save and connect",
  "MCP 地址：": "MCP endpoint: ",
  "连接其他 AI 应用": "Connect other AI apps",
  "MCP 客户端配置": "MCP client configuration",
  "已复制": "Copied",
  "复制配置": "Copy configuration",
  "dsh 已自动接入；这份配置可用于本机其他支持 MCP 的客户端。": "dsh is already connected. Use this configuration with other MCP clients on this computer.",
  "ComfyUI 节点编辑与实时生成预览": "ComfyUI node editor and live generation preview",
  "正在连接本机 ComfyUI…": "Connecting to local ComfyUI…",
  "在右侧打开 ComfyUI，可改节点、预览并让 AI 操作": "Open ComfyUI in the side panel to edit nodes, preview results and let AI operate the workflow",
  "节点编辑 · 实时预览 · AI 操作": "Node editing · Live previews · AI control",
  "另一页也修改了工作流，已保留本页编辑；另一页版本已备份到浏览器，正在重新同步。": "Another page also changed the workflow. Your local edits were kept, the other version was backed up in the browser, and synchronization is retrying.",
  "正在重新连接 ComfyUI 桥接": "Reconnecting the ComfyUI bridge",
  "ComfyUI 同步代码已更新，请刷新此 ComfyUI 页面后继续。": "ComfyUI synchronization has been updated. Refresh this ComfyUI page to continue.",
  "同步代码已更新，请刷新 ComfyUI 页面": "Synchronization has been updated. Refresh the ComfyUI page.",
  "ComfyUI 当前工作流正在载入，请稍后再试": "The ComfyUI workflow is loading. Try again shortly.",
  "ComfyUI 当前工作流尚未就绪，请稍后再试": "The ComfyUI workflow is not ready. Try again shortly.",
  "ComfyUI 未能载入工作流": "ComfyUI could not load the workflow"
};
  const ZH = Object.fromEntries(Object.keys(EN).map(key => [key, key]));
  let locale, translate;
  const fallbackLocale = Object.freeze({ active: 'zh', revision: 0 });
  const readLocale = () => locale?.getSnapshot() ?? fallbackLocale;
  const subscribeLocale = listener => locale?.subscribe(listener) ?? (() => {});
  const useTranslations = () => useSyncExternalStore(subscribeLocale, readLocale, readLocale);
  function t(key, params) {
    const message = translate ? translate(key, params) : key;
    return params ? message.replace(/\{(\w+)\}/g, (match, name) => String(params[name] ?? match)) : message;
  }
  const localizedMessage = message => typeof message === 'string' && message in EN ? t(message) : message;
  function userMessage(message, fallback = '操作未完成，请重试。') {
    const value = String(message || '');
    if (/同步代码已更新/.test(value)) return t('页面已更新，请刷新后继续。');
    if (/重新连接.*桥接/.test(value)) return t('正在重新连接，请稍候。');
    if (/另一页也修改/.test(value)) return t('另一页面也修改了工作流，已保留本页修改。请确认同步结果。');
    if (/当前工作流.*(载入|就绪)/.test(value)) return t('ComfyUI 当前工作流正在载入，请稍后再试');
    if (/ENOENT|绝对路径|所选路径|启动路径|未找到启动入口|启动文件类型/.test(value)) return t('无法使用此路径，请重新选择文件或文件夹。');
    if (/fetch|ECONN|连接失败/i.test(value)) return t('连接失败，请确认 ComfyUI 已启动且地址正确。');
    if (/out of memory|显存不足/i.test(value)) return t('显存不足，请减小图片尺寸或批量后重试。');
    if (value === '复制失败，请选中下方配置手动复制。') return t(value);
    return t(fallback);
  }
  function diagnostics(message, logPath) {
    return message || logPath ? h('details', { className: 'dsh-comfy-diagnostics' },
      h('summary', null, t('诊断信息')),
      message ? h('pre', null, localizedMessage(message)) : null,
      logPath ? h('p', null, t('启动日志：'), h('code', null, logPath)) : null) : null;
  }
  const PRIVACY_KEY = 'dsh.comfyui.blurOutputImages';
  const privacyListeners = new Set();
  let blurOutputImages = false;
  try { blurOutputImages = localStorage.getItem(PRIVACY_KEY) === 'true'; } catch {}
  function setImagePrivacy(enabled, persist = true) {
    if (persist) { try { localStorage.setItem(PRIVACY_KEY, String(enabled)); } catch {} }
    if (blurOutputImages === enabled) return;
    blurOutputImages = enabled;
    for (const listener of privacyListeners) listener();
  }
  const subscribePrivacy = listener => { privacyListeners.add(listener); return () => privacyListeners.delete(listener); };
  const privacySnapshot = () => blurOutputImages;
  const useImagePrivacy = () => useSyncExternalStore(subscribePrivacy, privacySnapshot, () => false);
  const taskSources = new Map();
  const EMPTY_TASKS = [];
  function taskSource(sessionId) {
    if (!taskSources.has(sessionId)) {
      const listeners = new Set(); let tasks = EMPTY_TASKS, stream, timer, cancelled = false, epoch = 0;
      const publish = value => { tasks = value; for (const listener of listeners) listener(); };
      const connect = async (lease = epoch) => {
        try {
          const settings = await api();
          if (cancelled || lease !== epoch) return;
          stream = new EventSource('/dsh-comfyui/events?' + new URLSearchParams({ sessionId, token: settings.token }));
          stream.onmessage = event => { try { publish(JSON.parse(event.data).tasks || []); } catch {} };
          const active = stream;
          stream.onerror = () => { active.close(); if (!cancelled && lease === epoch) timer = setTimeout(() => connect(lease), 3000); };
        } catch { if (!cancelled && lease === epoch) timer = setTimeout(() => connect(lease), 3000); }
      };
      taskSources.set(sessionId, { getSnapshot: () => tasks, subscribe(listener) {
        listeners.add(listener);
        if (listeners.size === 1) { cancelled = false; epoch++; connect(); }
        return () => { listeners.delete(listener); if (!listeners.size) { cancelled = true; epoch++; stream?.close(); clearTimeout(timer); } };
      } });
    }
    return taskSources.get(sessionId);
  }
  const CSS = `
    .dsh-comfy { display:flex; flex:1 1 auto; flex-direction:column; width:100%; height:100%; min-width:0; min-height:0; box-sizing:border-box; background:var(--dsw-alias-bg-layer-1,#fff); color:inherit; }
    .dsh-comfy-bar { display:flex; flex:none; align-items:center; flex-wrap:wrap; gap:10px; padding:8px 12px; border-bottom:1px solid #80808030; font-size:12px; }
    .dsh-comfy-state { display:flex; align-items:center; gap:6px; margin-right:auto; }
    .dsh-comfy-dot { width:6px; height:6px; border-radius:50%; background:#d28b35; }
    .dsh-comfy-dot.ready { background:#48b08a; }
    .dsh-comfy-dot.off { background:#888; }
    .dsh-comfy-bar label { display:flex; align-items:center; gap:5px; white-space:nowrap; cursor:pointer; }
    .dsh-comfy button,.dsh-comfy-entry { background:transparent; color:inherit; border:1px solid #80808040; border-radius:6px; padding:5px 9px; font:inherit; cursor:pointer; }
    .dsh-comfy button:hover,.dsh-comfy-entry:hover { background:#80808018; }
    .dsh-comfy button:focus-visible,.dsh-comfy-entry:focus-visible { outline:2px solid #48b08a; outline-offset:2px; }
    .dsh-comfy .dsh-comfy-privacy { display:flex; align-items:center; gap:7px; }
    .dsh-comfy .dsh-comfy-privacy[aria-checked=true] { background:#80808024; border-color:#a0a0a080; }
    .dsh-comfy .dsh-comfy-privacy:focus-visible { outline-color:#aaa; }
    .dsh-comfy-privacy-track { position:relative; display:inline-block; width:28px; height:16px; border-radius:20px; background:#80808070; }
    .dsh-comfy-privacy-track::before { content:''; position:absolute; width:12px; height:12px; left:2px; top:2px; border-radius:50%; background:#fff; transition:transform .15s ease; }
    .dsh-comfy-privacy[aria-checked=true] .dsh-comfy-privacy-track { background:#90949b; }
    .dsh-comfy-privacy[aria-checked=true] .dsh-comfy-privacy-track::before { transform:translateX(12px); }
    .dsh-comfy-privacy-state { font-size:11px; opacity:.8; }
    @media (prefers-reduced-motion:reduce) { .dsh-comfy-privacy-track::before { transition:none; } }
    .dsh-comfy-entry { font-size:12px; display:flex; align-items:center; gap:6px; }
    .dsh-comfy-settings { flex:none; padding:12px; border-bottom:1px solid #80808030; display:grid; gap:12px; font-size:12px; max-height:45%; overflow:auto; }
    .dsh-comfy-settings-head,.dsh-comfy-settings form { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
    .dsh-comfy-settings-head strong { margin-right:auto; }
    .dsh-comfy-switch { display:flex; align-items:center; gap:6px; cursor:pointer; }
    .dsh-comfy-settings input[type=url] { flex:1; min-width:150px; }
    .dsh-comfy-settings input[type=url],.dsh-comfy-settings textarea { box-sizing:border-box; background:transparent; color:inherit; border:1px solid #80808060; border-radius:6px; padding:7px; font:12px Consolas,monospace; }
    .dsh-comfy-settings textarea { display:block; width:100%; resize:vertical; margin:8px 0; }
    .dsh-comfy-settings p { margin:0; opacity:.75; line-height:1.6; overflow-wrap:anywhere; }
    .dsh-comfy-settings summary { cursor:pointer; }
    .dsh-comfy-settings code { overflow-wrap:anywhere; user-select:text; }
    .dsh-comfy-viewport { flex:1 1 0; min-width:0; min-height:0; overflow:hidden; position:relative; background:#202020; }
    .dsh-comfy-dock { display:flex; flex:0 1 auto; flex-direction:column; min-height:38px; max-height:53%; margin-top:auto; border-top:1px solid #80808040; font-size:12px; background:var(--dsw-alias-bg-layer-1,#fff); }
    .dsh-comfy-dock-bar { display:flex; flex:none; align-items:center; gap:6px; padding:6px 10px; }
    .dsh-comfy-dock-bar button[aria-expanded=true] { background:#80808020; border-color:#80808070; font-weight:600; }
    .dsh-comfy-drawer { min-height:0; overflow:auto; overscroll-behavior:contain; padding:10px 12px; border-bottom:1px solid #80808030; font-size:13px; }
    .dsh-comfy-drawer[hidden] { display:none; }
    .dsh-comfy-drawer-head,.dsh-comfy-drawer-actions { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
    .dsh-comfy-drawer-head strong { margin-right:auto; }
    .dsh-comfy-drawer ul,.dsh-comfy-drawer ol { list-style:none; margin:10px 0; padding:0; }
    .dsh-comfy-drawer p { overflow-wrap:anywhere; }
    .dsh-comfy-drawer summary { cursor:pointer; padding:6px 0; }
    .dsh-comfy-drawer :is(summary,a):focus-visible { outline:2px solid #48b08a; outline-offset:2px; }
    .dsh-comfy-drawer button:disabled { opacity:.6; cursor:default; }
    .dsh-comfy-drawer .dsh-comfy-image { padding:0; }
    .dsh-comfy-edit-item { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:start; gap:8px 12px; padding:10px 0; border-top:1px solid #80808030; }
    .dsh-comfy-edit-item time { display:block; opacity:.8; }
    .dsh-comfy-edit-item > :is(ul,p,.dsh-comfy-drawer-actions) { grid-column:1/-1; margin:0; }
    .dsh-comfy-edit-changes li + li { margin-top:6px; }
    .dsh-comfy-edit-values { display:flex; flex-wrap:wrap; gap:4px 8px; margin:3px 0; overflow-wrap:anywhere; }
    .dsh-comfy-edit-values code { white-space:pre-wrap; }
    .dsh-comfy-gallery { margin-top:10px; display:grid; grid-template-columns:clamp(130px,31%,220px) minmax(0,1fr); gap:14px; }
    .dsh-comfy-drawer .dsh-comfy-gallery-list { margin:0; display:grid; align-content:start; gap:4px; max-height:230px; overflow:auto; }
    .dsh-comfy-gallery-list button { width:100%; text-align:start; overflow-wrap:anywhere; }
    .dsh-comfy-gallery-list button[aria-pressed=true] { background:#80808020; border-color:#80808070; }
    .dsh-comfy-gallery-list time { display:block; font-size:11px; opacity:.8; margin-top:3px; }
    .dsh-comfy-gallery-preview { min-width:0; overflow-wrap:anywhere; }
    .dsh-comfy-gallery-info { min-width:0; }
    .dsh-comfy-gallery-info > strong { display:block; margin-bottom:8px; }
    @container (min-width:650px) {
      .dsh-comfy-gallery { grid-template-columns:clamp(130px,22%,200px) minmax(0,1fr); }
      .dsh-comfy-gallery-preview { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:14px; align-items:start; }
      .dsh-comfy-gallery-info { padding-inline-start:14px; border-inline-start:1px solid #80808040; }
    }
    .dsh-comfy-gallery-preview .dsh-comfy-image { max-height:240px; }
    .dsh-comfy-gallery-preview .dsh-comfy-image img { object-fit:contain; }
    .dsh-comfy-drawer { container-type:inline-size; }
    @container (width < 650px) {
      .dsh-comfy-gallery { grid-template-columns:minmax(0,1fr); gap:10px; }
      .dsh-comfy-drawer .dsh-comfy-gallery-list { display:flex; overflow:auto; }
      .dsh-comfy-gallery-list li { flex:0 0 130px; }
    }
    @container (410px <= width < 650px) {
      .dsh-comfy-gallery-preview { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:12px; align-items:start; }
      .dsh-comfy-gallery-info { padding-inline-start:12px; border-inline-start:1px solid #80808040; }
    }
    .dsh-comfy-gallery .dsh-comfy-drawer-actions { margin-top:8px; }
    .dsh-comfy-gallery .dsh-comfy-image-card { max-width:100%; }
    .dsh-comfy-gallery dl { display:grid; grid-template-columns:auto minmax(0,1fr); gap:3px 8px; }
    .dsh-comfy-gallery dd { margin:0; }
    .dsh-comfy-gallery p { white-space:pre-wrap; }
    .dsh-comfy-frame { display:block; position:absolute; top:0; left:0; border:0; max-width:none; max-height:none; margin:0; padding:0; background:#202020; transform-origin:top left; }
    .dsh-comfy-zoom { display:flex; align-items:center; gap:4px; font-variant-numeric:tabular-nums; }
    .dsh-comfy-zoom button { padding:3px 7px; min-width:26px; }
    .dsh-comfy-note { padding:8px 12px; font-size:12px; background:#d28b3514; border-bottom:1px solid #d28b3540; overflow-wrap:anywhere; }
    .dsh-comfy-empty { padding:24px; line-height:1.7; font-size:13px; }
    .dsh-comfy-launch { padding:16px; display:flex; flex-direction:column; gap:12px; border-bottom:1px solid #80808040; font-size:13px; overflow:auto; flex-shrink:0; max-height:65%; }
    .dsh-comfy-launch p { margin:0; line-height:1.6; overflow-wrap:anywhere; }
    .dsh-comfy-launch-actions { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
    .dsh-comfy-launch label { display:flex; flex-direction:column; gap:6px; min-width:0; }
    .dsh-comfy-launch input,.dsh-comfy-launch select { box-sizing:border-box; width:100%; min-width:0; padding:8px; color:inherit; background:var(--dsw-alias-bg-layer-1,#fff); border:1px solid #808080; border-radius:6px; font:inherit; }
    .dsh-comfy-launch button { padding:7px 12px; border:1px solid #80808070; border-radius:6px; background:transparent; color:inherit; cursor:pointer; }
    .dsh-comfy-launch button:disabled { opacity:.6; cursor:default; }
    .dsh-comfy-launch :focus-visible { outline:2px solid currentColor; outline-offset:2px; }
    .dsh-comfy details > summary { cursor:pointer; }
    .dsh-comfy-diagnostics { font-size:12px; overflow-wrap:anywhere; }
    .dsh-comfy-diagnostics pre { white-space:pre-wrap; overflow-wrap:anywhere; margin:8px 0; }
    .dsh-comfy-images { display:flex; flex-wrap:wrap; align-items:flex-start; gap:16px; max-width:100%; min-width:0; }
    .dsh-comfy-images[data-align=end] { justify-content:flex-end; }
    .dsh-comfy-image-card { position:relative; flex:none; max-width:100%; min-width:0; }
    .dsh-comfy-image { display:block; position:relative; box-sizing:border-box; width:100%; min-width:0; min-height:0; padding:0; overflow:hidden; border:1px solid #80808040; border-radius:16px; background:var(--dsw-alias-interactive-bg-hover,#80808018); color:inherit; cursor:zoom-in; }
    .dsh-comfy-image img { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:contain; }
    .dsh-comfy-image video { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:contain; }
    .dsh-comfy-image[data-blurred=true] img { filter:blur(28px) brightness(.65); transform:scale(1.15); }
    .dsh-comfy-image[data-blurred=true] video { filter:blur(28px) brightness(.65); transform:scale(1.15); }
    .dsh-comfy-video { cursor:default; }
    .dsh-comfy-video-reveal { position:absolute; inset:0; width:100%; height:100%; border:0; padding:0; background:transparent; color:inherit; cursor:pointer; }
    .dsh-comfy-image-mask { display:flex; position:absolute; inset:0; align-items:center; justify-content:center; flex-direction:column; gap:8px; background:#1b202a26; color:#fff; font-size:12px; text-shadow:0 1px 4px #0009; pointer-events:none; }
    .dsh-comfy-image:focus-visible { outline:2px solid #aaa; outline-offset:3px; }
    .dsh-comfy-image-eye { display:grid; place-items:center; position:absolute; top:6px; left:6px; z-index:1; width:28px; height:28px; padding:0; border:1px solid #ffffff35; border-radius:8px; background:#35383dcc; color:#eee; cursor:pointer; backdrop-filter:blur(8px); opacity:0; pointer-events:none; }
    .dsh-comfy-image-card:hover .dsh-comfy-image-eye,.dsh-comfy-image-card:has(:focus-visible) .dsh-comfy-image-eye { opacity:1; pointer-events:auto; }
    .dsh-comfy-image-eye:hover { background:#555960e6; }
    .dsh-comfy-image-eye:focus-visible { outline:2px solid #aaa; outline-offset:2px; }
    @media (hover:none) { .dsh-comfy-image-eye { opacity:1; pointer-events:auto; } }
    .dsh-comfy-image-info { max-width:100%; padding:6px 0 0; font-size:11px; opacity:.65; overflow-wrap:anywhere; }
    .dsh-comfy-output { display:grid; gap:8px; padding:8px 0; }
    .dsh-comfy-output-head { display:flex; align-items:center; gap:8px; font-size:12px; }
    .dsh-comfy-output-head strong { font-weight:500; margin-right:auto; }
    .dsh-comfy-output-head button { padding:3px 7px; font:inherit; color:inherit; border:1px solid #80808040; background:transparent; border-radius:5px; cursor:pointer; }
    .dsh-comfy-output-text { margin:0; max-height:180px; overflow:auto; white-space:pre-wrap; overflow-wrap:anywhere; font-size:12px; }
    .dsh-comfy-image-loading,.dsh-comfy-image-error { padding:8px; font-size:12px; line-height:1.5; opacity:.75; }
  `;
  function Eye({ hidden = false, size = 18 }) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true },
      h('path', { d: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z' }),
      h('circle', { cx: 12, cy: 12, r: 3 }), hidden ? h('path', { d: 'M3 3l18 18', strokeWidth: 2 }) : null);
  }
  function OutputImage({ image, loadImage, protectedImage, lazy }) {
    useTranslations();
    const attachment = image.attachment;
    const preview = image.preview;
    const imageKey = attachment ? attachment.attachmentId : preview?.url;
    const [loaded, setLoaded] = useState(() => ({ key: imageKey, src: attachment ? loadImage.peek?.(attachment) ?? null : null }));
    const [attempt, setAttempt] = useState(0);
    const [open, setOpen] = useState(false);
    const [override, setOverride] = useState(null);
    const [naturalSize, setNaturalSize] = useState(null);
    const src = preview?.url ?? (loaded.key === imageKey ? loaded.src : null);
    const error = loaded.key === imageKey && loaded.error;
    const label = image.label ?? preview?.name ?? attachment?.name ?? t('图片');
    const recordedSize = attachment ?? preview;
    const dimensions = recordedSize?.width > 0 && recordedSize?.height > 0 ? recordedSize
      : naturalSize?.key === imageKey ? naturalSize : { width: 360, height: 360 };
    const scale = Math.min(1, 360 / dimensions.width, 540 / dimensions.height);
    const cardWidth = dimensions.width * scale;
    useEffect(() => {
      let live = true;
      setOpen(false);
      if (attachment) {
        setLoaded({ key: imageKey, src: loadImage.peek?.(attachment) ?? null });
        Promise.resolve().then(() => loadImage(attachment)).then(url => {
          if (live) setLoaded({ key: imageKey, src: url });
        }).catch(() => { if (live) setLoaded({ key: imageKey, src: null, error: true }); });
      }
      return () => { live = false; };
    }, [imageKey, attachment, loadImage, attempt]);
    useEffect(() => { setOverride(null); }, [imageKey, protectedImage]);
    const close = React.useCallback(() => setOpen(false), []);
    const blurred = protectedImage && (override?.key === imageKey && override.baseline === protectedImage ? override.value : true);
    const mask = blurred && src !== null && !error;
    return h(React.Fragment, null,
      h('div', { className: 'dsh-comfy-image-card', style: { width: cardWidth } },
      h('button', { type: 'button', className: 'dsh-comfy-image', 'data-blurred': mask ? 'true' : 'false',
        style: { aspectRatio: dimensions.width + ' / ' + dimensions.height },
        title: error ? t('加载失败，点击重试') : mask ? t('图片已遮挡，点击显示图片') : t('点击查看原图'),
        'aria-label': error ? t('重新加载图片') : (mask ? t('显示已遮挡图片：') : t('查看原图：')) + label,
        'aria-busy': !error && src === null,
        onClick: () => {
          if (error) { setLoaded({ key: imageKey, src: null }); setAttempt(value => value + 1); return; }
          if (src === null) return;
          if (mask) setOverride({ key: imageKey, baseline: protectedImage, value: false });
          else setOpen(true);
        } },
        error ? h('span', { className: 'dsh-comfy-image-error' }, t('加载失败，点击重试')) : src === null
          ? h('span', { className: 'dsh-comfy-image-loading' }, t('加载图片…'))
          : h('img', { key: attempt, src, alt: label, loading: lazy ? 'lazy' : undefined, onError: preview ? () => {
            setLoaded({ key: imageKey, src: null, error: true }); setOpen(false);
          } : undefined, onLoad: event => {
            const img = event.currentTarget;
            if (!(recordedSize?.width > 0 && recordedSize?.height > 0) && img.naturalWidth > 0 && img.naturalHeight > 0)
              setNaturalSize({ key: imageKey, width: img.naturalWidth, height: img.naturalHeight });
          } }),
        mask ? h('span', { className: 'dsh-comfy-image-mask', 'aria-hidden': true },
          h(Eye, { hidden: true, size: 22 }),
          h('span', null, t('点击显示图片'))) : null),
      protectedImage && src !== null && !error ? h('button', { type: 'button', className: 'dsh-comfy-image-eye', 'aria-pressed': mask,
        'aria-label': (mask ? t('显示图片：') : t('模糊图片：')) + label, title: mask ? t('显示这张图片') : t('模糊这张图片'),
        onClick: () => setOverride({ key: imageKey, baseline: protectedImage, value: !mask }) }, h(Eye, { hidden: mask })) : null,
      h('div', { className: 'dsh-comfy-image-info' }, label,
        dimensions?.width && dimensions?.height ? ' · ' + dimensions.width + ' × ' + dimensions.height : '')),
      open && src !== null ? h(ImageLightbox, { src, alt: label, labels: { dialog: t('原图预览'), close: t('关闭原图预览') }, onClose: close }) : null);
  }
  function OutputVideo({ image, protectedImage }) {
    useTranslations();
    const [override, setOverride] = useState(null);
    const [size, setSize] = useState(null);
    const [error, setError] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const videoRef = useRef(null);
    const blurred = protectedImage && (override?.key === image.url && override.baseline === protectedImage ? override.value : true);
    useEffect(() => { setOverride(null); setError(false); }, [image.url, protectedImage]);
    useEffect(() => { if (blurred) videoRef.current?.pause(); }, [blurred]);
    const dimensions = size?.key === image.url ? size : { width: 360, height: 240 };
    const scale = Math.min(1, 360 / dimensions.width, 540 / dimensions.height);
    const reveal = () => setOverride({ key: image.url, baseline: protectedImage, value: false });
    return h('div', { className: 'dsh-comfy-image-card', style: { width: dimensions.width * scale } },
      h('div', { className: 'dsh-comfy-image dsh-comfy-video', 'data-blurred': blurred ? 'true' : 'false',
        style: { aspectRatio: dimensions.width + ' / ' + dimensions.height } },
        h('video', { key: image.url + ':' + attempt, ref: videoRef, src: image.url, controls: !blurred,
          preload: 'metadata', playsInline: true, 'aria-label': image.filename, onError: () => setError(true),
          onLoadedMetadata: event => {
            const video = event.currentTarget;
            if (video.videoWidth > 0 && video.videoHeight > 0)
              setSize({ key: image.url, width: video.videoWidth, height: video.videoHeight });
          } }),
        error ? h('button', { type: 'button', className: 'dsh-comfy-video-reveal', onClick: () => { setError(false); setAttempt(v => v + 1); } }, t('视频加载失败，点击重试'))
          : blurred ? h('button', { type: 'button', className: 'dsh-comfy-video-reveal', onClick: reveal, 'aria-label': t('显示已遮挡视频：') + image.filename },
            h('span', { className: 'dsh-comfy-image-mask', 'aria-hidden': true }, h(Eye, { hidden: true, size: 22 }), h('span', null, t('点击显示视频')))) : null),
      protectedImage && !error ? h('button', { type: 'button', className: 'dsh-comfy-image-eye', 'aria-pressed': blurred,
        'aria-label': (blurred ? t('显示视频：') : t('模糊视频：')) + image.filename, title: blurred ? t('显示这个视频') : t('模糊这个视频'),
        onClick: () => setOverride({ key: image.url, baseline: protectedImage, value: !blurred }) }, h(Eye, { hidden: blurred })) : null,
      h('div', { className: 'dsh-comfy-image-info' }, image.filename,
        size?.key === image.url ? ' · ' + size.width + ' × ' + size.height : ''));
  }
  function MessageImages({ images, loadImage, align }) {
    const enabled = useImagePrivacy();
    if (!images.length) return null;
    return h(React.Fragment, null, h('style', null, CSS), h('div', { className: 'dsh-comfy-images', 'data-align': align },
      images.map((image, index) => h(image.kind === 'dsh-comfyui-web.video' ? OutputVideo : OutputImage, { key: (image.url ?? image.attachment?.attachmentId ?? image.preview?.url) + ':' + index,
        image, loadImage, protectedImage: enabled }))));
  }
  function resultImages(block) {
    if (block.kind !== 'tool-result' || block.isError || !Array.isArray(block.content)) return [];
    const content = block.content;
    let file;
    for (const part of content) {
      if (part.type !== 'text') continue;
      try { const value = JSON.parse(part.text); if (typeof value.filename === 'string') { file = value; break; } } catch {}
    }
    return content.filter(part => part.type === 'image' && part.attachment)
      .map(part => ({ attachment: part.attachment, ...(file ? { label: file.filename, file } : {}) }));
  }
  function mediaKey(file) {
    if (!file?.filename || !file.promptId) return null;
    return JSON.stringify([file.promptId, file.type || 'output', file.subfolder || '', file.filename]);
  }
  function ComfyImageResult({ toolName, block, inspect }) {
    if (!['mcp__comfyui__get_image', 'mcp__comfyui__get_video'].includes(toolName)) return null;
    useTranslations();
    const video = toolName === 'mcp__comfyui__get_video';
    const settled = block.kind === 'tool-result';
    const content = settled && Array.isArray(block.content) ? block.content : [];
    const text = content.filter(part => part.type === 'text').map(part => part.text).join('\n');
    const images = video ? resultVideos(block) : resultImages(block);
    return h('section', { className: 'dsh-comfy-output', 'aria-label': video ? t('ComfyUI 视频结果') : t('ComfyUI 图片结果') }, h('style', null, CSS),
      h('div', { className: 'dsh-comfy-output-head' }, h('strong', null, video ? t('ComfyUI 视频') : t('ComfyUI 图片')),
        h('span', { role: 'status' }, !settled ? t('读取中…') : block.isError ? t('读取失败') : images.length ? t('已读取') : t('已完成')),
        inspect ? h('button', { type: 'button', onClick: inspect }, t('查看调用')) : null),
      images.length ? h('span', { className: 'dsh-comfy-image-info' }, (video ? t('视频') : t('图片')) + t('将在本次回复正文的结果区显示。')) : null,
      !images.length && text ? h(React.Fragment, null,
        block.isError ? h('p', { role: 'alert' }, userMessage(text, '未能读取结果，请重试。')) : null,
        diagnostics(text)) : null);
  }
  function resultVideos(block) {
    if (block.kind !== 'tool-result' || block.isError) return [];
    for (const part of block.content ?? []) {
      if (part.type !== 'text') continue;
      try {
        const value = JSON.parse(part.text);
        if (value.kind === 'dsh-comfyui-web.video' && typeof value.filename === 'string'
          && typeof value.url === 'string' && /^\/dsh-comfyui\/media\?ticket=[A-Za-z0-9_.-]+$/.test(value.url)) return [value];
      } catch {}
    }
    return [];
  }
  function ComfyTurnResults({ turn, resultSource, loadImage, generationSource }) {
    useTranslations();
    const subscribe = React.useCallback(listener => resultSource.subscribe(listener), [resultSource]);
    const read = React.useCallback(() => resultSource.getSnapshot(), [resultSource]);
    const snapshot = useSyncExternalStore(subscribe, read, read);
    const subscribeTasks = React.useCallback(listener => generationSource?.subscribe(listener) || (() => {}), [generationSource]);
    const readTasks = React.useCallback(() => generationSource?.getSnapshot() || EMPTY_TASKS, [generationSource]);
    const tasks = useSyncExternalStore(subscribeTasks, readTasks, readTasks);
    const images = [], runIds = new Set(), seenCalls = new Set(), seenImages = new Set(), seenMedia = new Set();
    const visit = block => {
      if (!block || seenCalls.has(block.callId)) return;
      seenCalls.add(block.callId);
      if (block.call?.name === 'mcp__comfyui__get_image') {
        for (const image of resultImages(block)) {
          const key = mediaKey(image.file) || image.attachment.attachmentId + ':' + (image.label ?? '');
          if (!seenImages.has(key)) { seenImages.add(key); images.push(image); }
          if (mediaKey(image.file)) seenMedia.add(mediaKey(image.file));
        }
      }
      if (block.call?.name === 'mcp__comfyui__get_video') {
        for (const video of resultVideos(block)) {
          if (!seenImages.has(video.url)) { seenImages.add(video.url); images.push(video); }
          if (mediaKey(video)) seenMedia.add(mediaKey(video));
        }
      }
      if (block.call?.name === 'mcp__comfyui__run' && block.kind === 'tool-result' && !block.isError) {
        for (const part of block.content || []) if (part.type === 'text') {
          try { const value = JSON.parse(part.text); if (typeof value.prompt_id === 'string') runIds.add(value.prompt_id); } catch {}
        }
      }
      for (const child of block.subCalls ?? []) visit(child);
    };
    // Chat history retains the tool records even when presentation hides the process.
    for (const key of snapshot?.locations.getTurn(turn.turn) ?? []) {
      const node = snapshot.nodes.get(key);
      if (node?.kind === 'tool-call') visit(node.data.root);
    }
    const ownedTasks = tasks.filter(task => runIds.has(task.promptId));
    for (const task of ownedTasks) for (const media of task.media || []) {
      const key = mediaKey(media);
      if ((key && seenMedia.has(key)) || seenImages.has(media.url)) continue;
      if (key) seenMedia.add(key);
      seenImages.add(media.url);
      if (media.kind === 'dsh-comfyui-web.video') images.push(media);
      else if (media.kind === 'dsh-comfyui-web.image') images.push({ label: media.filename, preview: { url: media.url, name: media.filename } });
    }
    if (!images.length && !ownedTasks.length) return null;
    const labels = { queued: t('排队中'), running: t('生成中'), completed: t('已完成'), failed: t('生成失败'), cancelled: t('已取消'), interrupted: t('已中断'), not_found: t('未找到任务'), monitor_stopped: t('等待重新连接') };
    return h('section', { className: 'dsh-comfy-output', 'aria-label': t('ComfyUI 生成结果') },
      h('style', null, CSS),
      h('div', { className: 'dsh-comfy-output-head' }, h('strong', null, t('ComfyUI 生成结果'))),
      ownedTasks.map(task => h('div', { key: task.promptId, className: 'dsh-comfy-image-info' },
        h('span', { role: 'status' }, labels[task.status] || t('等待重新连接'),
          task.progress?.max > 0 ? ' · ' + Math.round(task.progress.value / task.progress.max * 100) + '%' : ''),
        task.result?.error?.message ? h('p', { role: 'alert' }, userMessage(task.result.error.message, '生成未完成，请检查工作流后重试。')) : null,
        diagnostics(task.result?.error?.message || task.result?.message))),
      h(MessageImages, { images, loadImage, align: 'start' }));
  }
  async function api(body, token, signal) {
    const response = await fetch('/dsh-comfyui/api', body ? { method: 'POST', signal,
      headers: { 'Content-Type': 'application/json', 'X-Dsh-Comfy-Token': token }, body: JSON.stringify(body) } : { signal, cache: 'no-store' });
    const result = await response.json();
    if (!response.ok || result.error) throw new Error(result.error || '连接失败');
    return result;
  }
  const editLabels = { manual: '手动还原点', update_nodes: '修改节点参数前', edit_graph: '编辑节点或连线前',
    load_workflow: '替换工作流前', bind_image: '绑定图片前', restore_edit: '回退前' };
  const shortTime = time => Number.isFinite(time) ? new Date(time).toLocaleString(readLocale().active) : '';
  const actionButton = (label, props = {}) => h('button', { type: 'button', ...props }, t(label));
  const drawerProblem = error => error ? h('p', { role: 'alert' }, localizedMessage(error)) : null;
  function editChangeList(detail) {
    if (!detail) return null;
    const comparison = detail.source === 'next' ? '与下一还原点比较' : detail.source === 'current' ? '与当前画布比较' : null;
    return h(React.Fragment, null,
      comparison ? h('p', null, t(comparison)) : null,
      detail.changes.length ? h('ul', { className: 'dsh-comfy-edit-changes' }, detail.changes.map((change, index) => {
        const field = change.operation ? t(change.operation === 'added' ? '新增节点' : '删除节点')
          : change.widget || (change.property ? t('属性 {name}', { name: change.property }) : t('参数 {index}', { index: change.slot }));
        return h('li', { key: index },
          h('strong', null, [change.nodeName, '#' + change.nodeId, '·', field].filter(Boolean).join(' ')),
          change.verified === false ? ' · ' + t('写入未核实') : null,
          !change.operation ? h('div', { className: 'dsh-comfy-edit-values' },
            h('span', null, t('改前'), ' ', h('code', null, change.before ?? '—')),
            h('span', null, t('改后'), ' ', h('code', null, change.after ?? '—'))) : null);
      })) : h('p', null, t('未发现节点参数差异')),
      detail.total > detail.changes.length ? h('p', null, t('另有 {count} 项变化', { count: detail.total - detail.changes.length })) : null);
  }

  function EditHistory({ connection, sessionId, clientId, ready }) {
    const [data, setData] = useState(null);
    const [pending, setPending] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const alive = useRef(null);
    const restoreButton = useRef(null);
    const heading = useRef(null);
    const available = ready && connection.mcp?.enabled !== false;
    const command = (action, args, signal) => api({ op: 'command', sessionId, clientId, action, args }, connection.token, signal);

    async function refresh(signal) {
      const result = await command('list_edits', { includeChanges: true }, signal);
      if (!signal.aborted) setData(result);
    }
    useEffect(() => {
      setData(null); setPending(null); setError(''); setStatus(''); setBusy(false);
      if (!available) return;
      const controller = alive.current = new AbortController();
      refresh(controller.signal).catch(e => { if (!controller.signal.aborted) setError(e.message); });
      return () => { alive.current = null; controller.abort(); };
    }, [available, connection.token, sessionId, clientId]);

    async function act(action, checkpointId) {
      const signal = alive.current?.signal;
      if (!signal || busy) return;
      setBusy(true); setError(''); setStatus('');
      try {
        if (action) {
          const result = await command(action, { workflowPath: data.workflowPath, ...(checkpointId ? { checkpointId } : {}) }, signal);
          if (signal.aborted) return;
          setPending(null);
          if (action === 'restore_edit') heading.current?.focus();
          const notice = t(action === 'create_checkpoint' ? '还原点已保存。' : '画布已回退，可以检查后再保存工作流。');
          setStatus(notice + (result.historyStore?.stored === false ? ' ' + t('浏览器空间不足，还原点可能在刷新后丢失。') : ''));
        }
        await refresh(signal);
      } catch (e) { if (!signal.aborted) setError(e.message); }
      finally { if (!signal.aborted) setBusy(false); }
    }

    return h(React.Fragment, null,
      h('div', { className: 'dsh-comfy-drawer-head' },
        h('strong', { ref: heading, tabIndex: -1 }, t('改动历史')),
        actionButton('刷新列表', { disabled: !available || busy, onClick: () => act() }),
        actionButton('保存还原点', { disabled: !available || busy || !data?.serializable, onClick: () => act('create_checkpoint') })),
      h('p', null, t(!available ? connection.mcp?.enabled === false ? '开启允许 AI 操作后可查看和恢复还原点。' : '工作流尚未连接。'
        : 'AI 改动前会自动保存还原点。手动编辑前也可以保存一个。')),
      status ? h('p', { role: 'status' }, status) : null, drawerProblem(error),
      available && !data && !error ? h('p', { role: 'status' }, t('读取中…')) : null,
      data ? h(React.Fragment, null,
        data.workflowPath ? h('p', null, data.workflowPath) : null,
        data.checkpoints?.length ? h('ol', null, data.checkpoints.map(entry => h('li', { key: entry.checkpointId, className: 'dsh-comfy-edit-item' },
          h('div', null, t(editLabels[entry.label] || '还原点'), h('time', null, shortTime(entry.time))),
          actionButton('回退到此处', { disabled: busy || !data.serializable, onClick: event => {
            restoreButton.current = event.currentTarget;
            setPending(entry.checkpointId);
          } }),
          editChangeList(entry.changeDetail),
          pending === entry.checkpointId ? h('div', { className: 'dsh-comfy-drawer-actions', role: 'group', 'aria-label': t('确认回退') },
            h('span', null, t('回退会替换当前画布，当前状态会先保存为还原点。')),
            actionButton('取消', { autoFocus: true, disabled: busy, onClick: () => { setPending(null); restoreButton.current?.focus(); } }),
            actionButton('确认回退', { disabled: busy, onClick: () => act('restore_edit', entry.checkpointId) })) : null)))
          : h('p', null, t('暂无还原点。'))) : null);
  }

  function GalleryCard({ item, requests, protectedImage, addToDraft, onRemove }) {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const [working, setWorking] = useState(false);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const removalButton = useRef(null);
    const lifetime = useRef(null);
    const identity = { promptId: item.promptId, imageId: item.id };
    useEffect(() => {
      const controller = lifetime.current = new AbortController();
      const { signal } = controller;
      setLoading(true);
      requests('galleryDetails', identity, signal).then(result => {
        if (!signal.aborted) setDetails(result);
      }).catch(e => { if (!signal.aborted) setError(e.message); })
        .finally(() => { if (!signal.aborted) setLoading(false); });
      return () => controller.abort();
    }, [item.promptId, item.id]);
    async function act(remove) {
      const signal = lifetime.current.signal;
      if (working) return;
      setWorking(true); setError(''); setStatus('');
      try {
        if (remove) {
          await requests('galleryRemove', identity, signal);
          if (!signal.aborted) onRemove(item);
        } else {
          if (!addToDraft) throw new Error('当前对话无法接收图片附件。');
          await addToDraft(item, signal);
          if (!signal.aborted) setStatus(t('已加入对话草稿。'));
        }
      } catch (e) { if (!signal.aborted) setError(e.message); }
      finally { if (!signal.aborted) setWorking(false); }
    }
    return h('article', { className: 'dsh-comfy-gallery-preview', 'aria-label': item.filename },
      h('div', null,
      h(OutputImage, { image: { label: item.filename, preview: { url: item.url } }, protectedImage, lazy: true }),
      h('time', null, shortTime(item.created)),
      h('div', { className: 'dsh-comfy-drawer-actions' },
        actionButton('加入对话草稿', { disabled: working || !addToDraft, onClick: () => act(false) }),
        h('a', { href: item.url, download: item.filename }, t('下载原图')),
        actionButton('从图片库移除', { ref: removalButton, disabled: working, onClick: () => setConfirming(true) })),
      !addToDraft ? h('p', null, t('当前对话无法接收图片附件。')) : null,
      confirming ? h('div', { className: 'dsh-comfy-drawer-actions', role: 'group', 'aria-label': t('确认移除') },
        h('span', null, t('移除这张图片的展示记录？ComfyUI 原文件仍会保留。')),
        actionButton('取消', { autoFocus: true, disabled: working, onClick: () => { setConfirming(false); removalButton.current?.focus(); } }),
        actionButton('确认移除', { disabled: working, onClick: () => act(true) })) : null,
      status ? h('p', { role: 'status' }, status) : null, drawerProblem(error)),
      h('section', { className: 'dsh-comfy-gallery-info', 'aria-label': t('提示词和参数') },
        h('strong', null, t('提示词和参数')),
        loading ? h('p', { role: 'status' }, t('读取中…')) : null,
        details ? h(React.Fragment, null,
          details.prompts.map((prompt, i) => h('div', { key: i },
            h('strong', null, t(prompt.role === 'positive' ? '正向提示词' : prompt.role === 'negative' ? '负向提示词' : '提示词')), h('p', null, prompt.text))),
          details.settings.length ? h('dl', null, details.settings.map(setting => h(React.Fragment, { key: setting.nodeId + ':' + setting.name },
            h('dt', { title: setting.nodeType + ' #' + setting.nodeId }, setting.name), h('dd', null, String(setting.value))))) : null,
          !details.prompts.length && !details.settings.length ? h('p', null, t('这张图片没有保存生成参数。')) : null) : null));
  }

  function Gallery({ connection, sessionId, protectedImage, addToDraft }) {
    const [page, setPage] = useState(0);
    const [data, setData] = useState(null);
    const [revision, setRevision] = useState(0);
    const [error, setError] = useState('');
    const [status, setStatus] = useState('');
    const [selection, setSelection] = useState(null);
    const heading = useRef(null);
    const pageSize = 24;
    const source = taskSource(sessionId);
    const tasks = useSyncExternalStore(source.subscribe, source.getSnapshot, () => EMPTY_TASKS);
    const completed = JSON.stringify(tasks.filter(task => task.status === 'completed').map(task => task.promptId));
    const itemKey = item => item.promptId + ':' + item.id;
    const selected = data?.images.find(item => itemKey(item) === selection) ?? data?.images[0];
    const requests = (op, args, signal) => api({ op, sessionId, ...args }, connection.token, signal);
    useEffect(() => {
      const controller = new AbortController();
      async function refresh() {
        try {
          const result = await requests('galleryList', { offset: page * pageSize }, controller.signal);
          if (controller.signal.aborted) return;
          if (page > 0 && !result.images.length) { setPage(Math.max(0, Math.ceil(result.total / pageSize) - 1)); return; }
          setData(result); setError('');
        } catch (e) { if (!controller.signal.aborted) setError(e.message); }
      }
      refresh();
      return () => controller.abort();
    }, [connection.token, sessionId, page, revision, completed]);
    function onRemove(item) {
      heading.current?.focus();
      setData(current => current && ({ total: current.total - 1,
        images: current.images.filter(image => image.promptId !== item.promptId || image.id !== item.id) }));
      setStatus(t('已从图片库移除。')); setRevision(value => value + 1);
    }
    function go(next) { setData(null); setStatus(''); setSelection(null); setPage(next); }
    return h(React.Fragment, null,
      h('div', { className: 'dsh-comfy-drawer-head' }, h('strong', { ref: heading, tabIndex: -1 }, t('图片库')),
        data ? h('span', null, t('共 {count} 张', { count: data.total })) : null,
        actionButton('刷新列表', { onClick: () => setRevision(value => value + 1) })),
      h('p', null, t('只显示本对话中通过插件生成并仍有记录的图片。')),
      status ? h('p', { role: 'status' }, status) : null, drawerProblem(error),
      !data && !error ? h('p', { role: 'status' }, t('读取中…')) : null,
      selected ? h('div', { className: 'dsh-comfy-gallery' },
        h('ul', { className: 'dsh-comfy-gallery-list', 'aria-label': t('选择生成图片') }, data.images.map(item => h('li', { key: itemKey(item) },
          h('button', { type: 'button', 'aria-pressed': item === selected, onClick: () => setSelection(itemKey(item)) },
            item.filename, h('time', null, shortTime(item.created)))))),
        h(GalleryCard, { key: itemKey(selected), item: selected, requests, protectedImage, addToDraft, onRemove }))
        : data?.total === 0 ? h('p', null, t('当前对话还没有生成图片。')) : null,
      page > 0 || data?.total > pageSize ? h('div', { className: 'dsh-comfy-drawer-actions' },
        actionButton('上一页', { disabled: page === 0, onClick: () => go(page - 1) }),
        actionButton('下一页', { disabled: !data || (page + 1) * pageSize >= data.total, onClick: () => go(page + 1) })) : null);
  }
  function LauncherControls({ connection, onChange }) {
    const status = connection.launcher || {};
    const [path, setPath] = useState(status.selected?.path || '');
    const [choice, setChoice] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const controller = useRef(null);
    const detected = useRef(false);
    const keyOf = target => JSON.stringify([target.kind, target.path]);
    const targets = [...(status.targets || [])];
    if (status.selected && !targets.some(item => keyOf(item) === keyOf(status.selected))) targets.unshift(status.selected);
    const selectedKey = targets.some(item => keyOf(item) === choice) ? choice
      : status.selected && targets.some(item => keyOf(item) === keyOf(status.selected)) ? keyOf(status.selected)
      : targets[0] ? keyOf(targets[0]) : '';
    const selected = targets.find(item => keyOf(item) === selectedKey);
    async function action(op, extra = {}) {
      controller.current?.abort();
      const request = controller.current = new AbortController();
      setBusy(true); setError('');
      try {
        let result;
        if (op === 'launcherStart') {
          await api({ op: 'launcherSelect', path: selected.path, kind: selected.kind }, connection.token, request.signal);
        }
        result = await api({ op, ...extra }, connection.token, request.signal);
        if (request.signal.aborted) return;
        onChange(result);
        if (!result.cancelled && ['launcherPick', 'launcherInspect'].includes(op) && result.targets?.length) {
          setChoice(keyOf(result.targets[0])); setPath(result.targets[0].path);
        }
      } catch (e) { if (!request.signal.aborted) setError(e.message); }
      finally { if (!request.signal.aborted) setBusy(false); }
    }
    useEffect(() => {
      if (!detected.current && status.supported) { detected.current = true; action('launcherDetect'); }
    }, [status.supported]);
    useEffect(() => () => controller.current?.abort(), []);
    const launching = status.phase === 'starting' && !status.connected;
    const message = status.connected ? 'ComfyUI 已就绪' : status.phase === 'launcher-opened'
      ? '正在等待 ComfyUI。如已打开启动器，请在其中点击启动。'
      : launching ? '正在启动 ComfyUI…'
      : ['failed', 'stopped'].includes(status.phase) ? '启动未完成，请重试或选择其他启动文件。' : 'ComfyUI 未运行';
    return h('div', { className: 'dsh-comfy-launch', 'aria-label': t('本机启动'), 'aria-busy': busy },
      h('strong', { role: 'status' }, t(message)),
      !status.supported ? h('p', null, t(status.unavailable === '本机启动目前仅支持 Windows' ? status.unavailable : '此地址不支持本机启动，请在对应设备上打开 ComfyUI。')) : h(React.Fragment, null,
        h('p', null, t('选择平时使用的启动器，或查找已安装的 ComfyUI。')),
        h('div', { className: 'dsh-comfy-launch-actions' },
          h('button', { type: 'button', disabled: busy, onClick: () => action('launcherDetect') }, t('自动检测')),
          h('button', { type: 'button', disabled: busy, onClick: () => action('launcherPick', { kind: 'folder' }) }, t('选择文件夹…')),
          h('button', { type: 'button', disabled: busy, onClick: () => action('launcherPick', { kind: 'file' }) }, t('选择启动文件…'))),
        h('details', null, h('summary', null, t('手动填写路径')),
          h('form', { onSubmit: event => { event.preventDefault(); action('launcherInspect', { path }); } },
          h('label', null, t('安装路径'), h('input', { type: 'text', value: path, required: true, onChange: e => setPath(e.target.value), disabled: busy })),
          h('button', { type: 'submit', disabled: busy || !path.trim() }, t('检测此路径')))),
        targets.length ? h('label', null, t('启动方式'), h('select', { value: selectedKey, disabled: busy || launching, onChange: e => setChoice(e.target.value) },
          targets.map(target => h('option', { key: keyOf(target), value: keyOf(target) }, t(target.kind !== 'comfyui' ? '使用启动器或脚本' : '直接启动 ComfyUI') + ' · ' + target.path))))
          : h('p', null, t('未找到安装目录，可选择文件夹或填写路径。')),
        selected?.kind === 'comfyui' ? h('p', null, t('需要沿用原来的启动设置？请选择平时使用的启动器或脚本。')) : null,
        h('div', { className: 'dsh-comfy-launch-actions' }, h('button', { type: 'button', disabled: busy || !selected || status.connected || launching,
          onClick: () => action('launcherStart') }, busy ? t('正在处理…') : t('启动')))),
      error || status.error ? h('p', { role: 'alert' }, userMessage(error || status.error)) : null,
      error || status.error || ['failed', 'stopped'].includes(status.phase) ? diagnostics(error || status.error, status.logPath) : null);
  }
  async function addGalleryImage(ctx, sessionId, item, signal) {
    const binding = ctx.sessions?.binding(sessionId);
    const conversation = ctx.conversation;
    const unavailable = () => new Error('当前对话无法接收图片附件。');
    if (!binding || !conversation?.createDrafts || !conversation.input?.for
      || conversation.blocks?.storeFor(sessionId).getSnapshot()) throw unavailable();
    const url = new URL(item.url, window.location.origin);
    if (url.origin !== window.location.origin || url.pathname !== '/dsh-comfyui/media') throw new Error('无法读取图片，文件可能已移动或删除。');
    const response = await fetch(url, { signal, cache: 'no-store', redirect: 'error' });
    const mediaType = response.headers.get('content-type')?.split(';')[0];
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error('无法读取图片，文件可能已移动或删除。');
    }
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(mediaType)) {
      await response.body?.cancel();
      throw new Error('DSH 无法引用这种图片格式，可以下载原图。');
    }
    const limit = 20 * 1024 * 1024;
    const reader = response.body?.getReader();
    if (!reader) throw new Error('无法读取图片，文件可能已移动或删除。');
    const parts = [];
    let size = 0;
    try {
      if (Number(response.headers.get('content-length')) > limit) throw new Error('图片超过 20 MB，无法加入草稿。');
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > limit) throw new Error('图片超过 20 MB，无法加入草稿。');
        parts.push(value);
      }
    } catch (error) { await reader.cancel().catch(() => {}); throw error; }
    finally { reader.releaseLock(); }
    signal.throwIfAborted();
    if (!size || ctx.sessions.binding(sessionId) !== binding || conversation.blocks?.storeFor(sessionId).getSnapshot()) throw unavailable();
    const input = conversation.input.for(binding.ctx);
    if (!input?.addAttachments) throw unavailable();
    const files = [new File(parts, item.filename, { type: mediaType })];
    const drafts = conversation.createDrafts(sessionId, files, binding.session.getSnapshot().subagent === null);
    let accepted = false;
    try {
      accepted = drafts.length === files.length && input.addAttachments(drafts.map(draft => draft.id));
      if (!accepted) throw unavailable();
    } finally { if (!accepted) conversation.releaseDraftAttachments(drafts); }
  }

  function Body({ sessionId, useTabInfo, attachGalleryImage }) {
    useTranslations();
    const { tab } = useTabInfo();
    const frame = useRef(null);
    const clientId = useRef(crypto.randomUUID());
    const [connection, setConnection] = useState(null);
    const [url, setUrl] = useState('http://127.0.0.1:8188');
    const [ready, setReady] = useState(false);
    const [bridgeSeen, setBridgeSeen] = useState(false);
    const [bridgeWaitExpired, setBridgeWaitExpired] = useState(false);
    const [error, setError] = useState('');
    const [settings, setSettings] = useState(false);
    const [launchSettings, setLaunchSettings] = useState(false);
    const [drawer, setDrawer] = useState(null);
    const loadedFrameUrl = useRef(null);
    const [epoch, setEpoch] = useState(0);
    const [saving, setSaving] = useState(false);
    const [switching, setSwitching] = useState(false);
    const [copied, setCopied] = useState(false);
    const imagePrivacy = useImagePrivacy();
    const [zoom, setZoom] = useState(() => {
      try { const saved = Number(localStorage.getItem('dsh.comfyui.zoom')); return saved >= 0.5 && saved <= 1.25 ? saved : 0.85; }
      catch { return 0.85; }
    });
    const mcpEnabled = connection?.mcp?.enabled !== false;
    const state = useRef({ allowAI: mcpEnabled, visible: tab.visible });
    state.current = { allowAI: mcpEnabled, visible: tab.visible };
    const sendState = () => {
      if (!connection || !frame.current?.contentWindow) return;
      frame.current.contentWindow.postMessage({ source: 'dsh-comfyui-parent', clientId: clientId.current, ...state.current }, new URL(connection.url).origin);
    };
    useEffect(() => {
      const controller = new AbortController();
      api(null, null, controller.signal).then(data => { setConnection(data); setUrl(data.url); }).catch(e => { if (!controller.signal.aborted) setError(e.message); });
      const refresh = setInterval(() => api(null, null, controller.signal).then(data => {
        setConnection(previous => previous && previous.url === data.url && previous.frameOrigin === data.frameOrigin && previous.token === data.token && previous.mcp?.enabled === data.mcp?.enabled && JSON.stringify(previous.launcher) === JSON.stringify(data.launcher) ? previous : data);
      }).catch(() => {}), 3000);
      return () => { controller.abort(); clearInterval(refresh); };
    }, []);
    useEffect(() => {
      if (!connection) return;
      const receive = event => {
        if (event.origin !== new URL(connection.url).origin || event.source !== frame.current?.contentWindow || event.data?.source !== 'dsh-comfyui' || event.data.clientId !== clientId.current) return;
        setBridgeSeen(true);
        setReady(event.data.ready === true);
        if (event.data.warning) setError(event.data.warning); else if (event.data.ready) setError(''); else if (event.data.error) setError(event.data.error);
        sendState();
      };
      window.addEventListener('message', receive);
      const heartbeat = setInterval(sendState, 1000);
      return () => { window.removeEventListener('message', receive); clearInterval(heartbeat); };
    }, [connection]);
    useEffect(() => {
      setReady(false); setBridgeSeen(false); setBridgeWaitExpired(false);
      if (!connection) return;
      const timer = setTimeout(() => setBridgeWaitExpired(true), 12000);
      return () => clearTimeout(timer);
    }, [connection?.url, connection?.frameOrigin, connection?.token, epoch]);
    useEffect(() => {
      sendState();
    }, [mcpEnabled, tab.visible, connection]);
    useEffect(() => { try { localStorage.setItem('dsh.comfyui.zoom', String(zoom)); } catch {} }, [zoom]);
    const changeZoom = delta => setZoom(value => Math.min(1.25, Math.max(0.5, Math.round((value + delta) * 100) / 100)));
    async function connect(event) {
      event.preventDefault(); setSaving(true); setError('');
      try {
        const data = await api({ op: 'connect', url }, connection.token);
        setConnection({ ...data, token: connection.token }); setReady(false); setEpoch(value => value + 1);
        await api({ op: 'check' }, connection.token);
      } catch(e) { setError(e.message); } finally { setSaving(false); }
    }
    async function toggleMcp(enabled) {
      setSwitching(true); setError('');
      try { setConnection(await api({ op: 'setMcpEnabled', enabled }, connection.token)); }
      catch(e) { setError(e.message); } finally { setSwitching(false); }
    }
    async function copyConfig() {
      try { await navigator.clipboard.writeText(JSON.stringify(connection.mcp.clientConfig, null, 2)); setCopied(true); }
      catch { setError('复制失败，请选中下方配置手动复制。'); }
    }
    const src = connection ? connection.url + '/?dsh_client=' + encodeURIComponent(clientId.current) + '&dsh_session=' + encodeURIComponent(sessionId) + '&dsh_bridge=' + encodeURIComponent(connection.frameOrigin) : null;
    if (connection?.launcher?.connected) loadedFrameUrl.current = connection.url;
    const bridgeMissing = connection && connection.launcher?.connected !== false && mcpEnabled && !bridgeSeen && bridgeWaitExpired;
    const installation = connection?.extensionInstallation;
    const installationHelp = installation?.status === 'failed' || installation?.status === 'unconfigured'
      ? (readLocale().active.startsWith('zh') ? installation.message : installation.messageEn || installation.message) : t('尚未收到 AI 桥接扩展连接。请确认 ComfyUI 可访问、已安装扩展；首次安装后重启 ComfyUI 并刷新面板。Docker 用户需确认扩展所在目录已持久化挂载。');
    const setupLink = () => h('a', { href: readLocale().active.startsWith('zh') ? 'https://github.com/mangfufu/dsh-comfyui-web#comfyui-extension-install' : 'https://github.com/mangfufu/dsh-comfyui-web/blob/main/README.en.md#comfyui-extension-install', target: '_blank', rel: 'noopener noreferrer' }, t('安装说明'));
    return h('section', { className: 'dsh-comfy', 'aria-label': t('ComfyUI 工作台') },
      h('style', null, CSS),
      h('div', { className: 'dsh-comfy-bar' },
        h('span', { className: 'dsh-comfy-state', role: 'status' }, h('i', { className: 'dsh-comfy-dot' + (!mcpEnabled ? ' off' : ready ? ' ready' : '') }), !mcpEnabled ? t('AI 操作已关闭') : ready ? t('AI 已连接') : bridgeMissing ? t('AI 尚未连接') : t('等待 ComfyUI')),
        h('div', { className: 'dsh-comfy-zoom', role: 'group', 'aria-label': t('ComfyUI 界面缩放') },
          h('button', { type: 'button', onClick: () => changeZoom(-0.05), disabled: zoom <= 0.5, 'aria-label': t('缩小 ComfyUI 界面') }, '−'),
          h('button', { type: 'button', onClick: () => setZoom(1), title: t('恢复 100% 大小'), 'aria-label': t('当前缩放 {percent}%，点击恢复 100%', { percent: Math.round(zoom * 100) }) }, Math.round(zoom * 100) + '%'),
          h('button', { type: 'button', onClick: () => changeZoom(0.05), disabled: zoom >= 1.25, 'aria-label': t('放大 ComfyUI 界面') }, '+')),
        h('button', { type: 'button', className: 'dsh-comfy-privacy', role: 'switch', 'aria-checked': imagePrivacy, 'aria-label': t('图片对话中模糊'),
          onClick: () => setImagePrivacy(!imagePrivacy), title: t('只影响本插件在对话中返回的图片和视频；左上角的小眼睛可单独切换。') },
          h('span', null, t('图片对话中模糊')), h('span', { className: 'dsh-comfy-privacy-track', 'aria-hidden': true }),
          h('span', { className: 'dsh-comfy-privacy-state', 'aria-hidden': true }, imagePrivacy ? t('开') : t('关'))),
        h('button', { type: 'button', onClick: () => { setReady(false); setEpoch(v => v + 1); }, title: t('刷新 ComfyUI 页面') }, t('刷新')),
        h('button', { type: 'button', onClick: () => setLaunchSettings(v => !v), 'aria-expanded': launchSettings || connection?.launcher?.connected === false }, t('启动设置')),
        h('button', { type: 'button', onClick: () => { setSettings(v => !v); setCopied(false); }, 'aria-expanded': settings }, t('连接设置'))),
      connection?.launcher && (launchSettings || !connection.launcher.connected) ? h(LauncherControls, { connection,
        onChange: launcher => setConnection(previous => ({ ...previous, launcher })) }) : null,
      settings ? h('div', { className: 'dsh-comfy-settings', 'aria-label': t('连接设置') },
        h('div', { className: 'dsh-comfy-settings-head' }, h('strong', null, t('连接与 AI 操作')),
          h('label', { className: 'dsh-comfy-switch' }, h('input', { type: 'checkbox', role: 'switch', checked: mcpEnabled, disabled: !connection || switching,
            onChange: e => toggleMcp(e.target.checked) }), switching ? t('保存中…') : t('允许 AI 操作'))),
        h('p', null, mcpEnabled ? bridgeSeen ? t('AI 可读取、修改并运行当前工作流。') : t('连接后，AI 即可操作工作流。') : t('已关闭 AI 操作，仍可手动编辑和生成。')),
        !bridgeSeen && installation?.status !== 'installed' ? h(React.Fragment, null,
          h('p', null, t('请按照安装说明完成连接设置。'), ' ', setupLink()), diagnostics(installationHelp)) : null,
        h('form', { onSubmit: connect },
          h('label', { htmlFor: 'comfy-url-' + clientId.current }, t('ComfyUI 地址')),
          h('input', { id: 'comfy-url-' + clientId.current, type: 'url', required: true, value: url, onChange: e => setUrl(e.target.value) }),
          h('button', { type: 'submit', disabled: saving || !connection }, saving ? t('连接中…') : t('保存并连接'))),
        connection?.mcp ? h('details', null, h('summary', null, t('连接其他 AI 应用')),
            h('p', null, t('MCP 地址：'), h('code', null, connection.mcp.endpoint)),
            h('textarea', { readOnly: true, rows: 7, value: JSON.stringify(connection.mcp.clientConfig, null, 2), 'aria-label': t('MCP 客户端配置') }),
            h('button', { type: 'button', onClick: copyConfig }, copied ? t('已复制') : t('复制配置')),
            h('p', null, t('dsh 已自动接入；这份配置可用于本机其他支持 MCP 的客户端。'))) : null) : null,
      error ? h('div', { className: 'dsh-comfy-note' }, h('p', { role: 'alert' }, userMessage(error)), diagnostics(error)) : null,
      bridgeMissing && connection?.launcher?.connected !== false ? h('div', { className: 'dsh-comfy-note' },
        h('p', { role: 'alert' }, t('AI 暂时无法操作，请刷新页面；仍未连接时查看连接设置。'), ' ', setupLink()), diagnostics(installationHelp)) : null,
      src && (connection?.launcher?.connected !== false || loadedFrameUrl.current === connection.url) ? h('div', { className: 'dsh-comfy-viewport' }, h('iframe', { key: epoch, ref: frame, className: 'dsh-comfy-frame', src,
        style: { width: (100 / zoom) + '%', height: (100 / zoom) + '%', transform: 'scale(' + zoom + ')' },
        title: t('ComfyUI 节点编辑与实时生成预览'), allow: 'clipboard-read; clipboard-write; fullscreen', allowFullScreen: true,
        onLoad: sendState, referrerPolicy: 'origin' })) : connection?.launcher?.connected === false ? null : h('div', { className: 'dsh-comfy-empty' }, t('正在连接本机 ComfyUI…')),
      h('div', { className: 'dsh-comfy-dock' },
        h('section', { id: 'comfy-history-' + clientId.current, className: 'dsh-comfy-drawer', hidden: drawer !== 'history', 'aria-label': t('改动历史') },
          drawer === 'history' && connection && sessionId && tab.visible ? h(EditHistory, { key: sessionId + ':' + connection.url, connection, sessionId, clientId: clientId.current, ready }) : null),
        h('section', { id: 'comfy-gallery-' + clientId.current, className: 'dsh-comfy-drawer', hidden: drawer !== 'gallery', 'aria-label': t('图片库') },
          drawer === 'gallery' && connection && sessionId && tab.visible ? h(Gallery, { key: sessionId + ':' + connection.url, connection, sessionId,
            protectedImage: imagePrivacy, addToDraft: attachGalleryImage ? (item, signal) => attachGalleryImage(sessionId, item, signal) : null }) : null),
        h('div', { className: 'dsh-comfy-dock-bar', role: 'group', 'aria-label': t('画布记录') },
          ...[['history', '改动历史'], ['gallery', '图片库']].map(([id, label]) => actionButton(label, { key: id,
            disabled: !connection || !sessionId, 'aria-expanded': drawer === id, 'aria-controls': 'comfy-' + id + '-' + clientId.current,
            onClick: () => setDrawer(current => current === id ? null : id) })))));
  }
  function Entry({ open }) {
    useTranslations();
    return h(React.Fragment, null, h('style', null, CSS), h('button', { type: 'button', className: 'dsh-comfy-entry', onClick: open, title: t('在右侧打开 ComfyUI，可改节点、预览并让 AI 操作') },
      h('svg', { width: 15, height: 15, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', 'aria-hidden': true }, h('rect', { x: 2, y: 3, width: 5, height: 5, rx: 1 }), h('rect', { x: 13, y: 12, width: 5, height: 5, rx: 1 }), h('path', { d: 'M7 5.5h4v9h2' })), 'ComfyUI'));
  }
  function apply(ctx) {
    locale = ctx.locale;
    ctx.effect(() => locale?.register(ID, { zh: ZH, en: EN }));
    translate = locale?.bind(ID);
    ctx.effect(() => {
      const onStorage = event => { if (event.key === PRIVACY_KEY || event.key === null) setImagePrivacy(event.newValue === 'true', false); };
      window.addEventListener('storage', onStorage);
      return () => window.removeEventListener('storage', onStorage);
    });
    ctx.effect(() => ctx.slots.inject('tool.call.toolview', () => ctx.slots.register({
      name: 'tool.call.toolview', key: 'mcp__comfyui__get_image'
    }, ComfyImageResult)));
    ctx.effect(() => ctx.slots.inject('tool.call.toolview', () => ctx.slots.register({
      name: 'tool.call.toolview', key: 'mcp__comfyui__get_video'
    }, ComfyImageResult)));
    ctx.effect(() => ctx.slots.inject('conversation.chat.turnTail', () => ctx.slots.register({
      name: 'conversation.chat.turnTail', id: ID + '.images', order: 35,
      inject: sessionId => {
        const loadImage = attachment => ctx.uiConversation.imageUrl(sessionId, attachment);
        loadImage.peek = attachment => ctx.uiConversation.peekImageUrl(sessionId, attachment);
        return { resultSource: ctx.uiConversation.binding(sessionId).target('chat'), loadImage, generationSource: taskSource(sessionId) };
      }
    }, ComfyTurnResults)));
    ctx.effect(() => ctx.sidebarRightTabs.register({ id: ID, kind: ID, keepMounted: true, title: () => 'ComfyUI',
      guide: [{ id: 'comfyui', order: 35, title: () => 'ComfyUI', description: () => t('节点编辑 · 实时预览 · AI 操作') }] }));
    ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({ name: 'sidebar.right.pane.tab', key: ID,
      inject: () => ({ attachGalleryImage: ctx.conversation?.createDrafts && ctx.sessions?.binding
        ? (sessionId, item, signal) => addGalleryImage(ctx, sessionId, item, signal) : null }) }, Body)));
    ctx.effect(() => ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({ name: 'conversation.session.header.utilities', id: ID, order: 35,
      inject: () => ({ open: () => ctx.sidebarRight.openTab(ID) }) }, Entry)));
  }
  return { name: ID, inject: { slots: true, sidebarRight: true, sidebarRightTabs: true, uiConversation: true, locale: true,
    conversation: false, sessions: false }, apply };
} });
