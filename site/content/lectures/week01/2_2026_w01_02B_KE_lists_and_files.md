---
title: PPDS B2
description: Week 01 Wednesday, Part B - Lists and files (2026 short version)
paginate: true
marp: true
---


<!-- _color: darkblue -->
# Lecture B
## Lists and Files

<!--
TIMING: 10:10-10:55 (45 min). Lists 20 min, files 22 min, wrap-up 3 min.
Worksheet from 11:05 (after a 10 min break), until 12:00.
-->

---

<!-- _color: darkgreen -->
# Section: Lists

```python
pocket_change = 30.4
random_stuff = ["rubber duck", 3, pocket_change, True, None] 
```
---

# Lists: Ordered Collections

Store multiple items in a single variable. In an ordered way.

```python
numbers = [1, 2, 3, 4, 5]
names = ["Alice", "Bob", "Charlie"]
mixed = [1, "hello", 3.14, True]     # types can be mixed
empty = []                             # an empty list
also_empty = list()                    # the same

print(len(numbers))                   # 5
```
---

# Indexing and slicing:
Selecting items and slices of a list.

```python
fruits = ["apple", "banana", "cherry", "date"]
print(fruits[0])        # apple         first item
print(fruits[-1])       # date          the last item
print(fruits[1:3])      # ['banana', 'cherry']   end index not included!
print(fruits[:3])       # ['apple', 'banana', 'cherry'] [0:3]
print(fruits[::-1])     # ['date', 'cherry', 'banana', 'apple'] reversed
```

---

# Unlike strings, lists are Mutable

```python
fruits = ["apple", "banana", "cherry", "date"]
fruits[1] = "blueberry"      # works: lists can be changed
print(fruits)                # ['apple', 'blueberry', 'cherry', 'date']

word = "hello"
word[0] = "H"                # TypeError: 'str' object does not support item assignment
```

To "change" a string, build a new one: `"H" + word[1:]`.

---

# List Methods and Functions

```python
cart = []
cart.append("apple")                 # add one item to the end
cart.append("banana")
cart.extend(["milk", "eggs"])        # add several items
cart.remove("banana")                # remove the first match
print(cart)                          # ['apple', 'milk', 'eggs']

print(len(cart))                     # 3
print("milk" in cart)                # True
print(sorted(cart))                  # ['apple', 'eggs', 'milk']   a NEW sorted list
cart.sort()                          # sorts the list itself (returns nothing)
cart.reverse()                       # reverses the list itself (returns nothing)
```

Also: `max()`, `min()`, `sum()` for numbers.

---

# Strings and Lists: `split` and `join`

```python
sentence = "Hello world from Python"
words = sentence.split()                  # ['Hello', 'world', 'from', 'Python']
print(words[-1])                          # Python

line = "Alice,20,A"
parts = line.split(",")                   # ['Alice', '20', 'A']
age = int(parts[1])                       # 20   everything from split() is a string!

print("-".join(words))                    # Hello-world-from-Python
print(list("Python"))                     # ['P', 'y', 't', 'h', 'o', 'n']
```

`split()` is how you turn a line of a data file into a list of values.

---

# Code-Along: Shopping Cart

```python
cart = []

cart.append("apple")
cart.append("banana")
cart.append("milk")
print("Cart:", cart)

cart.remove("banana")
print("After removing banana:", cart)

cart.extend(["eggs", "bread", "cheese"])
print("Final cart:", cart)
print(f"Total items: {len(cart)}, last item: {cart[-1]}")
```
Play more around with the shopping cart.

---

<!-- _color: Blackblue -->
# Section: Files

```python
reader = open('sanjose_covid_deaths.txt', "r")
```

---

# Why Files?

Real data science starts with data in **files**: `.txt`, `.csv`, logs, results.

The basic pattern:

1. **Open** the file
2. **Read** or **write** the data
3. **Close** the file

The `with` statement does the closing for you, even if there is an error. **Always use `with`.**

---

# Reading a File

```python
with open("story.txt", "r") as file:
    content = file.read()          # the WHOLE file as ONE string

print(content)
```

```python
with open("story.txt", "r") as file:
    lines = file.readlines()       # ALL lines as a LIST of strings

print(lines)
# ['Python is awesome.\n', 'I love programming.\n', 'Data science rocks!\n']
print(len(lines))                  # 3   number of lines
print(lines[-1])                   # the last line
```

`"r"` means read. It is the default, so `open("story.txt")` also works.

---

# Newlines: `\n` and `strip()`

Every line in the file ends with a **newline character** `\n`. `readlines()` keeps it.

```python
print(lines[0])            # Python is awesome.<blank line after>
print(lines[0].strip())    # Python is awesome.     strip() removes \n and spaces
print(repr(lines[0]))      # 'Python is awesome.\n'  repr() shows the hidden characters
```

When you split a line, strip it first:

```python
parts = lines[0].strip().split(" ")
```

---

# Writing Files

```python
with open("output.txt", "w") as file:       # "w" = write: creates or OVERWRITES
    file.write("Hello, World!\n")           # you must add \n yourself
    file.write("Python is awesome!\n")

with open("output.txt", "a") as file:       # "a" = append: adds to the end
    file.write("One more line.\n")
```

**Warning:** `"w"` on an existing file **deletes what was in it**. Use `"a"` to add.

---

# Where is My File? (Paths)

```python
with open("data.txt") as file:           # relative path: looks in the "current folder"
    ...
```

```
FileNotFoundError: [Errno 2] No such file or directory: 'data.txt'
```

The most common beginner error. Fix it:

- Keep your script and its data file **in the same folder**
- Open **that folder** in VS Code (**File → Open Folder**). VS Code usually runs your script from that folder
- Check where Python is looking:

```python
import os
print(os.getcwd())      # the current working directory
```

---

# Code-Along: Count Lines, Words and Characters

```python
# 1. create a small file
with open("story.txt", "w") as file:
    file.write("Python is awesome.\n")
    file.write("I love programming.\n")
    file.write("Data science rocks!\n")

# 2. read it back
with open("story.txt", "r") as file:
    content = file.read()

# 3. analyse it
print(f"Characters: {len(content)}")           # 59
print(f"Words: {len(content.split())}")        # 9
print(f"Lines: {len(content.splitlines())}")   # 3

print(len(content.split("\n")))                # 4 ... why?
```

Why does `split("\n")` give one line too many? **Discuss.**

---

# Connection to Hand-in 1

You now have the tools for the file part of Hand-in 1:

- Read a file with `open()` and `read()`
- Read it as a list with `readlines()` and count with `len()`
- Count things in a string with `count()`
- Get the last line with `lines[-1]`
- Cut a line into values with `strip()` and `split()`

**Strings, f-strings, numbers, lists and files: all five were today.**

---

# Recap: Lecture B

1. **Lists:** `[ ]`, index, slice, `append`, `extend`, `remove`, `sort`, `sorted`, `len`, `in`
2. **Lists vs strings:** lists are mutable, strings are not
3. **`split` and `join`:** string ⇄ list
4. **Files:** `with open(name, mode) as file`, `read()`, `readlines()`, `write()`
5. **Modes:** `"r"` read, `"w"` write (overwrites!), `"a"` append
6. **`\n` and `strip()`**, relative paths and `FileNotFoundError`

---

# Worksheet

**Rest of the lecture, with the TAs**

- Work through the exercises **in order**
- **Exercises 1-5 first**; Exercise 6 and the Challenge if you finish early
- One file per exercise, type the code yourself
- Error? **Read the last line first**, then ask a neighbour or a TA

---

<!-- _color: orange -->
# Questions?

Hand-in 1 is due **Monday 23 Nov at 18:00**

