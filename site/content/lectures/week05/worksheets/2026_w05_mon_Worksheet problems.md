# Week 05 Monday - Worksheet
14 Dec 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Do Exercise 5 and the Challenge if you finish early. Then start **Hand-in 5, Step A** (due **Monday 4 January 2027, 18:00**: use the holidays, but start now!).

**How to work:**

- One file per exercise, in your course folder, **not in OneDrive**.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

**Data:** create the file `marks.csv` first (exam scores, made-up):

```python
with open("marks.csv", "w", encoding="utf-8") as file:
    file.write("student,subject,score\n")
    file.write("Alice,Math,78\nBob,Math,64\nCleo,Math,70\nDan,Math,91\n")
    file.write("Alice,Python,91\nBob,Python,85\nCleo,Python,66\nDan,Python,88\n")
```

---

### Exercise 1: Masks on a 1D array
**Objective:** Select values with a Boolean mask.

```python
import numpy as np

a = np.array([3, 8, 1, 9, 4, 7])

# 1. All values larger than 3
___________                 # [8 9 4 7]

# 2. How many values are larger than 3? (hint: True counts as 1, use sum)
___________                 # 4

# 3. All EVEN values
___________                 # [8 4]

# 4. Values larger than 2 AND smaller than 8
___________                 # [3 4 7]
```

---

### Exercise 2: Masks on a table
**Objective:** Read a CSV with NumPy, select rows with a mask and convert.

1. Read `marks.csv` with `np.genfromtxt` (`delimiter=","`, `dtype=str`, `skip_header=1`, `encoding="utf-8"`).
2. Print the **shape** of the array.
3. Make an array `math` with only the rows where the subject is `"Math"`.
4. Print the student names in `math` and their scores as **floats**.
5. Print the **average** Math score.

```python
import numpy as np

data = ___________
print(data.shape)             # (8, 3)

math = ___________
print(math[:, 0])             # ['Alice' 'Bob' 'Cleo' 'Dan']
scores = ___________
print(scores)                 # [78. 64. 70. 91.]
print(scores.mean())          # 75.75
```

---

### Exercise 3: Side-by-side bar chart
**Objective:** Plot two groups next to each other. This is the shape of Hand-in 5, Part 1.

Write `plot_scores(math, python)` that makes a bar chart with **two bars per student**: Math in red, Python in blue. Requirements:

- figure size `(8, 5)`, bar width `0.35`
- the student names under the bars, **rotated 45 degrees**
- title, y label, a legend, `tight_layout()`
- **print the two arrays of scores** (the hand-in's CodeGrade needs that)
- save as `marks.png` and show it

Test it with the arrays you made in Exercise 2 (select Python the same way you selected Math).

```python
import numpy as np
import matplotlib.pyplot as plt


def plot_scores(math, python):
    """Draw a side-by-side bar chart of the Math and Python scores per student."""
    ___________
```

---

### Exercise 4: Pandas
**Objective:** Read, select, filter and sort with a DataFrame.

```python
import pandas as pd

df = pd.read_csv("marks.csv")

# 1. Print the shape and the column names
___________                 # (8, 3)   ['student', 'subject', 'score']

# 2. Print the first 3 rows
___________

# 3. Print only the column "score"
___________

# 4. Print the rows where the subject is "Math" AND the score is at least 70
___________                 # Alice 78, Cleo 70, Dan 91

# 5. Print the rows of Alice and Dan (use isin)
___________                 # 4 rows

# 6. Print the 3 highest scores (sort, then head)
___________                 # Dan Math 91, Alice Python 91, Dan Python 88

# 7. The average Python score
___________                 # 82.5
```

---

### Exercise 5 (optional): Predict the output
**Objective:** Read Pandas and NumPy code without running it (exam style).

```python
import numpy as np
import pandas as pd

df = pd.DataFrame({"x": [1, 2, 3, 4], "y": ["a", "b", "a", "b"]})

print(df[df["x"] > 2])
print(df[df["y"] == "a"]["x"].sum())
print(df.shape)

a = np.array([5, 1, 4])
print(a[a > 1])
print((a > 1).sum())
```

---

### Challenge (optional)

Make the bar chart from Exercise 3 again, **using Pandas**: filter the DataFrame for Math and for Python, sort both by `student`, and pass the `score` columns to `plt.bar`.

---

### Questions for Reflection

1. What does `data[:, 1] == "Math"` give you, and how do you use it?
2. Why must each condition be in parentheses when you combine them with `&`?
3. What is the difference between `df["score"]` and `df[["score"]]`?
4. When would you choose NumPy for reading a CSV, and when Pandas?

Next: **Hand-in 5, Step A**. Wednesday gives you more Pandas for Steps B and C.
