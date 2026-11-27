---
title: PPDS B2 Review Cheat Sheet
description: Weeks 1-3 review - strings, numbers, lists, tuples, dictionaries, if, loops, files, CSV, encoding
paginate: true
marp: true
html: true
---
<style>
section { font-size: 22px; }
table { font-size: 18px; }
code { font-size: 0.95em; }
h1 { font-size: 36px; }
</style>

<!-- _color: orange -->
![bg](../../images/aworkers.png)
# PPDS Review: Cheat Sheet
## Weeks 1–3: the tools for the hand-ins

Strings · Numbers · Lists · Tuples · Dictionaries · `if` · Loops · Files · CSV · Encoding

---

# Types at a Glance

| Type | Example | Changeable? | Order? | Use it for |
| --- | --- | --- | --- | --- |
| `int` | `2020` | no | – | whole numbers, years, counts |
| `float` | `42.1` | no | – | measurements, rates |
| `str` | `"White"` | no | yes | text |
| `bool` | `True`, `False` | no | – | results of comparisons |
| `list` | `[42.1, 162.08]` | **yes** | yes | many values of the same kind |
| `tuple` | `(2020, "White", "Male")` | no | yes | one fixed record |
| `dict` | `{"2020": "rat"}` | **yes** | insertion | lookup by key |

| Convert | Gives | Careful |
| --- | --- | --- |
| `int("2020")` | `2020` | `int("42.1")` crashes: use `float` |
| `float("42.1")` | `42.1` | `float("42.1\n")` works, but `strip` first anyway |
| `str(2020)` | `"2020"` | needed for `"Year " + str(year)` |
| `type(x)` | the type | quick check when something looks wrong |

---

# Numbers

| Operator / function | Example | Result |
| --- | --- | --- |
| `+ - * /` | `7 / 2` | `3.5` (always a `float`) |
| `//` floor division | `7 // 2` | `3` |
| `%` remainder | `7 % 2` | `1` (even/odd test) |
| `**` power | `2 ** 3` | `8` |
| `round(x, n)` | `round(447.88, 1)` | `447.9` |
| `round(x)` | `round(211.9)` | `212` (an `int`) |
| `sum(list)` | `sum([1, 2, 3])` | `6` |
| `min`, `max` | `max([4, 9, 2])` | `9` |
| `abs(x)` | `abs(-3)` | `3` |
| `random.randint(a, b)` | `randint(1, 6)` | 1 to 6, **both ends included** |

**Practice:** compare numbers with numbers. `"2020" == 2020` is `False`: convert first.

---
<style scoped>
table {
  font-size: 14px;
}
</style>
# Strings

| Method | Example | Result |
| --- | --- | --- |
| `.strip()` | `"  42.1\n".strip()` | `"42.1"` |
| `.split(sep)` | `"2020\tWhite".split("\t")` | `["2020", "White"]` |
| `.split()` | `"a  b c".split()` | `["a", "b", "c"]` (any whitespace) |
| `sep.join(list)` | `", ".join(["a", "b"])` | `"a, b"` |
| `.lower()`, `.upper()` | `"Male".lower()` | `"male"` |
| `.capitalize()` | `"the cat".capitalize()` | `"The cat"` |
| `.title()` | `"the cat".title()` | `"The Cat"` |
| `.startswith(s)` | `"% note".startswith("%")` | `True` |
| `.replace(a, b)` | `"a-b".replace("-", " ")` | `"a b"` |
| `in` | `"a" in "cat"` | `True` |
| `len(s)` | `len("cat")` | `3` |
| index / slice | `"Python"[0]`, `"Python"[1:3]` | `"P"`, `"yt"` |

**f-strings:** `f"Monster Levels: {a}, {b}, {c}"` · `f"{rate:.1f}"` → 1 decimal

Strings cannot be changed: `s.strip()` gives a **new** string. Write `s = s.strip()`.

---
<style scoped>
table {
  font-size: 14px;
}
</style>
# Lists

| Method / operation | Example | Result / effect |
| --- | --- | --- |
| create | `fatalities = []` | empty list |
| `.append(x)` | `[1, 2].append(3)` | `[1, 2, 3]` (one item) |
| `.extend(list)` | `[1].extend([2, 3])` | `[1, 2, 3]` (each item) |
| index | `lst[0]`, `lst[-1]` | first, last |
| slice | `lst[1:3]`, `lst[:3]` | a new list |
| `len(lst)` | `len([4, 5])` | `2` |
| `in` | `5 in [4, 5]` | `True` |
| `.sort()` / `sorted(lst)` | `sorted([3, 1])` | `[1, 3]` (`sorted` gives a new list) |
| `.pop()` / `.remove(x)` | `lst.pop()` | removes the last / the first `x` |
| `.index(x)`, `.count(x)` | `[4, 5].index(5)` | `1` |

| Comprehension | Same as |
| --- | --- |
| `[x * 2 for x in nums]` | loop + `append(x * 2)` |
| `[x for x in nums if x > 0]` | loop + `if` + `append(x)` |

**Trap:** `lst.append([2, 3])` gives a list **inside** a list. Use `extend` to add the items.

---

# Tuples

| Operation | Example | Result |
| --- | --- | --- |
| create | `t = (2020, "White", "Male")` | a fixed record |
| index | `t[0]` | `2020` |
| unpack | `year, race, gender = t` | three variables |
| swap | `a, b = b, a` | values swapped in one line |
| return several values | `return low, high` | a tuple |
| receive them | `low, high = min_max(nums)` | two variables |
| loop + unpack | `for year, race, gender in arguments:` | one record per round |
| one-item tuple | `(5,)` | the comma makes the tuple |

**Tuple or list?** A tuple is one **record** whose parts mean different things (year, race, gender).
A list is many **values** of the same kind (all the fatality rates).

`t[0] = 2021` → `TypeError`: a tuple cannot be changed.

---
<style scoped>
table {
  font-size: 13px;
}
</style>
# Dictionaries

| Operation | Example | Result / effect |
| --- | --- | --- |
| create | `d = {"2020": "rat", "2021": "ox"}` | key → value |
| look up | `d["2020"]` | `"rat"` (`KeyError` if missing) |
| safe look up | `d.get("2024", "unknown")` | the default if missing |
| add / change | `d["2024"] = "dragon"` | adds, or overwrites |
| `in` | `"2020" in d` | `True` (tests **keys**) |
| `len(d)` | `len(d)` | number of keys |
| `del d[k]` | `del d["2020"]` | removes the key |
| keys / values | `d.keys()`, `d.values()` | views to loop over |
| key + value | `for key, value in d.items():` | both in each round |
| list as value | `d["subjects"][0]` | first item of that list |
| random item | `random.choice(d["verbs"])` | one random word |

**Counting pattern:**
```python
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
```

---
<style scoped>
table {
  font-size: 15px;
}
</style>
# `if` / `elif` / `else`

| Comparison | Meaning | | Logic | Meaning |
| --- | --- | --- | --- | --- |
| `==` | equal | | `and` | both true |
| `!=` | not equal | | `or` | at least one true |
| `<  <=  >  >=` | order | | `not` | the opposite |
| `in` | is inside | | `if line:` | true when not empty |

```python
if hero > monster:
    hero_wins += 1
elif monster > hero:        # only checked if the first was False
    monster_wins += 1
else:                       # everything else: here, a tie
    pass
```

| Practice | Why |
| --- | --- |
| `=` assigns, `==` compares | `if x = 5:` is a `SyntaxError` |
| Filter on **all** criteria with `and` | `or` matches far too many rows |
| Put the most specific test first | `elif` stops at the first `True` |
| Cover every case with `else` | e.g. the tie in Hand-in 2 |

---
<style scoped>
table,pre {
  font-size: 14px;
}
</style>
# Loops

| Pattern | Code |
| --- | --- |
| over items | `for rate in fatalities:` |
| a range of numbers | `for i in range(3):` → 0, 1, 2 |
| `range(a, b)` | `a` up to **but not including** `b` |
| index + item | `for i, item in enumerate(lst):` |
| over a dictionary | `for key, value in d.items():` |
| over tuples | `for year, race, gender in arguments:` |
| nested (tables) | `for row in table:` / `for cell in row:` |
| `while` | `while total < 100:` (change something, or it never stops) |
| `continue` | skip to the next round |
| `break` | leave the loop |

**Accumulate pattern** (start before the loop, update inside, use after):
```python
total = 0
for row in rows:
    if row[2] == "2020":
        total += float(row[3])
print(total)
```

---
<style scoped>
table,pre {
  font-size: 14px;
}
</style>
# Files: `open`

| Mode / method | Meaning |
| --- | --- |
| `open(name)` / `"r"` | read (the default) |
| `"w"` | write: **erases** the file first |
| `"a"` | append to the end |
| `encoding="utf-8"` | always say which encoding |
| `for line in file:` | one line at a time (ends with `"\n"`) |
| `file.read()` | the whole file as one string |
| `file.readlines()` | a list of lines |
| `file.write(text)` | write text (add `"\n"` yourself) |

```python
def read_data(myfile):
    """Return the data lines: stripped, without comments and empty lines."""
    list_of_lines = []
    with open(myfile, encoding="utf-8") as file:   # closes the file for you
        for line in file:
            line = line.strip()
            if line and not line.startswith("%"):
                list_of_lines.append(line)
    return list_of_lines
```

---
<style scoped>
table,pre {
  font-size: 14px;
}
</style>
# CSV Files

| Step | Code |
| --- | --- |
| import | `import csv` |
| open | `with open(name, encoding="utf-8-sig") as file:` |
| reader | `for row in csv.reader(file):` → `row` is a **list of strings** |
| skip empty rows | `if not row: continue` |
| skip comments | `if row[0].strip().startswith("%"): continue` |
| skip the header | `if row[0] == "name": continue` or `rows[1:]` |
| convert | `int(row[2])`, `float(row[1])` |
| write | `csv.writer(file).writerow(["a", "b"])` |
| write mode | `open(name, "w", newline="", encoding="utf-8")` |

```python
def read_csv_to_list(filename):
    """Return the rows of a CSV file as a list of lists, without comments and empty rows."""
    rows = []
    with open(filename, encoding="utf-8-sig") as file:
        for row in csv.reader(file):
            if not row or row[0].strip().startswith("%"):
                continue
            rows.append(row)
    return rows
```

---

# Encoding: UTF-8 and the BOM

| Term | What it means |
| --- | --- |
| encoding | how characters are stored as bytes |
| UTF-8 | the standard: handles æ, ø, å and every language |
| BOM | an invisible mark some programs (Excel) put at the very start of a file |
| `encoding="utf-8"` | read/write normal UTF-8 |
| `encoding="utf-8-sig"` | read UTF-8 **and** remove a BOM if there is one |

| Symptom | Cause | Fix |
| --- | --- | --- |
| `'\ufeffyear'` as the first header | BOM read as text | `encoding="utf-8-sig"` |
| `Ã¸` instead of `ø` | wrong encoding | `encoding="utf-8"` |
| `UnicodeDecodeError` | file is not in the encoding you said | check the file; try `utf-8-sig` |
| works on Mac, fails on Windows | default encoding differs | always pass `encoding=` |

---

# Common Errors: Read Them

| Error | Usually means | Example |
| --- | --- | --- |
| `SyntaxError` | Python cannot read the line | missing `:` or `)` |
| `IndentationError` | wrong spaces at the start of a line | body of `if` not indented |
| `NameError` | name not defined (typo?) | `hero_levl1` |
| `TypeError` | wrong type for the operation | `"2020" + 1`, `sum(["1", "2"])` |
| `ValueError` | right type, wrong content | `int("42.1")`, `int("%")` |
| `IndexError` | position does not exist | `row[3]` on a 3-item list |
| `KeyError` | key not in the dictionary | `d["2024"]` |
| `FileNotFoundError` | wrong name or folder | full path, typo, wrong working folder |
| `AttributeError` | type has no such method | `None.append(...)`: a function forgot `return` |

**Read from the bottom:** the last line names the error, the line above it shows where.

---

# Good Practice (CodeGrade checks most of these)

| Do | Don't |
| --- | --- |
| Use the exact file and function names from the task | rename `roll_dice` to `rollDice` |
| Give every function a one-line docstring | leave functions unexplained |
| **Return** results; print only what the task asks | print inside helper functions |
| Use the function's parameters | reach for global variables |
| Open data files by name: `open("data.csv")` | `C:\Users\...` or folder paths |
| `with open(..., encoding=...)` | `open` without closing or an encoding |
| `strip()` before comparing or converting | compare `"Male\n"` with `"Male"` |
| Convert types before comparing or summing | compare text with numbers |
| Test each function on its own first | write everything, then debug it all at once |
| Run the file in VS Code before submitting | use CodeGrade as your debugger |
| Remove debug prints and `input()` | leave test code in the file |
