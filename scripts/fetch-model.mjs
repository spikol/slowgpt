// Download the embedding model into site/models/ for self-hosting:
//   npm run fetch-model
// Then set `selfHostModels: true` in site/config.js. See the README.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { activeModel } from '../site/config.js';

const model = activeModel();
const SUFFIX = { fp32: '', q8: '_quantized', fp16: '_fp16', q4: '_q4' }[model.dtype] ?? `_${model.dtype}`;
const FILES = ['config.json', 'tokenizer.json', 'tokenizer_config.json', 'special_tokens_map.json',
  `onnx/model${SUFFIX}.onnx`];
const target = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site', 'models', model.id);

for (const file of FILES) {
  const response = await fetch(`https://huggingface.co/${model.id}/resolve/main/${file}`);
  if (response.status === 404 && !file.endsWith('.onnx') && file !== 'config.json') continue;   // optional file
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const dest = path.join(target, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, bytes);
  const mb = bytes.length / 1e6;
  console.log(`${mb.toFixed(1).padStart(7)} MB  site/models/${model.id}/${file}`);
  if (mb > 100) {
    console.log('         WARNING: larger than 100 MB. GitHub refuses files this big, so this model');
    console.log('         cannot be self-hosted on GitHub Pages. Use the Hugging Face CDN (default) or model "bge".');
  }
}
