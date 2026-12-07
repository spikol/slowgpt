# Week 03 Wednesday - Worksheet
2 Dec 2026

**Time:** about 30 minutes. Work through the core exercises **in order**.
**Minimum path (core):** Exercises **1, 3, 4 and 5**. Exercises 3 and 4 are the patterns of Hand-in 3, Steps B and C. **If you have time:** Exercise 2, then the Challenge. Then work on **Hand-in 3, Steps B and C** (due **Monday 7 Dec at 18:00**). At **13:15** there is the optional **RegX workshop**.

**How to work:**

- Keep every file for this worksheet **in the same folder** and open that folder in VS Code (**File → Open Folder**): the file exercises need this.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: Tables and nested loops
**Objective:** Index a list of lists and loop over rows and columns.

```python
table = [
    [3, 8, 1, 4],
    [7, 2, 9, 5],
    [6, 6, 2, 3],
]

# 1. Print the value in row 1, column 2
___________

# 2. Print the number of rows and the number of columns
___________

# 3. Collect the total of every ROW in a list row_totals (nested loops) and print it
___________

# 4. Collect the total of every COLUMN in a list column_totals and print it
___________
```

**Expected output:**

```
9
3 4
Row totals: [16, 23, 17]
Column totals: [16, 16, 12, 12]
```

*(Hint for 4: loop over `range(4)` for the column number, then over the rows.)*

---

### Exercise 2: Draw with nested loops (if you have time)
**Objective:** Understand how many times the inner loop runs.

Write nested loops that print this multiplication table (rows 1-4, columns 1-5). Use `end=" "` and an empty `print()` at the end of every row.

```
1 2 3 4 5
2 4 6 8 10
3 6 9 12 15
4 8 12 16 20
```

**Then:** change the loops so that they print a triangle:

```
*
**
***
****
```

*(Hint: `"*" * n` repeats a string.)*

---

### Exercise 3: Read a CSV file
**Objective:** Use `csv.reader`, `continue` and conversion. This is the pattern of Hand-in 3, Step B.

Create the data file `scores.csv`. Lines that start with `%` are comments, and there is one empty line.

```python
with open("scores.csv", "w", encoding="utf-8") as file:
    file.write("% exam scores (made-up)\n")
    file.write("name,subject,year,score\n")
    file.write("\n")
    file.write("Alice,Math,2025,78\n")
    file.write("Bob,Math,2025,64\n")
    file.write("Alice,Python,2026,91\n")
    file.write("Bob,Python,2026,85\n")
    file.write("Cleo,Math,2026,70\n")
```

Write `read_csv_to_rows(filename)` that returns a **list of lists**: all rows of the file **except** comment rows and empty rows (the header row stays). Use `csv.reader`, `with open(..., encoding="utf-8-sig")` (as in the hand-in) and `continue`. Skip comment rows with `row[0].strip().startswith("%")`, so a comment with spaces before the `%` is skipped too.

```python
import csv


def read_csv_to_rows(filename):
    """Return the rows of a CSV file as a list of lists, skipping comments and empty rows."""
    ___________


rows = read_csv_to_rows("scores.csv")
print(len(rows))       # 6
print(rows[0])         # ['name', 'subject', 'year', 'score']
print(rows[1])         # ['Alice', 'Math', '2025', '78']
```

---

### Exercise 4: Filter and calculate
**Objective:** Loop over rows, compare, convert and calculate. This is the pattern of Hand-in 3, Step C.

Write `average_score(subject, year, rows)` that returns the **average score** (a float rounded to 1 decimal) of the rows that match the subject and the year. Skip the header row. Then loop over a **list of tuples** and print the answers. The data comes **last**, as in Hand-in 3's `get_data(year, race, gender, data)`.

```python
def average_score(subject, year, rows):
    """Return the average score for a subject and a year, rounded to 1 decimal."""
    ___________


combinations = [("Math", 2025), ("Python", 2026), ("Math", 2026)]

for subject, year in combinations:
    average = average_score(subject, year, rows)
    print(f"{subject} {year}: {average}")
```

**Expected output:**

```
Math 2025: 71.0
Python 2026: 88.0
Math 2026: 70.0
```

**Careful:** the year in the file is **text**. How do you compare it with the integer `2025`? And how do you add the scores?

---

### Exercise 5: Read the error (core)
**Objective:** Name the error and the fix **without running the code first**.

```python
# a)
with open("score.csv", "r") as file:       # the file is called scores.csv
    print(file.read())
```

```python
# b)
row = ["Alice", "Math", "2025"]
print(row[3])
```

```python
# c)
rows = [["name", "score"], ["Alice", "78"]]
total = 0
for row in rows:
    total += float(row[1])
print(total)
```

For each one: What is the error type? What does it mean? How do you fix it? Then run it to check.

---

### Challenge (optional)

1. **Write a CSV.** Write the rows with a score of **80 or more** (and the header) to a new file `top_scores.csv` with `csv.writer`. Read the file back and print it.
2. **Find numbers.** Use `import re` and `re.findall(r"\d+", text)` to get all numbers in `"Room 42, floor 3 and 17 chairs"`. *(A taste of this afternoon's workshop.)*

---

### Questions for Reflection

1. What does `csv.reader` give you for every line of the file?
2. Why do you have to convert the values before you add them?
3. What does `continue` do in a loop? What would `break` do instead?
4. Why is `table[row][column]` written with two indexes?

Good luck with Hand-in 3, and and the optional RegX workshop at 13:15 if you are interested! 🐍
