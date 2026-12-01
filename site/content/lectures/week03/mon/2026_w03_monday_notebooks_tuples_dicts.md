---
title: PPDS B2 W3 M
description: Week 03 Monday - notebooks, lists recap, lists of lists, list comprehensions, tuples, dictionaries (2026 short version)
paginate: true
marp: true
html: true
---
<!-- _color: yellow -->
![bg](../../../images/cyber_m.png)
# PPDS Week 3: Monday
## Notebooks, Lists of Lists, Tuples & Dictionaries

30 Nov 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 13:00 | Hand-in 2 due today, Hand-in 3 released, recap |
| 13:15 | **Block A:** Jupyter notebooks, lists and lists of lists, list comprehensions, tuples |
| 14:00 | *Break* |
| 14:10 | **Block B:** dictionaries |
| 14:55 | *Break* |
| 15:05 | Worksheet with the TAs |

<!--
TIMING: 160 min net. 13:00-13:15 opening (15), 13:15-14:00 block A (45), 14:10-14:55 block B (45), 15:05-16:00 worksheet (55).
Block A (45): notebooks 8, lists recap 7, lists of lists 8, list comprehensions 8, tuples 14.
The lists recap and lists of lists are typed into the new notebook: they are its first content.
Lists of lists here = indexing, changing, appending, ONE loop over the rows. Nested loops over a table wait until Wednesday.
Block A also has the Markdown table and the .py / notebook / REPL table: reference slides, 1 minute each.
Block B ends with three "In the Real World" slides and, just before the recap, one slide on nested collections (list of lists vs dictionary of dictionaries). If Block B runs late, show these four briefly and leave them as reading.
Sets are NOT taught in the main flow: one optional slide at the end.
-->

---
<style scoped>
li, {
  font-size: 28px;
}
</style>
# Hand-in 2 is Due Today at 18:00


- Submit `handin2.py` and `handin2_project.py` in **CodeGrade**. More than 80% to pass; 50% by the deadline
- **Hand-in 3 is released today at 18:00**

| Step | What | When |
| --- | --- | --- |
| **A** | Part 1: the sentence dictionary and `generate_sentence()` | after today |
| **B** | Part 2: `read_csv_to_list()` | after Wednesday |
| **C** | Part 2: `calculate_deaths()`, `get_data()` and the main loop | after Wednesday |
| **D** | Part 3: The **Quiz** | at your lesiure |
| **E** | Part 4: **New simple** AI-Declaration | with submission |

Plus the weekly **quiz**.

---

# Recap: Predict the Output

```python
def label(n):
    if n % 2 == 0:
        return "even"
    return "odd"

result = []
for i in range(3):
    result.append(label(i))
print(result)

count = 0
while count < 3:
    count += 1
    if count == 2:
        continue
    print(count)
```

---

# Recap: Answers

```python
def label(n):
    if n % 2 == 0:
        return "even"
    return "odd"

result = []
for i in range(3):
    result.append(label(i))
print(result)             # ['even', 'odd', 'even']

count = 0
while count < 3:
    count += 1
    if count == 2:
        continue          # skip the print for 2
    print(count)          # 1 then 3
```

---

<!-- _color: blue -->
# Block A: Notebooks, Lists, Tuples <!--fit-->

---
<style scoped>
li {
  font-size: 24px;
}
</style>
# Jupyter Notebooks

A notebook (`.ipynb`) mixes **code cells** and **text cells** (Markdown), and shows the output **right under each cell**.

- Run a cell: **Shift+Enter**
- Cells run **in any order you choose**, but variables stay in memory: *run top to bottom* when in doubt
- Great for data exploration and for **your own notes**. The exam lets you upload notes as a PDF
- **Choose the kernel** (top right): the Miniconda Python

![bg right 90%](../../../images/notebook.png)

---

# Make a Notebook in VS Code

1. **New File → Jupyter Notebook**, or create a file ending in `.ipynb`
2. Click `+ Code` to add a code cell and `+ Markdown` to add a text cell
3. Select the kernel: **base (miniconda3)**
4. Run with the ▶ button or `Shift+Enter`

Markdown cells:

```markdown
# Heading
**bold**, *italic*, `inline code`
- bullet point
```

**Your turn:** make a notebook `week3_notes.ipynb` for today. One heading per topic.

---
<style scoped>
table {
  font-size: 24px;
}
</style>
# Markdown Formatting

| You type | You get |
| --- | --- |
| `# Heading` and `## Smaller heading` | a big heading and a smaller one |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `` `print(x)` `` | `print(x)` (inline code) |
| `- item` | a bullet point |
| `1. item` | a numbered list |
| `[KU](https://www.ku.dk)` | [KU](https://www.ku.dk) (a link) |
| three backticks, `python`, your code, three backticks | a code block with colours |

Run a Markdown cell with **Shift+Enter** to see the result. Double-click it to edit again.

---
<style scoped>
table {
  font-size: 22px;
}
</style>

# `.py` File, Notebook or REPL?

| | `.py` file | Notebook `.ipynb` | REPL `>>>` |
| --- | --- | --- | --- |
| **Runs** | the whole file, top to bottom | one cell at a time | one line at a time |
| **Shows a value** | only with `print()` | `print()`, or the **last line** of a cell | just type it |
| **Variables** | start fresh every run | stay until you restart the kernel | stay until you close it |
| **`open("data.csv")` looks in** | the folder open in VS Code | the notebook's own folder | the terminal's folder |
| **Saves** | your code | code, text **and** output | nothing |
| **Use it for** | hand-ins (CodeGrade) | exploring, notes | a quick test |

Hand-ins are always **`.py` files**: a value without `print()` shows nothing there.

---

# Recap: Lists

A list is an **ordered** collection: you reach each item by its **index**. Type this in your notebook:

```python
zodiacs = ["rat", "ox", "tiger", "rabbit"]

print(zodiacs[0], zodiacs[-1])     # rat rabbit         index from 0; -1 is the last
print(zodiacs[1:3])                # ['ox', 'tiger']    slice: from 1 up to, not including, 3
print(len(zodiacs))                # 4
print("tiger" in zodiacs)          # True

zodiacs[1] = "buffalo"             # a list CAN be changed (a string cannot)
zodiacs.append("dragon")           # add at the end
print(zodiacs)                     # ['rat', 'buffalo', 'tiger', 'rabbit', 'dragon']
```

A list can hold values of different types: `[1, 2.0, "three"]`.

---
<style scoped>
table, pre {
  font-size: 22px;
}
</style>

# Recap: List Methods and Functions

| Method | What it does | Function | What it gives |
| --- | --- | --- | --- |
| `append(x)` | add `x` at the end | `len(a)` | number of items |
| `extend(b)` | add all items of `b` | `min(a)`, `max(a)` | smallest, largest |
| `pop(i)` | remove and return item `i` | `sum(a)` | the total |
| `remove(x)` | remove the first `x` | `sorted(a)` | a **new** sorted list |
| `sort()` | sort the list **itself** | | |

```python
zodiacs = ["rat", "ox", "tiger", "rabbit"]

print(sorted(zodiacs))     # ['ox', 'rabbit', 'rat', 'tiger']   a new list
print(zodiacs)             # ['rat', 'ox', 'tiger', 'rabbit']   unchanged
zodiacs.sort()             # changes zodiacs, returns None
print(zodiacs)             # ['ox', 'rabbit', 'rat', 'tiger']
```

---

# Lists of Lists

A list can hold **anything**, also other lists. This is a **nested** list:

```python
animals = [["rat", 2020], ["ox", 2021], ["tiger", 2022]]

print(animals[1])          # ['ox', 2021]    one index: a whole inner list
print(animals[1][0])       # ox              two indexes: one item
print(animals[-1][1])      # 2022
print(len(animals))        # 3               number of inner lists
print(len(animals[0]))     # 2               items in the first inner list
```

Read `animals[1][0]` **from left to right**: first `animals[1]` gives `['ox', 2021]`, then `[0]` gives `'ox'`.

Same rules as for a normal list, just used twice.

---

# Changing a List of Lists

```python
animals = [["rat", 2020], ["ox", 2021], ["tiger", 2022]]

animals.append(["rabbit", 2024])     # add a whole new inner list
animals[-1][1] = 2023                # oops, wrong year: fix ONE item
print(animals[-1])                   # ['rabbit', 2023]

for row in animals:                  # each `row` is one inner list
    print(row[1], row[0])            # 2020 rat, 2021 ox, 2022 tiger, 2023 rabbit
```

**Careful:** `append(["rabbit", 2024])` adds **one** inner list. `extend(["rabbit", 2024])` would add **two** loose items.

A list of lists is how Python stores a **table**: each inner list is a row. On Wednesday we read a CSV file into exactly this.

---

# List Comprehension

A short way to build a new list from an existing one:

```python
zodiacs = ["rat ", " ox", "TIGER", "rabbit"]

# with a loop
clean = []
for z in zodiacs:
    clean.append(z.strip().lower())

# with a list comprehension: one line
clean = [z.strip().lower() for z in zodiacs]
print(clean)       # ['rat', 'ox', 'tiger', 'rabbit']
```

Read it as: "`z.strip().lower()` **for** each `z` **in** `zodiacs`".

---

# List Comprehension with a Condition

Add `if` at the end to keep only some items:

```python
numbers = [1, 2, 3, 4, 5, 6]

squares = [n * n for n in numbers]
even_squares = [n * n for n in numbers if n % 2 == 0]

print(squares)         # [1, 4, 9, 16, 25, 36]
print(even_squares)    # [4, 16, 36]
```

If it gets hard to read, use a normal `for` loop. Both are fine.

---
# What is a Tuple?

### Definition
1. a tuple comes from mathematics, it describes a finite ordered sequence of values
2. Mathematicians write tuples by listing each element, sepa-
rated by a comma, inside a pair of parentheses.
3. For example, (1, 2, 3)is a tuple containing three integers
4. Python uses the name and notion from math


### Properties
1. Tuples are immutable sequences
2. A sequence is a ordered list of values
3. Each sequence is assigned an index


---

# Tuples

A tuple is like a list that **cannot be changed**. Use parentheses:

```python
point = (3, 4)
colours = ("red", "green", "blue")

print(point[0], colours[-1], len(colours))   # 3 blue 3
print(colours + ("black",))                  # ('red', 'green', 'blue', 'black')
point[0] = 5      # TypeError: 'tuple' object does not support item assignment  (error on purpose)
one = (5,)        # a one-item tuple needs a comma; (5) is just the number 5
```

Use a tuple for a **fixed group of values**: a point, a (year, race, gender) combination, a pair.

---

# Unpacking Tuples

Assign a tuple to several variables at once:

```python
point = (3, 4)
x, y = point
print(x, y)         # 3 4

x, y = y, x         # swap two variables
print(x, y)         # 4 3
```

Unpacking works in a `for` loop over a **list of tuples**:

```python
combos = [(2017, "White", "Male"), (2019, "Black", "Male")]
for year, race, gender in combos:
    print(year, race, gender)
```

You will use exactly this in Hand-in 3.

---

# Functions Can Return Several Values

`return a, b` really returns **one tuple**, which you can unpack:

```python
def min_and_max(numbers):
    """Return the smallest and the largest number."""
    return min(numbers), max(numbers)

low, high = min_and_max([4, 9, 2, 7])
print(low, high)            # 2 9
print(min_and_max([1, 5]))  # (1, 5)
```

---

# Recap: Block A

1. **Notebooks:** code cells, Markdown cells, kernel, `Shift+Enter`
2. **Lists:** index, slice, `append`, `sort()` vs `sorted()`
3. **Lists of lists:** `animals[1][0]`, first the inner list, then the item
4. **List comprehensions:** `[expr for x in items if condition]`
5. **Tuples:** fixed, indexable, unpacking, swapping, several return values

**Break (10 min).**

---
![bg](../../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: red -->
# Block B: Dictionaries <!--fit-->

---
# What is a Dictionary?

 1. A dictionary is a book containing the definitions of
words. 
2. Each entry in a dictionary has two parts: the word being dfined, and its definition.
3. Python dictionaries, like lists and tuples, store a collection of objects.
4. In Python, Dictionaries hold information in pairs of data called **key-value pairs**.
5. Each object in a dictionary has two parts: a **key** and a **value**
6. The **key** in a key-value pair is a unique name that identifies the value part of the pair.
   
---
# An example

| **Country** | **Capital**    |
| ------- | ---------- |
| "Denmark" | "Copenhagen" |
| "Norway"  | "Oslo"       |
| "Sweden"  | "Stockholm"  |
| "Iceland"  | "Reykjavík" |
| "Finland"  | "Helsinki"  |



---


# Dictionaries: Lookup by Key

A list gives you access by **position**. A dictionary gives access by **key**.

```python
zodiacs = {"2020": "rat", "2021": "ox", "2022": "tiger", "2023": "rabbit"}

print(zodiacs["2020"])      # rat
print(len(zodiacs))         # 4
print("2021" in zodiacs)    # True    `in` tests the KEYS
```

`{ key: value, key: value }`. Keys are **unique**.

---

# Missing Keys

Looking up a key that doesn't exist is an error:

```python
zodiacs = {"2020": "rat", "2021": "ox"}

print(zodiacs["2024"])      # KeyError: '2024'  (error on purpose)
print(zodiacs[2021])        # KeyError: 2021  the key is the TEXT "2021", not the number
```

Check first, or use `get`:

```python
zodiacs = {"2020": "rat", "2021": "ox"}

print("2024" in zodiacs)                 # False
print(zodiacs.get("2024"))               # None
print(zodiacs.get("2024", "unknown"))    # unknown
```

---

# Changing a Dictionary

```python
zodiacs = {"2020": "rat", "2021": "ox"}

zodiacs["2022"] = "tiger"                 # add a new key
zodiacs["2021"] = "buffalo"               # an existing key is replaced
zodiacs.update({"2023": "rabbit"})        # add several at once
first = zodiacs.pop("2020")               # remove a key, get its value
print(first)                              # rat
print(zodiacs)    # {'2021': 'buffalo', '2022': 'tiger', '2023': 'rabbit'}
```

---

# Looping over a Dictionary

```python
zodiacs = {"2020": "rat", "2021": "ox", "2022": "tiger"}

for key in zodiacs:                   # keys
    print(key)

for value in zodiacs.values():        # values
    print(value)

for key, value in zodiacs.items():    # both: each item is a (key, value) tuple
    print(key, "->", value)
```

`items()` gives tuples, and you unpack them in the `for`. This is the **tuple unpacking** from Block A.

---

# Values Can Be Lists

A dictionary of word lists (Hand-in 3, Part 1):

```python
import random

words = {
    "subjects": ["Bob", "Alice", "The cat"],
    "verbs": ["loves", "hates", "chases"],
}

print(words["subjects"])                          # ['Bob', 'Alice', 'The cat']
print(words["subjects"][0])                       # Bob
print(random.choice(words["verbs"]))              # one verb at random
```

First pick the list **by key**, then pick an item **by index** (or at random).

---

# Code-Along: Build a Sentence

```python
import random

words = {
    "subjects": ["Bob", "Alice", "The cat"],
    "verbs": ["loves", "hates", "chases"],
    "objects": ["pizza", "the dog", "homework"],
}

sentence = ""
sentence += random.choice(words["subjects"]) + " "
sentence += random.choice(words["verbs"]) + " "
sentence += random.choice(words["objects"]) + ".\n"
print(sentence)
```

Strings can be **built up** with `+=`. `.capitalize()` makes the first letter a capital **and the rest lower case**: `"the cat".capitalize()` is `"The cat"`, and `"BOB".capitalize()` is `"Bob"`.

---

# Code-Along: Reverse a Dictionary

Swap keys and values with a loop:

```python
def reverse_dict(input_dict):
    """Return a dictionary with the keys and values swapped.
    Assumes keys and values are both unique."""
    reversed_dict = {}
    for key, value in input_dict.items():
        reversed_dict[value] = key
    return reversed_dict

zodiacs = {"2020": "rat", "2021": "ox", "2022": "tiger"}
print(reverse_dict(zodiacs))    # {'rat': '2020', 'ox': '2021', 'tiger': '2022'}
```

---

# Which Collection Do I Use?

| Type | Written | Changeable | Access by | Typical use |
| --- | --- | --- | --- | --- |
| **list** | `[1, 2]` | yes | position | a sequence of things |
| **tuple** | `(1, 2)` | no | position | a fixed group |
| **dict** | `{"a": 1}` | yes | key | look things up by name |

Strings are also sequences you can index, but they are **immutable**.

Collections can be **nested**: a list of lists (a table), a list of tuples, a dictionary of lists. Index one level at a time, from left to right.

---

# In the Real World: Lists

Use a list when you have **many things of the same kind**, the **order matters**, and the collection **grows or changes**.

- **A playlist:** songs in play order; add, remove, shuffle
- **Measurements:** the temperature every hour, the steps you walk every day
- **Lines of a file:** every row of a CSV file, in the order they were written

```python
temperatures = [4.5, 3.9, 5.2, 6.8]      # one reading per hour
temperatures.append(7.1)                 # a new reading arrives

print(max(temperatures))                             # 7.1
print(round(sum(temperatures) / len(temperatures), 1))   # 5.5   the average
```

---

# In the Real World: Tuples

Use a tuple when a **few values belong together** and should **not change**. The **position** says what each value means.

- **A place on a map:** (latitude, longitude)
- **A colour on a screen:** (red, green, blue)
- **A date:** (year, month, day)

```python
copenhagen = (55.68, 12.57)              # latitude, longitude
ku_red = (144, 26, 30)                   # red, green, blue

lat, lon = copenhagen
print(f"{lat} N, {lon} E")               # 55.68 N, 12.57 E
```

Changing one number by mistake would give a **different place** or a **different colour**. A tuple protects you from that.

---

# In the Real World: Dictionaries

Use a dictionary when you **look things up by a name or an ID**, not by position.

- **Your phone's contacts:** name → phone number
- **A shop:** product → price, or product → number in stock
- **A patient register:** CPR number → patient record

```python
prices = {"coffee": 28, "tea": 22, "bun": 18}

order = ["coffee", "bun", "coffee"]      # a list: the order as it was made
total = 0
for item in order:
    total += prices[item]                # look up each price by name
print(total)                             # 74
```

Real programs **combine** them: here a **list** of orders and a **dictionary** of prices.

---

# Optional: Sets in One Slide

A **set** holds unique values, with no order:

```python
colours = {"red", "green", "red"}
print(len(colours))                      # 2     duplicates removed
print(len(set([1, 2, 2, 3, 3, 3])))      # 3     a quick way to remove duplicates
print(2 in {1, 2, 3})                    # True
```

Sets also have `|` (union), `&` (intersection) and `-` (difference). We will not use them in the hand-ins.

---

# Nested: Lists of Lists and Dictionaries of Dictionaries

The same data, stored in two ways:

```python
# a list of lists: look up by POSITION
table = [["Denmark", "Copenhagen", 6.0], ["Norway", "Oslo", 5.6]]
print(table[1][1])                         # Oslo     row 1, item 1

# a dictionary of dictionaries: look up by NAME
countries = {
    "Denmark": {"capital": "Copenhagen", "population": 6.0},
    "Norway": {"capital": "Oslo", "population": 5.6},
}
print(countries["Norway"]["capital"])      # Oslo     no positions to remember

countries["Sweden"] = {"capital": "Stockholm", "population": 10.6}    # add an inner dictionary
for name, info in countries.items():
    print(name, info["capital"])           # Denmark Copenhagen, Norway Oslo, Sweden Stockholm
```

Both are read **one level at a time, from left to right**. A CSV file gives you the first; the second is easier to read.

---

# Recap: Block B

1. **Dictionaries:** `{key: value}`, `d[key]`, `in`, `get`, `update`, `pop`
2. **Looping:** keys, `values()`, `items()` with tuple unpacking
3. **Dictionaries of lists:** `words["verbs"]` plus `random.choice`
4. **Nested:** `table[1][1]` by position, `countries["Norway"]["capital"]` by name
5. **Hand-in 3, Step A** is now possible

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
# SLOWGPT - STUPID AI https://spikol.github.io/slowgpt/

![bg 50%](../../../images/slowgpt.png)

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
# GitHub Site https://github.com/spikol/ppds2026_public

![bg 50%](../../../images/git_ppds.png)

---

# Worksheet

**15+ onwards, with the TAs**

- The **Warm-up**, then **Exercises 1-5**; Exercise 6 and the Challenge if you finish early
- Work in the worksheet **notebook** (`2026_w03_mon_worksheet.ipynb`), or put your answers in your own `week3_notes.ipynb`
- Stuck? Last line of the error first, then a neighbour or a TA

---

![bg](../../../images/moebius/robot_back.png)

