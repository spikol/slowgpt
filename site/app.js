// slowGPT: semantic search in the browser. No server, no text-generating model.
//
// 1. data/chunks.json + data/embeddings.bin are made by `npm run build-index`.
// 2. The question is embedded here with Transformers.js (same model as the build).
// 3. All chunks are ranked by cosine similarity and the best ones are shown.
//
// Settings live in config.js.

// Keep this version the same as "@huggingface/transformers" in package.json.
import * as transformers from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
import { config, activeModel } from './config.js';
import { loadEmbedder, embed, rank, sourceUrl } from './search.js';

const CATEGORY_LABEL = { admin: 'Admin', lecture: 'Lecture', concept: 'Concept', reading: 'Reading' };
const STOP_WORDS = new Set(('the and for are was how what when where which who why does can you with from this that '
  + 'into not have has will our your about der det den som har kan jeg hvad hvor hvem hvordan hvornår til med '
  + 'for ikke skal man også eller').split(' '));

const $ = (id) => document.getElementById(id);
const form = $('ask'), input = $('q'), send = $('send'), results = $('results');
const statusText = $('status-text'), bar = $('bar'), barFill = $('bar-fill');
const model = activeModel();

let chunks = null, embeddings = null, dim = 0, extractor = null;
let searching = false;

function setStatus(text, fraction = null) {
  statusText.textContent = text;
  bar.hidden = fraction === null;
  if (fraction !== null) barFill.style.width = `${Math.round(Math.min(1, fraction) * 100)}%`;
}

// ---- theme ----------------------------------------------------------------
const themeButton = $('theme');
const currentTheme = () => document.documentElement.dataset.theme
  || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const showTheme = () => { themeButton.textContent = currentTheme() === 'dark' ? 'Light mode' : 'Dark mode'; };
themeButton.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('slowgpt-theme', next); } catch {}
  showTheme();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', showTheme);
showTheme();

// ---- loading --------------------------------------------------------------
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

async function start() {
  const [meta, chunkList, binary] = await Promise.all([
    getJSON('data/meta.json'),
    getJSON('data/chunks.json'),
    fetch('data/embeddings.bin').then((r) => {
      if (!r.ok) throw new Error(`data/embeddings.bin: HTTP ${r.status}`);
      return r.arrayBuffer();
    }),
  ]);
  if (meta.model !== model.id) {
    throw new Error(`the index was built with ${meta.model}, but config.js selects ${model.id}. Run "npm run build-index"`);
  }
  chunks = chunkList;
  dim = meta.dimensions;
  embeddings = new Float32Array(binary);
  if (embeddings.length !== chunks.length * dim) throw new Error('data/embeddings.bin does not match data/chunks.json');

  const label = `Downloading the search model (${model.size}, first visit only)`;
  setStatus(`${label}…`, 0);
  const files = {};
  extractor = await loadEmbedder(transformers, {
    baseUrl: location.href,
    onProgress: (p) => {
      if (p.status !== 'progress' || !p.total) return;
      files[p.file] = [p.loaded, p.total];
      const [loaded, total] = Object.values(files).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
      setStatus(`${label}: ${Math.round(loaded / 1e6)} of ${Math.round(total / 1e6)} MB`, loaded / total);
    },
  });
  setStatus('Starting the search model…');
  await embed(extractor, ['warm up'], 'query');

  setStatus(`Ready. ${chunks.length} passages from ${meta.files} course files.`);
  input.placeholder = 'Ask a question about the course…';
  input.disabled = send.disabled = false;
  if (matchMedia('(pointer: fine)').matches) input.focus();
}

// ---- snippets -------------------------------------------------------------
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function queryWords(question) {
  const found = question.toLowerCase().match(/[\p{L}\p{N}_]{3,}/gu) || [];
  return [...new Set(found.filter((word) => !STOP_WORDS.has(word)))];
}

/** The passage without its first line (the heading path). */
const passageBody = (chunk) => chunk.text.slice(chunk.text.indexOf('\n\n') + 2);

/** Append `text` to `parent`, wrapping the query words in <mark>. */
function appendHighlighted(parent, text, wordList) {
  if (!wordList.length) { parent.append(text); return; }
  const pattern = new RegExp(`(${wordList.map(escapeRegExp).join('|')})`, 'giu');
  text.split(pattern).forEach((part, i) => {
    if (i % 2) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      parent.append(mark);
    } else if (part) {
      parent.append(part);
    }
  });
}

/** About 280 characters of the passage, around the place with most query words. */
function snippet(body, wordList) {
  const flat = body.replace(/```\w*/g, ' ').replace(/^#{1,6}\s+/gm, '').replace(/\*\*|__/g, '').replace(/\s+/g, ' ').trim();
  const SIZE = 280;
  if (flat.length <= SIZE) return flat;
  let begin = 0;
  if (wordList.length) {
    const pattern = new RegExp(wordList.map(escapeRegExp).join('|'), 'giu');
    const positions = [...flat.matchAll(pattern)].map((m) => m.index);
    let best = 0;
    for (const position of positions) {
      const from = Math.max(0, position - 60);
      const count = positions.filter((p) => p >= from && p < from + SIZE).length;
      if (count > best) { best = count; begin = from; }
    }
  }
  begin = Math.min(begin, flat.length - SIZE);
  if (begin > 0) begin = flat.indexOf(' ', begin) + 1;
  let end = Math.min(flat.length, begin + SIZE);
  if (end < flat.length) end = flat.lastIndexOf(' ', end);
  return `${begin > 0 ? '… ' : ''}${flat.slice(begin, end)}${end < flat.length ? ' …' : ''}`;
}

// ---- results --------------------------------------------------------------
function card({ chunk, score }, wordList) {
  const article = document.createElement('article');
  article.className = 'card';

  const head = document.createElement('div');
  head.className = 'card-head';
  const title = document.createElement('h2');
  const link = document.createElement('a');
  link.href = sourceUrl(chunk);
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = chunk.heading;
  title.append(link);
  const badge = document.createElement('span');
  badge.className = `tag ${chunk.category}`;
  badge.textContent = CATEGORY_LABEL[chunk.category] + (chunk.week ? ` · week ${chunk.week}` : '');
  const scoreTag = document.createElement('span');
  scoreTag.className = 'score';
  scoreTag.title = 'Similarity between your question and this passage (1.00 = identical meaning)';
  scoreTag.textContent = `match ${score.toFixed(2)}`;
  head.append(title, badge, scoreTag);

  const where = document.createElement('p');
  where.className = 'path';
  where.textContent = chunk.path;

  const body = passageBody(chunk);
  const text = document.createElement('p');
  text.className = 'snippet';
  appendHighlighted(text, snippet(body, wordList), wordList);

  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Show the whole passage';
  const full = document.createElement('pre');
  full.className = 'full';
  appendHighlighted(full, body, wordList);
  details.append(summary, full);

  const source = document.createElement('a');
  source.className = 'source';
  source.href = link.href;
  source.target = '_blank';
  source.rel = 'noopener';
  source.textContent = `Open source: ${chunk.file}`;

  article.append(head, where, text, details, source);
  return article;
}

async function search(question) {
  const category = new FormData(form).get('cat');
  const { data } = await embed(extractor, [question], 'query');
  const hits = rank(data, embeddings, dim, chunks, { category, k: config.topK });
  const wordList = queryWords(question);

  results.replaceChildren();
  if (!hits.length || hits[0].score < model.minScore) {
    const none = document.createElement('div');
    none.className = 'nomatch';
    const strong = document.createElement('strong');
    strong.textContent = 'No good match - ask a TA.';
    none.append(strong, ' The course material in slowGPT does not seem to cover this. '
      + 'Try other words, or another category.');
    results.append(none);
    if (hits.length) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = `Show the closest passages anyway (best match ${hits[0].score.toFixed(2)}, needed ${model.minScore.toFixed(2)})`;
      details.append(summary, ...hits.slice(0, 3).map((hit) => card(hit, wordList)));
      results.append(details);
    }
    return hits;
  }
  results.append(...hits.map((hit) => card(hit, wordList)));
  return hits;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || searching || !extractor) return;
  searching = true;
  send.disabled = true;
  try {
    await search(question);
  } catch (error) {
    console.error(error);
    results.textContent = `Something went wrong: ${error.message || error}`;
  } finally {
    searching = false;
    send.disabled = false;
  }
});
form.addEventListener('change', (event) => {
  if (event.target.name === 'cat' && input.value.trim()) form.requestSubmit();
});
results.addEventListener('click', (event) => {
  if (event.target.classList.contains('example') && !input.disabled) {
    input.value = event.target.textContent;
    form.requestSubmit();
  }
});

window.slowGPT = { get ready() { return Boolean(extractor); } };   // for automated tests

start().catch((error) => {
  console.error(error);
  setStatus(`Could not start: ${error.message || error}. Check your connection and reload the page.`);
});
