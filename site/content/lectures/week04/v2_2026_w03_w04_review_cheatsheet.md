---
title: PPDS B2 Review Cheat Sheet, Weeks 3-4
description: Weeks 3-4 reference - notebooks, nested lists and loops, comprehensions, tuples, dictionaries, CSV, encoding, regex, helper functions, NumPy, statistics, Matplotlib, Unix
paginate: true
marp: true
html: true
---
<style>
section { font-size: 22px; }
table { font-size: 18px; }
code { font-size: 0.95em; }
h1 { font-size: 36px; }
</style>

<!-- _color: orange -->
![bg](../../images/aworkers.png)
# PPDS Review: Cheat Sheet
## Weeks 3-4: the tools for Hand-ins 3 and 4

**Week 3:** Notebooks · Nested lists and loops · Comprehensions · Tuples · Dictionaries · CSV · Encoding · Regex
**Week 4:** Helper functions · NumPy · Masks · Statistics · Matplotlib · Unix

*Continues `lectures/week03/2026_w03_review_cheatsheet.md` (weeks 1-3).*

---

# Contents

| Week 3 | Week 4 |
| --- | --- |
| Notebooks and where code runs | Helper functions, `main()`, decoding |
| Lists of lists, comprehensions | NumPy arrays: create, shape, reshape |
| Tuples and dictionaries (nested) | Indexing, slices, views and copies |
| Nested loops and transpose | Masks: filtering |
| CSV: read, skip, convert, write | `genfromtxt`, `NaN`, statistics, `axis` |
| Encoding and file errors | The growth formula pattern (Hand-in 4) |
| | NumPy reference tables: every method, Monday or Wednesday |
| Regex: `re` functions and patterns | Matplotlib: lines, subplots, `subplots` |
| Regex: groups, `\|`, `re.sub` | Bands, scatter, colour by mask |
| | Unix: files, redirection, pipes, `grep` |
| | Which tool when? Common errors |

---

<!-- _color: orange -->
# Week 3 <!--fit-->

---
<style scoped>
table { font-size: 16px; }
</style>

# Notebooks and Where Code Runs

| | `.py` file | Notebook `.ipynb` | REPL `>>>` |
| --- | --- | --- | --- |
| **Runs** | the whole file, top to bottom | one cell at a time | one line at a time |
| **Shows a value** | only with `print()` | `print()`, or the **last line** of a cell | just type it |
| **Variables** | start fresh every run | stay until you restart the kernel | stay until you close it |
| **`open("data.csv")` looks in** | the folder open in VS Code | the notebook's own folder | the terminal's folder |
| **Use it for** | **hand-ins** (CodeGrade) | exploring, notes | a quick test |

- Notebook: **Shift+Enter** runs a cell. Choose the **kernel** (the Miniconda Python). *Run top to bottom* when in doubt.
- Cell types: **code** and **Markdown** (`# Heading`, `**bold**`, `*italic*`, `` `code` ``, `- bullet`, `1. item`).
- `import os; print(os.getcwd())` shows where Python is looking for files.

---

# Lists of Lists (Tables) and Comprehensions

```python
table = [["Alice", "Math", 78], ["Bob", "Math", 64], ["Cleo", "Python", 91]]

print(table[2][0])          # Cleo      row first, then column
print(table[1][-1])         # 64
table[1][2] = 70            # change one cell
table.append(["Dan", "Math", 55])        # add a row
```

| Comprehension | Same as |
| --- | --- |
| `[x * 2 for x in nums]` | loop + `append(x * 2)` |
| `[x for x in nums if x > 0]` | loop + `if` + `append(x)` |
| `[row[2] for row in table]` | one **column** as a list |
| `[row for row in table if row[1] == "Math"]` | filter the rows |

Index **one level at a time, from left to right**: `table[2]` is a row, `table[2][0]` is a cell.

---
<style scoped>
pre, table {
font-size: 16px;
}
</style>

# Tuples and Dictionaries (and Nested Ones)

```python
year, race, gender = (2020, "White", "Male")      # unpack a tuple
def min_max(nums):
    return min(nums), max(nums)                    # returns ONE tuple
low, high = min_max([4, 9, 2])                     # 2 9

zodiac = {"2020": "rat", "2021": "ox"}
zodiac["2022"] = "tiger"                           # add
print(zodiac.get("2030", "unknown"))               # safe look up
for key, value in zodiac.items():                  # both in each round
    print(key, value)

reverse = {}
for key, value in zodiac.items():
    reverse[value] = key                           # swap keys and values
```

| Type | Written | Changeable | Access by | Use |
| --- | --- | --- | --- | --- |
| list | `[1, 2]` | yes | position | a sequence of things |
| tuple | `(1, 2)` | no | position | one fixed record |
| dict | `{"a": 1}` | yes | key | look up by name |

Nested: `d["verbs"][0]` (a dictionary of lists), `countries["Norway"]["capital"]` (a dictionary of dictionaries).

---
<style scoped>
pre, table {
font-size: 16px;
}
</style>

# Nested Loops and Transpose

![w:800](v2_img/s1_table_walk.png)

```python
for r in range(len(table)):              # outer: rows
    for c in range(len(table[0])):       # inner: columns
        print(r, c, table[r][c])         # 2 x 3 = 6 rounds

flipped = []                             # transpose
for c in range(len(table[0])):
    new_row = []
    for r in range(len(table)):
        new_row.append(table[r][c])
    flipped.append(new_row)
```

The inner loop runs **completely** for each outer step. Use `len(table[0])` for the **columns**: `len(table)` for both only works on a square table.

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# CSV: Read, Skip, Convert, Write

```python
import csv

def read_file(filename):
    """Return the rows as a list of lists, without comments and empty rows."""
    rows = []
    with open(filename, "r", encoding="utf-8-sig") as file:
        for row in csv.reader(file):
            if not row or row[0].strip().startswith("%"):
                continue                       # skip empty rows and comments
            rows.append(row)
    return rows

def write_file(filename, rows):
    with open(filename, "w", newline="", encoding="utf-8") as file:
        csv.writer(file).writerows(rows)
```

| Step | Remember |
| --- | --- |
| `csv.reader` gives a **list of strings** | `int(row[2])`, `float(row[1])` before you add |
| header row | skip it, or `ValueError: could not convert string to float: 'Rate'` |
| writing | `newline=""`, or Windows adds blank lines |
| add up a column | `total = 0`, loop, `total += int(row[c])`, use after the loop |

---

# Encoding and File Errors

| Symptom | Cause | Fix |
| --- | --- | --- |
| `'﻿year'` as the first header | a **BOM** (Excel) read as text | `encoding="utf-8-sig"` |
| `Ã¸` instead of `ø` | wrong encoding | `encoding="utf-8"` |
| `UnicodeDecodeError` | file not in the encoding you said | check the file; try `utf-8-sig` |
| works on Mac, not on Windows | default encoding differs | **always** pass `encoding=` |

| Error | Usually means | Fix |
| --- | --- | --- |
| `FileNotFoundError` | wrong name, or another folder | file next to the script; **File → Open Folder** |
| `IndexError: list index out of range` | `row[4]` but 3 values (empty row?) | skip empty rows; check `len(row)` |
| `ValueError: could not convert string to float` | the **header** row | skip the header |
| `KeyError` | key not in the dictionary | check with `in`, or `.get` |

---
<style scoped>
table { font-size: 16px; }
pre { font-size: 16px; }
</style>

# Regex: the `re` Module

```python
import re
text = "Room 42 and room 7"
print(re.findall(r"\d+", text))         # ['42', '7']          all matches (strings!)
print(re.search(r"\d+", text).group())  # 42                   the first match, or None
print(re.match(r"Room", text).group())  # Room                 only at the START
print(re.sub(r"\d+", "#", text))        # Room # and room #    replace every match
```

| Pattern | Matches | | Quantifier | Meaning |
| --- | --- | --- | --- | --- |
| `.` | any one character | | `+` | one or more |
| `\.` | a real dot | | `*` | zero or more |
| `\d` `\w` `\s` | digit, word character, whitespace | | `?` | zero or one |
| `\D` `\W` `\S` | the opposite | | `{3}` `{2,4}` | exactly 3, 2 to 4 |
| `[aeiou]` `[a-z]` `[^aeiou]` | one of a set, range, **not** in set | | `^` `$` | start, end of the text |

Always a **raw string** `r"..."`. A quantifier applies to the **one thing before it**. `findall` gives **strings**, not numbers. `.group()` on `None` is an error: check first.

---
<style scoped>
pre { font-size: 17px; }
table { font-size: 16px; }
</style>

# Regex: Groups, Alternatives, `re.sub`, `re.compile`

```python
m = re.search(r"(\d{4})-(\d{2})-(\d{2})", "Date: 2024-03-15")
print(m.group(0), m.group(1), m.groups())   # 2024-03-15  2024  ('2024', '03', '15')
print(re.findall(r"(\d{4})-(\d{2})", "2024-03 and 2025-12"))   # [('2024', '03'), ('2025', '12')]
print(re.findall(r"It is (sunny|windy)", "It is sunny. It is cold."))    # ['sunny']
print(re.sub(r"\s+", " ", "too    many   spaces"))           # too many spaces
print(re.sub(r"(\d{4})(\d{2})(\d{2})", r"\1-\2-\3", "photo_20240315.jpg"))    # photo_2024-03-15.jpg
pattern = re.compile(r"\d+\.\d+")           # compile once, use many times
print(pattern.findall("pi is 3.14, e is 2.72"))    # ['3.14', '2.72']
```

| Do | Because |
| --- | --- |
| `( )` to **capture** | `findall` with groups returns **only the groups** (tuples if several) |
| `\1 \2` in `re.sub` | refer to the groups |
| `\b` word boundary | `r"\bloss: "` does not match inside `val_loss: ` |
| `^...$` to **validate** | without them a pattern matches **anywhere** in the text |

In a CSV: `re.findall(r"[%!@#]", row[0])` is non-empty for comment rows.

---

<!-- _color: orange -->
# Week 4 <!--fit-->

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# Helper Functions, `main()` and Decoding

```python
def split_message(message):
    """Return a list of integers from a string such as "3 1 2"."""
    numbers = []
    for part in message.split():                   # split at spaces AND line breaks
        numbers.append(int(part))
    return numbers

def decode_message(numbers, table):
    letters = []
    for n in numbers:
        letters.append(table[n])                   # dictionary look up
    return "".join(letters).replace("\t", " ")     # glue, then tab -> space

def main():
    print(decode_message(split_message("8 9 0 8 9"), {0: "\t", 8: "h", 9: "i"}))   # hi hi

if __name__ == "__main__":      # runs only when the file is started directly
    main()
```

| Idea | Remember |
| --- | --- |
| one job per function | the **return value** is the baton; `print` throws it away |
| `main()` | the only place that knows the order |
| the guard | CodeGrade **imports** your file: without the guard the program runs during the import |
| encode = reverse | build `{word: number}` with a loop over `table.items()` |

---

# NumPy: Why, and Lists vs Arrays

![w:700](v2_img/s2_image_table.png)

```python
import numpy as np
numbers = [1, 2, 3];  a = np.array([1, 2, 3])
print(numbers * 2, numbers + numbers)      # [1, 2, 3, 1, 2, 3] twice: repeat and join
print(a * 2, a + a, a ** 2, a >= 2)        # [2 4 6] [2 4 6] [1 4 9] [False True True]
```

Operators work **element by element**: no loop. All items have the **same type**; `np.array([1, "a"])` makes everything text.

---
<style scoped>
table, pre { font-size: 16px; }
</style>

# Arrays: Create, Shape, Reshape

![w:1000](v2_img/s4_reshape.png)

```python
np.array([[1, 2, 3], [4, 5, 6]])      # a table (2D)
np.zeros(3), np.ones(3)               # [0. 0. 0.]  [1. 1. 1.]
np.arange(1, 10, 2)                   # [1 3 5 7 9]   like range(); the end is NOT included
b = np.arange(1, 13).reshape(3, 4)    # same numbers, new shape (3, 4)
b.shape, b.ndim, b.size, b.dtype      # (3, 4)  2  12  int64
b.reshape(2, -1).shape                # (2, 6)   -1: work it out
b.T.shape, b.ravel().shape            # (4, 3)  (12,)
b.astype(float)                       # a NEW array with another type
```

`reshape(5, 3)` of 12 numbers: `ValueError: cannot reshape array of size 12 into shape (5, 3)`. `shape` is an attribute (no brackets); `reshape` is a method.

---
<style scoped>
pre, table {
font-size: 16px;
}
</style>

# Indexing, Slices, Views and Copies

![w:800](v2_img/s2_indexing.png)

```python
a = np.array([10, 20, 30, 40, 50]);   a[0], a[-1], a[1:4], a[::2]    # 10 50 [20 30 40] [10 30 50]
t = np.arange(1, 13).reshape(3, 4);   t[1, 2], t[:, 0], t[-1], t[:2, :2]
```

| Rule | Example |
| --- | --- |
| **both** indexes in **one** bracket | `table[row, col]`, not `table[row][col]` |
| `:` means all | `table[:, 0]` = first **column** (`table[:][1]` is row 1!) |
| a **slice is a view** | `y = x[:2]; y[0] = 99` changes `x` too |
| `.copy()` makes a real copy | `z = x[:2].copy()` |
| a **mask** makes a copy | `y = x[x > 2]` leaves `x` alone |

---
<style scoped>
table, pre { font-size: 16px; }
</style>

# Masks: Filtering

![w:1000](v2_img/s4_mask.png)

```python
temps = np.array([[8, 9, 7, 6], [6, 7, 5, 4], [5, 4, 2, -1]])
warm = temps >= 8                       # a mask: True/False for every item
warm.sum()                              # 2      COUNT the True
temps[warm]                             # [8 9]  SELECT the True
temps[(temps > 4) & (temps < 8)]        # AND  (brackets!)     |  OR     ~  NOT
(temps < 0).any(axis=1)                 # [False False True]   any frost per row?
names[mask]                             # a mask of rows selects NAMES
temps[temps < 0] = 0                    # change values in place (use .copy() first to keep the original)
np.where(temps < 0, 0, temps)           # a NEW array
```

Use `&`, `|`, `~` (not `and`, `or`, `not`) and **brackets** round each comparison.

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# Reading Files with `np.genfromtxt`

```python
data = np.genfromtxt("out.csv", delimiter=",", dtype=str, encoding="utf-8")     # names + numbers
names = data[0, 1:];  nice = data[3, 1:].astype(int)                            # text, then numbers

data = np.genfromtxt("Land_and_Ocean_summary.txt", comments="%")               # all numbers
years, anomaly = data[:, 0], data[:, 1]
```

| Option | Meaning |
| --- | --- |
| `delimiter=","` | split at commas. **Default: any whitespace** |
| `comments="%"` | skip lines starting with `%` |
| `skip_header=1` | skip the first line |
| `usecols=(0, 1)` | read only these columns |
| `dtype=str` | read everything as **text** (names and numbers mixed), then `astype(...)` |
| `encoding="utf-8"` | Danish letters |

| `NaN` | Fix |
| --- | --- |
| `np.isnan(data).sum()` | count the missing values |
| `a.mean()` gives `nan` | `np.nanmean(a)`, or `a[~np.isnan(a)]` |
| forgot `astype` after `dtype=str` | `TypeError: ufunc 'divide' not supported for the input types` |

---

# Statistics, `axis` and `argmax`

![w:600](v2_img/s5_stats.png)

```python
x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
x.mean(), np.median(x), x.std(), np.percentile(x, 90)     # 5.0  4.5  2.0  7.6
t = np.array([[1, 2, 3], [4, 5, 6]])
t.sum(axis=0), t.sum(axis=1)                              # [5 7 9]  [ 6 15]
names[np.argmax(values)]                                  # argmax = the POSITION; look up the name
```

`axis=0` collapses the **rows** (one result per **column**). `axis=1` collapses the **columns** (one result per **row**). The **median** resists outliers; the mean does not.

---

# The Growth Pattern (Hand-in 4, Part 2)

```python
data = np.genfromtxt(filename, delimiter=",", dtype=str, encoding="utf-8")
years = data[0, 1:].astype(int)                 # header row
cities = data[1:, 0]                            # first column
population = data[1:, 1:].astype(float)         # numbers

def calculate_growth_rate(population, i):
    first, last = population[i, 0], population[i, -1]
    intervals = population.shape[1] - 1         # 12 year columns = 11 intervals
    return ((last / first) ** (1 / intervals) - 1) * 100

rates = [calculate_growth_rate(population, i) for i in range(len(cities))]
best, worst = np.argmax(rates), np.argmin(rates)
print(cities[best], cities[worst])
```

`intervals` = columns **minus 1**. `argmax` / `argmin` give the **position**; the name is `cities[position]`.

---
<style scoped>
section { font-size: 14px; }
table { font-size: 11px; }
</style>

# NumPy Reference 1: Make, Inspect, Read, Reshape

Examples use `t = np.array([[1, 2, 3], [4, 5, 6]])`. **Mon** = Monday (Hand-in 4), **Wed** = Wednesday.

| Write | Does | Example → result | Day |
| --- | --- | --- | --- |
| `np.array(list)` | an array from a list (or a list of lists) | `np.array([1, 2, 3])` → `[1 2 3]` | Mon |
| `np.zeros(n)`, `np.ones(n)` | `n` zeros / ones (floats) | `np.zeros(3)` → `[0. 0. 0.]` | Wed |
| `np.arange(start, stop, step)` | like `range()`: the end is **not** included | `np.arange(1, 10, 2)` → `[1 3 5 7 9]` | Wed |
| `a.copy()`, `np.copy(a)` | a real copy (a slice is a **view**) | `b = t[0].copy()` | Wed |
| `np.column_stack([a, b])` | 1D arrays side by side as columns | `np.column_stack([[1, 2], [3, 4]])` → `[[1 3] [2 4]]` | Wed |
| `a.shape` | the size of each dimension (**no brackets**) | `t.shape` → `(2, 3)`; `t.shape[1]` → `3` columns | Mon |
| `a.dtype` | the one type of **all** items | `int64`, `float64`, `<U2` (text) | Mon |
| `a.ndim`, `a.size` | number of dimensions, number of items | `t.ndim` → `2`, `t.size` → `6` | Wed |
| `a.astype(type)` | a **new** array of another type | `np.array(["1", "2"]).astype(int)` → `[1 2]` | Mon |
| `a.reshape(rows, cols)` | same items, new shape; `-1` = work it out | `np.arange(1, 13).reshape(3, -1).shape` → `(3, 4)` | Wed |
| `a.T` | swap rows and columns | `t.T.shape` → `(3, 2)` | Wed |
| `a.ravel()` | back to one dimension | `t.ravel()` → `[1 2 3 4 5 6]` | Wed |
| `np.genfromtxt(f, delimiter=",", dtype=str, encoding="utf-8")` | read a table of names **and** numbers as text | then `astype` the number part | Mon |
| `np.genfromtxt(f, comments="%")` | read a file of **only** numbers (floats, `nan` for gaps) | `(169, 9)` for the climate file | Wed |
| `np.savetxt(f, a, delimiter=",", fmt="%.3f")` | write an array to a text file | `fmt="%d"` for whole numbers | Wed |

---
<style scoped>
section { font-size: 14px; }
table { font-size: 12px; }
</style>

# NumPy Reference 2: Calculate, Find, Filter

Examples use `a = np.array([3, 9, 4])` and `t = np.array([[1, 2, 3], [4, 5, 6]])`.

| Write | Does | Example → result | Day |
| --- | --- | --- | --- |
| `+ - * / **`, `> <` | element by element, no loop | `a * 2` → `[ 6 18  8]` | Mon |
| `a.sum()`, `a.mean()`, `a.min()`, `a.max()` | one number for the whole array | `a.sum()` → `16`, `a.max()` → `9` | Mon |
| `a.round(2)`, `np.round(a, 2)` | round every item | `(a / 7).round(2)` → `[0.43 1.29 0.57]` | Mon |
| `np.argmax(a)`, `np.argmin(a)` | the **position** of the largest / smallest | `np.argmax(a)` → `1` (not `9`!) | Mon |
| `a.std()` | standard deviation: how spread out | `a.std().round(2)` → `2.62` | Wed |
| `np.median(a)`, `np.percentile(a, 90)` | middle value; where the top 10 % start | `np.median(a)` → `4.0` | Wed |
| `t.sum(axis=0)` | one answer per **column** (collapses the rows) | `[5 7 9]` | Wed |
| `t.sum(axis=1)` | one answer per **row** (collapses the columns) | `[ 6 15]`; also `mean`, `max`, ... | Wed |
| `np.argsort(a)` | the positions, from smallest to largest value | `[0 2 1]` | Wed |
| `a > 3` | a **mask**: one `True`/`False` per item | `[False  True  True]` | Wed |
| `mask.sum()`, `a[mask]` | **count** the `True`; **select** them | `2`; `a[a > 3]` → `[9 4]` | Wed |
| `&`, `\|`, `~` | and, or, not on masks: **brackets** round each test | `a[(a > 3) & (a < 9)]` → `[4]` | Wed |
| `mask.any()`, `mask.all()` | at least one / every item `True` | `True`, `False` | Wed |
| `np.where(mask, x, y)` | a **new** array: `x` where `True`, `y` where `False` | `np.where(a > 3, "big", "small")` | Wed |
| `np.isnan(a)` | a mask of the missing values (`nan == nan` is `False`!) | `np.isnan(n).sum()` counts them | Wed |
| `np.nanmean`, `np.nanmax`, `np.nanargmax` | the same, but skip `nan` | `n = [1, nan, 3]`: `n.mean()` → `nan`, `np.nanmean(n)` → `2.0` | Wed |

**Method or function?** `a.sum()` and `np.sum(a)` both work, and so do `mean`, `min`, `max`, `std`, `round`. But `np.median(a)`, `np.percentile(a, 90)`, `np.isnan(a)` and `np.where(...)` are **functions only**: `a.median()` gives `AttributeError: 'numpy.ndarray' object has no attribute 'median'`.

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# Matplotlib: One Plot

![h:300](v2_img/s3_basic_plot.png)

```python
import matplotlib.pyplot as plt
plt.plot(days, temps, marker="o", color="green", label="Copenhagen")    # x first, then y
plt.xlabel("Day"); plt.ylabel("Temperature (°C)"); plt.title("Copenhagen")
plt.grid(True, alpha=0.3); plt.legend()
plt.savefig("copenhagen.png", dpi=300, bbox_inches="tight")             # BEFORE show!
plt.show()
```

`show` ends the figure: a picture saved **after** it is **empty**. A **line** joins ordered values (years); `plt.scatter(x, y, s=10)` shows separate points.

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# Matplotlib: Several Plots

```python
plt.figure(figsize=(8, 6))
plt.subplot(2, 1, 1)                                   # 2 rows, 1 column, panel 1 (counts from 1)
plt.plot(years, a, color="green", marker="o"); plt.title("A")
plt.subplot(2, 1, 2)                                   # everything now goes into panel 2
plt.plot(years, b, color="red", marker="s"); plt.title("B")
plt.tight_layout(); plt.savefig("two.png"); plt.show()

fig, axs = plt.subplots(2, 2, figsize=(10, 8), sharey=True)    # panels as objects: axs[row, col]
axs[0, 1].plot(x, y); axs[0, 1].set_title("Top right")
for ax in axs.flat:                                    # visit every panel
    ax.set_xlabel("Year"); ax.grid(True, alpha=0.3)
fig.tight_layout(); fig.savefig("grid.png"); plt.show()
```

| `plt.` way | Object way |
| --- | --- |
| `plt.title`, `plt.xlabel` | `ax.set_title`, `ax.set_xlabel` |
| `plt.subplot(2, 1, 1)` | `axs[0, 0]` |
| `plt.savefig`, `plt.tight_layout` | `fig.savefig`, `fig.tight_layout` |

**Both are fine.** Hand-in 4 uses `plt.subplot`. `plt.title` after two `subplot` calls labels only the **last** panel.

---

# Matplotlib: Bands, Reference Lines, Colour by Mask

![w:520](v2_img/s6_band.png) ![w:620](v2_img/s6_scatter.png)

```python
plt.axhline(0, color="black", linewidth=1)                                  # a reference line
plt.fill_between(years, anomaly - uncertainty, anomaly + uncertainty, alpha=0.3)    # a band
warm = anomaly > 0                                                           # a mask from a condition
plt.scatter(years[warm], anomaly[warm], color="red", s=10)
plt.scatter(years[~warm], anomaly[~warm], color="blue", s=10)
```

`NaN` values in a line leave **gaps**. Draw the light line first, the important one on top. `alpha` makes a band see-through.

---

# The 2 x 2 Dashboard

![h:450](v2_img/s6_dashboard.png)

`fig, axs = plt.subplots(2, 2)` · `axs[0, 0]` top left · `axs[1, 1]` bottom right · `for ax in axs.flat:` decorates all four.

---
<style scoped>
table, pre { font-size: 15px; }
</style>

# Unix: Files, Redirection, Pipes, `grep`

| Command | Does | | Symbol | Does |
| --- | --- | --- | --- | --- |
| `pwd` | where am I? | | `<` | input **from** a file: `wc -w < intro.txt` |
| `ls`, `ls -l` | list files | | `>` | output **to** a file (**overwrites**) |
| `cd dir`, `cd ..`, `cd` | into, up, home | | `>>` | output to the **end** of a file |
| `mkdir`, `rmdir` | make, remove (empty) directory | | `\|` | output of one command **into** the next |
| `cp a b`, `mv a b` | copy; move or **rename** | | `.` `..` | here, the parent folder |
| `rm a` | delete (**no recycle bin**) | | `/x` vs `./x` | absolute vs relative path |

```bash
cat -n intro.txt              # with line numbers          head -n 2 f   tail -n 1 f
wc -w file                    # count words (-l lines, -c characters)
sort -n numbers.txt > sorted.txt                  # the output goes INTO the file
cat numbers.txt | sort -n | tail -n 1             # a pipeline: the largest number
grep -n 'to' quotes.txt | wc -l                   # search, then count the lines
grep -n -o 'to' quotes.txt | tee save.txt | wc -l # tee: save in the middle of a pipe
ssh user@server     scp -r user@server:/home/user/folder .      # remote shell, copy files
```

**Exam:** read a command and say what it does. `cat f | grep 'is' | wc -l` = the number of **lines** in `f` that contain `is`.

---
<style scoped>
table { font-size: 16px; }
</style>

# Which Tool When?

| I want to... | Use | Week |
| --- | --- | --- |
| look up by name | `dict`, `d.get(key, default)` | 3 |
| keep one fixed record | `tuple`, unpack it | 3 |
| walk a table | nested `for r ...: for c ...:` | 3 |
| read a text/CSV table (Python) | `csv.reader`, skip with `continue` | 3 |
| find a **pattern** in text | `re.findall`, `re.search`, `re.sub` | 3 |
| do arithmetic on many numbers | NumPy array, no loop | 4 |
| keep some of the numbers | a **mask**: `a[a > 3]` | 4 |
| read a numeric table | `np.genfromtxt(..., comments=, delimiter=, dtype=)` | 4 |
| "typical value" | `mean`; `median` if outliers; `nanmean` if `NaN` | 4 |
| see a trend | `plt.plot`; points: `plt.scatter` | 4 |
| several plots | `plt.subplot` or `plt.subplots` | 4 |
| a program from small steps | helper functions + `main()` | 4 |
| work on a server | `ssh`, `ls`, `cd`, pipes | 4 |

---
<style scoped>
table { font-size: 14px; }
</style>

# Common Errors, Weeks 3-4

| Error | Usually means | Example |
| --- | --- | --- |
| `IndexError` | position does not exist | `row[3]` on a 3-item row; both loops over `len(table)` on a non-square table |
| `ValueError: could not convert string to float` | header row, or text | `float("Rate")` |
| `ValueError: cannot reshape array of size 12 into shape (5, 3)` | sizes do not multiply to the total | `a.reshape(5, 3)` |
| `ValueError: The truth value of an array ... is ambiguous` | `and` / `or` on arrays, or missing brackets | `a > 4 & a < 8` |
| `TypeError: ufunc ... not supported for the input types` | still text: forgot `astype` | `data[3, 1:] / 2` |
| `ValueError: x and y must have same first dimension` | plot x and y have different lengths | `plt.plot(years, row[:-1])` |
| `ValueError: Some errors were detected` (genfromtxt) | comment or odd line not skipped | forgot `comments="%"` |
| `nan` printed | missing values | `np.mean(a)` with `NaN`: `np.nanmean` |
| empty PNG | `savefig` after `show` | move `savefig` before `show` |
| `AttributeError: 'NoneType' ...` | a function forgot `return` | `result = print(...)` |

**Read from the bottom:** the last line names the error, the line above it shows where.

---

# Good Practice, Weeks 3-4

| Do | Don't |
| --- | --- |
| Always pass `encoding=` when opening files | rely on the default encoding |
| Skip the header and comment rows in a loop | convert the header |
| **Return** from helper functions; print in `main` | print inside helpers |
| Use the exact function names of the task | rename `split_message` |
| `if __name__ == "__main__": main()` | call `main()` at the top level |
| Check the **shape** (`print(a.shape)`) when NumPy surprises you | guess |
| Check for `NaN` before you trust a mean | ignore missing values |
| Predict the output, then run it | run first and hope |
| `.copy()` when you need a separate array | change a slice and be surprised |
| Brackets round each mask comparison | `a > 4 & a < 8` |
| `savefig` **before** `show` | save after showing |
| Test each function on its own | write everything, then debug it all at once |

---

![bg](../../images/moebius/robot_back.png)
