import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ImageGallery } from '../lib/gallery.js';
import { GenerationMonitor } from '../lib/generation.js';
import { VideoMedia } from '../lib/media.js';
import { TaskStore } from '../lib/state.js';

test('gallery uses each executed output branch and persists removal for the owning conversation', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dsh-comfy-gallery-'));
  const file = join(directory, 'tasks.json');
  const runtime = { url: 'http://127.0.0.1:8188' };
  runtime.media = await new VideoMedia(runtime).start(join(directory, 'media-key'));
  const gallery = new ImageGallery(runtime);
  const monitor = runtime.generations = new GenerationMonitor(runtime);
  await monitor.restore(await new TaskStore(file).start());
  monitor.schedule = () => {};
  const image = filename => ({ filename, type: 'output', subfolder: '' });
  const history = { prompt: [0, 'p', {
    a: { class_type: 'CLIPTextEncode', inputs: { text: 'a forest' } },
    b: { class_type: 'CLIPTextEncode', inputs: { text: 'a river' } },
    n: { class_type: 'CLIPTextEncode', inputs: { text: 'fog' } },
    s1: { class_type: 'KSampler', inputs: { positive: ['a', 0], negative: ['n', 0], seed: 101, steps: 12 } },
    s2: { class_type: 'KSampler', inputs: { positive: ['b', 0], seed: 202, steps: 24 } },
    out1: { class_type: 'SaveImage', inputs: { images: ['s1', 0] } },
    out2: { class_type: 'SaveImage', inputs: { images: ['s2', 0] } }
  }], outputs: { out1: { images: [image('forest.png')] }, out2: { images: [image('river.png')] } } };
  monitor.fromHistory(monitor.track('p', 'alice'), history);
  const [forest, river] = gallery.list('alice').images;
  assert.equal(forest.filename, 'forest.png');
  assert.deepEqual(gallery.list('bob').images, []);
  await assert.rejects(gallery.details('bob', 'p', forest.id), /不属于/);
  await assert.rejects(gallery.remove('bob', 'p', forest.id), /不属于/);
  const forestDetails = await gallery.details('alice', 'p', forest.id);
  const riverDetails = await gallery.details('alice', 'p', river.id);
  assert.deepEqual(Object.fromEntries(forestDetails.prompts.map(prompt => [prompt.role, prompt.text])), { positive: 'a forest', negative: 'fog' });
  assert.deepEqual(riverDetails.prompts.map(prompt => prompt.text), ['a river']);
  assert.equal(riverDetails.settings.find(setting => setting.name === 'seed').value, 202);
  await gallery.remove('alice', 'p', forest.id);
  const restored = runtime.generations = new GenerationMonitor(runtime);
  await restored.restore(await new TaskStore(file).start());
  assert.deepEqual(gallery.list('alice').images.map(item => item.id), [river.id]);
  assert.equal(restored.owned('p', 'alice').result.images.length, 2, 'removal affects the gallery only');
  assert.deepEqual(await gallery.details('alice', 'p', river.id), riverDetails);
  await monitor.stop();
  await restored.stop();
});
