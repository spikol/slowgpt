---
title: PPDS B2 W3 RegX Workshop
description: RegX workshop in Jupyter notebooks - regular expressions (2026, 60 minutes)
paginate: true
marp: true
html: true
---
<!-- _color: white -->
![bg](../../../images/moebius/rain.png)
# RegX Workshop
## Regular Expressions in a Jupyter Notebook

Wednesday 2 Dec 2026, 13:00–14:00

---

# The Hour

| Time | What | Where |
| --- | --- | --- |
| 13:00 | Open the notebook, run the setup cell | `regx_codealong.ipynb` |
| 13:05 | **Code-along 1:** finding text | Part 1 |
| 13:15 | **Code-along 2:** describing characters | Part 2 |
| 13:25 | **Code-along 3:** capturing parts, real data | Part 3 |
| 13:35 | **Worksheet** with the TAs | `regx_worksheet.ipynb` |
| 13:55 | Exam-style questions, summary | these slides |

Regular expressions are **on the exam** and in the **week 3 quiz**, but not in a hand-in: this hour is where you learn them.

<!--
TIMING: 60 min. Code-alongs are typed live in regx_codealong.ipynb (the teacher's copy is regx_codealong_complete.ipynb).
If behind at 13:25: skip the alternatives/\b cell and re.sub cell in Part 3 (they are in the worksheet) and go straight to the real-data cell.
Worksheet core = Exercises 1-4. Hard stop for the worksheet at 13:55.
-->

---

# Open the Notebook (13:00)

1. Download `regx_codealong.ipynb` and `regx_worksheet.ipynb` from Absalon into your **course folder** (not OneDrive)
2. In VS Code: **File → Open Folder** on that folder, then open `regx_codealong.ipynb`
3. **Select the kernel** (top right): **base (miniconda3)**
4. Run the **setup cell** with **Shift+Enter**: you should see *"Setup done"*. VS Code asks to **install `ipykernel`**? Click **Install** and wait

The setup cell gives you two helpers:

- `show(pattern, text)` **highlights** the matches in the text
- `check(answer, expected)` prints ✅ or ❌

---

# Notebook Habits for Today

- **The last line is shown:** `re.findall(r"\d+", text)` alone on the last line shows `Out: ['42', '7']`. In a `.py` file you need `print()`
- **Run order matters:** `NameError: name 'show' is not defined` means the setup cell has not run (or the kernel restarted)
- **Weird results?** Restart the kernel and **Run All**
- **Fell behind?** Copy the cell from `regx_codealong_complete.ipynb` (on Absalon) and carry on
- **Notes:** add a **Markdown** cell under a code cell and write what the pattern does in your own words. Your notebook can become exam notes (as a PDF)

---

# Code-Along 1: Finding Text (13:05)

| Function | Gives you |
| --- | --- |
| `re.findall(pattern, text)` | **all** matches, a list of strings |
| `re.search(pattern, text)` | the **first** match, or `None` |
| `re.match(pattern, text)` | a match **only at the start**, or `None` |
| `re.sub(pattern, new, text)` | the text with every match replaced |

Always a **raw string**: `r"\d+"`. `\d` is a digit, `+` is "one or more".

**→ Notebook, Part 1**

---

# Code-Along 2: Describing Characters (13:15)

| Pattern | Matches | | Quantifier | Meaning |
| --- | --- | --- | --- | --- |
| `.` | any one character | | `+` | one or more |
| `^` `$` | start, end | | `*` | zero or more |
| `\.` | a real dot | | `?` | zero or one |
| `[cms]` | one from the set | | `{3}` | exactly 3 |
| `[a-z]` | one from a range | | `{2,4}` | 2 to 4 |
| `[^aeiou]` | one **not** in the set | | | |
| `\d` `\w` `\s` | digit, word char (incl. æ ø å), space | | | |

`\w` matches `Århus`; `[a-zA-Z]` gives `rhus`. **→ Notebook, Part 2.** Your turn: words that start with a capital letter.

---

# Code-Along 3: Capturing Parts (13:25)

```python
m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "Date: 2024-03-15")
print(m.group(1))                # 2024
print(m.groups())                # ('2024', '03', '15')

print(re.findall(r"(\d{4})-(\d{2})", "2024-03 and 2025-12"))   # [('2024', '03'), ('2025', '12')]
print(re.findall(r"\bloss: (\d+\.\d+)", log))                   # \b: a word boundary
print(re.sub(r"(\d{4})(\d{2})(\d{2})", r"\1-\2-\3", "photo_20240315.jpg"))   # photo_2024-03-15.jpg
```

- `findall` with groups returns **only the groups**: tuples, which you unpack in a `for` loop
- `|` and `re.sub` are **(if time)**; the worksheet covers them
- Then: the **Hand-in 3 data** with one regex and a dictionary

**→ Notebook, Part 3**

---

# Worksheet (13:35–13:55)

Open `regx_worksheet.ipynb`, run the setup cell, and work until you see ✅.

- **Core:** Exercises 1-4 (exact text, quantifiers, groups, the Hand-in 3 data)
- **If you have time:** 5 (log), 6 (emails), 7 (rename files)
- **Before the quiz and the exam:** the self-check at the end

Tip: when a check says ❌, add a cell with `show(your_pattern, text)` and **look** at what it matches.

---

# Exam-Style: What Does It Print?

```python
import re

print(re.findall(r"\d+", "a1b22c333"))
print(re.search(r"cat", "dog"))
print(re.match(r"\d+", "room 42"))
print(re.findall(r"(a)(b)", "abab"))
print(re.sub(r"\s+", "-", "a  b   c"))
```

Write your answers in a Markdown cell **before** you run them.

---

# Exam-Style: Answers

```python
import re

print(re.findall(r"\d+", "a1b22c333"))      # ['1', '22', '333']      strings, not numbers
print(re.search(r"cat", "dog"))              # None
print(re.match(r"\d+", "room 42"))           # None                    match only looks at the START
print(re.findall(r"(a)(b)", "abab"))         # [('a', 'b'), ('a', 'b')]
print(re.sub(r"\s+", "-", "a  b   c"))       # a-b-c
```

---

# Could Not Attend? Self-Study Route (about 1 hour 15 minutes)

The material is required for the exam, so cover it before the **week 3 quiz**:

1. Work through `regx_codealong.ipynb` on your own: type each cell, compare with `regx_codealong_complete.ipynb` (30 min)
2. Do `regx_worksheet.ipynb`, Exercises 1-4, until every check is ✅ (25 min)
3. Do the self-check **without running code**, then run it (10 min)
4. Compare with `regx_worksheet_solutions.ipynb`. Stuck? Ask a TA in the next exercise session, or at Monday's class

---

# Summary

- `re.findall` · `re.search` · `re.match` · `re.sub`, always with `r"..."`
- `.` `^` `$` · `[abc]` `[a-z]` `[^abc]` · `\d \w \s`
- `+ * ? {n} {m,n}`
- Groups `( )` (tuples from `findall`), `|`, `\b`, `\1` in `re.sub`
- **Test with examples that should match and ones that should not.** `show()` lets you see it

![bg right:35%](../../../images/moebius/albatrosses.png)
