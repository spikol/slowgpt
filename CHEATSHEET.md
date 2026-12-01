# slowGPT cheat sheet: update with new content

```sh
cd ~/Documents/slowGPT
```

## The usual cycle (e.g. each new week)

```sh
npm run build-index              # 1. rebuild; it lists NEW course files that are in neither list
#    → read each new file, then add its path to include.txt (publish) or exclude.txt (keep out)
npm run build-index              # 2. rebuild again with the new files
npm run test-queries             # 3. check the top results and scores
npm run serve                    # 4. try it at http://localhost:8000  (Ctrl+C to stop)
git status                       # 5. check that only the expected files changed
git add -A && git commit -m "Add week N material"
git push                         # 6. GitHub Actions deploys automatically
```

The live site updates a minute or two after the push. To check a deploy, look at the
**Actions** tab on github.com/spikol/slowgpt.

## Before adding a file to include.txt

- [ ] Read it, because the site is public.
- [ ] Check that it has no personal data (phone numbers, private e-mail addresses, TA lists).
- [ ] Check that it has no worked solutions, exam answers or MCQ keys.
- [ ] Check that it isn't last year's material or a teacher-only note.

The build automatically refuses any path containing `solution`, `answer`, `key`,
`mcq`, `handin` or `exam`, and anything in `old/`, `notes/` or `planning/`. Those
rules only look at file names, so they can't replace reading the file.

## Common tasks

| I want to… | Do this |
| --- | --- |
| Update a file that's already listed | `npm run build-index`, then commit and push |
| Add a new file | Add a line to `include.txt`, then `npm run build-index` |
| Remove a file | Delete its line from `include.txt` (and add it to `exclude.txt`), then `npm run build-index` |
| Test one question | `npm run test-queries -- "how do I sort a list?"` |
| Change the sample questions | Edit the list at the top of `scripts/test-queries.mjs` |
| Show more or fewer results | Change `topK` in `site/config.js` (no rebuild needed) |
| Make "No good match" appear more or less often | Change `minScore` in `site/config.js` (e5: about 0.82–0.86; no rebuild needed) |
| Switch the embedding model | Set `model: 'e5'` or `'bge'` in `site/config.js`, then `npm run build-index` |
| Use a course repo in another location | `COURSE_REPO=/path/to/repo npm run build-index` |

## Update the student guide and announcement

Edit `STUDENT_GUIDE.md` / `STUDENT_GUIDE_da.md` directly. `npm run build-index`
copies them into the site. To have Claude rewrite them after bigger changes:

```sh
claude
```
```text
Follow @PROMPT_student_guide.md. Update the existing STUDENT_GUIDE*.md and
ANNOUNCEMENT*.md files rather than starting over, and keep both languages in sync.
```

## Let Claude do the whole update

```sh
claude
```
```text
Read @CHEATSHEET.md and @README.md. Run npm run build-index and show me the
new course files it reports. For each one, read it and recommend include or
exclude, with a one-line reason (watch for personal data and solutions).
Wait for my OK, then update include.txt/exclude.txt, rebuild, run
npm run test-queries, and show me git status. Do not commit or push until I say so.
```

## If something goes wrong

| Symptom | Fix |
| --- | --- |
| `npm: command not found` | `brew install node`, then `npm install` |
| The page says the index was built with a different model | Run `npm run build-index` and push |
| The page is blank when opened as a file | Use `npm run serve`; the page has to come from a web server |
| The deploy fails with "Check that the index is present" | `site/data/` wasn't committed: rebuild, `git add site/data`, then push |
| A new file doesn't show up in results | Is it in `include.txt`? Did the build refuse it (read the build output)? Did you push? |
| Students still see old results | Hard-reload the page (Cmd+Shift+R) |
