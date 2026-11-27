// slowGPT settings. This ONE file is used by the build (Node) and by the
// website (browser), so both always embed text in exactly the same way.

/** Embedding models you can choose from. */
export const MODELS = {
  // Danish + English, about 120 MB download in the browser.
  e5: {
    id: 'Xenova/multilingual-e5-small',
    dtype: 'q8',                 // quantised weights (onnx/model_quantized.onnx)
    pooling: 'mean',
    normalize: true,
    queryPrefix: 'query: ',      // e5 models need these prefixes
    passagePrefix: 'passage: ',
    minScore: 0.83,              // e5 scores are high for everything (about 0.75-0.95)
    size: 'about 120 MB',
  },
  // English only, about 33 MB. No prefixes.
  bge: {
    id: 'Xenova/bge-small-en-v1.5',
    dtype: 'q8',
    pooling: 'mean',
    normalize: true,
    queryPrefix: '',
    passagePrefix: '',
    minScore: 0.55,
    size: 'about 33 MB',
  },
};

export const config = {
  // ---- embedding model: change this ONE setting, then `npm run build-index` ----
  model: 'e5',                   // 'e5' or 'bge'

  // ---- search ----
  topK: 6,                       // result cards shown (5-8 is sensible)
  // "No good match - ask a TA" appears when the best score is below this.
  // null = use the minScore of the chosen model above; or set a number, e.g. 0.84.
  minScore: null,

  // ---- source links ----
  // '' = open the copy of the file inside this site (view.html).
  // Or a GitHub address WITHOUT a trailing slash, e.g.
  //   'https://github.com/spikol/ppds_b2_2026/blob/main'
  // Use a GitHub address only if students can read that repo (it must be public).
  sourceBaseUrl: '',

  // ---- model hosting ----
  // false = download the weights from the Hugging Face CDN (default).
  // true  = load them from site/models/ (see README, "Self-hosting the model").
  selfHostModels: false,

  // ---- chunking (build only) ----
  minWords: 200,
  maxWords: 400,
};

/** The chosen model's settings, with the score threshold resolved. */
export function activeModel() {
  const model = MODELS[config.model];
  if (!model) throw new Error(`config.model must be one of: ${Object.keys(MODELS).join(', ')}`);
  return { ...model, minScore: config.minScore ?? model.minScore };
}
