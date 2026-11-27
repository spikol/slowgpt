---
title: PPDS B2 W5 W
description: Week 05 Wednesday - more Pandas: cleaning, new columns, groupby, the Hand-in 5 pattern (2026 short version)
paginate: true
marp: true
html: true
---
<!-- _color: dark blue -->
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 5: Wednesday
## More Pandas: Cleaning, Grouping & Hand-in 5

16 Dec 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:00 | Recap, Hand-in 5 status |
| 09:15 | **Block A:** missing values, new columns, `groupby` |
| 10:00 | *Break* |
| 10:10 | **Block B:** the Hand-in 5 pattern: year intervals, `isin`, plotting |
| 10:55 | *Break* |
| 11:05 | Worksheet with the TAs (until 12:00) |
| 13:00 | **OOP workshop** (required for the exam material) |

<!--
TIMING: 160 min net. 09:00-09:15 opening (15), 09:15-10:00 block A (45), 10:10-10:55 block B (45), 11:05-12:00 worksheet (55).
Not taught (not needed for Hand-in 5): merge, concat, adding rows, NumPy image processing, Series accessors.
This is the last class before the winter holidays: mention the holiday plan on the last slide.
-->

---

# Recap from Monday: Predict the Output

```python
import pandas as pd

df = pd.DataFrame({"city": ["A", "B", "A", "B"],
                   "year": [2010, 2010, 2011, 2011],
                   "rate": [5.0, 7.0, 6.0, 8.0]})

print(df[df["city"] == "A"]["rate"].mean())
print(df[df["year"].isin([2011])].shape)
print(df.sort_values("rate", ascending=False).iloc[0]["city"])
```

---

# Recap: Answers

```python
import pandas as pd

df = pd.DataFrame({"city": ["A", "B", "A", "B"],
                   "year": [2010, 2010, 2011, 2011],
                   "rate": [5.0, 7.0, 6.0, 8.0]})

print(df[df["city"] == "A"]["rate"].mean())             # 5.5
print(df[df["year"].isin([2011])].shape)                # (2, 3)
print(df.sort_values("rate", ascending=False).iloc[0]["city"])    # B   (the row with rate 8.0)
```

`iloc[0]` is the first row **by position** (after sorting).

---

# Hand-in 5: Where Are You?

**Due Monday 4 January 2027, 18:00.** Use the holidays, but do not leave it all for the last days: the Hackathon starts that same day.

| Step | What | Needs |
| --- | --- | --- |
| **A** | Part 1: NumPy: read, mask, bar chart | Monday |
| **B** | Part 2: load, filter two cities, sort, 5-year intervals | **`isin`, `sort_values`, `head`** (Monday + today) |
| **C** | Part 2: the side-by-side bar chart and `main()` | Monday's bars + today |

---

<!-- _color: green -->
# Block A: Clean, Add, Group <!--fit-->

---

# Our Data

```python
import pandas as pd

with open("sales.csv", "w", encoding="utf-8") as file:
    file.write("region,product,year,units,price\n")
    file.write("North,Apples,2020,100,2.5\n")
    file.write("North,Pears,2020,80,3.0\n")
    file.write("South,Apples,2020,120,2.4\n")
    file.write("South,Pears,2020,,3.1\n")       # units are MISSING here
    file.write("North,Apples,2021,110,2.6\n")
    file.write("North,Pears,2021,90,3.2\n")
    file.write("South,Apples,2021,130,2.5\n")
    file.write("South,Pears,2021,70,3.3\n")

df = pd.read_csv("sales.csv")
print(df)
```

---

# Missing Values

An empty cell becomes **`NaN`** ("not a number"):

```python
import pandas as pd

df = pd.read_csv("sales.csv")

print(df["units"].isna().sum())          # 1       how many are missing
print(df[df["units"].isna()])            # the row(s) with a missing value

clean = df.dropna()                      # drop every row with a missing value
print(clean.shape)                       # (7, 5)

filled = df.fillna({"units": 0})         # or fill the gap with a value
print(filled["units"].tolist())          # [100.0, 80.0, 120.0, 0.0, 110.0, 90.0, 130.0, 70.0]
```

`dropna()` and `fillna()` give a **new** DataFrame. Which one is right depends on the question: **always say what you did**.

---

# New Columns

Assign to a new column name. The calculation runs on the **whole column** at once:

```python
import pandas as pd

df = pd.read_csv("sales.csv").dropna()

df["revenue"] = df["units"] * df["price"]
df["big"] = df["units"] >= 100

print(df[["product", "year", "revenue", "big"]].head(3))
print(round(df["revenue"].sum(), 1))
```

No loop needed: columns work like NumPy arrays.

---

# Counting and Unique Values

```python
import pandas as pd

df = pd.read_csv("sales.csv")

print(list(df["product"].unique()))     # ['Apples', 'Pears']
print(df["product"].nunique())           # 2
print(df["region"].value_counts())       # North 4, South 4
print(df["year"].min(), df["year"].max())    # 2020 2021
```

`value_counts()` counts how many times each value occurs: a quick look at a column.

---

# `groupby`: Split, Calculate, Combine

"For each product, what is the average ...?"

```python
import pandas as pd

df = pd.read_csv("sales.csv").dropna()

print(df.groupby("product")["units"].mean())
print(df.groupby("region")["units"].sum())
print(df.groupby(["region", "year"])["units"].sum())
```

```
product
Apples    115.0
Pears      80.0
Name: units, dtype: float64
```

Read it as: **group by** the column, **pick** a column, **calculate** (`mean`, `sum`, `max`, `count`...).

---

# Sorting and Summary

```python
import pandas as pd

df = pd.read_csv("sales.csv").dropna()

by_product = df.groupby("product")["units"].mean().sort_values(ascending=False)
print(by_product)                    # Apples 115.0, Pears 80.0
print(df["units"].describe())        # count, mean, std, min, quartiles, max
print(df.sort_values(["year", "units"], ascending=[True, False]).head(3))
```

You can sort by **several columns**, with a direction for each.

---

# Select with `.loc`

`df.loc[rows, columns]` picks rows (by mask or label) **and** columns (by name):

```python
import pandas as pd

df = pd.read_csv("sales.csv").dropna()

print(df.loc[df["year"] == 2021, ["product", "units"]])     # rows by condition, 2 columns
print(df.loc[0, "units"])                                   # row label 0, column "units"
```

Same as `df[df["year"] == 2021][["product", "units"]]`, in one step. `loc` uses **labels**; `iloc` uses **positions**.

---

# Recap: Block A

1. **Missing values:** `isna()`, `dropna()`, `fillna()`
2. **New columns:** `df["new"] = df["a"] * df["b"]`
3. `unique`, `nunique`, `value_counts`
4. **`groupby("col")["other"].mean()`**
5. `sort_values` on one or several columns, `.loc[rows, cols]`

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: green -->
# Block B: The Hand-in 5 Pattern <!--fit-->

---

# Pattern: Pick Every 5th Year

You have a table with a value **for every year**. You want **one row every 5 years**:

```python
import pandas as pd

rows = ["city,year,value"]
for year in range(2000, 2015):
    rows.append(f"Odense,{year},{round(20 - 0.5 * (year - 2000), 1)}")
    rows.append(f"Aalborg,{year},{round(15 + 0.3 * (year - 2000), 1)}")
with open("trend.csv", "w", encoding="utf-8") as file:
    file.write("\n".join(rows) + "\n")

df = pd.read_csv("trend.csv")
print(df.shape)       # (30, 3)
```

Step by step on the next slides. This is exactly the structure of Hand-in 5, Part 2 (with different data).

---

# Step 1: Filter and Sort One City

```python
import pandas as pd

df = pd.read_csv("trend.csv")

odense = df[df["city"] == "Odense"].sort_values("year")
aalborg = df[df["city"] == "Aalborg"].sort_values("year")

print(odense.head(3))
print(len(odense), len(aalborg))      # 15 15
```

Repeat for the second city. Sorting by year keeps the bars in order.

---

# Step 2: The List of Years

```python
import pandas as pd

df = pd.read_csv("trend.csv")
odense = df[df["city"] == "Odense"].sort_values("year")

start_year = odense["year"].min()
end_year = odense["year"].max()
print(start_year, end_year)                        # 2000 2014

years_to_keep = list(range(start_year, end_year + 1, 5))
print(years_to_keep)                               # [2000, 2005, 2010]
```

`range(start, stop, step)`: `stop` is **not** included, so `end_year + 1`.

Note: `min()` of a Pandas column is a number, so you can use it in `range`.

---

# Step 3: Keep Only Those Years

```python
import pandas as pd

df = pd.read_csv("trend.csv")
odense = df[df["city"] == "Odense"].sort_values("year")
years_to_keep = [2000, 2005, 2010]

odense_5 = odense[odense["year"].isin(years_to_keep)]
print(odense_5)
```

```
      city  year  value
0   Odense  2000   20.0
10  Odense  2005   17.5
20  Odense  2010   15.0
```

The **index numbers** (0, 10, 20) stay from the original table. That is fine.

---

# Step 4: Side-by-Side Bars from DataFrames

```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("trend.csv")
years = [2000, 2005, 2010]
odense = df[(df["city"] == "Odense") & df["year"].isin(years)].sort_values("year")
aalborg = df[(df["city"] == "Aalborg") & df["year"].isin(years)].sort_values("year")

positions = list(range(len(years)))
width = 0.4

plt.figure(figsize=(8, 5))
plt.bar([p - width / 2 for p in positions], odense["value"], width, alpha=0.7, color="red", label="Odense")
plt.bar([p + width / 2 for p in positions], aalborg["value"], width, alpha=0.7, color="blue", label="Aalborg")
plt.xticks(positions, years)
plt.xlabel("Year")
plt.ylabel("Value")
plt.title("Every 5 years")
plt.legend()
plt.savefig("trend.png")
plt.show()
```

---

# Structure: One Function per Job

```python
import pandas as pd


def load_data(file_path):
    """Return the CSV file as a DataFrame."""
    return pd.read_csv(file_path)


def every_5_years(data, city):
    """Return the rows of one city for every 5th year, sorted by year."""
    city_data = data[data["city"] == city].sort_values("year")
    start = city_data["year"].min()
    end = city_data["year"].max()
    return city_data[city_data["year"].isin(range(start, end + 1, 5))]


def main():
    """Run the analysis."""
    data = load_data("trend.csv")
    print(every_5_years(data, "Odense").head(10))
    print(every_5_years(data, "Aalborg").head(10))


if __name__ == "__main__":
    main()
```

`isin` accepts a `range` as well as a list.

---

# Pandas Meets NumPy

A column (Series) is a NumPy array with a label. Convert when you need to:

```python
import pandas as pd

df = pd.read_csv("trend.csv")

values = df["value"].to_numpy()        # a NumPy array
print(values.mean().round(2))          # 16.8
print(type(values).__name__)           # ndarray

df.to_csv("trend_copy.csv", index=False)     # save a DataFrame (index=False: no extra column)
```

---

# Common Pandas Errors

| Error | Usually means |
| --- | --- |
| `KeyError: 'Rate'` | the column name is wrong: **case and spaces matter**. Check `df.columns` |
| `ValueError: ... ambiguous` | you used `and` / `or` instead of `&` / `\|`, or forgot the parentheses |
| `TypeError` comparing text and numbers | a column has the wrong type: check `df.dtypes` |
| the result looks wrong but no error | you filtered **before** you sorted, or the **wrong column**: print `head()` after each step |

**Print after every step.** Hand-in 5 also needs `print(df.head(10))` for CodeGrade.

---

# What We Can Do After 5 Weeks

| Week | You can now... |
| --- | --- |
| 1 | variables, strings, numbers, lists, files |
| 2 | functions, loops, `if`, `random`, debugging |
| 3 | tuples, dictionaries, notebooks, nested loops, CSV |
| 4 | helper functions, `main()`, plots, NumPy |
| 5 | masks, bar charts, Pandas |

**Over the holidays:** finish **Hand-in 5** (due 4 Jan), re-run your worksheets, and start your **exam notes** (one searchable PDF).

---

# Worksheet

**11:05 until 12:00, with the TAs**

- **Exercises 1-4 first**; the Challenge if you finish early
- **Hand-in 5 is due Monday 4 January at 18:00**
- **13:00: OOP workshop**

---

![bg](../../images/moebius/robot_back.png)

