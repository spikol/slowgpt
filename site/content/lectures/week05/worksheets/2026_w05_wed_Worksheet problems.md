# Week 05 Wednesday - Worksheet
16 Dec 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Do the Challenge if you finish early. Then work on **Hand-in 5, Steps B and C** (due **Monday 4 January 2027, 18:00**). At **13:00** there is the **OOP workshop**.

**How to work:**

- One file per exercise, in your course folder, **not in OneDrive**.
- Type the code yourself. Every function needs a **docstring**.
- Print after every step to check the result.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

**Data:** create both files first.

```python
with open("sales.csv", "w", encoding="utf-8") as file:
    file.write("region,product,year,units,price\n")
    file.write("North,Apples,2020,100,2.5\n")
    file.write("North,Pears,2020,80,3.0\n")
    file.write("South,Apples,2020,120,2.4\n")
    file.write("South,Pears,2020,,3.1\n")
    file.write("North,Apples,2021,110,2.6\n")
    file.write("North,Pears,2021,90,3.2\n")
    file.write("South,Apples,2021,130,2.5\n")
    file.write("South,Pears,2021,70,3.3\n")

rows = ["city,year,value"]
for year in range(2000, 2015):
    rows.append(f"Odense,{year},{round(20 - 0.5 * (year - 2000), 1)}")
    rows.append(f"Aalborg,{year},{round(15 + 0.3 * (year - 2000), 1)}")
with open("trend.csv", "w", encoding="utf-8") as file:
    file.write("\n".join(rows) + "\n")
```

---

### Exercise 1: Missing values and new columns
**Objective:** Find and remove missing values, and calculate a new column.

```python
import pandas as pd

df = pd.read_csv("sales.csv")

# 1. How many values are missing in the column "units"?
___________                  # 1

# 2. Make a new DataFrame "clean" without the rows that have missing values; print its shape
___________                  # (7, 5)

# 3. Add a column "revenue" to clean: units times price
___________

# 4. Print the total revenue, rounded to 1 decimal
___________                  # 1908.0
```

**Think:** why might `fillna` be a better choice than `dropna` in some analyses? When would it be worse?

---

### Exercise 2: `groupby`
**Objective:** Calculate a value per group.

Use `clean` from Exercise 1.

1. Print the **average units** for each product.
2. Print the **total revenue** for each region (rounded to 1 decimal).
3. Print the **product with the highest total revenue** (hint: `groupby`, `sum`, then `idxmax()`).

**Expected output:**

```
Apples    115.0
Pears      80.0
Name: units, dtype: float64
North    1064.0
South     844.0
Name: revenue, dtype: float64
Apples
```

---

### Exercise 3: Every 5th year
**Objective:** Build the core of Hand-in 5, Part 2, on different data.

Write the function `every_5_years(data, city)` that:

1. keeps only the rows of `city`,
2. sorts them by `year`,
3. finds the first and the last year,
4. keeps only the rows where the year is in `range(first, last + 1, 5)` (use `isin`),
5. returns the result.

```python
import pandas as pd


def every_5_years(data, city):
    """Return the rows of one city for every 5th year, sorted by year."""
    ___________


data = pd.read_csv("trend.csv")
print(every_5_years(data, "Odense"))
print(every_5_years(data, "Aalborg"))
```

**Expected output:**

```
      city  year  value
0   Odense  2000   20.0
10  Odense  2005   17.5
20  Odense  2010   15.0
       city  year  value
1   Aalborg  2000   15.0
11  Aalborg  2005   16.5
21  Aalborg  2010   18.0
```

---

### Exercise 4: Plot it
**Objective:** Make a side-by-side bar chart from two DataFrames, and put it all in a `main()`.

Write `plot_data(odense, aalborg)` that draws a **side-by-side bar chart** with the years under the bars:

- figure size `(10, 6)`, bar width `0.4`, alpha `0.7`
- Odense in red, Aalborg in blue, a legend
- title and axis labels
- save as `trend.png` and show it

Then write `main()` that loads `trend.csv`, calls `every_5_years` for both cities, **prints** the two results with `head(10)`, and calls `plot_data`. Add the `if __name__ == "__main__":` guard.

```python
import matplotlib.pyplot as plt


def plot_data(odense, aalborg):
    """Draw a side-by-side bar chart of the two cities."""
    ___________


def main():
    """Load the data, pick every 5th year for both cities, and plot."""
    ___________


if __name__ == "__main__":
    main()
```

---

### Exercise 5 (optional): Predict the output

```python
import pandas as pd

df = pd.DataFrame({"team": ["A", "A", "B", "B"], "points": [3, 5, 4, 8]})

print(df.groupby("team")["points"].sum())
print(df[df["points"] > 3].shape)
df["double"] = df["points"] * 2
print(df["double"].tolist())
print(df["team"].value_counts()["A"])
```

---

### Challenge (optional)

For each city, calculate the **percentage change** between the first and the last of the five-year rows (`(last - first) / first * 100`). Which city grew, and which fell? Use `every_5_years` and `.iloc[0]` / `.iloc[-1]`.

---

### Questions for Reflection

1. What does `df.groupby("product")["units"].mean()` do, step by step?
2. What is the difference between `dropna()` and `fillna()`?
3. Why do we sort by year before we plot the bars?
4. Why does `range(first, last + 1, 5)` need `+ 1`?

Good luck with Hand-in 5, and see you at the OOP workshop at 13:00! 🐍
