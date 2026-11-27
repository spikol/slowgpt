---
title: PPDS B2 W5 M
description: Week 05 Monday - NumPy masks, bar charts, intro to Pandas (2026 short version)
paginate: true
marp: true
html: true
---
<!-- _color: dark blue -->
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 5: Monday
## Masks, Bar Charts & Pandas

14 Dec 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 13:00 | Hand-in 4 due today, Hand-in 5 released, recap |
| 13:15 | **Block A:** NumPy masks, reading with comments, bar charts |
| 14:00 | *Break* |
| 14:10 | **Block B:** Pandas: DataFrames, selecting, filtering, sorting |
| 14:55 | *Break* |
| 15:05 | Worksheet with the TAs |

<!--
TIMING: 160 min net. 13:00-13:15 opening (15), 13:15-14:00 block A (45), 14:10-14:55 block B (45), 15:05-16:00 worksheet (55).
Not taught today (not needed for Hand-in 5): Series accessors (.str, categorical), .iloc in depth, np.nan handling, histograms and scatter plots (optional, in the worksheet extension).
-->

---

# Hand-in 4 is Due Today at 18:00

- Submit `handin4.py` and `handin4_project.py` in **CodeGrade** (more than 80% to pass, 50% by the deadline)
- **Hand-in 5 is released today at 18:00. It is due Monday 4 January 2027, 18:00**: you have the Christmas holidays, and the Hackathon starts on 4 January too

| Step | What | When |
| --- | --- | --- |
| **A** | Part 1: read the CSV with NumPy, filter with a mask, bar chart | after today |
| **B** | Part 2: load with Pandas, filter, sort, 5-year intervals | after Wednesday |
| **C** | Part 2: the bar chart from DataFrames, `main()` | after Wednesday |

Plus the weekly **quiz**. **Start before the holidays.**

---

# Recap: Predict the Output

```python
import numpy as np

a = np.array([[1, 2, 3],
              [4, 5, 6]])
print(a[:, 1])
print(a[1, -1])
print(a.mean(axis=1))
print(np.argmax(a[0]))
```

---

# Recap: Answers

```python
import numpy as np

a = np.array([[1, 2, 3],
              [4, 5, 6]])
print(a[:, 1])             # [2 5]       column 1
print(a[1, -1])            # 6           row 1, last column
print(a.mean(axis=1))      # [2. 5.]     one mean per row
print(np.argmax(a[0]))     # 2           the position of the largest in row 0
```

---

<!-- _color: dark blue -->
# Block A: Masks and Bar Charts <!--fit-->

---

# Our Data File

Made-up rates for two cities:

```python
rows = ["city,year,rate",
        "Odense,2010,12.5", "Aalborg,2010,10.1",
        "Odense,2011,11.8", "Aalborg,2011,9.7",
        "Odense,2012,10.9", "Aalborg,2012,9.9",
        "Odense,2013,9.8",  "Aalborg,2013,9.1"]

with open("rates.csv", "w", encoding="utf-8") as file:
    file.write("\n".join(rows) + "\n")
```

We will read it with **NumPy** in Block A and with **Pandas** in Block B.

---

# Boolean Masks

A comparison on an array gives an array of `True` / `False`: a **mask**. Use it to **select** values:

```python
import numpy as np

a = np.array([1, 5, 2, 8, 3])

mask = a > 2
print(mask)           # [False  True False  True  True]
print(a[mask])        # [5 8 3]
print(a[a > 2])       # [5 8 3]       the usual short form
print(a[(a > 2) & (a < 8)])    # [5 3]    combine with &, each part in ( )
```

Use `&` for "and", `|` for "or" and `~` for "not". **Not** `and` / `or`: they do not work on arrays.

---

# Masks on a Table: Select Rows

Mask on **one column**, then take **those rows**:

```python
import numpy as np

data = np.array([["Odense", "2010", "12.5"],
                 ["Aalborg", "2010", "10.1"],
                 ["Odense", "2011", "11.8"]])

mask = data[:, 0] == "Odense"     # compare the whole first column
print(mask)                       # [ True False  True]
print(data[mask])                 # the two Odense rows
print(data[mask][:, 1:])          # ... and only columns 1 and 2
```

`data[:, 0] == "Odense"` asks of **every row**: is column 0 equal to "Odense"?

---

# Reading with `genfromtxt`

```python
import numpy as np

data = np.genfromtxt("rates.csv", delimiter=",", dtype=str,
                     skip_header=1, encoding="utf-8-sig")

print(data.shape)       # (8, 3)
print(data[0])          # ['Odense' '2010' '12.5']
```

- `delimiter=","`: the values are separated by commas
- `dtype=str`: everything is read as **text**; convert numbers with `astype(float)`
- `skip_header=1`: skip the `city,year,rate` line
- `encoding="utf-8-sig"`: handles the invisible mark that Excel adds

---

# Files with Comment Lines

Some files have lines starting with `%` (or `#`). `comments="%"` makes NumPy **ignore** them. **Hand-in 5's file** has its *header* line written as a comment, so it is skipped too:

```python
import numpy as np

with open("commented.csv", "w", encoding="utf-8") as file:
    file.write("% city,year,rate\nOdense,2010,12.5\nAalborg,2010,10.1\n")

data = np.genfromtxt("commented.csv", delimiter=",", dtype=str,
                     comments="%", encoding="utf-8-sig")
print(data.shape)       # (2, 3)
print(data[0])          # ['Odense' '2010' '12.5']
```

No `skip_header` here: the header was already a comment.

---

# Code-Along: Read, Filter, Convert

```python
import numpy as np

data = np.genfromtxt("rates.csv", delimiter=",", dtype=str,
                     skip_header=1, encoding="utf-8-sig")

odense = data[data[:, 0] == "Odense"]      # only the Odense rows
years = odense[:, 1].astype(int)
rates = odense[:, 2].astype(float)

print(years)      # [2010 2011 2012 2013]
print(rates)      # [12.5 11.8 10.9  9.8]
```

Pattern: **mask the rows** → **pick the columns** → **convert** with `astype`.

---

# Bar Charts: `plt.bar`

```python
import matplotlib.pyplot as plt

years = [2010, 2011, 2012, 2013]
rates = [12.5, 11.8, 10.9, 9.8]

plt.bar(years, rates, color="red", label="Odense")
plt.xlabel("Year")
plt.ylabel("Rate per 1,000")
plt.title("Odense")
plt.legend()
plt.show()
```

`plt.bar(x, heights)` draws one bar for each value. You can add `width=` and `alpha=` (transparency).

---

# Side-by-Side Bars

Put the two groups **next to each other**: shift one half a bar-width left, the other half a bar-width right.

```python
import numpy as np
import matplotlib.pyplot as plt

years = [2010, 2011, 2012, 2013]
odense = [12.5, 11.8, 10.9, 9.8]
aalborg = [10.1, 9.7, 9.9, 9.1]

positions = np.arange(len(years))        # 0, 1, 2, 3
width = 0.35

plt.figure(figsize=(8, 5))
plt.bar(positions - width / 2, odense, width, color="red", label="Odense")
plt.bar(positions + width / 2, aalborg, width, color="blue", label="Aalborg")
plt.xticks(positions, years, rotation=45)       # put the YEARS under the bars
plt.xlabel("Year")
plt.ylabel("Rate per 1,000")
plt.title("Odense and Aalborg")
plt.legend()
plt.tight_layout()
plt.savefig("rates.png")
plt.show()
```

---

# Recap: Block A

1. A **mask** `a > 2` selects values; `data[:, 0] == "x"` selects **rows**
2. Combine masks with `&` and `|`, each part in parentheses
3. `genfromtxt(..., delimiter=",", dtype=str, skip_header=1, comments="%", encoding="utf-8-sig")`
4. `plt.bar(positions ± width/2, values, width)` for side-by-side bars
5. `plt.xticks(positions, labels, rotation=45)`

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: green -->
# Block B: Pandas <!--fit-->

---

# What is Pandas?

**Pandas** works with **tables with labels**: columns have **names**, rows have an **index**.

- A **DataFrame** is a whole table
- A **Series** is **one column** of it
- Reads CSV and Excel directly, and cleans and summarises data in a few lines
- Built on NumPy: a column is a NumPy array underneath

```python
import pandas as pd       # the standard short name
```

---

# Making a DataFrame

```python
import pandas as pd

df = pd.DataFrame({
    "city": ["Odense", "Aalborg", "Odense"],
    "year": [2010, 2010, 2011],
    "rate": [12.5, 10.1, 11.8],
})
print(df)
```

```
      city  year  rate
0   Odense  2010  12.5
1  Aalborg  2010  10.1
2   Odense  2011  11.8
```

A dictionary: **column name → list of values**.

---

# Reading a CSV: `read_csv`

```python
import pandas as pd

df = pd.read_csv("rates.csv", encoding="utf-8-sig")

print(df.head())          # the first 5 rows
print(df.shape)           # (8, 3)    rows, columns
print(list(df.columns))   # ['city', 'year', 'rate']
print(df.dtypes)          # the type of each column: Pandas converts numbers for you
print(df["rate"].describe())    # count, mean, min, max ...
```

Unlike NumPy's `dtype=str`, Pandas **detects the types**: `year` is an integer and `rate` a float. The header row is used for the column names.

---

# Selecting Columns

```python
import pandas as pd

df = pd.read_csv("rates.csv", encoding="utf-8-sig")

print(df["rate"].head(3))              # ONE column: a Series
print(df[["city", "rate"]].head(3))    # SEVERAL columns: a list of names in the [ ]
print(round(df["rate"].mean(), 2))     # 10.48
print(df["rate"].max(), df["year"].min())    # 12.5 2010
```

`df["rate"]` is one column. `df[["city", "rate"]]` (**double** brackets) is a smaller table.

---

# Filtering Rows

A condition on a column gives a **mask**, like NumPy. Put it in `df[ ... ]`:

```python
import pandas as pd

df = pd.read_csv("rates.csv", encoding="utf-8-sig")

odense = df[df["city"] == "Odense"]
print(odense)                                       # 4 rows

recent = df[(df["city"] == "Odense") & (df["year"] >= 2012)]
print(recent)                                       # 2 rows

print(df[df["year"].isin([2010, 2013])])            # rows where year is 2010 or 2013
```

`isin([...])` asks: "is the value one of these?". Use `&`, `|` with parentheses, like NumPy.

---

# Sorting

```python
import pandas as pd

df = pd.read_csv("rates.csv", encoding="utf-8-sig")

print(df.sort_values("rate").head(3))                       # smallest rate first
print(df.sort_values("rate", ascending=False).head(3))      # largest first

odense = df[df["city"] == "Odense"].sort_values("year")
print(odense["year"].tolist())      # [2010, 2011, 2012, 2013]
print(odense["rate"].tolist())      # [12.5, 11.8, 10.9, 9.8]
```

`sort_values` returns a **new** DataFrame (the original is unchanged). `.tolist()` turns a column into a plain list.

---

# From a DataFrame to a Plot

```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("rates.csv", encoding="utf-8-sig")
odense = df[df["city"] == "Odense"].sort_values("year")
aalborg = df[df["city"] == "Aalborg"].sort_values("year")

years = odense["year"].tolist()
plt.bar([p - 0.2 for p in range(len(years))], odense["rate"], width=0.4, label="Odense", alpha=0.7)
plt.bar([p + 0.2 for p in range(len(years))], aalborg["rate"], width=0.4, label="Aalborg", alpha=0.7)
plt.xticks(range(len(years)), years)
plt.legend()
plt.savefig("rates_pandas.png")
plt.show()
```

Pandas columns go straight into `plt.bar`. Positions are `p - width/2` and `p + width/2` again.

---

# NumPy or Pandas?

| | NumPy | Pandas |
| --- | --- | --- |
| Reads a CSV | `np.genfromtxt(..., dtype=str)` | `pd.read_csv(...)` |
| Types | one type for the whole array | **each column** has its own |
| Select a column | `data[:, 1]` | `df["rate"]` |
| Filter rows | `data[data[:, 0] == "x"]` | `df[df["city"] == "x"]` |
| Best for | numbers, calculations | tables with names, mixed data |

Both are on the exam: you should be able to **read** either one.

---

# Recap: Block B

1. `pd.read_csv(file, encoding="utf-8-sig")`
2. `head()`, `shape`, `columns`, `dtypes`, `describe()`
3. `df["col"]`, `df[["a", "b"]]`
4. Filter: `df[df["col"] == x]`, `&`, `|`, `isin([...])`
5. `sort_values("col")`, `.tolist()`

**Wednesday:** more Pandas (new columns, `groupby`, missing values), and the rest of Hand-in 5.

---

# Worksheet

**15:05 onwards, with the TAs**

- **Exercises 1-4 first**; the Challenge if you finish early
- Make a **plan for Hand-in 5** before the holidays
- Open your **Hand-in 5 files** and read the whole description once

---

![bg](../../images/moebius/robot_back.png)

