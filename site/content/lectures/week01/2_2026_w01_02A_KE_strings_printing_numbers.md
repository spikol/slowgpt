---
title: PPDS B2
description: Week 01 Wednesday, Part A - Strings, printing, numbers (2026 short version)
paginate: true
marp: true
---


<!-- _color: dark blue -->
# PPDS Week 1: Wednesday
## Strings, Printing & Numbers

18 Nov 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 09:00 | Recap, Hand-in 1, CodeGrade |
| 09:15 | **Lecture A:** string methods, printing, numbers, `import` |
| 10:00 | *Break* |
| 10:10 | **Lecture B:** lists and files |
| 10:55 | *Break* |
| 11:05 | Worksheet with the TAs (until 12:00) |
| 13:00 | *Afternoon:* Install Python workshop (outside class time) |

<!--
TIMING: class is 09:00-12:00, about 160 min net with two 10 min breaks (15 + 45 + 45 + 55 min).
09:00-09:15: recap, Hand-in 1, CodeGrade. Anyone who still has no working Python gets a TA at their desk right now.
09:15-10:00: this deck, from "Section: String methods" onwards (45 min).
-->

---

# Is Python Still Not Working?

- Today's class needs a working Python.
- Follow the Absalon page **Python install information**
- No luck yet? Use https://python-playground.com/ for today
- **Install Python workshop: this afternoon at 13:00**


---
# Disable Copilot in VSCode

**Turn off code suggestions**

[https://code.visualstudio.com/docs/setup/copilot#_remove-ai-features-from-vs-code](https://code.visualstudio.com/docs/setup/copilot#_remove-ai-features-from-vs-code)

Shorted link --> [kortlink.dk/2ve5r](kortlink.dk/2ve5r)


You can easily turn it on again. So **PLEASE** turn it off when doing the exercises and hands-in.

---

# Python REPL (Read-Eval-Print Loop)

**In VSCode** Command/Ctrl+Shift+P --> search for 'Toogle Terminal'

**Alternative** Open a terminal in the OS.

```bash
python
>>> "ring! "*3
'ring! ring! ring! '
```
---
# Recap from Monday: Predict the Output

```python
word = "Copenhagen"
print(word[:3])
print(word[-4:])
print(word[::-1])
print(len(word))
print("I am " + str(20))
```

Talk to your neighbour. Check you answer with python REPL <!-- Then check on the next slide. -->

---

<!-- # Recap: Answers

```python
word = "Copenhagen"
print(word[:3])           # Cop
print(word[-4:])          # agen        the last four characters
print(word[::-1])         # negahnepoC  reversed
print(len(word))          # 10
print("I am " + str(20))  # I am 20     numbers need str() before +
```

Read the **last line** of an error first. Every error you meet today is also a hint.

--- -->

# Hand-in 1

**Handed out Monday 16 Nov at 18:00 · due Monday 23 Nov at 18:00**

- Fix syntax errors
- Strings and reading a file
- San Jose COVID deaths data
- The week 1 quiz (MCQ) on Absalon

Today's lectures and worksheet give you **all the tools** for it. The worksheet at the end is a warm-up for the hand-in.

---

# CodeGrade: What to Expect

- You submit your hand-in in **CodeGrade**, linked from Absalon
- **Automatic tests** run on your code and show which ones pass
- You need **more than 80%** to pass, and **50% by the deadline** each week

**Daniel has made a video on how to upload to CodeGrade**

<!--
Teacher: do a 5 min live demo with a tiny example file. Adjust this slide to the actual CodeGrade set-up for Hand-in 1 (steps and screenshots), and add the Study Cafe quiz for Bioinformatics (see Absalon) if it is relevant to this group.
-->

---

# Today: Python data types

A data type tells Python what kind of value something is and that decides what you can do with it.

Use `type()` to ask Python what kind of value something is:

```python
type("Hello")     # <class 'str'> string
type(42)          # <class 'int'> integer
type(3.14)        # <class 'float'> float
type(True)        # <class 'boolean'>  boolean
type([5, 7, 9])   # <class 'list'> list  
```

---

<!-- _color: darkblue -->
# Section: String Methods

```python
>>> "Hello World".swapcase()
'hELLO wORLD'
```

<!--
TIMING: 09:15-09:27 (12 min)
-->

---

# String methods

A **method** is a function that belongs to a value. You call it with a dot: `text.upper()`.

```python
text = "  Hello, World  "

print(text.strip())          # 'Hello, World'    removes spaces at both ends
print(text.lower())          # '  hello, world  '
print(text.upper())          # '  HELLO, WORLD  '
print(text.title())          # 'Hello, World'    first letter in each word upper case
print(text)                  # unchanged! methods return a NEW string
```

---
# Strings are immutable

“Immutable” means the string can’t be changed after it’s created. You can’t alter a letter inside an existing string, but you can use a string to create a new modified string.

```python
>>> word = "Frederiksberg"
>>> word.upper()
'FREDERIKSBERG'
>>> word
"Frederiksberg"
```

---

# Searching, Splitting and Joining

```python
data = "apple,banana,cherry"

print(data.split(","))                  # ['apple', 'banana', 'cherry']   string -> list
print("-".join(["a", "b", "c"]))        # a-b-c                           list -> string
print(data.replace("apple", "kiwi"))    # kiwi,banana,cherry
print(data.count("a"))                  # 4        how many times
print(data.find("banana"))              # 6        index where it starts (-1 if missing)
print("an" in data)                     # True     is it inside? (boolean)
```

| Method | Does |
| --- | --- |
| `strip()` `lower()` `upper()` `title()` | clean / change case |
| `replace(old, new)` `split(sep)` `join(list)` | change / cut up / glue together |
| `count(x)` `find(x)` | search |

---

# Method chaining

Call multiple methods on a value in a single, continuous line of code.

```python
>>> word = "Frederiksberg"
>>> word.upper().find("FREDE")
0
```

---

# Code-Along: snake_case to PascalCase

Turn `"number_of_donuts"` into `"NumberOfDonuts"`.

**Predict each print before you run it.**

```python
snake = "number_of_donuts"

# Step 1: 
temp = snake.replace("_", " ")
print(temp)             

# Step 2: 
temp = temp.title()
print(temp)            

# Step 3: 
pascal = temp.replace(" ", "")
print(pascal)           
```

---

<!-- _color: orange -->
# Section: Printing and f-strings

```python
# Minutes to hours and minutes
minutes = 125
print(f"Hello {name}, you are {age}")
```

<!--
TIMING: 09:27-09:35 (8 min)
-->

---

# `print()` and f-strings

```python
name = "Alice"
age = 25

print("My age is", age)                  # My age is 25   commas add spaces and convert numbers
print("Hello " + name)                   # Hello Alice    +  works with strings only
print(f"Hello {name}, you are {age}")    # Hello Alice, you are 25
```

An **f-string** has an `f` before the quotes and `{ }` around anything you want inserted. No `str()` needed.

```python
print(f"Next year you will be {age + 1}")   # you can calculate inside { }
print(f"Shouting: {name.upper()}")          # ...and call methods
```

---

# Making Numbers Look Nice

```python
price = 19.5 # float
pi = 3.14159 # float
people = 1000000 # interger

print(f"Price: {price:.2f}")        # Price: 19.50       2 decimals
print(f"Pi is about {pi:.2f}")      # Pi is about 3.14
print(f"Population: {people:,}")    # Population: 1,000,000
```

The `:` inside `{ }` says *how* to show the value:

- `.2f` means 2 decimal places
- `,` means thousands separators

---

<!-- _color: orange -->
# Section: Numbers and Booleans

```python
is_raining = True
is_sunny = False
number = 4 * 9

print(is_raining and is_sunny)  # False
print(number > 50)   # False
```

<!--
TIMING: 09:35-09:55 (20 min)
-->

---

# Arithmetic Operators

```python
a = 17
b = 5

print(a + b)    # 22   addition
print(a - b)    # 12   subtraction
print(a * b)    # 85   multiplication
print(a / b)    # 3.4  division: always a float
print(a // b)   # 3    integer division: rounds down
print(a % b)    # 2    modulo: the remainder
print(a ** 2)   # 289  power
```

Most confusing: `/` gives `3.4`, `//` gives `3`, and `%` gives what is left over (`17 = 3 * 5 + 2`).

---

# Code-Along: Order of Operations

**Predict each print before you run it.**

```python
print(2 + 3 * 4)        #   * before +
print((2 + 3) * 4)      #   parentheses first

# Common mistake: an average
print(4 + 6 / 2)        #  divides only 6!
print((4 + 6) / 2)      #  what we wanted

# Minutes to hours and minutes
minutes = 125
print(f"{minutes // 60} h {minutes % 60} min")
```

**Use parentheses when in doubt.**

---

# Shortcuts and Type Conversion

```python
x = 10
x += 5      # same as x = x + 5     now 15
x *= 2      # same as x = x * 2     now 30
x //= 7     # same as x = x // 7    now 4
```

```python
print(int(19.99))     # 19     int() cuts off the decimals, it does not round
print(round(19.99))   # 20     round() rounds
print(float(5))       # 5.0
print(int("42"))      # 42     from a string
```

`int("42.5")` is an error. Do `int(float("42.5"))` instead.

---
# Booleans

Booleans represent one of two values: True or False.

```python
is_student = True
is_employee = False
print(is_student) # True
print(is_employee) # False

is_nice = Maybe # NameError: name 'Maybe' is not defined
```

___
<style scoped>
pre {
font-size: 20px;
}
</style>

# Comparisons and Booleans


A comparison gives a **boolean**: `True` or `False`.

```python
a = 10
b = 20
print(a < b)     # True    a less than b
print(a == b)    # False   == asks "equal?"   (a single = assigns!)
print(a != b)    # True    not equal
print(a >= 10)   # True    a equal to or greater than 10
```

Combine them with `and`, `or`, `not`:

```python
age = 20
is_student = True
print(age >= 18 and is_student)    # True
print(age < 18 or is_student)      # True
print(not is_student)              # False
```

*We use booleans to make decisions with `if` next week.*

---

# `import`: Using Other People's Code

Python comes with **modules**: code files you can use after an `import`.

```python
import math

print(math.sqrt(16))       # 4.0
print(math.pi)             # 3.141592653589793
print(math.floor(3.7))     # 3
print(math.ceil(3.2))      # 4
```

- `math.sqrt` means "the `sqrt` function from the `math` module"
- Put `import` lines at the **top** of your file
- Later we use modules for data science: NumPy, Pandas, Matplotlib

---

# Recap: Lecture A

1. **String methods:** `strip`, `lower`, `upper`, `title`, `replace`, `split`, `join`, `count`, `find`
2. **f-strings:** `f"... {value:.2f} ..."`
3. **Numbers:** `+ - * / // % **`, parentheses, `+=`
4. **Conversion:** `int`, `float`, `str`, and `round`
5. **Booleans:** `== != < > <= >=`, `and or not`
6. **`import math`**

**Break** then lists and files.

---
<!-- _color: orange -->
# Break <!--fit-->

