// Build the slowGPT search index:   npm run build-index
//
// 1. copies the approved course files (include.txt) into site/content/
// 2. splits them into chunks along headings
// 3. embeds every chunk and writes site/data/{chunks.json,embeddings.bin,meta.json}
//
// The course repo is only read, never changed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as transformers from '@huggingface/transformers';
import { config, activeModel } from '../site/config.js';
import { loadEmbedder, embed, makeSlugger } from '../site/search.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = process.env.COURSE_REPO
  || '/Users/zfp165/Documents/diku_teach/Python B2/2026_2027_course_mat_clean';
const CONTENT = path.join(ROOT, 'site', 'content');
const DATA = path.join(ROOT, 'site', 'data');

// ---- what may ever be published -------------------------------------------
const CATEGORIES = {            // top-level folder -> category
  '2026_27_admin': 'admin',
  abasalon: 'admin',            // the Absalon course pages
  lectures: 'lecture',
  concept_modules: 'concept',
  readings: 'reading',
};
const DENY_WORDS = ['solution', 'soulution', 'answer', 'key', 'mcq', 'handin'];
// Folder names. `exam` is only refused as a folder (exam/, mock_exam/), so the
// Absalon page that explains the exam format can be published.
const DENY_DIRS = [/^old$/i, /^old_week/i, /^evalulation$/i, /^planning$/i, /^notes$/i, /^room$/i, /exam/i];

/** Why a path must not be published, or null when it is fine. */
function denied(rel) {
  const parts = rel.split('/');
  if (!(parts[0] in CATEGORIES)) return `top folder "${parts[0]}" is not on the allowlist`;
  if (!rel.toLowerCase().endsWith('.md')) return 'not a .md file';
  if (parts.includes('..')) return 'path leaves the course repo';
  for (const word of DENY_WORDS) if (rel.toLowerCase().includes(word)) return `path contains "${word}"`;
  for (const dir of parts.slice(0, -1)) {
    if (DENY_DIRS.some((re) => re.test(dir))) return `inside folder "${dir}"`;
  }
  return null;
}

function readList(name) {
  const file = path.join(ROOT, name);
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.toLowerCase().endsWith('.md')) out.push(full);
  }
  return out;
}

// ---- 1. copy the approved files -------------------------------------------
function sync() {
  if (!fs.existsSync(SOURCE)) throw new Error(`course repo not found at ${SOURCE} (set COURSE_REPO)`);
  const wanted = readList('include.txt');
  const rejected = new Set(readList('exclude.txt'));
  const errors = [];
  for (const rel of wanted) {
    const reason = denied(rel) || (rejected.has(rel) ? 'also listed in exclude.txt' : null)
      || (fs.existsSync(path.join(SOURCE, rel)) ? null : 'not found in the course repo');
    if (reason) errors.push(`  ${rel}: ${reason}`);
  }
  if (errors.length) throw new Error(`include.txt has entries that cannot be published:\n${errors.join('\n')}`);

  fs.rmSync(CONTENT, { recursive: true, force: true });   // owned by this script
  for (const rel of wanted) {
    const dest = path.join(CONTENT, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(SOURCE, rel), dest);
  }
  console.log(`Copied ${wanted.length} approved files into site/content/`);

  const known = new Set([...wanted, ...rejected]);
  const pending = Object.keys(CATEGORIES)
    .flatMap((top) => walk(path.join(SOURCE, top)))
    .map((full) => path.relative(SOURCE, full).split(path.sep).join('/'))
    .filter((rel) => !known.has(rel) && !denied(rel))
    .sort();
  if (pending.length) {
    console.log(`\n${pending.length} course file(s) pass the rules but are in neither list`);
    console.log('(not published; add each to include.txt to publish or exclude.txt to silence):');
    for (const rel of pending) console.log(`  ${rel}`);
    console.log('');
  }
  return wanted;
}

// ---- 2. chunking ----------------------------------------------------------
const FENCE = /^\s*(```|~~~)/;
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const ROW = '\u0000row';
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', oslash: 'ø', Oslash: 'Ø',
  aelig: 'æ', AElig: 'Æ', aring: 'å', Aring: 'Å', rarr: '→', larr: '←', ndash: '–', mdash: '—' };

const words = (text) => (text.match(/\S+/g) || []).length;
const unescape = (text) => text.replace(/&(\w+);/g, (m, name) => ENTITIES[name] ?? m)
  .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n)));

function cleanHeading(text) {
  return unescape(text).replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
}

/** The same heading text GitHub uses for its anchors (markup removed, case kept). */
function anchorText(raw) {
  return raw.replace(/<!--.*?-->/g, '').replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '').trim();
}

function stripFrontMatter(text) {
  if (!text.startsWith('---')) return text;
  const end = text.indexOf('\n---', 3);
  return end === -1 ? text : text.slice(text.indexOf('\n', end + 1) + 1);
}

/** Wide tables (the schedule) become one "Header: value; ..." record per row. */
function flattenTables(lines) {
  const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const isTable = lines[i].trimStart().startsWith('|') && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] ?? '')
      && cells(lines[i]).length >= 4;
    if (!isTable) { out.push(lines[i]); continue; }
    const header = cells(lines[i]).map((h) => h.replace(/[*_]/g, ''));
    i += 2;
    for (; i < lines.length && lines[i].trimStart().startsWith('|'); i++) {
      const row = cells(lines[i]).map((v) => v.replace(/\s+/g, ' '));
      const pairs = header.map((h, c) => (row[c] ? (h ? `${h}: ${row[c]}` : row[c]) : null)).filter(Boolean);
      if (pairs.length) out.push(ROW, `- ${pairs.join('; ')}`, ROW);
    }
    i--;
  }
  return out;
}

/**
 * Split a file into sections at headings and Marp slide breaks (---).
 * Each section: { h1, h2, heading, anchor, blocks: [text], solo }.
 * A block is a paragraph or one whole code block.
 */
function splitSections(text) {
  text = stripFrontMatter(text.replace(/\r\n/g, '\n'))
    .replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const slug = makeSlugger();
  const sections = [];
  let h1 = '', h2 = '', heading = '', anchor = '';
  let blocks = [], block = [], inFence = false, solo = false;

  const endBlock = () => {
    const body = block.join('\n').trim();
    if (body.replace(/[#\s\-*_>]/g, '')) blocks.push(body);
    block = [];
  };
  const endSection = () => {
    endBlock();
    if (blocks.length) sections.push({ h1, h2, heading, anchor, blocks, solo });
    blocks = [];
  };

  for (let line of flattenTables(text.split('\n'))) {
    if (FENCE.test(line)) {
      if (!inFence) endBlock();
      block.push(line);
      inFence = !inFence;
      if (!inFence) endBlock();          // a code block stays in one piece
      continue;
    }
    if (inFence) { block.push(line); continue; }
    if (line.trim() === '---') { endSection(); continue; }
    if (line === ROW) { endSection(); solo = !solo; continue; }
    const match = HEADING.exec(line);
    if (match && cleanHeading(match[2])) {
      endSection();
      const level = match[1].length;
      heading = cleanHeading(match[2]);
      anchor = slug(anchorText(match[2]));
      if (level === 1) { h1 = heading; h2 = ''; } else if (level === 2) { h2 = heading; }
      block.push(`${match[1]} ${heading}`);
      continue;
    }
    line = unescape(line.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/<\/?(div|span|br|center|small|img|p|section|footer)\b[^>]*>/gi, '')).trimEnd();
    if (!line.trim()) endBlock(); else block.push(line);
  }
  endSection();
  return sections;
}

function chunkFile(rel, text) {
  const sections = splitSections(text);
  const stem = path.basename(rel, '.md').replace(/_/g, ' ');
  const firstH1 = sections.find((s) => s.h1)?.h1 ?? '';
  // Slide decks have one H1 per slide, so the file name is the stable label.
  const fileLabel = stem;

  // Pieces: whole sections, or (for a long section) groups of blocks.
  const pieces = [];
  for (const section of sections) {
    let current = [];
    for (const blockText of section.blocks) {
      if (current.length && words([...current, blockText].join('\n\n')) > config.maxWords) {
        pieces.push({ ...section, body: current.join('\n\n') });
        current = [];
      }
      current.push(blockText);             // a single block is never cut
    }
    if (current.length) pieces.push({ ...section, body: current.join('\n\n') });
  }

  // Merge neighbouring small pieces (slides are tiny) up to the limits.
  const chunks = [];
  let cur = null;
  for (const piece of pieces) {
    if (!cur) { cur = { ...piece }; continue; }
    const joined = `${cur.body}\n\n${piece.body}`;
    if (cur.solo || piece.solo || words(cur.body) >= config.minWords || words(joined) > config.maxWords) {
      chunks.push(cur);
      cur = { ...piece };
    } else {
      cur.body = joined;
      if (!cur.heading) Object.assign(cur, { heading: piece.heading, anchor: piece.anchor, h1: piece.h1, h2: piece.h2 });
    }
  }
  if (cur) {
    const last = chunks.at(-1);
    if (last && !cur.solo && !last.solo && words(cur.body) < 60
        && words(`${last.body}\n\n${cur.body}`) <= config.maxWords * 1.15) {
      last.body += `\n\n${cur.body}`;        // no tiny leftover chunk
    } else {
      chunks.push(cur);
    }
  }

  const category = CATEGORIES[rel.split('/')[0]];
  const week = /week0?(\d+)/.exec(rel);
  return chunks.map((c) => {
    const trail = [fileLabel, c.h1, c.h2].filter((part, i, all) => part && all.indexOf(part) === i);
    return {
      file: rel,
      title: firstH1 || stem,
      heading: c.heading || firstH1 || stem,
      anchor: c.anchor,
      path: trail.join(' > '),
      category,
      week: week ? Number(week[1]) : null,
      text: `${trail.join(' > ')}\n\n${c.body}`,   // heading path + the passage
    };
  });
}

// ---- 3. embed and write ---------------------------------------------------
async function main() {
  const files = sync();
  for (const [from, to] of [['STUDENT_GUIDE.md', 'guide.md'], ['STUDENT_GUIDE_da.md', 'guide_da.md']]) {
    const guide = path.join(ROOT, from);                   // shown by site/guide.html
    if (fs.existsSync(guide)) fs.copyFileSync(guide, path.join(ROOT, 'site', to));
  }
  const chunks = files.flatMap((rel) => chunkFile(rel, fs.readFileSync(path.join(CONTENT, rel), 'utf8')));
  chunks.forEach((chunk, id) => { chunk.id = id; });
  const sizes = chunks.map((c) => words(c.text)).sort((a, b) => a - b);
  const perCategory = {};
  for (const c of chunks) perCategory[c.category] = (perCategory[c.category] ?? 0) + 1;
  console.log(`${files.length} files -> ${chunks.length} chunks`, perCategory);
  console.log(`words per chunk: min ${sizes[0]}, median ${sizes[sizes.length >> 1]}, max ${sizes.at(-1)}`);

  const model = activeModel();
  console.log(`Embedding with ${model.id} (${model.dtype}) ...`);
  const extractor = await loadEmbedder(transformers);
  let embeddings = null, dim = 0;
  const BATCH = 8;
  for (let i = 0; i < chunks.length; i += BATCH) {
    const result = await embed(extractor, chunks.slice(i, i + BATCH).map((c) => c.text), 'passage');
    dim = result.dim;
    embeddings ??= new Float32Array(chunks.length * dim);
    embeddings.set(result.data, i * dim);
    process.stdout.write(`\r  ${Math.min(i + BATCH, chunks.length)}/${chunks.length}`);
  }
  process.stdout.write('\n');

  fs.mkdirSync(DATA, { recursive: true });
  fs.writeFileSync(path.join(DATA, 'chunks.json'), JSON.stringify(chunks));
  fs.writeFileSync(path.join(DATA, 'embeddings.bin'), Buffer.from(embeddings.buffer));
  fs.writeFileSync(path.join(DATA, 'meta.json'), `${JSON.stringify({
    model: model.id,
    modelKey: config.model,
    dtype: model.dtype,
    pooling: model.pooling,
    normalized: model.normalize,
    queryPrefix: model.queryPrefix,
    passagePrefix: model.passagePrefix,
    dimensions: dim,
    chunks: chunks.length,
    files: files.length,
    built: new Date().toISOString(),
  }, null, 2)}\n`);
  const mb = (name) => (fs.statSync(path.join(DATA, name)).size / 1e6).toFixed(2);
  console.log(`Wrote site/data/chunks.json (${mb('chunks.json')} MB), embeddings.bin (${mb('embeddings.bin')} MB), meta.json`);
}

main().catch((error) => { console.error(`\nerror: ${error.message}`); process.exit(1); });
