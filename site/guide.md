# slowGPT: a student guide

## What is slowGPT?

slowGPT is a search tool for the PPDS course material. You type a question, and it shows you the passages from our lectures, worksheets, concept modules, reading list, schedule, course description and Absalon pages (exam information, location, install guide and AI rules) that match best, each with a link to the full page.

It is not a chatbot. It does not write answers or code.

## How to use it

1. Open <https://spikol.github.io/slowgpt/>. On your first visit, the page downloads a search model (about 120 MB), so use Wi-Fi and wait for the progress bar. After that, your browser keeps a copy.
2. Type a question and press **Search**. You can limit the search to Admin, Lectures, Concepts or Readings.
3. Read the result cards. Each one shows a short piece of text and a match score.
4. Click the title, or **Open source**, to read the full page the passage comes from.

Questions that work well:

- "How do I read a CSV file?"
- "What is a list comprehension?"
- "How do I install Python on a Mac?"
- "Hvordan foregår eksamen?"

A question that won't work: "Solve hand-in 3 for me." slowGPT can only show you text that is already in the course material.

If you see **No good match - ask a TA**, try other words. Most of the material is in English, so English questions often work better than Danish ones.

## How slowGPT works

slowGPT is a search engine, not a chatbot. It has no language model that writes text. It only finds passages that already exist in the course material and shows them to you.

### 1. Before you visit: the course material is turned into an index

The teachers pick the course files that go into slowGPT: lectures, worksheets, concept modules, the reading list, the schedule and the Absalon pages. Solutions, exam questions, MCQ answers and hand-ins are left out.

A program splits each file at its headings and slide breaks into short passages of about 200-400 words. Code examples are kept in one piece. This gives a few hundred passages.

Each passage is then given to a small *embedding model*. The model turns the text into a list of 384 numbers that describes what the passage is about. All these lists are saved in one file: the index.

### 2. When you open the page

Your browser downloads three things:

- the passages and the index (about 1 MB)
- the embedding model (about 120 MB, first visit only; after that your browser keeps a copy)
- the code that runs the model

Everything then runs on your own computer or phone. There is no slowGPT server.

### 3. When you search

1. The same embedding model turns your question into 384 numbers.
2. slowGPT compares your question with every passage and gives each one a match score. A higher score means the meaning is closer.
3. You see the six passages with the highest scores, each with a link to the full page.
4. If even the best score is below 0.82, slowGPT shows "No good match - ask a TA" instead of guessing.

The scores are close together: even unrelated text scores about 0.80, and a good match scores about 0.84-0.90. So 0.80 is not a good match.

If you choose Admin, Lectures, Concepts or Readings, only passages from that part of the course are compared.

### What is an embedding?

An embedding is a list of numbers that stands for the meaning of a piece of text. slowGPT uses 384 numbers for each passage.

You can think of the numbers as coordinates on a map. Texts that mean similar things land close together, even if they use different words. "How do I read a CSV file?" lands near a slide about `csv.reader`, and far from the exam rules. To search, slowGPT puts your question on the same map and shows the passages that are closest to it.

### Is that an LLM?

Partly. The embedding model is a *language model*, and it is built with the same technology as ChatGPT and Claude: a neural network called a transformer, trained on a very large amount of text. That training is how it learned that "deadline" and "due date" mean almost the same thing, in both English and Danish.

There are two important differences:

- **It reads, but it does not write.** A chatbot LLM predicts the next word, again and again, to produce an answer. The embedding model only reads your text and returns the 384 numbers. It cannot produce a sentence, so it cannot make up an answer.
- **It is small.** It has about 118 million parameters. Chatbot LLMs have many billions. That is why it can run inside your browser, and why your question never needs to leave your computer.

So slowGPT uses the "understanding" half of the technology behind chatbots, without the "writing" half. Everything you read in the results was written by your teachers.

## Benefits

- **Find where a concept was explained.** You get the lecture slide or concept module, with the week it belongs to.
- **Look up course facts.** The schedule shows what each week covers, and the Absalon pages explain the exam format and requirements, where and when we meet, how to install Python, and the rules for using AI.
- **See the source every time.** Every result links to the full page, so you can read the context.
- **Private.** The search runs in your browser. Your questions are not sent anywhere, and nothing you type is stored or seen by teachers or TAs.
- **Free and always available.**
- **Slow on purpose.** It sends you to read the material instead of handing you an answer. Reading and trying things yourself is how you learn to program.

## Risks and limits

- **Results can be wrong or outdated.** The top result is not always the best one, so look at several cards.
- **It only knows what is in the course files.** It does not know about changes announced on Absalon or in class.
- **Some things are not in it:** TA names, most hand-in deadlines, the hand-in descriptions, exam questions, hand-in solutions and MCQ answers.
- **It matches meaning, not facts.** It searches by meaning, not by exact words, so it can find "due date" when you ask about a "deadline". It can also show a passage that only sounds similar to your question.
- **It can't check your code** or tell you whether your solution is correct.
- **A good match is not the same as understanding.** Read the source and run the code yourself.
- **No tool replaces practice.** If you use any tool to avoid struggling with a problem, you learn more slowly.

## Rules of thumb

- The official course pages (Absalon) and announcements always win.
- Always open the source link before you act on a result.
- For deadlines, grading and exam questions, double-check with a TA or the course page.
- Stuck for more than about 20 minutes? Ask a TA or use the exercise sessions.

## Feedback

Did you get a bad or confusing result? Send us your question and what you expected to find: <ds@di.ku.dk>.
