---
title: PPDS B2 W2 M
description: Week 02 Monday - AI policy, functions, loops, debugging (2026 short version)
paginate: true
marp: true
html: true
---
![bg 90% right](../../images/logic_rabbits.png)

# PPDS Week 2: Monday

## AI policy, Functions, Loops & Debugging

23 Nov 2026

---

# Today's Plan

| Time  | What                                                   |
| ----- | ------------------------------------------------------ |
| 13:00 | Hand-in 1 today, CodeGrade, recap, **AI policy** |
| 13:15 | **Block A:** functions                           |
| 14:00 | *Break*                                              |
| 14:10 | **Block B:** loops and debugging                 |
| 14:55 | *Break*                                              |
| 15:05 | Worksheet with the TAs                                 |

<!--
TIMING: 160 min net. 13:00-13:15 opening (15 min), 13:15-14:00 functions (45), 14:10-14:55 loops + debugging (45), 15:05-16:00 worksheet (55).
Lists are NOT taught again today: they were taught on Wednesday of week 1. While loops, break and continue are on Wednesday.
-->

---

# Hand-in 1 is Due Today at 18:00

- Submit `handin1_1.py`, `handin1_2.py`, `handin1_3.py` and `handin1_project.py` in **CodeGrade**
- You pass with **more than 80%**. You need **50% by the deadline**
- **Do not use CodeGrade as your debugger.** Run and fix your code in VS Code first
- Only submit the `.py` files. The data file is added for you, so use the **file names exactly as specified**

**Hand-in 2 is released today at 18:00.**

---

<style scoped>
table {
  font-size: 22px;
}
</style>

# CodeGrade 1: Before You Submit

CodeGrade **runs or imports your file** and calls your functions. It checks **names and values**, not how your code looks.

| Check                                                                                                                   | Why                                                             |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Exact file name** from the hand-in text: `handin2.py`, not `Handin2 (2).py`                                 | Wrong name: every test fails                                    |
| **Exact function and variable names**, parameters in the given order                                              | A typo means *does not exist*                                 |
| Functions **`return`** the answer                                                                               | A `print` gives the test `None`                             |
| Test calls go at the **end** of the file, after the functions (from week 4: under `if __name__ == "__main__":`) | The tests import your file, so everything at the top level runs |
| Open data files **by name only**: `open("data.csv")`                                                            | `C:\Users\...` doesn't exist on CodeGrade                     |

Submit **only** the `.py` files the task names.

---

# CodeGrade 2: Submit Clean Code

Remove **everything you added to debug** before you submit:

```python
def get_data(data, year):
    print(data)                  # debug print: remove
    print("got here")            # debug print: remove
    # x = input("pause")         # leftover test: remove
    result = ...
    return result
```

- Keep **only** the prints the task asks for
- No `input()` unless the task asks for it (only Hand-in 0)
- No left-over test calls at the top level of the file

Extra output, `input()` and left-over test code can **break the tests**.

**Then:** run the file once in VS Code, top to bottom, with no errors.

---

# CodeGrade 3: Reading the Feedback

Each test is one row: **green** passed, **red** failed. Open a red row to read:
**what was tested · expected · got · hint**

1. **Start with the first red test.** If your file doesn't run or import, every test fails with the same error: fix that one first.
2. **Read the last line of the error first**, then the line number.
3. **Reproduce it in VS Code**: call the same function with the same input.
4. **Fix, run locally, submit again.** You can submit as many times as you want.

---

<style scoped>
table {
  font-size: 25px;
}
</style>

# CodeGrade 4: Reading the Feedback

| You see                                           | It usually means                                   |
| ------------------------------------------------- | -------------------------------------------------- |
| `ModuleNotFoundError` / *could not find file* | Wrong file name                                    |
| `AttributeError` / `NameError`                | Wrong or misspelled function or variable name      |
| *Expected 41, got None*                         | `print` instead of `return`                    |
| *Expected 41, got 40*                           | Logic bug: check your loop, `range` or condition |
| Output has extra lines                            | A debug `print()` is still in your code          |
| `FileNotFoundError`                             | Data file name misspelled, or a full path          |
| `EOFError` / timeout                            | `input()` or `plt.show()` at the top level     |

> **Pass mark: more than 80%.** CodeGrade is not your debugger: debug in VS Code, submit when it works.

---

<style>
section.top-title {
  justify-content: flex-start;
  padding-top: 80px;
}

section.top-title h1 {
  position: absolute;
  top: 50px;
  left: 50px;
  right: 50px;
  text-align: center;
  margin: 0;
  z-index: 10;
}
</style>


<!-- _class: top-title -->
# CodeGrade 5: Looking at errors in CodeGrade

![bg 59%](debug_img/auto_test.png)


---

<!-- _color: green -->

# AI and Learning 

![bg right](../../images/moebius/robot_play01.png)

<!--
TIMING: 10 minutes live. The full guide stays on Absalon.
-->

---

# The Rules

- **Exam (ITX): no AI and no internet.** Only paper notes and your uploaded PDF of notes
- **Hand-ins:** you may use AI to learn, but **you must explain how you used it**: there is an AI declaration with every hand-in
- Your hand-in must be **your own work**. If you cannot explain your code, it does not count as understanding

![bg left 90%](../../images/genai/benefits.png)

---

# Good Uses and Bad Uses

**Appropriate**

- Explaining an error message or code you don't understand
- Breaking a problem into steps
- Making extra practice questions and quizzing you
- Fixing a *syntax* error, after you tried

**Inappropriate**

- Generating a full hand-in solution
- Copying code you cannot explain
- Sharing AI answers with classmates

---

# How to Use AI to Learn

1. **Try first.** Spend 10 minutes on the problem before you ask
2. **Ask for an explanation, not the answer:** "Explain this error line by line"
3. **Check against the course materials.** AI can be wrong or out of date
4. **Re-write the answer in your own words,** then test it in VS Code
5. **Write down what you used it for** (for the declaration)

> The exam has **no AI**. If AI wrote your hand-in, you will not be ready for it.

---

# Key Things from KU

- **Transparency:** say where you used AI
- **Honesty:** do not hand in work that is not yours
- **Respect for other people's work**

<!--
The longer AI guide (strategies, study tips) is on Absalon: see 2025 deck w02_01_use_ai_tools.md for the material.
-->

---

![bg](../../images/rabbit_toy.png)

---

# Recap: Predict the Output

```python
line = "  2021,Male,42.1\n"
parts = line.strip().split(",")
print(parts)
print(float(parts[2]) + 1)

fruits = ["apple", "pear"]
fruits.append("kiwi")
print(len(fruits), fruits[-1])
```

Talk to your neighbour, then check on the next slide.

---

# Recap: Answers

```python
line = "  2021,Male,42.1\n"
parts = line.strip().split(",")
print(parts)                  # ['2021', 'Male', '42.1']   split gives strings
print(float(parts[2]) + 1)    # 43.1                       convert before adding

fruits = ["apple", "pear"]
fruits.append("kiwi")
print(len(fruits), fruits[-1])    # 3 kiwi
```
---

<!-- _color: blue -->

# Block A: Functions<!--fit-->

![bg right](../../images/dog_fetch01.png)

---

# What is a Function?

A function bundles a piece of code and gives it a **name**. You can **call** it many times, with different inputs.

Why functions?

1. **Readable:** small named pieces are easier to understand
2. **Reusable:** don't write almost the same code many times
3. **Testable:** you can check one piece at a time

You already use functions: `print()`, `len()`, `input()`, `int()`.

---

# Calling a Function

Functions take **arguments** in and give a **return value** back.

```python
length_of_hello = len("hello")     # "hello" is the argument, 5 is the return value
print(length_of_hello)
print(max([3, 9, 4]))               # 9
```

A call is the function name followed by parentheses.

---

# Defining Your Own: `def` and `return`

```python
def add(a, b):
    """Return the sum of a and b."""
    return a + b

print(add(2, 3))        # 5
result = add(10, 20)
print(result)           # 30
```

- `def name(parameters):` starts the function. The body is **indented**
- `return` sends a value back to the caller and **ends** the function
- Nothing runs inside the function until you **call** it

---

# `print` vs `return`

```python
def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)     # prints 5, but x is None
y = add_return(2, 3)    # prints nothing, y is 5
print(x, y)             # None 5
```

`print` **shows** a value. `return` **gives it back** so you can use it. Your hand-ins need `return`.

---

# Default Arguments

A parameter with a default value is optional:

```python
def greet(name, greeting="Hello"):
    return greeting + ", " + name + "!"

print(greet("Maja"))               # Hello, Maja!
print(greet("Maja", "Hej"))        # Hej, Maja!
print(greet("Maja", greeting="Hi"))  # Hi, Maja!
```

Parameters with defaults go **after** parameters without defaults.

---

# Docstrings

In VS Code, hover over a function to see its help text. Write that text as a **docstring**: the first line inside the function.

```python
def area(width, height):
    """Return the area of a rectangle."""
    return width * height
```

**In this course we expect simple docstrings for every function you hand in.**

---

# Scope: Local and Global

Variables created **inside** a function are **local**: they live only while the function runs.

```python
a = 2

def my_f():
    a = 3          # a new, local a
    return a

print(my_f())      # 3
print(a)           # 2   the global a was not changed
```

Python looks for a name in the function first, then in the file (global), then in the built-ins.

---

<style scoped>
pre {
font-size: 20px;
}
</style>

# Code-Along 1: Functions with Animals

**Step 1:** `def`, `return` and a docstring

```python
def count_letters(animal):
    """Return the number of letters in an animal name."""
    return len(animal)

print(count_letters("cat"))       # 3
print(count_letters("rabbit"))    # 6
```

**Step 2:** `%` gives the remainder: `n % 2` is 0 (even) or 1 (odd)

```python
def even_or_odd(number):
    """Return "even" or "odd" for a whole number."""
    words = ["even", "odd"]
    return words[number % 2]

print(even_or_odd(3))    # odd
print(even_or_odd(6))    # even
```

<!--
Code in monday_code_along.py. The remainder is used as an index into the list: no if needed (if comes on Wednesday).
The worksheet uses the same trick with % 12 for the zodiac wheel.
-->

---

<style scoped>
pre {
font-size: 20px;
}
</style>

# Code-Along 2: Putting Functions Together

**Step 3:** a function that calls other functions, with a default argument

```python
def describe(animal, size="small"):
    """Return a sentence about an animal name with default argument"""
    n = count_letters(animal)          # n is local: it only exists in here
    return "A " + size + " " + animal + ": " + str(n) + " letters, " + even_or_odd(n)

print(describe("cat"))            # A small cat: 3 letters, odd
print(describe("horse", "big"))   # A big horse: 5 letters, odd
```

**Step 4:** `print` vs `return`, again

```python
def describe_print(animal):
    """Print (not return) a sentence about an animal."""
    print(animal + ": " + even_or_odd(count_letters(animal)))

x = describe_print("rabbit")      # rabbit: even
print(x)                          # None
```

---

# Recap: Block A

1. `def name(parameters):` and `return`
2. `print` shows, `return` gives back
3. Default arguments
4. Docstrings
5. Local and global scope

**Break (10 min).**

---

![bg right](../../images/bugs-2.png)

<!-- _color: green -->

# Break ☕️<!--fit-->

---

<!-- _color: pink -->

# Block B: Loops and Debugging<!--fit-->

![bg cover](../../images/dog_loops.png)

---

# The `for` Loop

A `for` loop repeats a block once for every item in a container:

```python
for variable in container:
    code block
```

```python
for animal in ["cat", "dog", "bird"]:
    print(animal)

for letter in "Hej":
    print(letter)
```

The **indented** block is what repeats.

---

# `range()`

`range()` gives a sequence of numbers to loop over:

```python
for i in range(4):          # 0, 1, 2, 3
    print(i)

for i in range(2, 6):       # 2, 3, 4, 5      end is not included
    print(i)

for i in range(0, 10, 5):   # 0, 5            step of 5
    print(i)
```

`range(n)` starts at **0** and stops **before** `n`.

---

# Pattern: Counting and Adding Up

Start a variable **before** the loop and update it **inside**:

```python
numbers = [4, 8, 15, 16]

total = 0
count = 0
for n in numbers:
    total += n
    count += 1

print(total, count, total / count)    # 43 4 10.75
```

You will use this pattern in Hand-in 2: counting how many rounds the hero wins.

---

# Loops and Files

A file is itself a sequence of lines, so you can loop over it:

```python
with open("hello.txt", "w") as file:      # first make a small file
    file.write("Hello\nWorld\n")

with open("hello.txt", "r") as file:
    for line in file:
        print(line.strip())
```

`strip()` removes the newline at the end of each line.

---

<style scoped>
pre {
font-size: 16px;
}
</style>

# Code-Along: Loop + Function

Back to the animals from Block A: now for a **whole list**.

**Step 5:** loop and print

```python
animals = ["cat", "dog", "horse", "rabbit", "ox"]

for animal in animals:
    print(animal, even_or_odd(count_letters(animal)))    # cat odd, dog odd, ...
```

**Step 6:** a loop inside a function that builds a list

```python
def parity_list(animals):
    """Return a list with "even" or "odd" for each animal name."""
    results = []                       # empty list BEFORE the loop
    for animal in animals:
        results.append(even_or_odd(count_letters(animal)))
    return results                     # return AFTER the loop

results = parity_list(animals)
print(results)                  # ['odd', 'odd', 'odd', 'even', 'even']
print(results.count("even"))    # 2
```

<!--
Uses count_letters() and even_or_odd() from Code-Along 1 (Block A): keep them at the top of the file.
Code in monday_code_along.py. Worksheet Exercise 4 uses the same pattern with the zodiac.
-->

<!-- Show: move "return results" one indent in, run it, and see that only ['odd'] comes back. -->

---

<!-- _color: red -->

# Debugging<!--fit-->

![bg cover](../../images/bugs-1.png)

---

# Reading an Error Message (again)

Read the **last line first**, then the line number.

| Error                 | Usually means                                               |
| --------------------- | ----------------------------------------------------------- |
| `SyntaxError`       | Python can't read the line: missing quote, bracket or colon |
| `NameError`         | A name doesn't exist: typo, or created too late             |
| `TypeError`         | Wrong kind of value: `"I am " + 20`                       |
| `IndexError`        | List index too big: `fruits[5]` on 3 items                |
| `ZeroDivisionError` | Division by 0                                               |

---

# Debugging with `print()`

```python
x = 4
x += 1
print(x)         # 5
x //= 0          # the program stops here: ZeroDivisionError
print(x)
x **= 2
```

Add `print()` before and after suspicious lines. The **last print that shows** is just before the bug.

The VS Code debugger (breakpoints) comes on Wednesday.

---

# Debugging by Commenting Out

```python
x = 4
x += 1
# x //= 0        # commented out: this is the line that breaks
x **= 2
x %= 5
print(x)         # now it runs
```

Comment out lines to find the one that breaks the program. **Tip:** use `Ctrl+/` (`Cmd+/` on Mac).

---

# Recap: Block B

1. `for` loops over lists, strings, files and `range()`
2. Counting and adding up with a variable updated in the loop
3. A loop inside a function that returns a result
4. Reading error messages (last line first), `print()` debugging, commenting out

**Wednesday:** `if`/`elif`/`else`, `while`, `break`, `random`, the VS Code debugger. Then you can finish Hand-in 2.

---
<style scoped>
table {
  font-size: 25px;
}
</style>
# Hand-in 2: Work in Three Steps

| Step        | What                                                                      | When you can do it |
| ----------- | ------------------------------------------------------------------------- | ------------------ |
| **A** | Part 1: monster levels and `roll_dice(sides)` (needs `import random`) | today              |
| **B** | Part 1: `game_play()`: compare rounds, decide the winner (needs `if`) | after Wednesday    |
| **C** | Part 2 project: `read_data()` and `get_data()`                        | after Wednesday    |

**For Step A today:** `random` is a module of ready-made code (more on Wednesday).

```python
import random                    # at the top of your file
print(random.randint(1, 6))      # a whole number from 1 to 6, both ends included
```

Plus the **week 2 quiz** (MCQ) on Absalon.

---

# Worksheet

**15:05 onwards, with the TAs**

- Work through the exercises **in order**
- **Exercises 1-4 first**; the Challenge if you finish early
- One file per exercise. Type the code yourself
- Each function needs a **docstring**
- Stuck? Last line of the error first, then a neighbour or a TA

---

![bg](../../images/moebius/robot_back.png)
