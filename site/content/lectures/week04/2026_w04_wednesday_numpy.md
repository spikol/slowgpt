---
title: PPDS B2 W4 W
description: Week 04 Wednesday - NumPy (2026 short version)
paginate: true
marp: true
html: true
---
<!-- _color: dark blue -->
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 4: Wednesday
## Introduction to NumPy

9 Dec 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:00 | Recap, Hand-in 4 status |
| 09:15 | **Block A:** NumPy arrays: create, calculate, index |
| 10:00 | *Break* |
| 10:10 | **Block B:** statistics, reading a CSV with NumPy, the Hand-in 4 pattern |
| 10:55 | *Break* |
| 11:05 | Worksheet with the TAs (until 12:00) |
| 13:00 | **Unix workshop** (required for the exam material) |

<!--
TIMING: 160 min net. 09:00-09:15 opening (15), 09:15-10:00 block A (45), 10:10-10:55 block B (45), 11:05-12:00 worksheet (55).
Stacking, reshape and matrix multiplication (@) are NOT taught: Hand-in 4 and 5 do not need them.
-->

---

# Recap from Monday: Predict the Output

```python
def describe(numbers):
    return f"{min(numbers)} to {max(numbers)}"

def main():
    print(describe([4, 8, 2]))

if __name__ == "__main__":
    main()

import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 4, 6], marker="o", label="line")
plt.legend()
```

What is printed? What is missing before you can see the plot?

---

# Recap: Answers

```python
def describe(numbers):
    return f"{min(numbers)} to {max(numbers)}"

def main():
    print(describe([4, 8, 2]))    # 2 to 8

if __name__ == "__main__":
    main()

import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 4, 6], marker="o", label="line")
plt.legend()
plt.show()                        # without this, no window opens
```

---

# Hand-in 4: Where Are You?

| Step | What | Needs |
| --- | --- | --- |
| **A** | Part 1: the decoder | Monday |
| **B** | Part 2: read the CSV with NumPy, growth rates | **arrays, indexing, `genfromtxt`, `argmax`** (today) |
| **C** | Part 2: the plots and `main()` | Monday's plots + today's arrays |

After today you have **every tool** for Steps B and C.

---

<!-- _color: dark blue -->
# Block A: NumPy Arrays <!--fit-->

---

# Why NumPy?

- Do the same calculation on **a whole collection of numbers** at once
- Work with **tables** (matrices) of numbers
- **Much faster** than loops in plain Python
- The basis of Pandas, Matplotlib and machine learning

**Whenever you have lots of numbers, consider NumPy.**

```python
import numpy as np      # the standard short name
```

---

# Lists vs Arrays

With a **list**, `*` repeats and `+` joins. With a **NumPy array** the operators calculate **element by element**:

```python
import numpy as np

numbers = [1, 2, 3]
print(numbers * 2)               # [1, 2, 3, 1, 2, 3]
print(numbers + numbers)         # [1, 2, 3, 1, 2, 3]

a = np.array([1, 2, 3])
print(a * 2)                     # [2 4 6]
print(a + a)                     # [2 4 6]
print(a ** 2)                    # [1 4 9]
print(a > 1)                     # [False  True  True]
```

---

# Creating Arrays

```python
import numpy as np

a = np.array([1, 2, 3, 4])                  # from a list
b = np.array([[1, 2, 3], [4, 5, 6]])        # from a list of lists: a table (2D)

print(np.zeros(3))                          # [0. 0. 0.]
print(np.ones(3))                           # [1. 1. 1.]
print(np.arange(1, 10, 2))                  # [1 3 5 7 9]     like range()
print(np.arange(0, 1, 0.25))                # [0.   0.25 0.5  0.75]
```

All items in an array have **the same type** (`int`, `float`, `str`...). Mixing makes them all the "bigger" type: `np.array([1, 2.5])` is `[1.  2.5]`.

---

# Shape, Size and Type

```python
import numpy as np

b = np.array([[1, 2, 3], [4, 5, 6]])

print(b.shape)       # (2, 3)       2 rows, 3 columns
print(b.ndim)        # 2            number of dimensions
print(b.size)        # 6            number of items
print(b.dtype)       # int64        (int32 on some Windows set-ups)

c = b.astype(float)  # a NEW array with another type
print(c.dtype)       # float64
```

`shape` is the one you will use most: `b.shape[1]` is the number of **columns**.

---

# Indexing: One Dimension

```python
import numpy as np

a = np.array([10, 20, 30, 40, 50])

print(a[0])        # 10      the first
print(a[-1])       # 50      the last
print(a[1:4])      # [20 30 40]       a slice (end not included)
print(a[::2])      # [10 30 50]       every second
```

Exactly like lists and strings.

---

# Indexing: Two Dimensions `[row, column]`

```python
import numpy as np

table = np.array([[1, 2, 3],
                  [4, 5, 6],
                  [7, 8, 9]])

print(table[0, 1])      # 2             row 0, column 1
print(table[2, -1])     # 9             last row, last column
print(table[1])         # [4 5 6]       a whole row
print(table[:, 0])      # [1 4 7]       a whole column (: means "all rows")
print(table[0:2, 1:])   # [[2 3] [5 6]] rows 0-1, columns 1 to the end
```

NumPy takes **both indexes in one bracket**: `table[row, col]`, not `table[row][col]`.

---

# Changing Values, and the Copy Trap

```python
import numpy as np

a = np.array([1, 2, 3, 4])
a[0] = 100
a[2:] = 0
print(a)               # [100   2   0   0]

# A slice is a VIEW of the same data, not a copy!
x = np.array([1, 2, 3, 4])
y = x[:2]
y[0] = 99
print(x)               # [99  2  3  4]    x changed too!

z = x[:2].copy()       # a real copy
z[0] = -1
print(x)               # [99  2  3  4]    x is safe
```

**Lists** make a copy when you slice. **NumPy does not.** Use `.copy()` when you need a separate array.

---

# Recap: Block A

1. `np.array`, `zeros`, `ones`, `arange`
2. Operators work **element by element**
3. `shape`, `dtype`, `astype`
4. Indexing `a[i]`, `a[row, col]`, `a[:, col]`, slices
5. Slices are **views**: use `.copy()`

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: dark blue -->
# Block B: Statistics and Reading Files <!--fit-->

---

# Statistics on Arrays

```python
import numpy as np

a = np.array([4, 8, 15, 16, 23, 42])

print(a.sum(), a.mean(), a.min(), a.max())    # 108 18.0 4 42
print(np.argmax(a), np.argmin(a))             # 5 0       the INDEX of the max and the min
print(np.sort(a)[::-1][:3])                   # [42 23 16]    the three largest
```

`np.argmax(a)` gives the **position** of the largest value. With the position you can look up other data (like a city name).

---

# Statistics on a Table: `axis`

```python
import numpy as np

t = np.array([[1, 2, 3],
              [4, 5, 6]])

print(t.sum())            # 21       everything
print(t.sum(axis=0))      # [5 7 9]  down the rows: one result PER COLUMN
print(t.sum(axis=1))      # [ 6 15]  across the columns: one result PER ROW
print(t.mean(axis=1))     # [2. 5.]
```

`axis=0` collapses the rows. `axis=1` collapses the columns.

---

# Reading a CSV with `np.genfromtxt`

```python
import numpy as np

with open("stores.csv", "w", encoding="utf-8") as file:     # first make a small file
    file.write("store,2020,2021,2022,2023\n")
    file.write("Nord,100,110,125,150\n")
    file.write("Syd,120,118,110,105\n")
    file.write("Vest,90,95,99,104\n")

data = np.genfromtxt("stores.csv", delimiter=",", dtype=str,
                     skip_header=1, encoding="utf-8")
print(data.shape)       # (3, 5)
print(data[:, 0])       # ['Nord' 'Syd' 'Vest']
print(data[0])          # ['Nord' '100' '110' '125' '150']
```

- `delimiter=","` splits on commas
- `dtype=str` reads **everything as text** (names and numbers mixed)
- `skip_header=1` skips the first line

---

# Split a Mixed Table into Names and Numbers

```python
import numpy as np

data = np.genfromtxt("stores.csv", delimiter=",", dtype=str,
                     skip_header=1, encoding="utf-8")

stores = data[:, 0]                    # first column: the names
numbers = data[:, 1:].astype(float)    # all other columns, as numbers

print(stores)         # ['Nord' 'Syd' 'Vest']
print(numbers.shape)  # (3, 4)
print(numbers[0])     # [100. 110. 125. 150.]
```

**The header** (the years) is a separate line. Read it with `open(...)` and `split(",")`:

```python
with open("stores.csv", "r", encoding="utf-8") as file:
    header = file.readline().strip().split(",")
years = [int(y) for y in header[1:]]
print(years)          # [2020, 2021, 2022, 2023]
```

---

# Code-Along: Average Yearly Growth

For every store: the average yearly growth in percent from the first to the last year:

`((last / first) ** (1 / number_of_intervals) - 1) * 100`

```python
import numpy as np

data = np.genfromtxt("stores.csv", delimiter=",", dtype=str,
                     skip_header=1, encoding="utf-8")
stores = data[:, 0]
numbers = data[:, 1:].astype(float)

growth_rates = []
for i in range(len(stores)):
    first = numbers[i, 0]
    last = numbers[i, -1]
    intervals = numbers.shape[1] - 1
    growth_rates.append(((last / first) ** (1 / intervals) - 1) * 100)

growth_rates = np.array(growth_rates)
best = np.argmax(growth_rates)
worst = np.argmin(growth_rates)
print(stores[best], round(growth_rates[best], 2))     # Nord 14.47
print(stores[worst], round(growth_rates[worst], 2))   # Syd -4.35
```

---

# Then Plot It (Monday + Today)

```python
import numpy as np
import matplotlib.pyplot as plt

years = [2020, 2021, 2022, 2023]
numbers = np.array([[100, 110, 125, 150], [120, 118, 110, 105]], dtype=float)
names = ["Nord", "Syd"]

plt.figure(figsize=(8, 6))
for i in range(2):
    plt.subplot(2, 1, i + 1)
    plt.plot(years, numbers[i, :], marker="o", label=names[i])
    plt.title(names[i])
    plt.legend()
plt.tight_layout()
plt.savefig("stores.png")
plt.show()
```

`numbers[i, :]` is **row i**: the values to plot against the years.

---

# Common NumPy Mistakes

| Mistake | What happens |
| --- | --- |
| `table[:][1]` to get a column | gives **row** 1, not column 1: use `table[:, 1]` |
| Forgetting `astype(float)` after `dtype=str` | `TypeError` or text instead of numbers |
| `a + [1, 2]` with different lengths | `ValueError`: shapes must match |
| Changing a slice | the original array changes too |
| `np.array([1, "a"])` | all items become **text** |

---

# Recap: Block B

1. `sum`, `mean`, `min`, `max`, `argmax`, `argmin`, `axis`
2. `np.genfromtxt(file, delimiter=",", dtype=str, skip_header=1, encoding=...)`
3. Split with `data[:, 0]` and `data[:, 1:].astype(float)`
4. Loop over rows with `numbers[i, 0]` and `numbers[i, -1]`
5. `argmax` / `argmin` give the **position**, so look up the name with `stores[best]`

---

# Worksheet

**11:05 until 12:00, with the TAs**

- **Exercises 1-4 first**; the Challenge if you finish early
- **Hand-in 4 is due Monday 14 Dec at 18:00:** if you finish early, work on Steps B and C
- **13:00: Unix workshop** (Windows students install a shell during the workshop)

---

![bg](../../images/moebius/robot_back.png)

