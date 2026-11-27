# Week 02 Monday - Worksheet: The Zodiac Wheel

23 Nov 2026

**Time:** about 55 minutes with the TAs. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Then do 5 and 6, and the Challenge if you finish early. Then start **Hand-in 2, Step A** (`roll_dice`).

**How to work:**

- One file per exercise (for example, `ex1.py`), in your course folder, **not in OneDrive**.
- Type the code yourself. Every function you write needs a **docstring**.
- Error? **Read the last line first**, then the line number.
- Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

## The Wheel

![Chinese zodiac wheel](../../../images/chinese-zodiac.png)

The Chinese zodiac has **12 animals** in a fixed order: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, Pig. Each year belongs to one animal, and the cycle repeats every 12 years.

**The wheel is your test data.** Every time your code prints an animal, check it against the wheel.

---

### Exercise 0: Read the wheel (paper, 5 min)

**Objective:** Find the pattern before you write code.

1. Find your own birth year on the wheel. Which animal is it?
2. Look at the **Rat** spoke: 1984, 1996, 2008, 2020. How far apart are the years?
3. 1996 is a Rat year. Rat is the **first** animal, so we give it **index 0**. Fill in the table with a calculator or in your head:

| Year | `year - 1996` | `(year - 1996) % 12` | Animal at that index | Wheel says |
| ---- | ---- | ---- | ---- | ---- |
| 1996 | 0 | 0 | Rat | Rat |
| 2000 | | | | |
| 2026 | | | | |
| 1994 | | | | |

4. For 1994, `year - 1996` is **negative**. Type `-2 % 12` into the Python shell. What do you get? Does it match the wheel?

---

### Exercise 1: The zodiac function

**Objective:** `def`, a parameter, a docstring and `return` (slides: *Defining Your Own*, *Docstrings*, *Code-Along 1: Functions with Animals*). Same trick as `even_or_odd()`, but with `% 12`.

Write a function `get_zodiac(year)` that takes a year (an integer) and **returns** the animal as a string.

```python
def get_zodiac(year):
    """Return the Chinese zodiac animal for a year."""
    zodiacs = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
               "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]

    # TODO: calculate the index with % and return the animal
    ___________


print(get_zodiac(1996))    # Rat
print(get_zodiac(1994))    # Dog
print(get_zodiac(2000))    # Dragon
print(get_zodiac(2026))    # Horse
```

Then pick **two more years from the wheel** (one from the inner ring, one from the outer ring) and check that your function agrees.

You will use `get_zodiac()` in every exercise below, so keep it at the top of each file.

---

### Exercise 2: `print` vs `return`, and a default argument

**Objective:** See why functions need `return` and use a default argument (slides: *`print` vs `return`*, *Default Arguments*).

**a) Predict, then run.** Write your prediction on paper first.

```python
def print_zodiac(year):
    """Print the zodiac animal for a year."""
    zodiacs = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
               "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]
    print(zodiacs[(year - 1996) % 12])


animal = print_zodiac(1994)
print("The animal is", animal)
```

Why does the second line not say `Dog`?

**b) Write a function with a default argument.** `zodiac_sentence(year, name="Someone")` **returns** a sentence. Use `get_zodiac()` inside it, and `str()` to turn the year into text.

```python
print(zodiac_sentence(2000))            # Someone born in 2000 is a Dragon.
print(zodiac_sentence(1994, "Maja"))    # Maja born in 1994 is a Dog.
```

---

### Exercise 3: Draw the wheel with `for` and `range()`

**Objective:** Loop over `range()` with a start, stop and step (slides: *The `for` Loop*, *`range()`*).

**a) The outer ring.** Use one `for` loop and `range()` to print the **outer ring** of the wheel, 2017 to 2028:

```
2017 Rooster
2018 Dog
2019 Pig
...
2028 Monkey
```

Which number do you have to give `range()` as the end? Why?

**b) One spoke.** Print the four **Rat** years on the wheel (1984, 1996, 2008, 2020) with **one** `range()` and **no** list. *(Hint: the third argument of `range()`.)*

**c) Your own spoke.** Write `same_sign_years(year, count=4)` that **returns a list** of `count` years with the same animal as `year`, 12 years apart. Start with an empty list and `append()` inside the loop.

```python
print(same_sign_years(1994))       # [1994, 2006, 2018, 2030]
print(same_sign_years(1990, 3))    # [1990, 2002, 2014]
```

Check: are 1994, 2006 and 2018 on the same spoke of the wheel?

---

### Exercise 4: A whole team: lists and counting

**Objective:** A loop inside a function, and the counting pattern (slides: *Pattern: Counting and Adding Up*, *Code-Along: Loop + Function*).

The birth years of a team are:

```python
team = [1994, 2006, 2000, 1982, 2018, 1999, 2012]
```

1. Write `zodiac_list(years)` that **returns** a list with the animal of each year. Use `get_zodiac()`, a `for` loop and `append()`.
2. How many **Dogs** are in the team? Use the list method `count()` on your result.
3. Use the **counting pattern** (a `total` and a `count` that start at 0 **before** the loop) to print the total age in 2026, the number of people, and the average age.

**Expected output:**

```
['Dog', 'Dog', 'Dragon', 'Dog', 'Dog', 'Rabbit', 'Dragon']
4
171 7 24.428571428571427
```

---

### Exercise 5: Read the years from a file

**Objective:** Loop over a file, like in Hand-in 2 (slide: *Loops and Files*).

First create the data file. Run this once:

```python
with open("class_years.txt", "w") as file:
    file.write("2003\n2005\n2004\n1998\n2006\n2004\n")
```

Then write a program that opens `class_years.txt`, loops over the lines, and prints one line per year in this format. Use `strip()`, `int()` and `get_zodiac()`.

```
2003: Goat
2005: Rooster
2004: Monkey
1998: Tiger
2006: Dog
2004: Monkey
```

Finally, collect the years in a list while you loop, and print how many **Monkeys** there are (use `zodiac_list()` from Exercise 4).

---

### Exercise 6: Debug the zodiac program

**Objective:** Read error messages and find bugs that don't crash (slides: *Reading an Error Message*, *Debugging with `print()`*, *Debugging by Commenting Out*).

This program has **five** bugs. Copy it into `ex6.py` and run it. Fix **one** error at a time: read the **last line** of the error, then the line number, fix it, and run again.

```python
def get_zodiac(year)
    """Return the Chinese zodiac animal for a year."""
    zodiacs = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
               "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"]
    index = (year - 1996) % 13
    return zodiac[index]


years = ["1994", "2000", "2026", "2008"]
for year in years:
    print("Born in " + year + ": " + get_zodiac(year))
```

For each bug, write down: the **error type** (or "no error"), the **line**, and your **fix**.

| # | Error type | Line | Fix |
| ---- | ---- | ---- | ---- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

**Hint:** when the program runs, check every answer against **the wheel**. A program that runs can still be wrong. Add `print(index)` inside the function to see what is going on.

**Expected output when all bugs are fixed:**

```
Born in 1994: Dog
Born in 2000: Dragon
Born in 2026: Horse
Born in 2008: Rat
```

---

### Challenge (optional)

1. **One full turn.** Write `zodiac_wheel(start_year)` that **returns** a list of 12 strings like `"1984: Rat"`, one full turn of the wheel from `start_year`. Print `zodiac_wheel(1984)` one line at a time and compare it with the **inner ring** of the wheel (1984-1995).
2. **When is my year back?** Write `years_until_return(birth_year, now=2026)` that **returns** how many years until your animal comes round again. Use `%`, no `if`. Test it: `1994` gives `4`, `2005` gives `3`. What does `2014` give, and why?
3. **Think (no code yet).** The Chinese new year starts in late January or February, not on 1 January. Someone born on 10 January 1996 is actually a **Pig**, not a Rat. What extra information would `get_zodiac()` need? Which keyword from Wednesday would you use?

---

### Questions for Reflection

1. What is the difference between `print` and `return`? What did `print_zodiac()` give back in Exercise 2?
2. Why does `range(2017, 2029)` stop at 2028?
3. Why is `%` the right tool for something that goes round in a circle?
4. In Exercise 6, which bug was hardest to find, and why?

Next: start **Hand-in 2, Step A**. Wednesday gives you `if`, `random` and the VS Code debugger for Steps B and C.
