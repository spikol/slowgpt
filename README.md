# slowGPT

A static semantic-search website for PPDS (Python Programming for Data Science,
DIKU). Students type a question and get the most relevant passages from the
course Markdown files, each with a link to its source.

There is no server, no API key and no text-generating LLM. The only model is a
small embedding model that runs in the student's browser, so questions never
leave their machine.

> Results can miss things. The official course pages take precedence.

## How it works

```
course repo ──npm run build-index──> site/content/*.md      (copies of the approved files)
                                     site/data/chunks.json  (passages + metadata)
                                     site/data/embeddings.bin
                                     site/data/meta.json

browser: question ─> embedding (Transformers.js) ─> dot product with every passage ─> top 6 cards
```

| Path | What it is |
| --- | --- |
| `site/` | The website. GitHub Pages serves exactly this folder. |
| `site/config.js` | **All settings**: model, prefixes, pooling, score threshold, source links, hosting. Used by both the build and the browser. |
| `site/search.js` | Embedding, ranking and link code shared by the build, the tests and the page. |
| `site/data/` | The generated index (committed). |
| `site/content/` | Copies of the approved course files (generated, committed). Used by the built-in source viewer. |
| `STUDENT_GUIDE.md`, `STUDENT_GUIDE_da.md` | The student guide in English and Danish. `npm run build-index` copies them to `site/guide.md` and `site/guide_da.md`, which `site/guide.html` shows (Danish: `guide.html?lang=da`). |
| `include.txt` | The approved list of course files. Only these are published. |
| `exclude.txt` | Files that were reviewed and rejected (personal data, teacher notes, last year's material). |
| `scripts/build-index.mjs` | `npm run build-index` |
| `scripts/test-queries.mjs` | `npm run test-queries` |
| `scripts/fetch-model.mjs` | `npm run fetch-model` (only for self-hosting the model) |

## Setup

You need Node 20 or newer (`brew install node`) and the course repo on your machine.

```sh
npm install
```

The build reads the course repo at
`/Users/zfp165/Documents/diku_teach/Python B2/2026_2027_course_mat_clean`.
For another location: `COURSE_REPO=/path/to/repo npm run build-index`.
The course repo is only read, never changed.

## Add or update course files

1. **A listed file changed:** run `npm run build-index`.
2. **A new file:** add its path (relative to the course repo) as a line in
   `include.txt`, then run `npm run build-index`.
3. **Remove a file:** delete its line from `include.txt` (add it to
   `exclude.txt` if it must stay out), then run `npm run build-index`.
4. **Hold a file until it is released** (for example next week's slides): leave
   it in neither list. If it is already published, delete its line from
   `include.txt` and rebuild. Each build lists it again as a reminder.
5. **A file moved in the course repo:** the build stops with
   `not found in the course repo`. Change the path in `include.txt`, or delete
   the line if the file was replaced by a new version, then rebuild.
6. Run `npm run test-queries`, look at `git status`, then commit and push.
   GitHub Actions deploys the site.

The build prints every course file that passes the path rules but is in
neither list, so new material is noticed but never published by accident.

Teacher decks with answer slides stay out. Publish the `_STUDENT` copy
instead: run `make_student_deck.py` in the course repo's week folder (for
example `lectures/week04/`) to make one.

### Safety rules in the build

A path is refused, even when it is in `include.txt`, if:

- its top folder is not `2026_27_admin/`, `abasalon/`, `lectures/`, `concept_modules/` or `readings/`
- it is not a `.md` file
- the path contains `solution`, `soulution`, `answer`, `key`, `mcq` or `handin`
- it is inside a folder named `old`, `Old`, `old_week*`, `room`, `evalulation`, `planning` or `notes`,
  or any folder with `exam` in its name

These rules only look at paths. Read a file before you add it, and check for
personal data (phone numbers, private e-mail addresses) and worked solutions:
this repo and the site are public. `TAs.md` and `ta_room.md` are excluded for
that reason.

## Rebuild the index

```sh
npm run build-index
```

This copies the approved files into `site/content/`, splits them at headings
and slide breaks into chunks of about 200-400 words (code blocks stay whole;
each chunk starts with its heading path, `file > H1 > H2`), embeds every chunk
and writes the three files in `site/data/`. Wide tables such as the schedule
become one chunk per row. The first run downloads the model into
`node_modules/@huggingface/transformers/.cache/`.

## Check retrieval quality

```sh
npm run test-queries                            # 10 sample questions, top 3 results each
npm run test-queries -- "how do I sort a list?"  # your own question
```

Add or change the sample questions at the top of `scripts/test-queries.mjs`.

## Run it locally

```sh
npm run serve          # same as: python3 -m http.server 8000 --directory site
# or: npx serve site
```

Open <http://localhost:8000>. Opening `index.html` as a file does not work;
the page must come from a web server.

## Switch the embedding model

In `site/config.js`, change one setting and rebuild:

```js
model: 'e5',    // 'e5' = Xenova/multilingual-e5-small, Danish + English, about 120 MB
                // 'bge' = Xenova/bge-small-en-v1.5, English only, about 33 MB
```

```sh
npm run build-index && npm run test-queries
```

Prefixes (`query: ` / `passage: ` for e5, none for bge), pooling, normalisation
and the default threshold for each model are in the `MODELS` table in the same
file. The page refuses to start if the index was built with a different model
than the one selected, so a forgotten rebuild cannot give silent nonsense.

To add another model, add an entry to `MODELS`.

## Tune the score threshold

When the best score is below the threshold, the page shows
"No good match - ask a TA" (with the closest passages folded away).

- Each model has its own `minScore` in `MODELS` (e5: 0.82, bge: 0.55), because
  the models use different score ranges. e5 gives about 0.80 even for unrelated
  text, and 0.84-0.90 for good matches.
- To override it, set `minScore` in the `config` block, for example `minScore: 0.85`.
- No rebuild is needed; reload the page. `npm run test-queries` prints the
  scores, so you can see where on-topic and off-topic questions land.
- `topK` (default 6) is the number of result cards.

## Source links

`sourceBaseUrl` in `site/config.js`:

- `''` (default): results open the copy of the file inside this site
  (`view.html`), at the right heading. This works for everyone.
- A GitHub address such as `'https://github.com/spikol/ppds_b2_2026/blob/main'`:
  results open the file on GitHub. Only use this when students can read that
  repo. The course repo is private at the moment, so GitHub links would show
  students a 404 page.

## Model hosting

**Default:** the browser downloads the weights from the Hugging Face CDN on the
first visit and caches them. Nothing is committed.

**Self-hosting:**

1. `npm run fetch-model` downloads the selected model into `site/models/<model id>/`.
2. Set `selfHostModels: true` in `site/config.js`. The page then sets
   `env.allowLocalModels = true` and `env.allowRemoteModels = false` and loads
   from `models/`.
3. Commit `site/models/`.

GitHub refuses files larger than 100 MB. The quantised e5 model is 118 MB, so
on GitHub Pages self-hosting only works with `model: 'bge'` (34 MB).
The Transformers.js library and its WASM runtime still come from the jsDelivr CDN.

## Browser requirements

Any current browser (Chrome, Edge, Firefox, Safari), including phones. No
WebGPU is needed. The first visit downloads the model (about 120 MB for e5);
after that it loads from the browser cache.

## Deploy to GitHub Pages

1. Create a public GitHub repo named `slowGPT` and push this repo to it.
2. In the repo settings: **Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/pages.yml`, which publishes
   `site/` as it is. The index is committed, so the deploy needs no build and
   no model download.

The site is then at `https://<user>.github.io/slowGPT/`.

If you change the Transformers.js version, change it in both `package.json`
and the import at the top of `site/app.js`, then rebuild.
