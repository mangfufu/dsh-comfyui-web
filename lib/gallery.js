import { createHash } from 'node:crypto';
import { validateFile, videoMime } from './media.js';

const parameters = new Set(['seed', 'noise_seed', 'steps', 'cfg', 'sampler', 'sampler_name', 'scheduler',
  'denoise', 'width', 'height', 'batch_size', 'ckpt_name', 'model_name', 'unet_name', 'clip_name', 'vae_name',
  'lora_name', 'strength_model', 'strength_clip', 'guidance', 'upscale_method', 'scale_by']);
const textInputs = /^(?:positive(?:_prompt)?|negative(?:_prompt)?|prompt|text(?:_[gl])?)$/i;

// Follow the links of each executed image output. Different branches in one run
// can have different prompts and samplers, so never use today's canvas or a task-wide guess.
export function imageDetails(history, images) {
  const graph = history.prompt?.[2];
  if (!graph || typeof graph !== 'object') return {};
  return Object.fromEntries([...new Set(images.map(file => String(file.nodeId)))].slice(0, 32).map(output => {
    const prompts = [], settings = [], seen = new Set();
    const pending = [{ id: output, role: '' }];
    while (pending.length && seen.size < 1500 && (prompts.length < 16 || settings.length < 60)) {
      const { id, role } = pending.pop();
      const key = JSON.stringify([id, role]);
      if (seen.has(key) || !Object.hasOwn(graph, id)) continue;
      seen.add(key);
      const node = graph[id], nodeType = String(node?.class_type || '').slice(0, 120);
      for (const [name, value] of Object.entries(node?.inputs || {})) {
        const inputRole = /^(positive|negative)(?:_prompt)?$/.exec(name)?.[1] || role;
        if (Array.isArray(value) && value.length === 2 && ['string', 'number'].includes(typeof value[0])
          && Number.isInteger(value[1]) && Object.hasOwn(graph, String(value[0]))) {
          pending.push({ id: String(value[0]), role: inputRole });
        } else if (typeof value === 'string' && value.trim() && textInputs.test(name) && prompts.length < 16) {
          const text = value.slice(0, 8000);
          if (!prompts.some(item => item.role === inputRole && item.text === text)) prompts.push({ role: inputRole, text });
        } else if (parameters.has(name) && ['string', 'number', 'boolean'].includes(typeof value) && settings.length < 60
          && !settings.some(item => item.nodeId === id && item.name === name)) {
          settings.push({ nodeId: id, nodeType, name, value: typeof value === 'string' ? value.slice(0, 512) : value });
        }
      }
    }
    return [output, { prompts, settings }];
  }));
}

const imageId = file => createHash('sha256').update(JSON.stringify([
  file.nodeId, file.filename, file.subfolder || '', file.type || 'output'
])).digest('hex').slice(0, 24);

export class ImageGallery {
  constructor(runtime) { this.runtime = runtime; this.removals = Promise.resolve(); }

  items(record) {
    if (record.result?.status !== 'completed') return [];
    const items = new Map();
    for (const file of record.result.images || []) {
      try {
        if (videoMime(file)) continue;
        const media = { ...file, subfolder: file.subfolder || '', type: file.type || 'output' };
        validateFile(media);
        const id = imageId(file);
        if (!record.galleryHidden?.includes(id) && !items.has(id)) items.set(id, { id, file: media });
      } catch { /* An invalid output descriptor is never a gallery file. */ }
    }
    return [...items.values()];
  }

  list(sessionId, offset = 0) {
    if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('无效的图片页码');
    const records = [...this.runtime.generations.records.values()].filter(record => record.sessionId === sessionId)
      .sort((a, b) => b.created - a.created);
    const images = [];
    let total = 0;
    for (const record of records) {
      for (const { id, file } of this.items(record)) {
        if (total >= offset && images.length < 24) {
          images.push({ id, ...this.runtime.media.describe(file, record.promptId, sessionId), created: record.created });
        }
        total++;
      }
    }
    return { images, total };
  }

  selected(monitor, sessionId, promptId, id) {
    const record = monitor.owned(promptId, sessionId);
    const image = this.items(record).find(item => item.id === id);
    if (!image) throw new Error('图片已移除或不属于当前对话');
    return { record, image };
  }

  async details(sessionId, promptId, id) {
    const monitor = this.runtime.generations;
    const { record, image } = this.selected(monitor, sessionId, promptId, id);
    if (!record.galleryDetails) {
      const data = await this.runtime.request('/history/' + encodeURIComponent(promptId));
      if (monitor !== this.runtime.generations) throw new Error('ComfyUI 连接已更改，请刷新图片库');
      this.selected(monitor, sessionId, promptId, id);
      if (!data[promptId]?.prompt?.[2]) return { prompts: [], settings: [] };
      record.galleryDetails = imageDetails(data[promptId], record.result.images);
      monitor.changed();
    }
    return record.galleryDetails[String(image.file.nodeId)] || { prompts: [], settings: [] };
  }

  remove(sessionId, promptId, id) {
    const monitor = this.runtime.generations;
    const operation = this.removals.catch(() => {}).then(async () => {
      if (monitor !== this.runtime.generations) throw new Error('ComfyUI 连接已更改，请刷新图片库');
      const { record } = this.selected(monitor, sessionId, promptId, id);
      const previous = record.galleryHidden;
      record.galleryHidden = [...previous || [], id];
      monitor.changed();
      try { await monitor.flush(); }
      catch (error) { record.galleryHidden = previous; monitor.changed(); throw error; }
      return { removed: true };
    });
    this.removals = operation;
    return operation;
  }
}
