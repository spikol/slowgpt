# Course files on GitHub, and a review notebook for weeks 1–3

## Where to find the course files

We now share Python files (`.py`), Jupyter notebooks (`.ipynb`) and worksheets in a public GitHub repository:

**<https://github.com/spikol/ppds2026_public>**

The files are in the `weeks` folder, one folder per course week (`week01` to `week08`). A week's folder fills up as we share the files for that week.

The repository is **download only**. You can view and download everything, but you cannot upload or change files. Hand-ins, quizzes and announcements are still on Absalon.

### How to download

- **One file:** open the file on GitHub and click **Download raw file** (the arrow pointing down, top right of the file).
- **Everything:** on the front page, click the green **Code** button and choose **Download ZIP**. Unzip it and open the folder in VS Code.
- **With Git (optional):** `git clone https://github.com/spikol/ppds2026_public.git`, and later `git pull` inside the folder to get new files.

Save your own work as a copy with a new name, for example `2026_w03_review_practice_mine.ipynb`. If you download again later, the original file is replaced and your changes in it are lost.

## Review practice notebook: weeks 1–3

**File:** `weeks/week03/2026_w03_review_practice.ipynb`

This notebook is practice for everything we have covered so far. It has about 30 short exercises in 12 sections:

1. Types and conversion
2. Numbers
3. Strings
4. Lists
5. Tuples
6. Dictionaries
7. `if` / `elif` / `else`
8. Loops
9. Files: `open`
10. CSV files
11. Encoding: UTF-8 and the BOM
12. Read the error

Many exercises use the same kind of data and functions as the hand-ins, such as `read_data`, `get_data` and reading a CSV file, so it is good preparation for Hand-in 3.

### How to use it

- Open the notebook in VS Code and run the cells from top to bottom (**Shift + Enter**).
- Replace every `None` or `# your code here` with your own code.
- Each exercise ends with a **check**. If it prints `OK`, you are right. If you get an `AssertionError`, read the message and try again. Do not change the check.
- In the "predict, then run" exercises, write your prediction as a comment **before** you run the cell. This is the skill you need at the exam, where you read code without running it.
- Sections 9 to 11 create small practice files (`practice_data.txt`, `scores.csv`, `danish.txt`) next to the notebook. Run those cells in order, because later exercises read the files.

### If you get stuck

1. Look at the matching section in the review cheat sheet.
2. Ask a TA or the person next to you.
3. Only then open the solutions: `weeks/week03/2026_w03_review_practice_solutions.ipynb`.

Try the exercises without AI first. They are close to what you will meet at the exam, where AI and the internet are not allowed.

The notebook is voluntary and is not handed in.
