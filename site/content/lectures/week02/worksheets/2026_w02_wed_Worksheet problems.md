# Week 02 Wednesday - Worksheet
25 Nov 2026

**Time:** about 55 minutes. Work through the core exercises **in order**.
**Minimum path (core):** Exercises **1, 2, 4 and 5**, then **Hand-in 2, Steps B and C** (due **Monday 30 Nov at 18:00**). Exercise 4 is the closest rehearsal for Step C. Exercise 5 is short and is your debugger practice.
**If you have time:** Exercise 3, then the Challenge.

**How to work:**

- One file per exercise, in your course folder, **not in OneDrive**.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Use `print()` or the **debugger** to find what is wrong.
- Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: Age groups
**Objective:** Use `if` / `elif` / `else` and test the edge cases.

Write a function `age_group(age)` that **returns**:

| Age | Result |
| --- | --- |
| under 13 | `"Child"` |
| 13 to 19 | `"Teenager"` |
| 20 to 59 | `"Adult"` |
| 60 or more | `"Senior"` |

Then test every edge with a loop:

```python
def age_group(age):
    """Return the age group for an age in years."""
    ___________


for a in [0, 12, 13, 19, 20, 59, 60, 100]:
    print(a, age_group(a))
```

**Expected output:**

```
0 Child
12 Child
13 Teenager
19 Teenager
20 Adult
59 Adult
60 Senior
100 Senior
```

**Predict:** what does this buggy version print for `age = 15`? Why?

```python
age = 15
if age < 13:
    print("Child")
if age < 20:
    print("Teenager")
if age < 60:
    print("Adult")
```

---

### Exercise 2: Loop and compare
**Objective:** Use a loop with `if` to find, count and decide.

```python
def biggest(numbers):
    """Return the largest number in a non-empty list (do not use max())."""
    ___________


def count_even(numbers):
    """Return how many numbers in the list are even."""
    ___________


def winner(mine, theirs):
    """Compare two lists of three numbers round by round.
    Return "me", "them" or "tie" depending on who wins the most rounds."""
    ___________


print(biggest([3, 17, 8, 12]))           # 17
print(count_even([1, 2, 3, 4, 6]))       # 3
print(winner([5, 3, 9], [4, 6, 8]))      # me
print(winner([1, 1, 1], [2, 2, 2]))      # them
print(winner([5, 1, 1], [1, 5, 1]))      # tie
```

---

### Exercise 3: Random and `while` (if you have time)
**Objective:** Use `import random`, `random.randint`, `random.choice`, and a `while` loop.

1. Write `count_heads(flips)` that flips a coin `flips` times with `random.choice(["Heads", "Tails"])` and **returns** how many times it was `"Heads"`. Run it with 100 flips: the answer should be close to 50 but not always the same.
2. Write `rolls_until_six()` that rolls a six-sided die with `random.randint(1, 6)` until it shows a 6 and **returns** how many rolls it took (use a `while` loop).

```python
import random


def count_heads(flips):
    """Flip a coin `flips` times and return how many were Heads."""
    ___________


def rolls_until_six():
    """Roll a die until it shows 6. Return the number of rolls."""
    ___________


print(count_heads(100))
print(rolls_until_six())
```

**Think:** why can't you write the exact expected output for this exercise?

---

### Exercise 4: Filter a data file
**Objective:** Combine files, loops, `if`, `strip`, `split` and conversion. This is the same pattern as Hand-in 2, Step C, on different data.

Create the data file `weather.txt`. Columns are separated by a **tab**, and lines starting with `%` are comments.

Put this code in its own file, `make_weather.py`, in the **same folder** as your Exercise 4 file, and run it **once**. It creates `weather.txt` next to it. Then write your solution in a second file.

```python
with open("weather.txt", "w") as file:
    file.write("% made-up weather data\n")
    file.write("\n")
    file.write("2026\tCopenhagen\t8.5\n")
    file.write("2026\tAarhus\t7.0\n")
    file.write("2025\tCopenhagen\t9.5\n")
    file.write("2026\tCopenhagen\t10.5\n")
    file.write("2025\tAarhus\t6.0\n")
```

Write two functions and a main program:

1. `read_lines(filename)`: returns a list of the lines of the file with **comment lines and empty lines removed**, and each line stripped. Use `with open(...)`.
2. `get_temps(lines, year, city)`: returns a list of the temperatures (as floats) of the lines that match `year` (an integer) and `city`.
3. Main program: collect the temperatures for Copenhagen in 2026 and in 2025 into **one list** (use `extend`), then print the list and the sum rounded to 1 decimal.

**Expected output:**

```
Temperatures: [8.5, 10.5, 9.5]
Total: 28.5
```

---

### Exercise 5: Use the debugger (core)
**Objective:** Find a bug by stepping through the code.

This function should return the average of the **positive** numbers in the list. It runs without an error, but gives a wrong answer for `[4, -2, 6, -8, 2]` (it should give 4.0). Set a breakpoint, step through the loop, and watch `total` and `count`. Then fix it.

```python
def average_positive(numbers):
    """Return the average of the positive numbers in the list."""
    total = 0
    count = 0
    for n in numbers:
        if n > 0:
            total += n
        count += 1
    return total / count


print(average_positive([4, -2, 6, -8, 2]))
```

---

### Challenge (optional)

Write the **guess the number** game with these rules:

- The secret number is random from 1 to 20.
- The player has **at most 5 tries**.
- After each guess print `"Too low"` or `"Too high"`.
- If the player guesses right, print how many tries it took and stop (`break`).
- If the player runs out of tries, print the secret number.

---

### Questions for Reflection

1. In which order are the branches of an `if` / `elif` / `else` checked? What happens when two conditions are true?
2. What is the difference between `if ... if ... if` and `if ... elif ... elif`?
3. When would you use `while` instead of `for`?
4. What are your four tools for finding a bug, and when do you use which?

Good luck with Hand-in 2! 🐍
