# Week 04 Wednesday - Worksheet
9 Dec 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Do Exercise 5 and the Challenge if you finish early. Then work on **Hand-in 4, Steps B and C** (due **Monday 14 Dec at 18:00**). At **13:00** there is the **Unix workshop**.

**How to work:**

- One file per exercise, in your course folder, **not in OneDrive**. Begin every file with `import numpy as np`.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: Lists vs arrays
**Objective:** See that NumPy operators work element by element. **Predict first**, then run.

```python
import numpy as np

numbers = [1, 2, 3]
a = np.array([1, 2, 3])

print(numbers * 2)
print(a * 2)
print(a + a)
print(a ** 2)
print(a >= 2)
print(a.shape, a.dtype)
```

Then write code that:

1. creates an array with the numbers 10, 20, 30, 40, 50 using `np.arange`,
2. adds 5 to every element and prints it,
3. prints the sum, the mean and the largest number.

---

### Exercise 2: Indexing a table
**Objective:** Use `[row, column]`, slices and `copy()`.

```python
import numpy as np

table = np.array([[ 1,  2,  3,  4],
                  [ 5,  6,  7,  8],
                  [ 9, 10, 11, 12]])

# 1. The value in row 1, column 2
___________                    # 7

# 2. The whole last row
___________                    # [ 9 10 11 12]

# 3. The whole first column
___________                    # [1 5 9]

# 4. The last value of every row
___________                    # [ 4  8 12]

# 5. The 2 x 2 block in the top left corner
___________                    # [[1 2] [5 6]]

# 6. The shape of the table and the number of columns
___________                    # (3, 4)   4
```

**Then:** make a **copy** called `backup` with `table.copy()`, set the whole first row of `table` to 0, and print both. Do the same with `backup = table` (no `.copy()`). What is different, and why?

---

### Exercise 3: Statistics on a table
**Objective:** Use `mean`, `argmax` and `axis`.

Three students, three tests:

```python
import numpy as np

names = np.array(["Alice", "Bob", "Cleo"])
scores = np.array([[7, 9, 12],
                   [4, 6, 8],
                   [10, 11, 9]])
```

1. Print the **average per student** (one number for each row).
2. Print the **average per test** (one number for each column).
3. Print the **name of the student with the highest average** (use `np.argmax` and `names`).
4. Print the highest single score and which student got it.

**Expected output:**

```
[ 9.33333333  6.         10.        ]
[7.         8.66666667 9.66666667]
Cleo
12 Alice
```

---

### Exercise 4: Read a file and find the growth
**Objective:** Combine `genfromtxt`, splitting, a loop and `argmax` / `argmin`. This is the pattern of Hand-in 4, Part 2, with different data.

Create the file `cities.csv`:

```python
with open("cities.csv", "w", encoding="utf-8") as file:
    file.write("city,2019,2020,2021,2022,2023\n")
    file.write("Nordby,1000,1040,1085,1130,1180\n")
    file.write("Sydby,2000,1980,1940,1900,1850\n")
    file.write("Vestby,1500,1520,1545,1560,1590\n")
    file.write("Østby,800,820,860,905,950\n")
    file.write("Midtby,3000,3010,3005,3020,3030\n")
```

Write two functions and a main program:

1. `read_data(filename)`: reads the file with `np.genfromtxt(..., delimiter=",", dtype=str, skip_header=1, encoding="utf-8")` and **returns** `cities` (the first column) and `population` (all other columns, as **floats**).
2. `growth_rate(population, i)`: returns the **average yearly growth in percent** for city number `i`: `((last / first) ** (1 / intervals) - 1) * 100`, where `intervals` is the number of columns minus 1.
3. Main program: calculate the growth rate of every city in a loop, put the results in an array, and print the city with the **highest** growth and the city with the **greatest loss** with their growth rates (2 decimals).

```python
import numpy as np


def read_data(filename):
    """Return the city names and the population table (floats) from a CSV file."""
    ___________


def growth_rate(population, i):
    """Return the average yearly growth in percent for city number i."""
    ___________


cities, population = read_data("cities.csv")
___________
```

**Expected output:**

```
Highest growth: Østby (4.39 %)
Greatest loss: Sydby (-1.93 %)
```

---

### Exercise 5 (optional): Plot the two cities
**Objective:** Combine today with Monday.

Using the years `[2019, 2020, 2021, 2022, 2023]`, make a figure with **two subplots one above the other**: the city with the highest growth in green with circle markers, and the city with the greatest loss in red with square markers. Each plot needs a title, labels, a grid and a legend. Save it as `growth.png` with `dpi=300` and `bbox_inches="tight"`, then show it.

---

### Challenge (optional)

Calculate **all** growth rates **without a loop**, with one NumPy expression using `population[:, -1]`, `population[:, 0]` and `population.shape[1]`. Check that the result is the same as the loop.

---

### Questions for Reflection

1. What is the difference between `[1, 2] * 2` and `np.array([1, 2]) * 2`?
2. What does `data[:, 1:]` select?
3. What does `np.argmax` return, and how do you get the **name** from it?
4. Why do we read with `dtype=str` and then use `astype(float)`?
5. What does `axis=1` mean?

Good luck with Hand-in 4, and see you at the Unix workshop at 13:00! 🐍
