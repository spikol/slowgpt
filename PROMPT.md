Build "slowGPT": a static semantic-search website, hosted on GitHub Pages,
where PPDS (Python programming, DIKU) students type a question and get the
most relevant passages from our course Markdown files, each with a link to
its source. There is no server, no API key and no text-generating LLM: the
only model is a small embedding model, and it runs in the student's browser.

## Source material
- The course repo is at:
  "/Users/zfp165/Documents/diku_teach/Python B2/2026_2027_course_mat_clean"
- Use ONLY these folders (allowlist), read-only; never modify the course repo:
    2026_27_admin/        (schedule, rules, hand-in policy, TAs, rooms)
    lectures/             (skip any folder named old, Old or old_week*)
    concept_modules/
    readings/
- NEVER include: exam/, re-exam oral/, evalulation/, planning/, notes/,
  anything with "solution", "soulution", "answer", "key" or "mcq" in its
  path, or Handins/ reference solutions.
- Before you build anything, show me the exact list of files you plan to
  include and wait for my OK.
- Note: some admin files are in Danish (e.g. the dk_ course description,
  TAs.md, ta_room.md); the rest is mostly English.

## Embedding model
- Use Xenova/multilingual-e5-small (quantised, about 120 MB) because the
  material mixes Danish and English.
- e5 models need prefixes: put "passage: " before every chunk at build time
  and "query: " before the user's question in the browser. Use the same
  pooling (mean) and normalisation at both stages.
- Put the model name, prefixes and pooling in ONE shared config, so I can
  switch to Xenova/bge-small-en-v1.5 (English only, about 33 MB, no prefixes)
  by changing a single setting and rebuilding.

## Build step (Node with @huggingface/transformers, so the browser and the
## build use the same library and give identical embeddings)
- Read the allowed .md files and split them into chunks of about 200-400
  words along heading boundaries. Keep code blocks whole, and prepend each
  chunk's heading path (file > H1 > H2) to its text.
- Store for each chunk: id, text, source file path, heading, anchor and
  category (admin / lecture / concept / reading).
- Embed every chunk and write:
    data/chunks.json      (metadata + text)
    data/embeddings.bin   (Float32Array, normalised, in chunk order)
    data/meta.json        (model name, dimensions, chunk count, build date)
- Make it re-runnable with one command (npm run build-index).

## Browser
- Load the same model with Transformers.js and embed ONLY the query.
- Load embeddings.bin and rank all chunks by brute-force cosine similarity
  (a dot product, since the vectors are normalised); this is fine below
  roughly 50k chunks.
- Show the top 5-8 results as cards: heading, category badge, a snippet with
  the query words highlighted, a similarity score, and a link to the source.
  Link sources to the file on GitHub, with the base URL kept in config.
- Add a category filter (All / Admin / Lectures / Concepts / Readings), and
  show "No good match - ask a TA" when the best score is below a threshold I
  can tune in config.
- Show a progress bar while the model downloads on the first visit (later
  visits use the browser cache), and disable the search box until the model
  is ready.
- UI: plain HTML/CSS/JS (no framework needed), titled "slowGPT", with light
  and dark mode, readable on a phone, and a note that the official course
  pages take precedence.

## Model hosting
- By default, fetch the weights from the Hugging Face CDN and do NOT commit
  them.
- Also document (and support via config) self-hosting: set
  env.allowLocalModels = true and env.allowRemoteModels = false, and commit
  the ONNX files under models/.

## Deployment
- Set it up as a new git repo named slowGPT, with a GitHub Actions workflow
  that deploys the static site to GitHub Pages.
- Commit the generated data/ files, so the Pages deploy needs no model download.
- Write a README covering: how to add or update course files, how to rebuild
  the index, how to run it locally (npx serve or python -m http.server), how
  to switch embedding models, and how to tune the score threshold.

## Testing
- Write 10 sample questions (e.g. "when is hand-in 3 due?", "hvem er
  TA'erne?", "what is a list comprehension?", "how do I open a file?") and a
  small script that prints the top 3 results for each, so we can check
  retrieval quality before deploying.

## Working style
- Plan first and show me the plan before writing code.
- Build it in small steps and test locally after each one.
- Don't push to GitHub or create the remote repo until I say so.
