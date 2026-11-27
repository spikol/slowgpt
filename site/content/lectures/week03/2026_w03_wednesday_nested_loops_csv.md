---
title: PPDS B2 W3 W
description: Week 03 Wednesday - nested loops, CSV files, regex teaser (2026 short version)
paginate: true
marp: true
html: true
---
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 3: Wednesday
## Tables: Nested Loops & CSV Files

2 Dec 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:00 | Recap, Hand-in 3 status |
| 09:15 | **Block A:** tables and nested loops |
| 10:00 | *Break* |
| 10:10 | **Block B:** CSV files, file errors, a regex teaser |
| 10:55 | *Break* |
| 11:05 | Worksheet with the TAs (until 12:00) |
| 13:00 | **RegX workshop** (required for the exam material) |

<!--
TIMING: 160 min net. 09:00-09:15 opening (15), 09:15-10:00 block A (45), 10:10-10:55 block B (45), 11:05-12:00 worksheet (55).
Debugging is NOT taught here: it was taught on Wednesday in week 2. Regex is taught in full in the 13:00 workshop; here it is only a 5 minute teaser.
-->

---

# Recap from Monday: Predict the Output

```python
words = {"fruit": ["apple", "pear"], "colour": ["red", "blue", "green"]}

for key, value in words.items():
    print(key, len(value))

pairs = [(1, "a"), (2, "b")]
for number, letter in pairs:
    print(letter * number)
```

---

# Recap: Answers

```python
words = {"fruit": ["apple", "pear"], "colour": ["red", "blue", "green"]}

for key, value in words.items():
    print(key, len(value))      # fruit 2     then     colour 3

pairs = [(1, "a"), (2, "b")]
for number, letter in pairs:
    print(letter * number)      # a     then     bb
```

---

# Hand-in 3: Where Are You?

| Step | What | Needs |
| --- | --- | --- |
| **A** | Part 1: `sentence_parts` dictionary and `generate_sentence()` | dictionaries (Monday) |
| **B** | Part 2: `read_csv_to_list()` | **the `csv` module** (today), `continue` (week 2) |
| **C** | Part 2: `get_data()`, `calculate_deaths()`, the main loop | loops, `if`, tuples (earlier) |

Plus the weekly **quiz** (tuples, dictionaries, list comprehensions, CSV, nested loops, regex).

---

<!-- _color: green -->
# Block A: Tables and Nested Loops <!--fit-->

---

# Tables: Rows and Columns

A spreadsheet is a **table** of rows (→) and columns (↓). In Python: a **list of lists**. Each inner list is one row.

```python
table = [
    [1, 2, 3],
    [4, 5, 6],
]

print(table[0])        # [1, 2, 3]       the first row
print(table[1][2])     # 6               row 1, column 2
print(len(table))      # 2               number of rows
print(len(table[0]))   # 3               number of columns
```

Two indexes: first the **row**, then the **column**.

---

# Nested Loops

A loop **inside** a loop. The inner loop runs completely for every round of the outer loop.

```python
for row in range(3):
    for col in range(4):
        print(row * col, end=" ")
    print()
```

```
0 0 0 0
0 1 2 3
0 2 4 6
```

`end=" "` keeps the output on the same line. The empty `print()` ends the row.

---

# Loop over a Table

```python
table = [[1, 2, 3], [4, 5, 6]]

for row in table:             # outer loop: each row
    total = 0
    for value in row:         # inner loop: each value in the row
        total += value
    print(total)              # 6   then   15
```

Row total: loop over the **values of one row**. Column total: loop over the **row numbers**:

```python
table = [[1, 2, 3], [4, 5, 6]]
col_total = 0
for row in table:
    col_total += row[1]       # column 1
print(col_total)              # 7
```

---

# Code-Along: Flip a Table (Transpose)

Rows become columns and columns become rows:

```python
table = [[1, 2, 3], [4, 5, 6]]

rows = len(table)
cols = len(table[0])

flipped = []
for c in range(cols):
    new_row = []
    for r in range(rows):
        new_row.append(table[r][c])
    flipped.append(new_row)

print(flipped)      # [[1, 4], [2, 5], [3, 6]]
```

**Trace it on paper first** with `c = 0`: `table[0][0]`, `table[1][0]` → `[1, 4]`.

---

# Nested Loops: Common Mistakes

- **Wrong indent:** the second loop must be indented under the first
- **Swapping row and column** in `table[r][c]`: you get an `IndexError` or a wrong answer
- **Resetting too late:** `total = 0` belongs **inside** the outer loop if you want one total per row
- **Many rounds:** a nested loop over 1000 x 1000 runs a million times

---

# Recap: Block A

1. A table is a **list of lists**: `table[row][col]`
2. **Nested loops:** the inner loop runs fully for each outer round
3. Row totals, column totals, flipping a table
4. Trace by hand before you run

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: orange -->
# Block B: CSV Files <!--fit-->

---

# What is a CSV File?

**C**omma-**S**eparated **V**alues: a text file where each line is a row and the **values are separated by commas**.

```
city,population
Copenhagen,653664
Aarhus,285273
Odense,180863
```

- The first line is often a **header** with the column names
- Every value is **text** until you convert it with `int()` or `float()`
- Excel and Google Sheets both export CSV

*(Made-up numbers.)*

---

# Reading a CSV with the `csv` Module

```python
import csv

with open("cities.csv", "w", encoding="utf-8") as file:     # first make the file
    file.write("city,population\nCopenhagen,653664\nAarhus,285273\n")

rows = []
with open("cities.csv", "r", encoding="utf-8") as file:
    reader = csv.reader(file)
    for row in reader:
        rows.append(row)

print(rows)
# [['city', 'population'], ['Copenhagen', '653664'], ['Aarhus', '285273']]
```

`csv.reader` cuts every line into a **list of strings**, so you don't need `split(",")`. The result is a **list of lists**: a table.

---

# Skipping Comments and Empty Rows: `continue`

Data files often have comment lines (starting with `%` or `#`) and blank lines. Skip them with `continue`:

```python
import csv

with open("data.csv", "w", encoding="utf-8") as file:
    file.write("% made-up data\n\nA,1\nB,2\n")

data = []
with open("data.csv", "r", encoding="utf-8") as file:
    for row in csv.reader(file):
        if not row or row[0].strip().startswith("%"):
            continue                 # jump to the next row
        data.append(row)

print(data)     # [['A', '1'], ['B', '2']]
```

`not row` is `True` for an empty row (an empty list). `.strip()` also catches a comment with spaces before the `%`.

---

# Convert, Filter and Add Up

```python
rows = [["Drug", "44.0", "2017", "Black", "Male"],
        ["Drug", "23.5", "2017", "White", "Male"],
        ["Drug", "30.0", "2019", "White", "Male"]]

total = 0
for row in rows:
    if row[2] == str(2017) and row[3] == "White":
        total += float(row[1])

print(total)          # 23.5
```

Every value is text: compare a year with `str(2017)` (or convert the cell with `int()`), and convert numbers with `float()`.

---

# Encoding: One Line to Remember

A text file stores characters as bytes. Excel adds an invisible mark at the start of a file (a **BOM**). Open such files with `encoding="utf-8-sig"` so the mark is removed:

```python
with open("excel.csv", "w", encoding="utf-8-sig") as file:
    file.write("city,pop\n")

with open("excel.csv", "r", encoding="utf-8") as file:
    print(repr(file.readline()))        # '\ufeffcity,pop\n'   the mark is there (\ufeff)!

with open("excel.csv", "r", encoding="utf-8-sig") as file:
    print(repr(file.readline()))        # 'city,pop\n'
```

For the hand-ins, **use `encoding="utf-8-sig"`** when you open the CSV file.

---

# Writing a CSV

```python
import csv

with open("out.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["city", "population"])
    writer.writerow(["Aarhus", 285273])
    writer.writerow(["Odense", 180863])

with open("out.csv", "r", encoding="utf-8") as file:
    print(file.read())
```

`newline=""` stops blank lines appearing between rows on Windows. Use mode `"a"` to **append**.

---

# File Errors and What They Mean

| Error | Usually means | Fix |
| --- | --- | --- |
| `FileNotFoundError` | wrong name, or the file is in another folder | put the file next to your script; **File → Open Folder** in VS Code |
| `IndexError: list index out of range` | `row[4]` but the row has 3 values (empty row?) | skip empty rows; check `len(row)` |
| `ValueError: could not convert string to float: 'Rate'` | you converted the **header** row | skip the header row |
| `KeyError` | the key is not in the dictionary | check with `in` |

Check where Python is looking: `import os; print(os.getcwd())`.

---

# Regular Expressions: A 5-Minute Teaser

A **regular expression** is a pattern for finding text.

```python
import re

text = "Room 42 and room 7"

print(re.search(r"\d+", text).group())    # 42     the first match
print(re.findall(r"\d+", text))           # ['42', '7']     all matches
print(re.search(r"cat", text))            # None   no match
```

`\d` means a digit and `+` means "one or more". **This afternoon at 13:00** the RegX workshop teaches the rest: character sets, quantifiers and groups. The exam covers it, so be there (or do the self-study route on Absalon).

---

# Recap: Block B

1. **CSV:** `csv.reader` → a list of lists of strings
2. **`continue`** skips comment and empty rows
3. **Convert** (`float`, `int`) before you compare or add
4. **`encoding="utf-8-sig"`** for Excel CSV files
5. **Errors:** `FileNotFoundError`, `IndexError`, `ValueError`: what they mean

---

# Worksheet

**11:05 until 12:00, with the TAs**

- **Core: Exercises 1, 3, 4 and 5** (3 and 4 are the hand-in patterns). Then Exercise 2 and the Challenge if you have time
- Keep your CSV files **in the same folder** as your scripts, and open that folder in VS Code
- **Hand-in 3 is due Monday 7 Dec at 18:00:** if you finish early, work on Steps B and C
- **13:00: RegX workshop**

---

![bg](../../images/moebius/robot_back.png)

