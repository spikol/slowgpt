# Week 04 Monday - Worksheet
7 Dec 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Do the Challenge if you finish early. Then start **Hand-in 4, Step A** (the decoder).

**Before you start:** check that this works in VS Code. If not, ask a TA to help you with `conda install numpy pandas matplotlib`.

```python
import numpy
import pandas
import matplotlib
print("OK")
```

**How to work:**

- One file per exercise, in your course folder, **not in OneDrive**.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: Helper functions and `main()`
**Objective:** Build a program from small functions.

Write three functions and a `main()`:

- `average(numbers)`: returns the average of a list
- `highest(numbers)`: returns the largest number (use a loop and `if`, not `max()`)
- `summary(numbers)`: returns a string like `"average 21.4, highest 24"` using the two helpers above and an f-string with one decimal

```python
def average(numbers):
    """Return the average of a list of numbers."""
    ___________


def highest(numbers):
    """Return the largest number in the list."""
    ___________


def summary(numbers):
    """Return a text with the average and the highest number."""
    ___________


def main():
    """Print the summary of some temperatures."""
    temperatures = [18, 20, 22, 24, 23]
    print(summary(temperatures))


if __name__ == "__main__":
    main()
```

**Expected output:**

```
average 21.4, highest 24
```

---

### Exercise 2: Decode a message
**Objective:** Split, convert, look up in a dictionary, and join. This is the idea of Hand-in 4, Part 1, with a different code.

```python
words = {1: "sun", 2: "moon", 3: "star", 4: "sky"}


def split_message(message):
    """Return a list of integers from a string such as "3 2 1"."""
    ___________


def decode(numbers, table):
    """Return the words for the numbers (skip unknown numbers), joined with spaces."""
    ___________


message = "3 2 1 9 4 3"
print(decode(split_message(message), words))
```

**Expected output (the unknown `9` is skipped):**

```
star moon sun sky star
```

**Then:** write `encode(text, table)` that does the opposite: it turns `"sun moon star"` back into `"1 2 3"`. *(Hint: you need the dictionary the other way round. Build it with a loop over `table.items()`.)*

---

### Exercise 3: Your first plot
**Objective:** Make a labelled line plot.

Plot the temperatures of the week and **save** the figure as `week_temperatures.png`:

```python
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5, 6, 7]
copenhagen = [8, 9, 7, 6, 8, 10, 11]

___________
```

Your plot needs: a line with **circle markers**, the x label `Day`, the y label `Temperature (°C)`, the title `Copenhagen: one week`, a light grid and a legend.

---

### Exercise 4: Two plots in one figure
**Objective:** Use `plt.figure`, `plt.subplot`, `tight_layout`, `savefig` and `show`.

Make a figure with two plots **one above the other**:

- top: Copenhagen (green line, circle markers)
- bottom: Aarhus (red line, square markers)

Both plots need a title, labels, a grid and a legend. Save as `two_cities.png` with `dpi=300` and `bbox_inches="tight"`, then show it.

```python
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5, 6, 7]
copenhagen = [8, 9, 7, 6, 8, 10, 11]
aarhus = [6, 7, 5, 4, 6, 8, 7]

___________
```

---

### Exercise 5: Read the plotting code
**Objective:** Explain code without running it (exam style).

```python
import matplotlib.pyplot as plt

plt.figure(figsize=(10, 4))
plt.subplot(1, 2, 2)
plt.plot([1, 2, 3], [3, 1, 2], color="red", marker="s")
plt.title("Right")
plt.savefig("right.png")
plt.show()
```

1. How many plots are in the figure, and where does this one sit?
2. What is drawn: which x values and which y values?
3. What colour is the line, and what is on each data point?
4. What happens if you swap the order of `plt.savefig` and `plt.show()`? Try it.

---

### Challenge (optional)

Write `plot_two_cities(days, city_a, city_b, name_a, name_b)` that draws **both lines in one plot** (not two plots), with a legend that shows the names, and call it from a `main()` with the `if __name__ == "__main__":` guard.

---

### Questions for Reflection

1. Why is it better to write several small functions than one long one?
2. What does `if __name__ == "__main__":` do?
3. Why must `plt.savefig` come **before** `plt.show()`?
4. When would you use two subplots instead of two lines in one plot?

Next: **Hand-in 4, Step A**. Wednesday gives you NumPy for Steps B and C.
