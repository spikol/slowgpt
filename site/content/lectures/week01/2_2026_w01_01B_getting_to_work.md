---
title: PPDS B2 w01 
description: The Way of the Program revised (2026 short live version)
paginate: true
marp: true

style: |
  .columns {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
---
![bg](../../images/hand_work.png)
<!-- _color: white -->
# Let's get coding - Day 1<!--fit-->
### Daniel Spikol
16 Nov 2026


---
# Intended Learning Outcomes:
### Knowledge, Skills, Competencies
1. Use Visual Studio Code to write and run Python
2. Get a fast and fun overview of Python: variables, numbers, strings, errors
3. Craft some code of your own

<!--
TIMING for this deck: 13:45-14:40 (55 min). Students type along from the first slide.
Roughly: setup + hello world 12 min, variables/types 15 min, errors + input 10 min, strings 15 min, recap 3 min.
Worksheet 14:50 onwards. Extra slides at the very end are NOT covered live.
-->

---

# Is Python Working on Your Laptop?

![bg left 75%](../../images/install/install_page.png)

- Open VS Code now
- Bottom right (with a `.py` file open) it should show the **Miniconda** Python
- Not installed or issues, then use https://python-playground.com/
- More install help: **Wednesday 13:00** or later today 
  
---
<style>
section.top-title {
  justify-content: flex-start;
  padding-top: 80px;
}

section.top-title h1 {
  position: absolute;
  top: 10px;
  left: 50px;
  right: 50px;
  text-align: center;
  margin: 0;
  z-index: 10;
}

section.top-title .bottom-ref {
  position: absolute;
  bottom: 30px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 0.5em;
  margin: 0;
  z-index: 10;
}
</style>

<!-- _class: top-title -->
# The VS Code Window

![bg 70%](../../images/code_iface/coding.png)

---
# The first `hello_world.py` file and program

1. If you haven't created a directory (folder) for the course, do it now (**definitely not in OneDrive**)
2. Create a Python file called `hello_world.py` and save it in that directory
3. Save it somewhere like this: `Documents/courses_2026/hello_world.py`

---


![bg 80%](../../images/code_iface/hello_coffee_vscode.png)


---

# Hello World (code along)

``` python
# Hello out there

print("Hello World")
```

Type it, save it (Ctrl+S / Cmd+S), and press **▶ Run**.

``` python
# The day when we start programming

feeling_emo = "excited"

print("We are ready!")

print(feeling_emo)

print("I feel " + feeling_emo)
```

**Predict the output first, then run it.**

---

# What did we just write?

<div class="columns">
<div>

``` python
# The day when we start programming

feeling_emo = "excited"

print("We are ready!")

print(feeling_emo)

print("I feel " + feeling_emo)
```
Terminal
``` 
We are ready!
excited
I feel excited
```
</div>

<div>

`#` starts a **comment**; Python ignores it

`feeling_emo = "excited"` creates a **variable**. Notice `feeling_emo` has no quotes

`print()` is a built-in **function**. Notice the quotes around text

`+` joins strings (**concatenation**)

The output appears in the **terminal**
</div>
</div>

---

# Variables

**Variables** are names that can be assigned a value and then used to refer to that value throughout your code.

`my_var = "hello"`

- You assign with `=`, the **assignment operator**: name on the left, value on the right
- Name them wisely and with intent
- Names may contain letters, digits and `_`, but **cannot begin with a digit**

```python
1_var = "error"        # SyntaxError: invalid decimal literal
```

---

# Operators, Functions and Comments

- An **operator** is a symbol, such as `+`, that does something with the values around it
- A **function** is code that does one task and is run by calling its name, like `print()`. You will write your own in week 2
- A **comment** starts with `#`. Python ignores it. **Commenting out** a line lets you test without deleting code

```python
my_coffee = "espresso"
print(my_coffee + my_coffee)     # addition operator on two strings
# print("this line does not run")
```

---

# Data Types, Numbers and Converting

| Type | Name | Example |
| --- | --- | --- |
| Text | `str` | `"Hello World"` |
| Whole number | `int` | `42` |
| Decimal number | `float` | `3.14` |

```python
print(7 + 2, 7 - 2, 7 * 2)    # 9 5 14
print(7 / 2, 2 ** 3)          # 3.5 8     / always gives a float; ** is power
print("I am " + str(20))      # I am 20   convert before joining text and numbers
print(int("5") + 1)           # 6
```

`"I am " + 20` is a `TypeError`. We will meet more numeric tools on Wednesday.

---
<!-- _color: yellow -->
![bg](../../images/bugs-2.png)

# Bugs <!--fit-->
Everyone gets errors. Read them.

---

# Reading an Error Message

```python
pring("hello")
```
```
  File "hello_world.py", line 1, in <module>
    pring("hello")
    ^^^^^
NameError: name 'pring' is not defined. Did you mean: 'print'?
```

Read the **last line first**: the error type and a hint. Then look at the line number.

---

# Three Errors You Will See All the Time

| Error | Usually means | Example |
| --- | --- | --- |
| `SyntaxError` | Python can't read the line: missing quote or bracket | `print("hell)` |
| `NameError` | A name that doesn't exist: typo or never created | `print(feeling_bug)` |
| `TypeError` | The wrong kind of value: text + number | `"I am " + 20` |

**Your turn:** break your `hello_world.py` on purpose, run it, read the last line, then fix it.

---

# `input()`: Ask the User

```python
user_input = input("Hey, what's up? ")
print("You said: " + user_input)
```

- `input()` shows the **prompt** and waits for you to type and press Enter
- It always gives back a **string**
- For a number, convert it: `age = int(input("Age: "))`

---

# Strings: the Basics

A string is a sequence of characters, written inside quotes:

```python
str1 = "Hello"          # double quotes
str2 = 'Hej'            # single quotes: exactly the same
str3 = '''Wow, Hello
World in two lines!'''  # triple quotes: can span several lines

print(str1 + " / " + str2)      # + joins strings
print(len("hello world"))       # 11 characters, spaces count
```

---
# Strings: Indexing

| H    | E    | L    | L    | O    |      | W    | O    | R    | L    | D    |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    | 8    | 9    | 10   |

- **Zero-based:** the first character is index **0**
- **Negative:** **-1** is the last character, **-2** the one before, and so on

```python
my_str = "hello"
print(my_str[0])     # h
print(my_str[2])     # l
print(my_str[-1])    # o
```

---
# Strings: Slicing

`my_str[start:end]` gives the characters from `start` up to, **but not including**, `end`.

```python
my_str = "hello"
print(my_str[1:4])    # ell
print(my_str[:2])     # he     leave out start: from the beginning
print(my_str[2:])     # llo    leave out end: to the end
print(my_str[-3:])    # llo    the last three characters
```

"Python" is indices 0 to 5, so `"PythonProgramming"[0:6]`, not `[0:5]`. The end index is the one **after** the last character you want.

---
# Strings: Slicing with a Step (live demo)

`my_str[start:end:step]` takes every `step`-th character.

```python
my_str = "ABCDEFGH"
print(my_str[::2])     # ACEG      every second character
print(my_str[::-1])    # HGFEDCBA  a negative step walks backwards: reverses the string
```

**Why does `[::-1]` reverse the string?** Step -1 means "one at a time, going backwards", and leaving out start and end means "the whole string".

*You will need this in the worksheet.*

---

# Recap: What We Explored

1. VS Code: write a `.py` file and run it
2. Variables and naming rules, comments
3. `print()`, `input()`, `len()` and other built-in functions
4. Data types: `str`, `int`, `float`, and converting between them
5. Error messages: read the last line first
6. Strings: `+`, `len()`, indexing, slicing, step

---

# Breaking a Programming Problem Down

1. **Understand the problem clearly**
2. **Break the problem into smaller steps**
   - Divide the task into manageable parts, focusing on one action at a time
3. **Translate steps into code**
   - For each step, write a small, clear block of code
   - Use comments to explain each block
4. **Test incrementally**
5. **Iterate and debug**

---

# Worksheet on Absalon

- Work through the exercises **in order**
- **Exercises 1-5 first**; Exercise 6 and the Challenge if you finish early
- Type the code yourself, one file per exercise
- Error? **Read the last line first**, then ask a neighbour or a TA
- Self-study: the **Extra slides** at the end of this deck

---

![bg ](../../images/moebius/robot_back.png)

---
<!-- _color: black -->
# Extra slides: not covered live <!--fit-->
Try these yourself, or we meet them on Wednesday

---

# Extra: Two Ways to Run Python

**1. Run a script** (what we have done): write a `.py` file, press **▶ Run**.

**2. Interactive mode**: type `python` in the Anaconda Prompt (Windows) or Terminal (Mac). Python answers each line straight away:

```
>>> 7 * 6
42
>>> "ha" * 3
'hahaha'
```

To leave interactive mode, type `exit()` and press Enter.

**If you are in interactive mode (`>>>`) you can't run your scripts!**

---

# Extra: Asking Python for a Type

Use `type()` to ask Python what kind of value something is:

```python
print(type("Hello"))   # <class 'str'>
print(type(42))        # <class 'int'>
print(type(3.14))      # <class 'float'>
print(type("42"))      # <class 'str'>  ...quotes make it text!
```

---

# Extra: More String Operators

You can't do maths on strings (`'eggs' / 'easy'` is illegal), but two more operators work:

```python
print("Spam" * 3)            # SpamSpamSpam    repeats (the other value must be an int)
print("ux" in "Linux")       # True            test: is it inside?
```

`4 * 3` is `4 + 4 + 4`, and `'Spam' * 3` is `'Spam' + 'Spam' + 'Spam'`.

---

# Extra: Exercise (try it yourself)

1. Create three variables:
   - `firstname` with your first name
   - `lastname` with your last name
   - `age` with your age
2. Print them so the output looks like:

```
Name: myfirstname mylastname
Age: myage
```

*Hint: `age` is a number. What do you need to do before you can add it to a string?*

---
# Extra: Solution

```python
firstname = "Maja"
lastname = "Hansen"
age = 21

print("Name: " + firstname + " " + lastname)
print("Age: " + str(age))
```

```
Name: Maja Hansen
Age: 21
```

This is a simple way of building a string. Better ways (string formatting) come later.

