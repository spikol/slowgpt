---
title: PPDS B2 W4 M
description: Week 04 Monday - helper functions, main(), first plots with Matplotlib (2026 short version)
paginate: true
marp: true
html: true
---
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 4: Monday
## Helper Functions, `main()` & First Plots

7 Dec 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 13:00 | Hand-in 3 due today, Hand-in 4 released, recap, install check |
| 13:15 | **Block A:** helper functions, `main()`, decoding with dictionaries |
| 14:00 | *Break* |
| 14:10 | **Block B:** your first plots with Matplotlib |
| 14:55 | *Break* |
| 15:05 | Worksheet with the TAs |

<!--
TIMING: 160 min net. 13:00-13:15 opening (15), 13:15-14:00 block A (45), 14:10-14:55 block B (45), 15:05-16:00 worksheet (55).
Closures, functions stored in dictionaries and 2D lists are NOT taught today (nested loops belong to week 3 Wednesday).
Wednesday: NumPy. Hand-in 4 Part 2 needs both plots (today) and NumPy (Wednesday).
-->

---

# Hand-in 3 is Due Today at 18:00

- Submit `handin3.py` and `handin3_project.py` in **CodeGrade** (more than 80% to pass, 50% by the deadline)
- **Hand-in 4 is released today at 18:00**

| Step | What | When |
| --- | --- | --- |
| **A** | Part 1: the message decoder (`split_message`, `decode_message`) | after today |
| **B** | Part 2: read the population file with NumPy, find the growth rates | after Wednesday |
| **C** | Part 2: the plots and `main()` | after Wednesday |

Plus the weekly **quiz**.

---

# Install Check: NumPy, Pandas, Matplotlib

Matplotlib, NumPy and Pandas are **not** part of Miniconda's base install. Install them **now**, before Wednesday.

In the **Anaconda Prompt** (Windows) or **Terminal** (Mac):

```
conda install numpy pandas matplotlib
```

If conda asks about the Terms of Service, type `a` and press Enter. Then check in VS Code:

```python
import numpy
import pandas
import matplotlib
print("All three are installed")
```

Error? Put your hand up: a TA comes to you.

---

# Recap: Predict the Output

```python
rows = [["Alice", "Math", "78"], ["Bob", "Math", "64"], ["Cleo", "Python", "91"]]

total = 0
for row in rows:
    if row[1] == "Math":
        total += float(row[2])
print(total)

pairs = {"a": 1, "b": 2}
for key, value in pairs.items():
    print(key * value)
```

---

# Recap: Answers

```python
rows = [["Alice", "Math", "78"], ["Bob", "Math", "64"], ["Cleo", "Python", "91"]]

total = 0
for row in rows:
    if row[1] == "Math":
        total += float(row[2])
print(total)                  # 142.0

pairs = {"a": 1, "b": 2}
for key, value in pairs.items():
    print(key * value)        # a     then     bb
```

---

<!-- _color: yellow -->
# Block A: Helper Functions and `main()` <!--fit-->

---

# Helper Functions

A big task becomes easy when you split it into **small functions**, each doing one job, and let them **call each other**:

```python
def average(numbers):
    """Return the average of a list of numbers."""
    return sum(numbers) / len(numbers)


def spread(numbers):
    """Return the largest minus the smallest number."""
    return max(numbers) - min(numbers)


def describe(numbers):
    """Return a short text about a list of numbers."""
    return f"average {average(numbers):.1f}, spread {spread(numbers)}"


print(describe([4, 8, 15, 16]))      # average 10.8, spread 12
```

`describe` is the **main** function; `average` and `spread` **help** it. Each helper is easy to test on its own.

---

# `main()` and `if __name__ == "__main__"`

Put the **program flow** in a function called `main()`:

```python
def average(numbers):
    """Return the average of a list of numbers."""
    return sum(numbers) / len(numbers)


def main():
    """Run the whole program."""
    data = [4, 8, 15, 16]
    print("Average:", average(data))


if __name__ == "__main__":
    main()
```

The last two lines mean: **run `main()` only when this file is run directly**, not when another file imports it. Hand-ins 4 and 5 are built this way.

---

# Functions Return Values to Other Functions

Data flows **through** the functions: each one returns a value that the next one takes as an argument.

```python
def split_message(message):
    """Return a list of integers from a string like "1 2 3"."""
    numbers = []
    for part in message.split():
        numbers.append(int(part))
    return numbers


print(split_message("3 1 2"))        # [3, 1, 2]
```

`split()` cuts the string at the spaces, and `int()` converts each piece.

---

# Code-Along: Decode with a Dictionary

A message is a list of numbers. A dictionary says what each number means:

```python
colours = {1: "red", 2: "green", 3: "blue"}


def split_message(message):
    """Return a list of integers from a string like "1 2 3"."""
    numbers = []
    for part in message.split():
        numbers.append(int(part))
    return numbers


def decode(numbers, table):
    """Return the words for the numbers, joined with spaces."""
    words = []
    for n in numbers:
        if n in table:
            words.append(table[n])
    return " ".join(words)


message = "1 3 3 2 1"
print(decode(split_message(message), colours))    # red blue blue green red
```

---

# Handling Missing Keys and Special Characters

`n in table` skips numbers that have no meaning. `" ".join(list)` glues a list of strings with a separator. `replace` changes text:

```python
letters = {0: "\t", 1: "h", 2: "i"}       # \t is a TAB: it stands for a space

parts = []
for n in [1, 2, 0, 2, 1]:
    parts.append(letters[n])

text = "".join(parts)                # no separator between the items
print(repr(text))                    # 'hi\tih'
print(text.replace("\t", " "))       # hi ih
```

Hand-in 4, Part 1, uses exactly these tools: `split`, `int`, a dictionary lookup, `join` and `replace`.

---

# Recap: Block A

1. **Helper functions** call each other, and each does one job
2. **`main()`** holds the program flow, called under `if __name__ == "__main__":`
3. **Decoding:** `split()` → `int()` → dictionary lookup → `join()` → `replace()`
4. **Hand-in 4, Step A** is now possible

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: blue -->
# Block B: Your First Plots <!--fit-->

---

# Why Plot?

Numbers tell you something. A plot shows you **patterns** at a glance: trends, outliers, comparisons.

```python
temperatures = [22, 24, 23, 25, 24, 26, 27, 26, 25, 24]

print(sum(temperatures) / len(temperatures))     # 24.6   one number

import matplotlib.pyplot as plt
plt.plot(temperatures)
plt.show()                                       # the whole story
```

`import matplotlib.pyplot as plt` is the standard way to start: `plt` is a short name.

---

# A Plot in Three Lines

```python
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
temperatures = [22, 24, 23, 25, 24]

plt.plot(days, temperatures)    # x values, then y values
plt.show()                      # show the figure
```

`plt.plot(x, y)` draws a line. `plt.show()` opens the window and **ends** your plot: do the other commands **before** it.

---

# Labels, Titles and Style

```python
import matplotlib.pyplot as plt

years = [2020, 2021, 2022, 2023]
population = [100, 110, 125, 150]

plt.plot(years, population, marker="o", linewidth=2, color="green", label="Town A")
plt.xlabel("Year")
plt.ylabel("Population (thousands)")
plt.title("Population Growth")
plt.grid(True, alpha=0.3)
plt.legend()
plt.show()
```

- `marker`, `linewidth`, `color` style the line
- `label` + `plt.legend()` shows a legend
- `plt.grid(True, alpha=0.3)` adds a light grid

---

# Several Lines in One Plot

Call `plt.plot` once per line, then `plt.legend()`:

```python
import matplotlib.pyplot as plt

years = [2020, 2021, 2022, 2023]
town_a = [100, 110, 125, 150]
town_b = [120, 118, 110, 105]

plt.plot(years, town_a, marker="o", color="green", label="Town A")
plt.plot(years, town_b, marker="s", color="red", label="Town B")
plt.xlabel("Year")
plt.ylabel("Population (thousands)")
plt.legend()
plt.show()
```

---

# Subplots: Several Plots in One Figure

`plt.subplot(rows, columns, position)`: positions count from **1**, left to right, top to bottom.

```python
import matplotlib.pyplot as plt

years = [2020, 2021, 2022, 2023]
town_a = [100, 110, 125, 150]
town_b = [120, 118, 110, 105]

plt.figure(figsize=(8, 6))       # width and height in inches

plt.subplot(2, 1, 1)             # 2 rows, 1 column, first plot (top)
plt.plot(years, town_a, marker="o", color="green")
plt.title("Town A")

plt.subplot(2, 1, 2)             # second plot (bottom)
plt.plot(years, town_b, marker="s", color="red")
plt.title("Town B")

plt.tight_layout()               # stops the plots overlapping
plt.show()
```

---

# Saving a Figure

```python
import matplotlib.pyplot as plt

x = [0, 1, 2, 3, 4, 5]
y = [0, 1, 4, 9, 16, 25]

plt.plot(x, y)
plt.savefig("quadratic.png", dpi=300, bbox_inches="tight")    # BEFORE plt.show()!
plt.show()
```

- `plt.savefig(...)` writes a picture file in the current folder
- Call it **before** `plt.show()`, because `show` clears the figure
- `dpi=300` gives a sharp image; `bbox_inches="tight"` trims white edges

---

# Code-Along: Plot from a Function

```python
import matplotlib.pyplot as plt


def plot_trend(years, values, title, colour):
    """Plot values against years and save the figure with the title as file name."""
    plt.figure(figsize=(6, 4))
    plt.plot(years, values, marker="o", linewidth=2, color=colour, label=title)
    plt.xlabel("Year")
    plt.ylabel("Value")
    plt.title(title)
    plt.grid(True, alpha=0.3)
    plt.legend()
    plt.tight_layout()
    plt.savefig(title + ".png", dpi=150)
    plt.show()


plot_trend([2020, 2021, 2022, 2023], [3, 5, 4, 8], "Visitors", "blue")
```

Plot code is long, so put it **in a function**: `main()` stays short.

---

# Reading a Plot Command

`plt.plot(years, population, marker="s", linewidth=2, color="red", label="Town B")`

| Part | Meaning |
| --- | --- |
| `years, population` | x values and y values (two lists of the same length) |
| `marker="s"` | a square on every point (`"o"` is a circle) |
| `linewidth=2` | line thickness |
| `color="red"` | line colour |
| `label="Town B"` | name shown in the legend |

On the exam you may be asked **what a line of plotting code does** or **which call is missing**.

---

# Recap: Block B

1. `import matplotlib.pyplot as plt`
2. `plt.plot(x, y, marker=..., color=..., label=...)`
3. `xlabel`, `ylabel`, `title`, `grid`, `legend`
4. `plt.figure(figsize=...)` and `plt.subplot(rows, cols, position)`
5. `tight_layout()`, `savefig()` **before** `show()`

**Wednesday:** NumPy: fast arrays for data, then the rest of Hand-in 4.

---

# Worksheet

**15:05 onwards, with the TAs**

- **Exercises 1-4 first**; the Challenge if you finish early
- Make sure `import numpy, pandas, matplotlib` works **before you leave**
- Then start **Hand-in 4, Step A** (the decoder)

---

![bg](../../images/moebius/robot_back.png)

