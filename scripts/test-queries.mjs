// Check retrieval quality before deploying:   npm run test-queries
// Prints the top 3 results for each sample question (or for your own:
//   npm run test-queries -- "how do I sort a list?")

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as transformers from '@huggingface/transformers';
import { activeModel } from '../site/config.js';
import { loadEmbedder, embed, rank } from '../site/search.js';

const QUESTIONS = [
  'when is hand-in 3 due?',
  "hvem er TA'erne?",
  'what is a list comprehension?',
  'how do I open a file?',
  'what is the difference between a list and a tuple?',
  'how do I read a CSV file into a list?',
  'what do we cover in week 4?',
  'hvordan foregår eksamen?',
  'how do I filter rows in a pandas DataFrame?',
  'how many questions are on the exam?',
  'where do we meet?',
  'how do I install Python on a Mac?',
  'am I allowed to use ChatGPT for the hand-ins?',
  'how do I bake sourdough bread?',          // off-topic: should give "No good match"
];

const DATA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'site', 'data');
const meta = JSON.parse(fs.readFileSync(path.join(DATA, 'meta.json'), 'utf8'));
const chunks = JSON.parse(fs.readFileSync(path.join(DATA, 'chunks.json'), 'utf8'));
const bytes = fs.readFileSync(path.join(DATA, 'embeddings.bin'));
const embeddings = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4);

const model = activeModel();
if (meta.model !== model.id) {
  console.error(`The index was built with ${meta.model} but config.js selects ${model.id}. Run: npm run build-index`);
  process.exit(1);
}

const questions = process.argv.slice(2).length ? process.argv.slice(2) : QUESTIONS;
const extractor = await loadEmbedder(transformers);
console.log(`${meta.chunks} chunks, model ${meta.model}, threshold ${model.minScore}\n`);
for (const question of questions) {
  const { data } = await embed(extractor, [question], 'query');
  const hits = rank(data, embeddings, meta.dimensions, chunks, { k: 3 });
  const verdict = hits[0].score < model.minScore ? '   -> No good match - ask a TA' : '';
  console.log(`Q: ${question}${verdict}`);
  for (const { chunk, score } of hits) {
    console.log(`   ${score.toFixed(3)}  [${chunk.category}] ${chunk.file}  #  ${chunk.heading}`);
  }
  console.log('');
}
