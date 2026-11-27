// Code shared by the website, the build and the test script.

import { config, activeModel } from './config.js';

/** Load the embedding model. `transformers` is the imported Transformers.js module. */
export async function loadEmbedder(transformers, { onProgress, baseUrl } = {}) {
  const model = activeModel();
  if (config.selfHostModels && baseUrl) {
    transformers.env.allowLocalModels = true;
    transformers.env.allowRemoteModels = false;
    // A path, not a full URL: Transformers.js only looks for local files at a path.
    transformers.env.localModelPath = new URL('models/', baseUrl).pathname;   // e.g. /slowGPT/models/
  }
  return transformers.pipeline('feature-extraction', model.id, {
    dtype: model.dtype,
    progress_callback: onProgress,
  });
}

/** Embed texts. kind is 'query' or 'passage'. Returns { data: Float32Array, dim }. */
export async function embed(extractor, texts, kind) {
  const model = activeModel();
  const prefix = kind === 'query' ? model.queryPrefix : model.passagePrefix;
  const output = await extractor(texts.map((t) => prefix + t), {
    pooling: model.pooling,
    normalize: model.normalize,
  });
  return { data: output.data, dim: output.dims[output.dims.length - 1] };
}

/**
 * Brute-force cosine similarity (a dot product, the vectors are normalised).
 * Returns the best `k` chunks as [{ chunk, score }], best first.
 */
export function rank(query, embeddings, dim, chunks, { category = 'all', k = config.topK } = {}) {
  const scored = [];
  for (let i = 0; i < chunks.length; i++) {
    if (category !== 'all' && chunks[i].category !== category) continue;
    let dot = 0;
    for (let j = 0, offset = i * dim; j < dim; j++) dot += query[j] * embeddings[offset + j];
    scored.push({ chunk: chunks[i], score: dot });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k);
}

/** GitHub-style heading anchors: "Reading a CSV!" -> "reading-a-csv". */
export function makeSlugger() {
  const seen = new Map();
  return (heading) => {
    const base = heading.trim().toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
      .replace(/ /g, '-');
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count}` : base;
  };
}

/** Link to where a chunk comes from. */
export function sourceUrl(chunk) {
  const path = chunk.file.split('/').map(encodeURIComponent).join('/');
  const hash = chunk.anchor ? `#${encodeURIComponent(chunk.anchor)}` : '';
  if (config.sourceBaseUrl) return `${config.sourceBaseUrl}/${path}${hash}`;
  return `view.html?f=${encodeURIComponent(chunk.file)}${hash}`;
}
