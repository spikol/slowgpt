---
title: PPDS B2 W3 RegX Workshop
description: RegX workshop in Jupyter notebooks - groups, choices, greedy, sub, compile (2026, 60 minutes)
paginate: true
marp: true
html: true
---
<!-- _color: white -->
![bg](../../../../images/moebius/rain.png)
# RegX Workshop
## Groups, Choices and Replacing

Wednesday 2 Dec 2026, 13:15–14:15

---

# The Hour

| Time | What | Where |
| --- | --- | --- |
| 13:15 | Open the notebook, run the setup cell, warm-up | `regx_codealong.ipynb`, Part 1 |
| 13:22 | **Code-along 1:** groups `( )` | Part 2 |
| 13:32 | **Code-along 2:** choices `\|`, `\b`, greedy or lazy | Parts 3 and 4 |
| 13:42 | **Code-along 3:** `re.sub`, `re.compile`, real data | Parts 5 and 6 |
| 13:50 | **Worksheet** with the TAs | `regx_worksheet.ipynb` |
| 14:10 | Exam-style questions, summary | these slides |

The **basics** (`findall`, `search`, `match`, `sub`, sets, quantifiers, `^ $`) were taught this morning and are on the exam and in the **week 3 quiz**. Today is the harder part: **optional, and not on the exam**.

<!--
TIMING: 60 min. Code-alongs are typed live in regx_codealong.ipynb (the teacher's copy is regx_codealong_complete.ipynb).
Students who missed the morning intro: Part 1 is a 5 minute recap; point them to the regex slides in 2026_w03_wednesday_nested_loops_csv.md.
If behind at 13:42: skip the cells marked (if time) (re.split) and go straight to the real-data cell.
Worksheet core = Exercises 1-4. Hard stop for the worksheet at 14:10.
-->

---

# Open the Notebook (13:15)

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

# Code-Along 1: Groups (13:22)

```python
m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "Date: 2024-03-15")
print(m.group(0))      # 2024-03-15    the whole match
print(m.group(1))      # 2024          the first group
print(m.groups())      # ('2024', '03', '15')
```

| Groups in the pattern | `findall` gives |
| --- | --- |
| none | the **whole matches** |
| one | what the **group** matched (strings) |
| two or more | a list of **tuples**: unpack them in a `for` loop |

`(ab)+` repeats the whole group, but `findall` returns only the **last** repetition.

**→ Notebook, Part 2**

---

<style scoped>
table { font-size: 24px; }
</style>

# Code-Along 2: Choices, Boundaries, Greedy (13:32)

| Pattern | Means |
| --- | --- |
| `[ab]c` | `a` or `b`, then `c`: **one** character from a set |
| `(a\|b)c` | the same, but a **group**: `findall` returns only `a` or `b` |
| `(?:a\|b)c` | a group that does **not capture**: `findall` returns `ac`, `bc` |
| `^(cat\|dog)$` | the whole text is `cat` or `dog` |
| `^cat\|dog$` | starts with `cat` **or** ends with `dog` (`\|` splits the **whole** pattern) |
| `\bloss` | `loss` at the start of a word (not `val_loss`) |
| `<.*>` / `<.*?>` | **greedy**: longest match / **lazy**: shortest match |
| `<[^>]*>` | a set that stops at `>`: the safest |

**→ Notebook, Parts 3 and 4**

---

# Code-Along 3: Replace, Compile, Real Data (13:42)

```python
print(re.sub(r"(\d{2})/(\d{2})/(\d{4})", r"\3-\2-\1", "Due 15/03/2024"))   # Due 2024-03-15

pattern = re.compile(r"\bthe\b", re.IGNORECASE)     # build once, reuse
print(pattern.findall("The cat and the hat, then there"))   # ['The', 'the']

rows = re.findall(r",(\d+\.\d+),(\d{4}),(Black|White),", csv_text)   # (rate, year, race)
```

- `\1 \2 \3` in the new text put the **groups** back, in any order
- `re.compile` has the same methods and takes **flags** such as `re.IGNORECASE`
- The **Hand-in 3 data**: use `csv.reader` for a CSV file; regex is for text with less structure

**→ Notebook, Parts 5 and 6**

---

# Worksheet (13:50–14:10)

Open `regx_worksheet.ipynb`, run the setup cell, and work until you see ✅.

- **Core:** Exercises 1-4 (warm-up, groups, choices and anchors, validating a number plate)
- **If you have time:** 5 (greedy and lazy), 6 (`re.sub`), 7 (the Hand-in 3 data), 8 (a training log), 9 (`re.compile`, flags, `re.split`)
- **Extra practice:** the self-check at the end (exam-style questions)

Tip: when a check says ❌, add a cell with `show(your_pattern, text)` and **look** at what it matches.

---

# Exam-Style: What Does It Print?

```python
import re

print(re.findall(r"(\d)-(\d)", "1-2 3-4"))
print(re.findall(r"(a|b)c", "ac bc cc"))
print(re.findall(r"<.*>", "<b>x</b>"))
print(re.sub(r"(\w+) (\w+)", r"\2 \1", "hello world"))
print(re.search(r"^(cat|dog)$", "catdog"))
```

Write your answers in a Markdown cell **before** you run them.

---

# Exam-Style: Answers

```python
import re

print(re.findall(r"(\d)-(\d)", "1-2 3-4"))     # [('1', '2'), ('3', '4')]    two groups: tuples
print(re.findall(r"(a|b)c", "ac bc cc"))       # ['a', 'b']                  only the group
print(re.findall(r"<.*>", "<b>x</b>"))         # ['<b>x</b>']                greedy: one long match
print(re.sub(r"(\w+) (\w+)", r"\2 \1", "hello world"))   # world hello
print(re.search(r"^(cat|dog)$", "catdog"))     # None                        the whole text must be cat or dog
```

---

# Skipped or Missed It? Self-Study Route (about 1 hour 30 minutes)

This workshop is optional and its content is **not on the exam**. The basics from the morning lecture are. Do this route if you want the harder concepts (groups, `|`, `re.sub`, `re.compile`) for your own projects:

1. Read the **regex slides** of the morning lecture (`2026_w03_wednesday_nested_loops_csv.md`) and run their examples (20 min)
2. Work through `regx_codealong.ipynb` on your own: type each cell, compare with `regx_codealong_complete.ipynb` (35 min)
3. Do `regx_worksheet.ipynb`, Exercises 1-4, until every check is ✅ (25 min)
4. Do the self-check **without running code**, then run it (10 min), and compare with `regx_worksheet_solutions.ipynb`

Stuck? Ask a TA in the next exercise session, or at Monday's class.

---

# Summary

- Basics from this morning: `findall` · `search` · `match` · `sub`, sets, quantifiers, `^ $`
- **Groups** `( )`: `findall` gives the groups (tuples for several); `(?: )` does not capture
- **Choices:** `[ab]` or `(a|b)`; `|` splits the whole pattern, so write `^(a|b)$`; `\b` word boundary
- **Greedy** `.*` against **lazy** `.*?` and `[^>]*`
- **`re.sub`** with `\1 \2`, **`re.compile`** with flags, `re.split`
- **Test with examples that should match and ones that should not.** `show()` lets you see it

![bg right:35%](../../../../images/moebius/albatrosses.png)
