---
title: PPDS B2 W3 W
description: Week 03 Wednesday - nested loops, CSV files, regex (2026 short version)
paginate: true
marp: true
html: true
---
![bg 90% right](../../../images/logic_rabbits.png)
# PPDS Week 3: Wednesday
## Tables: Nested Loops & CSV Files

2 Dec 2026
https://github.com/spikol/ppds2026_public/tree/main/weeks/week03

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:15 | Recap: Monday, lists of lists & nested dictionaries |
| 09:25 | **Block A:** tables and nested loops, with an exercise |
| 10:10 | *Break (10 min)* |
| 10:20 | **Block B:** CSV files and an exercise |
| 10:55 | *Break (10 min)* |
| 11:05 | **Regex intro (20 min)** |
| 11:30 | Worksheet with the TAs (until 12:00) |
| 13:15 | **RegX workshop**: groups, `\|`, `re.sub`, `re.compile`  |

<!--
TIMING: 09:15-12:00 is 165 min, minus two 10 minute breaks = 145 min net.
09:15-09:25 recap (10), 09:25-10:10 block A (45: slides about 30, exercise 15; parts 4-5 of the exercise are optional), 10:20-10:55 block B (35: CSV slides 15 + CSV exercise 15, 5 spare), 11:05-11:25 regex intro (20), 11:25-11:30 recap block B and Hand-in 3 status (5), 11:30-12:00 worksheet (30).
Debugging is NOT taught here: it was taught on Wednesday in week 2. The regex basics are taught here; the 13:15 workshop assumes them and covers groups, alternatives, replacing and compiling.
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
    print(key, len(value))      # fruit 2 then colour 3

pairs = [(1, "a"), (2, "b")]
for number, letter in pairs:
    print(letter * number)      # a then bb why?
```

---

# Recap: Lists of Lists and Nested Dictionaries

A list **inside** a list, a dictionary **inside** a dictionary. Use **two** lookups, read from left to right:

```python
# a list of lists: look up by POSITION
table = [["Denmark", "Copenhagen"], ["Norway", "Oslo"]]
print(table[1])                            # ['Norway', 'Oslo'] the whole inner list
print(table[1][1])                         # Oslo row 1, then item 1

# a dictionary of dictionaries: look up by NAME
countries = {
    "Denmark": {"capital": "Copenhagen", "population": 6.0},
    "Norway": {"capital": "Oslo", "population": 5.6},
}
print(countries["Norway"])                 # {'capital': 'Oslo','population': 5.6}
print(countries["Norway"]["capital"])      # Oslo
```

Today: the **list of lists** is our table, and a CSV file gives us exactly that.

<!--
2 minutes, recap only: same example as the last slide of Monday's block B.
Stress the two steps: the first lookup gives you the inner list or inner dictionary, the second lookup goes inside it.
Leads straight into "Tables: Rows and Columns" in block A.
-->

---

<!-- _color: green -->
# Block A: Tables and Nested Loops <!--fit-->

---

# Tables: Rows and Columns

A spreadsheet is a **table** of rows (→) and columns (↓). In Python: a **list of lists**, as on Monday. Each inner list is one row.

```python
table = [
    [1, 2, 3],
    [4, 5, 6],
]

print(table[0])        # [1, 2, 3] the first row
print(table[1][2])     # 6         row 1, column 2
print(len(table))      # 2         number of rows
print(len(table[0]))   # 3         number of columns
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
    print(total)              # 6 then 15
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

![bg contain](../../../images/transpose_nested_loop.gif)

<!--
Animation of the transpose code from the previous slide: 25 steps, about 36 seconds, then it loops.
Follow the red marker in the code, and the colours: each column of table becomes one row of flipped.
The GIF plays in the HTML export and in the VS Code preview. The PDF export only shows the first frame.
Rebuild or change the timing: images/transpose_nested_loop.py (needs Pillow).
-->

---

# Your Turn: Nested Loops Practice

Open **`2026_w03_wed_nested_loops_exercise.ipynb`** and work in groups. About **15 minutes**; parts 4-5 is optional, comeback later today to practice...

1. **Seat map:** a loop over rows, a loop over seats
2. **Best score per student:** where does `best = 0` belong?
3. **Average per exam:** go **down** the columns
4. **Find the bug:** the totals keep growing
5. **Challenge:** pairs of students with the same score

Compare your output with the expected result shown in each cell.

<!--
15 minutes (the break is at 10:10: cut part 5 if the class is slow). Solutions for the TAs: 2026_w03_wed_nested_loops_exercise_solutions.ipynb (do not share it before the end).
Walk round during parts 2 and 4: the most common mistake is a total or a best score that is reset in the wrong place.
After 15 minutes show part 4 on the screen and ask: "where does total = 0 belong, and why?"
-->

---
<style scoped>
table,pre {
  font-size: 25px;
}
</style>
# Nested Loops in the Real World

Any time data has **two directions**, or you compare **everything with everything**:

| Where | Outer loop | Inner loop |
| ----- | ---------- | ---------- |
| Spreadsheet or CSV file | each row | each cell in the row |
| Photo filter | each row of pixels | each pixel in the row |
| Game board (chess, Minesweeper) | each row | each square |
| Weekly timetable | each day | each hour |
| Finding duplicates or pairs | each item | every other item |

```python
students = ["Ana", "Bo", "Cai"]
for i in range(len(students)):
    for j in range(i + 1, len(students)):     # only the students after i
        print(students[i], "+", students[j])  # Ana + Bo, Ana + Cai, Bo + Cai
```

<!--
2 minutes. Point: nested loops are not a maths trick, they are how you walk through anything shaped like a table.
The CSV row is the bridge to Block B: after the break we do exactly "each row, each cell" on a real file.
Pairs example: ask "why i + 1?" Answer: so we skip Ana + Ana and do not get Bo + Ana as well as Ana + Bo.
Photo: a 12 megapixel photo is 3000 x 4000, so the inner line runs 12 million times. Links to "many rounds" on the next slide.
-->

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
![bg](../../../images/bugs-2.png)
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

<style scoped>
pre {
  font-size: 20px;
}
</style>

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

# Your Turn: CSV Exercise
https://github.com/spikol/ppds2026_public/tree/main/weeks/week03

Put **`2026_w03_wed_csv_exercise.py`** and **`cities_exercise.csv`** in the **same folder**, and open that folder in VS Code. About **15 minutes**: finish it in the worksheet time if you are not done.

1. **Read:** `read_rows()` skips the comment and the empty row, keeps the header
2. **Convert:** a list of tuples `(city, region, population)`, with `int()`
3. **Filter and add up:** the total of the region `"South"`, and the biggest city
4. **Write:** the cities above 100 to `big_cities.csv`
5. **Break it:** a wrong file name, then read the error

Open the CSV file in VS Code first: what do you see before the data starts?

<!--
15 minutes, pairs (the break is at 10:55; what is not finished continues in the worksheet slot). Solutions for the TAs: 2026_w03_wed_csv_exercise_solutions.py (do not share before the end).
The student file stops with an IndexError at part 2 until part 1 works: that is expected, tell them to read the error.
Common mistakes: forgetting rows[1:] (ValueError on 'population'), comparing the population with a string, and writing with mode "a" so the file grows on every run.
-->

---
<style scoped>
table {
  font-size: 25px;
}
</style>

# File Errors and What They Mean

| Error | Usually means | Fix |
| --- | --- | --- |
| `FileNotFoundError` | wrong name, or the file is in another folder | put the file next to your script; **File → Open Folder** in VS Code |
| `IndexError: list index out of range` | `row[4]` but the row has 3 values (empty row?) | skip empty rows; check `len(row)` |
| `ValueError: could not convert string to float: 'Rate'` | you converted the **header** row | skip the header row |
| `KeyError` | the key is not in the dictionary | check with `in` |

Check where Python is looking: `import os; print(os.getcwd())`.

---

![bg](../../../images/coffee_pause_01.png)
<!-- _color: white -->
# Break <!--fit-->

---

# Regular Expressions: REGX<!--fit-->

---

# Why Regular Expressions?

<style scoped>
table { font-size: 24px; }
</style>

A **pattern** that describes text. You write the *shape* of what you want, not every possible value.

| Real-world job | Example pattern |
| --- | --- |
| **Validate** a form field: postcode, phone, plate | `^\d{4}$` (a Danish postcode) |
| **Pull out** dates, prices, IDs from messy text | `\d{1,2}/\d{1,2}/\d{4}` |
| **Search logs** for errors | `ERROR.*timeout` |
| **Clean data** before analysis | `\s+` (any run of spaces, tabs) |
| **Rename or reformat** hundreds of files | `(\d{4})(\d{2})(\d{2})` |
| **Find and replace** in VS Code (Ctrl+F, `.*` button) | `\bcolou?r\b` |
| **Text mining**: hashtags, mentions, words | `#\w+` |
| **Biology**: DNA motifs | `GA[AT]TC` |

<!--
2 minutes. Ask: "Which of these have you done by hand in Excel or Word?" Then show the idea once, live:
open any file in VS Code, Ctrl+F, click the .* button, type \d+ and watch every number light up.
Regex is a tiny language that Python, VS Code, grep, SQL and most editors share.
-->

---

# What Is a Regular Expression?

Python's `re` module compares a **pattern** with a **text**:

```python
import re

text = "Room 42 and room 7"

print(re.findall(r"\d+", text))          # ['42', '7']     all matches
print(re.search(r"\d+", text).group())   # 42              the first match
print(re.search(r"cat", text))           # None            no match
```

- `\d` is a digit, `+` means "one or more", so `\d+` is "a whole number"
- Most characters just match themselves: `cat` finds `cat`
- Always write the pattern as a **raw string**: `r"..."`. Without the `r`, Python reads `\b` as a backspace before `re` sees it

<!--
3 minutes. Live-code this slide in a notebook or .py file. Point at the shape of the pattern, not the syntax yet.
Raw strings: show print("a\tb") against print(r"a\tb") if someone asks why.
-->

---

# The Four Functions

| Function | Gives you |
| --- | --- |
| `re.findall(p, text)` | **all** matches, a **list of strings** |
| `re.search(p, text)` | the **first** match (a Match object), or `None` |
| `re.match(p, text)` | a match **only at the start**, or `None` |
| `re.sub(p, new, text)` | the text with every match **replaced** |

```python
text = "Room 42 and room 7"
print(re.match(r"Room", text).group())    # Room       the text starts with Room
print(re.match(r"\d+", text))             # None       it does not start with a digit
print(re.sub(r"\d+", "#", text))          # Room # and room #
```

`.group()` on `None` is an error: check the result first. `findall` gives **strings**, not numbers: `'42'`, not `42`.

<!--
2 minutes. The two classic traps for the quiz and exam: match only looks at the START; findall returns strings.
-->

---
<style scoped>
pre, {
font-size: 23px;
}
</style>

# Describing Characters

| Pattern | Matches |
| --- | --- |
| `.` | any one character |
| `\.` | a real dot: a backslash **escapes** a special character |
| `\d` | a digit |
| `\w` | a word character: letters (also æ ø å), digits, `_` |
| `\s` | whitespace: space, tab, newline |
| `\D` `\W` `\S` | the opposite |

```python
print(re.findall(r"c.t", "cat cot cut c t ct"))   # ['cat', 'cot', 'cut', 'c t']
print(re.findall(r"\w+", "Hi, it's 2026!"))        # ['Hi', 'it', 's', '2026']
print(re.findall(r"\.", "a.b.c"))                  # ['.', '.']
```

Look at the second line: `\w` does not match `,` or `'` or `!`, so the apostrophe splits `it's`.

<!--
3 minutes. Run the examples. Ask "what would r'.' return for 'a.b'?" -> ['a', '.', 'b']: the dot matches ANY character, including a dot.
-->

---

# Sets and Ranges

| Pattern | Matches |
| --- | --- |
| `[cms]` | **one** character from the set |
| `[a-z]` `[A-Z]` `[0-9]` | one character from a range |
| `[^aeiou]` | one character **not** in the set |

```python
print(re.findall(r"[aeiou]", "regular expressions"))
# ['e', 'u', 'a', 'e', 'e', 'i', 'o']
print(re.findall(r"[A-Z][a-z]+", "Copenhagen and Aarhus, not sweden"))
# ['Copenhagen', 'Aarhus']          a capital letter, then one or more small letters
print(re.findall(r"[^aeiou ]", "hello world"))
# ['h', 'l', 'l', 'w', 'r', 'l', 'd']
```

`^` means "not" **inside** `[ ]`, and "start of the text" outside (next slides). `[a-z]` does not include æ ø å, but `\w` does.

<!--
3 minutes. One set matches ONE character: [cms]at is c-a-t, m-a-t or s-a-t. Quantifiers (next slide) make it match several.
-->

---
<style scoped>
pre, {
font-size: 23px;
}
</style>

# How Many? Quantifiers

| Quantifier | Meaning |
| --- | --- |
| `+` | one or more |
| `*` | zero or more |
| `?` | zero or one (optional) |
| `{3}` | exactly 3 |
| `{2,4}` | 2 to 4 |

```python
print(re.findall(r"\d{3}", "010-87654321"))        # ['010', '876', '543']
print(re.findall(r"\d{2,4}", "1 22 333 44444"))    # ['22', '333', '4444']
print(re.findall(r"colou?r", "color colour colr")) # ['color', 'colour']
print(re.findall(r"\d+\.\d+", "pi is 3.14, 42"))   # ['3.14']
```

A quantifier applies to the **one thing before it**: `colou?r` makes only the `u` optional. `\d{3}` takes three digits at a time from the left, so the last `21` is left over.

<!--
3 minutes. Build \d+\.\d+ on the board: digits, a real dot, digits. It is the rate pattern from the hand-in data.
-->

---

# Start and End: `^` and `$`

`^` is the **start** of the text and `$` is the **end**. Together they say "the **whole** text must fit":

```python
print(re.search(r"\d{8}", "12345678!"))       # a match: 8 digits ARE in there
print(re.search(r"^\d{8}$", "12345678!"))     # None: the text is not ONLY 8 digits
print(re.search(r"^\d{8}$", "12345678"))      # a match
```

This is how you **validate**: is this a phone number, or does it just *contain* one?

| Pattern | Means |
| --- | --- |
| `^\d{4}$` | exactly 4 digits, nothing else (a postcode) |
| `^[A-Z]` | starts with a capital letter |
| `\.dk$` | ends with `.dk` |

<!--
2 minutes. Without ^ and $ a pattern matches ANYWHERE in the text. That is the most common reason a validator accepts bad input.
-->

---

# Your Turn: What Does It Find?

**Predict** the output first, on paper. Then run it.

```python
import re

print(re.findall(r"\d+", "a1b22c333"))
print(re.findall(r"[A-Z]\w*", "Anna and bo and Cleo"))
print(re.search(r"^\d{4}$", "2100 Copenhagen"))
print(re.match(r"\d+", "room 42"))
print(re.sub(r"\s+", " ", "too    many   spaces"))
```

Then **write** a pattern (use `findall`) that finds all **e-mail addresses** in
`"mail ann@ku.dk or bo@diku.dk"`.

---

# Your Turn: Answers

```python
print(re.findall(r"\d+", "a1b22c333"))                 # ['1', '22', '333']       strings
print(re.findall(r"[A-Z]\w*", "Anna and bo and Cleo")) # ['Anna', 'Cleo']
print(re.search(r"^\d{4}$", "2100 Copenhagen"))        # None                     $ needs the end
print(re.match(r"\d+", "room 42"))                     # None                     match = start only
print(re.sub(r"\s+", " ", "too    many   spaces"))    # too many spaces

print(re.findall(r"[a-z]+@[a-z]+\.[a-z]+", "mail ann@ku.dk or bo@diku.dk"))
# ['ann@ku.dk', 'bo@diku.dk']
```

Test a pattern with text that **should** match and text that **should not**.

---

# This Afternoon: The Harder Part

At **13:15** the RegX workshop builds on today's basics. We will practise:

- **Groups** `( )`: pull out *parts* of a match (year, month, day), and what `findall` returns then
- **Alternatives** `|` and word boundaries `\b`: `(sunny|rainy)`, `\bloss`
- **Greedy or lazy:** `<.*>` or `<.*?>`
- **Replacing** with `re.sub` and `\1`, and `re.compile`
- **Real data:** the Hand-in 3 rows, and a training log

The first part of Regex is on the **exam** and in the **week 3 quiz** Additional Regex at 13:15 for those interested (excluded from exam). 

<!--
1 minute. Remind them to bring a laptop with VS Code and the course folder: they will open a Jupyter notebook.
-->

---

# Recap: Block B

1. **CSV:** `csv.reader` → a list of lists of strings
2. **`continue`** skips comment and empty rows
3. **Convert** (`float`, `int`) before you compare or add
4. **`encoding="utf-8-sig"`** for Excel CSV files
5. **Errors:** `FileNotFoundError`, `IndexError`, `ValueError`: what they mean
6. **Regex basics:** `findall`, `search`, `match`, `sub`, `\d \w \s`, sets, quantifiers, `^ $`

---

# Worksheet
https://github.com/spikol/ppds2026_public/tree/main/weeks/week03

**11:30 until 12:00, with the TAs**

- **Core: Exercises 1, 3, 4 and 5** (3 and 4 are the hand-in patterns). Then Exercise 2 and the Challenge if you have time
- Keep your CSV files **in the same folder** as your scripts, and open that folder in VS Code
- **Hand-in 3 is due Monday 7 Dec at 18:00:** if you finish early, work on Steps B and C
- **13:15: optional RegX workshop** (extra regex for those interested)

---

# Hand-in 3: Where Are You?

| Step | What | Needs |
| --- | --- | --- |
| **A** | Part 1: `sentence_parts` dictionary and `generate_sentence()` | dictionaries (Monday) |
| **B** | Part 2: `read_csv_to_list()` | **the `csv` module** (today), `continue` (week 2) |
| **C** | Part 2: `get_data()`, `calculate_deaths()`, the main loop | loops, `if`, tuples (earlier) |

Plus the weekly **quiz** (tuples, dictionaries, list comprehensions, CSV, nested loops, regex).

---

![bg](../../../images/moebius/robot_back.png)

