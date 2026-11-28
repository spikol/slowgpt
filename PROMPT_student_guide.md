Write a short student guide to slowGPT for first-year PPDS (Python
Programming for Data Science, DIKU) students. Many are new to programming,
and some read English as a second language.

## Context: read these first
- @PROMPT.md: how slowGPT is built
- The slowGPT code and README in this folder, if they exist yet. Describe
  what the tool actually does, not what was planned.

## Key facts to get right
- slowGPT is a SEARCH tool, not a chatbot. It does not write answers or
  code. It finds and shows the passages from our course material (admin
  pages, lectures, concept modules, readings) that best match your question,
  with links to where they come from.
- It runs entirely in your browser. Your questions are never sent to a
  server, and nothing you type is stored or seen by teachers or TAs. On the
  first visit it downloads a small model (about 120 MB), which your browser
  then caches.
- It searches by meaning, not exact words, so "when is the deadline?" can
  find a passage that says "hand-in due date". It works in English and
  Danish.
- It contains no exams, no hand-in solutions and no MCQ answers.

## Structure (aim for 1 page, max ~600 words)
1. What is slowGPT? (2-3 sentences, plain language)
2. How to use it: 3-4 steps, plus 3 example questions that work well and
   1 that won't (e.g. "solve hand-in 3 for me")
3. Benefits
   - quick answers to admin questions (deadlines, rooms, TAs, rules)
   - finding where a concept was explained in the lectures
   - always points you to the source, so you can read the full context
   - private, free, and available at any time
   - "slow" on purpose: it sends you to read the material rather than
     handing you an answer, which is how you actually learn
4. Risks and limits, stated honestly
   - it can show a wrong or outdated passage; the top result is not always
     the best one
   - it only knows what is in the course files; if something isn't written
     there, it won't find it, and it doesn't know about late changes
     announced on Absalon or in class
   - it can't check your code or tell you whether your solution is correct
   - a good-looking match is not the same as understanding: read the source
     and try the code yourself
   - relying on any tool instead of struggling with the problem yourself
     slows your learning
5. Rules of thumb
   - the official course pages (Absalon) and announcements always win
   - always open the source link before acting on a result
   - for deadlines, grading or exam questions, double-check with a TA or
     the course page
   - stuck for more than about 20 minutes? Ask a TA or use the exercise
     sessions
6. Feedback: how to report a bad result (leave a placeholder for a contact
   or link)

## Style
- Address students as "you", in a friendly and direct tone, with no hype
  and no jargon. If you must use a term like "embedding", explain it in
  one sentence.
- Use short paragraphs and bullet lists, so it's easy to skim.
- Also write a 5-line version suitable for an Absalon announcement.

## Output
- Save it as STUDENT_GUIDE.md in this folder, and the short version as
  ANNOUNCEMENT.md.
- Also produce a Danish translation of both (STUDENT_GUIDE_da.md,
  ANNOUNCEMENT_da.md).
- List any claims you couldn't verify from the code or README, so I can
  check them.
