---
title: PPDS B2 W3 M
description: Week 03 Monday - notebooks, list comprehensions, tuples, dictionaries (2026 short version)
paginate: true
marp: true
html: true
---
<!-- _color: yellow -->
![bg](../../images/cyber_m.png)
# PPDS Week 3: Monday
## Notebooks, Tuples & Dictionaries

30 Nov 2026

---

# Today's Plan

| Time | What |
| ---- | ---- |
| 13:00 | Hand-in 2 due today, Hand-in 3 released, recap |
| 13:15 | **Block A:** Jupyter notebooks, list comprehensions, tuples |
| 14:00 | *Break* |
| 14:10 | **Block B:** dictionaries |
| 14:55 | *Break* |
| 15:05 | Worksheet with the TAs |

<!--
TIMING: 160 min net. 13:00-13:15 opening (15), 13:15-14:00 block A (45), 14:10-14:55 block B (45), 15:05-16:00 worksheet (55).
Sets are NOT taught in the main flow: one optional slide at the end.
-->

---

# Hand-in 2 is Due Today at 18:00

- Submit `handin2.py` and `handin2_project.py` in **CodeGrade**. More than 80% to pass; 50% by the deadline
- **Hand-in 3 is released today at 18:00**

| Step | What | When |
| --- | --- | --- |
| **A** | Part 1: the sentence dictionary and `generate_sentence()` | after today |
| **B** | Part 2: `read_csv_to_list()` | after Wednesday |
| **C** | Part 2: `calculate_deaths()`, `get_data()` and the main loop | after Wednesday |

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
# Block A: Notebooks, List Comprehensions, Tuples <!--fit-->

---

# Jupyter Notebooks

A notebook (`.ipynb`) mixes **code cells** and **text cells** (Markdown), and shows the output **right under each cell**.

- Run a cell: **Shift+Enter**
- Cells run **in any order you choose**, but variables stay in memory: *run top to bottom* when in doubt
- Great for data exploration and for **your own notes**. The exam lets you upload notes as a PDF
- **Choose the kernel** (top right): the Miniconda Python

![bg right 90%](../../images/notebook.png)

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
2. **List comprehensions:** `[expr for x in items if condition]`
3. **Tuples:** fixed, indexable, unpacking, swapping, several return values

**Break (10 min).**

---
![bg](../../images/bugs-2.png)
<!-- _color: white -->
# Break <!--fit-->

---

<!-- _color: red -->
# Block B: Dictionaries <!--fit-->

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

# Recap: Block B

1. **Dictionaries:** `{key: value}`, `d[key]`, `in`, `get`, `update`, `pop`
2. **Looping:** keys, `values()`, `items()` with tuple unpacking
3. **Dictionaries of lists:** `words["verbs"]` plus `random.choice`
4. **Hand-in 3, Step A** is now possible

---

# Worksheet

**15:05 onwards, with the TAs**

- **Exercises 1-4 first**; the Challenge if you finish early
- Put your answers in a **notebook** (`week3_notes.ipynb`): one section per exercise
- Stuck? Last line of the error first, then a neighbour or a TA

---

![bg](../../images/moebius/robot_back.png)

