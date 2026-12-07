# Week 4, Session 1: Mini Worksheet (v5)
Monday 7 Dec 2026 · **11 minutes** in class (the ★ Core exercises), the rest at home

**Needs:** `naught_nice.csv` and `v5_nn_exercise.py` in the **same folder** (open that folder in VS Code: **File → Open Folder**).
**Goal:** complete `v5_nn_exercise.py`: read a messy CSV, skip the junk, and **write `out.csv`**. Sessions 2 and 3 read `out.csv`. This is Hand-in 4, Step A practice: helpers that **return**, `main()` and the guard.

**How this worksheet works**

- **★ Core** = everyone, in class. **☆ Extra** = if you finish early, otherwise at home. **⌂ Home** = at home.
- Lines marked `PROVIDED` are done: read them, do not change them.
- Each `TODO` says **what** to write and gives the **pattern** from the slides. Replace the placeholder (`None`, `0`, `False` or `pass`) with your code.
- Run after **every** TODO and compare with **Check**. Stuck for more than 3 minutes? Read **Stuck?**, then ask your neighbour or a TA.
- Error? **Read the last line first.**

Work in **`v5_nn_exercise.py`**. The worksheet shows each Part exactly as it looks in the file. `main()` at the bottom is **PROVIDED**: it calls your helpers and prints four **Checkpoint** lines. Run the file after every Part.

---

### ★ Core: Part 1: skip the junk (`read_file`) (3 min)

One `TODO`: the condition from **Task 1.1**. Run the file before and after, and watch Checkpoint 1 change.

```python
# ------------------------------------------ Part 1 (core): read the file, skip the junk
def read_file(filename):
    """Return the rows as a list of lists, without comment rows and empty rows."""
    rows = []
    with open(filename, "r", encoding="utf-8-sig") as file:      # PROVIDED
        for row in csv.reader(file):                               # PROVIDED: row is a list of texts
            # TODO 1: replace False with the condition from Task 1.1:
            #         the row is EMPTY (not row), OR its first cell contains % ! @ or #
            #         pattern: not row or re.findall(r"[%!@#]", row[0])
            if False:
                continue                                           # skip the rest of the loop for THIS row
            rows.append(row)
    return rows
```

**Check:** Before: `Checkpoint 1: 12 rows, the first starts with ['% Fabricated list ...']`. After: `Checkpoint 1: 5 rows, the first starts with ['city', 'Copenhagen']`

**Stuck?** `IndexError: list index out of range`: the order is wrong. `not row` must come **first**, so `row[0]` is never read on an empty row. Still 12 rows: you wrote the condition but kept `False`, or the line is not indented under `for`.

---

### ★ Core: Part 2: write `out.csv` (`write_file`) (5 min)

Two `TODO`s: open the file for **writing**, then write all rows. This creates `out.csv` for Sessions 2 and 3.

```python
# ------------------------------------------ Part 2 (core): write the clean rows to out.csv
def write_file(filename, table):
    """Write a list of lists to a CSV file."""
    # TODO 2: open the file for WRITING. Copy the with-line from read_file and change two things:
    #         "r" -> "w", and encoding="utf-8-sig" -> newline="", encoding="utf-8"
    # TODO 3: inside the with-block (indent 4 more spaces), write ALL rows with two lines:
    #             writer = csv.writer(file)
    #             writer.writerows(table)
    pass                                                           # delete this line when you start
```

**Check:** `Checkpoint 2: out.csv has 5 lines`. Open `out.csv` in VS Code: the first line starts with `city,Copenhagen,Aarhus,Odense`. **Raise your hand when you have it**: a TA checks it before the break.

After the Core, Checkpoints 3 and 4 still say `25 rows x 0 columns` and `nice 0 naughty 0`: that is fine, Parts 3 and 4 are Extra.

**Stuck?** `IndentationError`: the two `writer` lines must be indented **4 more spaces** than the `with` line, and `pass` must be gone. An empty line between every row (Windows): you forgot `newline=""`. `out.csv` has 12 lines: Part 1 is not done yet. **No `out.csv` at the break?** Ask a TA for the ready-made one.

---

### ☆ Extra: Part 3: one city per row (`transpose_list`) (3 min)

Two `TODO`s: the inner loop. Compare **Task 1.2** on paper.

```python
# ------------------------------------------ Part 3 (extra): turn the table: one city per row
def transpose_list(table):
    """Return the table with rows and columns swapped."""
    flipped = []
    for c in range(len(table[0])):                                 # PROVIDED: every COLUMN c ...
        new_row = []
        # TODO 4: loop over every ROW r:          for r in range(len(table)):
        # TODO 5:     (inside that loop) append:      new_row.append(table[r][c])
        flipped.append(new_row)                                    # PROVIDED: column c is now a row
    return flipped
```

**Check:** `Checkpoint 3: 25 rows x 5 columns`

**Stuck?** `IndexError` at the very first `table[r][c]`: finish Part 1 first (the junk rows are shorter). `25 rows x 0 columns`: the inner loop is missing. `IndexError`: you swapped `r` and `c` in `table[r][c]`. `5 rows x 25 columns`: you swapped the two loops.

---

### ☆ Extra: Part 4: add up a column (`add_up`) (2 min)

One `TODO`. Column 3 of the flipped table is **nice**, column 4 is **naughty**.

```python
# ------------------------------------------ Part 4 (extra): add up one column
def add_up(table, column):
    """Return the sum of one column, without the header row."""
    total = 0
    for r in range(1, len(table)):                                 # PROVIDED: start at 1, row 0 is the header
        total = total + 0                                          # TODO 6: replace 0 with int(table[r][column])
    return total
```

**Check:** `Checkpoint 4: nice 191401 naughty 214447`

**Stuck?** `TypeError: unsupported operand type(s) for +: 'int' and 'str'`: you forgot `int(...)`. `ValueError: invalid literal for int() ... 'nice'`: the loop started at 0, not 1.

---

### ⌂ Home: Encode an elf note (Hand-in Task 3 practice)

In a **new** file `s1_encode.py`. Two `TODO`s. This is the same pattern as Hand-in 4, Task 3 (`encode_message`).

```python
elf_code = {0: "\t", 1: "h", 2: "o", 3: "n", 4: "i", 5: "c", 6: "e"}     # PROVIDED


def encode_note(text, code):
    """Return the numbers for a text, separated by single spaces."""
    text = text.replace(" ", "\t")                      # PROVIDED: a space is stored as a tab
    numbers = []
    for character in text:                              # PROVIDED: every character ...
        for number, letter in code.items():             # PROVIDED: ... is compared with every pair
            if letter == character:
                numbers.append("0")                     # TODO 1: replace "0" with str(number)
                break                                   # PROVIDED: found it, stop the inner loop
    return ""                                           # TODO 2: replace "" with " ".join(numbers)


print(encode_note("nice", elf_code))      # 3 4 5 6
print(encode_note("ho ho", elf_code))     # 1 2 0 1 2
```

**Check:** `3 4 5 6` and `1 2 0 1 2`

**Stuck?** `TypeError: sequence item 0: expected str instance, int found`: `join` needs **texts**, so append `str(number)`. `0 0 0 0`: the placeholder `"0"` is still there.

---

### ⌂ Home: Compare with the teacher's version

Open `nn_excercis.py` (the teacher's version of the same program). Write down **two** differences from your `v5_nn_exercise.py` and say which version you would rather hand in, and **why**. Look for: a function with **two jobs**, the "magic numbers" `3` and `4`, a string in the middle of a function, the indentation of the `with` block.
