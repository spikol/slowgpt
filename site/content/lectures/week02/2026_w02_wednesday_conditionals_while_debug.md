---
title: PPDS B2 W2 W
description: Week 02 Wednesday - conditionals, while loops, random, debugger (2026 short version)
paginate: true
marp: true
html: true
---
![bg 90% right](../../images/logic_rabbits.png)
# PPDS Week 2: Wednesday
## Conditionals, `while`, `random` & the Debugger

25 Nov 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:00 | Recap, Hand-in 2 status |
| 09:15 | **Block A:** `if` / `elif` / `else`, logic |
| 10:00 | *Break* |
| 10:10 | **Block B:** `while`, `break`, `random`, the debugger |
| 10:55 | *Break* |
| 11:05 | Worksheet with the TAs (until 12:00) |

<!--
TIMING: 160 min net. 09:00-09:15 opening (15), 09:15-10:00 block A (45), 10:10-10:55 block B (45), 11:05-12:00 worksheet (55).
Debugging has ONE owner session: this one. The week 3 Wednesday deck does not teach it again.
-->
---


# Recap - Lists,  Loops

<span style="font-size:16px;">

| | Python syntax | 
| ----------- | ----------- | 
| Declaration   | `l = [1,2,3] ` `l= list()` | 
| Operators   | + * in [] > < == | 
| indexing/slicing | `l[i]`, `l[m:n:k]`| 
| assignment | `l[0]=4`, `x, y, z = t` | 
| methods | `append()` `index()` `reverse()` `sort()` ...| 
| functions | `len()` `max()` `min()` `sorted()` `sum()` ... | 

</span>

- Loop over a list
    - `for`, `while`; `pass`, `break`, `continue`
    - Same way for other collection types


---

# Recap from Monday: Predict the Output

```python
def double(n):
    return n * 2

total = 0
for i in range(1, 4):
    total += double(i)
print(total)

x = 7
def change():
    x = 1
    return x
print(change(), x)
```

Talk to your neighbour, then check on the next slide.

---

# Recap: Answers

```python
def double(n):
    return n * 2

total = 0
for i in range(1, 4):       # i is 1, 2, 3
    total += double(i)      # 2 + 4 + 6
print(total)                # 12

x = 7
def change():
    x = 1                   # a local x
    return x
print(change(), x)          # 1 7
```

---

# Hand-in 2: Where Are You?

| Step | What | Needs |
| --- | --- | --- |
| **A** | `roll_dice(sides)` and the monster levels | functions, `random` (Monday) |
| **B** | `game_play()`: compare the rounds, count wins, print the winner | **`if`/`elif`/`else`** (today) |
| **C** | Part 2: `read_data()` and `get_data()` | files, loops, **`if`**, `strip`, `split` (today) |

After today you have **every tool** for all three steps.

---

<!-- _color: orange -->
# Block A: Conditionals and Logic <!--fit-->
![bg cover](../../images/rabbit.png)

---

# Comparisons Give `True` or `False`

```python
x = 7
print(x > 5)        # True
print(x == 7)       # True      == asks "equal?"  (a single = assigns)
print(x != 7)       # False     not equal
print(x <= 3)       # False
print("a" < "b")    # True
```

Comparison operators: `==  !=  <  >  <=  >=`

---

# `if`

```python
temperature = 31

if temperature > 30:
    print("It's hot!")

print("Done")          # not indented: always runs
```

- The **condition** is followed by a colon `:`
- The **indented** block runs only if the condition is `True`
- Indentation is part of the syntax: use 4 spaces (VS Code does it for you)

---

# `if` / `else`

```python
x = 7

if x % 2 == 0:
    print("x is even")
else:
    print("x is odd")
```

Exactly **one** of the two branches runs.

`x % 2 == 0` reads: "the remainder when x is divided by 2 is zero".

---

# `elif`: More Than Two Branches

```python
x = 4
y = 9

if x < y:
    print("x is less than y")
elif x > y:
    print("x is greater than y")
else:
    print("x and y are equal")
```

Conditions are checked **in order**. The first true branch runs, and the rest are skipped. `else` is last, and optional.

---

# `and`, `or`, `not`

| Operator | True when | Example |
| --- | --- | --- |
| `and` | both are true | `age >= 18 and has_id` |
| `or` | at least one is true | `is_student or age < 18` |
| `not` | it is the opposite | `not has_id` |

```python
age = 20
has_id = True
if age >= 18 and has_id:
    print("Welcome in")
```

Use parentheses when you mix them: `(a and b) or c`.

---

# Chained Comparisons

These two are the same:

```python
x = 5

if 0 < x and x < 10:
    print("x is a positive single digit")

if 0 < x < 10:
    print("x is a positive single digit")
```

Python lets you chain: `0 < x < 10`.

---
<style scoped>
pre, li {
font-size: 20px;
}
</style>

# Code-Along: Age Group Classifier

Write a function that returns the age group:

- under 13: `"Child"`
- 13 to 19: `"Teenager"`
- 20 to 59: `"Adult"`
- 60 or more: `"Senior"`

```python
def age_group(age):
    """Return the age group for an age in years."""
    if age < 13:
        return "Child"
    elif age < 20:
        return "Teenager"
    elif age < 60:
        return "Adult"
    else:
        return "Senior"

for a in [5, 13, 19, 20, 59, 60]:
    print(a, age_group(a))
```

**Test the edges** (12/13, 19/20, 59/60). Most bugs live there.

---

# Pattern: Compare Inside a Loop

Find the largest number in a list:

```python
def biggest(numbers):
    """Return the largest number in a non-empty list."""
    best = numbers[0]
    for n in numbers:
        if n > best:
            best = n
    return best

print(biggest([3, 17, 8, 12]))    # 17
```

Start with a guess (the first item). Update it when the loop finds something better.

---
<style scoped>
pre {
font-size: 20px;
}
</style>

# Pattern: Count and Decide (like Hand-in 2, Step B)

```python
mine = [5, 3, 9]
theirs = [4, 6, 8]

my_wins = 0
their_wins = 0
for i in range(3):
    if mine[i] > theirs[i]:
        my_wins += 1
    elif mine[i] < theirs[i]:
        their_wins += 1

if my_wins > their_wins:
    print("I win")
elif my_wins < their_wins:
    print("They win")
else:
    print("It's a tie")
```

Output: `I win` (5 > 4 and 9 > 8 win, 3 < 6 loses: 2 wins to 1).

---
# Recap: Block A

1. Comparisons give `True` / `False`
2. `if` / `elif` / `else`: the first true branch runs
3. `and`, `or`, `not`, chained comparisons
4. Patterns: loop + `if` to find or count

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: green -->
# Block B: Loops, Random and the Debugger <!--fit-->

---

# The `while` Loop

A `while` loop repeats **as long as** its condition is true:

```python
i = 1
while i < 4:
    print(i)
    i += 1

print("done")
```

Output: `1 2 3 done`. If the condition never becomes false you get an **infinite loop**: stop it with `Ctrl+C`.

---

# `break` and `continue`

- `break`: stop the loop **now**
- `continue`: skip the rest of this round, go on with the next

```python
for i in [1, 2, 3, 4]:
    if i == 3:
        continue       # skips the print for 3
    print(i)           # 1 2 4

n = 0
while True:
    n += 1
    if n == 3:
        break          # leaves the loop
print(n)               # 3
```

`while True:` plus `break` is the pattern for "keep asking until...".

---

# `random`: A Module with Chance

```python
import random

print(random.randint(1, 6))               # a whole number from 1 to 6, both included
print(random.choice(["Heads", "Tails"]))  # one item from a list
print(random.random())                    # a float from 0 to 1
```

A **module** is a file of ready-made code. `import random` makes it available, and you write `random.randint(...)`.

`from random import randint` lets you write just `randint(...)`.

---

# Your Own Module

Every `.py` file is a module. Its name is the file name without `.py`.

**`dice_module.py`**

```python
import random

def dice_throw(sides):
    """Return a random roll from 1 to sides."""
    return random.randint(1, sides)
```

**`main.py`** (in the **same folder**)

```python
import dice_module                  # no .py here

print(dice_module.dice_throw(20))   # call it through the module name
```

**Try it:** make both files and run `main.py` a few times.

---

# Code-Along: Guess the Number

```python
import random

secret = random.randint(1, 10)
guess = 0
tries = 0

while guess != secret:
    guess = int(input("Guess a number from 1 to 10: "))
    tries += 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")

print(f"Correct! It took {tries} tries.")
```

Where could this go wrong? Wrong input type? Infinite loop? Let's use the **debugger**.

---

# The VS Code Debugger: Breakpoints

A **breakpoint** pauses your program at a line. Click in the **left margin** next to the line number: a red dot appears.

![height:6cm](debug_img/set_breakpoint.png)

---

# Start Debugging

Run the file with the **debugger** (the "Run and Debug" button, or `F5`) instead of the normal Run button.

![height:5cm](debug_img/start_debug.png)

---

# Program Pauses, Step Through

The program stops at the breakpoint. Use the toolbar to go on:

- **Continue** (`F5`): run to the next breakpoint
- **Step Over** (`F10`): run the next line

![height:5cm](debug_img/program_stops.png)

---

# Look at the Variables

While paused, the **Variables** panel shows the current value of every variable. You can also type a name in the **debug console** to check it.

![height:7cm](debug_img/check_variable_value.png)

---

# When There is an Error

When you step onto a line that fails, the error pops up on that line: **that line is the bug**.

![height:6cm](debug_img/error_pops_out.png)

**Your toolbox:** read the error → `print()` → comment out → debugger.

---

# Pattern: Filter Lines from a File (Hand-in 2, Step C)

`weather.txt` (tab-separated, `%` lines are comments):

```text
% weather, made-up data

2026	Copenhagen	8.5
2026	Aarhus	7.0
2025	Copenhagen	9.5
```

```python
clean = []
with open("weather.txt") as file:      # the file's name only
    for line in file:
        line = line.strip()
        if line != "" and not line.startswith("%"):
            clean.append(line)
print(clean)    # three data lines, no comment, no blank
```

`startswith("%")` tests the first character(s). Combine tests with `and` / `not`.

`FileNotFoundError`? In VS Code use **File → Open Folder** on the folder that holds both the `.py` file and the data file.

---

# Pattern: Pick Rows that Match

```python
rows = ["2026\tCopenhagen\t8.5", "2026\tAarhus\t7.0", "2025\tCopenhagen\t9.5"]

values = []
for row in rows:
    parts = row.split("\t")               # a tab separates the columns
    if int(parts[0]) == 2026 and parts[1] == "Copenhagen":
        values.append(float(parts[2]))    # the number column is text: convert it
print(values)              # [8.5]
print(round(sum(values), 1))
```

The columns from `split()` are **strings**: convert with `int()` / `float()` before comparing or adding.

---
<style scoped>
pre {
font-size: 15px;
}
</style>

# Pattern: Functions + `extend`

```python
def read_lines(filename):
    """Return the stripped data lines of the file (no comments, no blank lines)."""
    clean = []
    with open(filename) as file:
        for line in file:
            line = line.strip()
            if line != "" and not line.startswith("%"):
                clean.append(line)
    return clean


def get_values(rows, year, city):
    """Return the values (floats) of the rows that match year and city."""
    values = []
    for row in rows:
        parts = row.split("\t")
        if int(parts[0]) == year and parts[1] == city:
            values.append(float(parts[2]))
    return values


rows = read_lines("weather.txt")
temps = []
temps.extend(get_values(rows, 2026, "Copenhagen"))   # [8.5]
temps.extend(get_values(rows, 2025, "Copenhagen"))   # [8.5, 9.5]
print(temps, round(sum(temps), 1))                   # [8.5, 9.5] 18.0
```

`extend` adds the **items** of a list. `append` would add the whole list as one item: `[[8.5], [9.5]]`.

---

# Recap: Block B

1. `while`, `break`, `continue`
2. `import random`: `randint`, `choice`
3. The debugger: breakpoint → start → step → variables
4. Patterns for the hand-in: filter lines, pick matching rows, convert, sum

---

# Worksheet

**11:05 until 12:00, with the TAs**

- **Core: Exercises 1, 2, 4 and 5** (Exercise 5 is the debugger). Then Exercise 3 and the Challenge if you have time
- One file per exercise. Type the code yourself
- **Hand-in 2 is due Monday 30 Nov at 18:00.** If you finish early, start Steps B and C
- Hand-in 2 also needs: the **week 2 quiz** (MCQ) on Absalon, the **AI declaration**, and the exact file names `handin2.py` and `handin2_project.py`

---

![bg](../../images/moebius/robot_back.png)

