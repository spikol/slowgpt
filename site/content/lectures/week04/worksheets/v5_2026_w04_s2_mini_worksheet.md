# Week 4, Session 2: Mini Worksheet (v5)
Monday 7 Dec 2026 · **11 minutes** in class (the ★ Core exercises), the rest at home

**Needs:** `out.csv` from Session 1 (no file? ask a TA for the ready-made one).
**Goal:** the same table with **no loops**: names and numbers, `argmax`, and the growth formula in a helper (Hand-in 4, Step B).

**How this worksheet works**

- **★ Core** = everyone, in class. **☆ Extra** = if you finish early, otherwise at home. **⌂ Home** = at home.
- Lines marked `PROVIDED` are done: read them, do not change them.
- Each `TODO` says **what** to write and gives the **pattern** from the slides. Replace the placeholder (`None`, `0`, `False` or `pass`) with your code.
- Run after **every** TODO and compare with **Check**. Stuck for more than 3 minutes? Read **Stuck?**, then ask your neighbour or a TA.
- Error? **Read the last line first.**

Work in **one** new file, `s2_numpy.py`, next to `out.csv`. Copy each code block into it, under the previous one.

---

### ★ Core: The nicest city, no loops (4 min)

Three `TODO`s. Row 3 holds the nice kids, row 4 the naughty kids; column 0 holds the labels.

```python
import numpy as np

data = np.genfromtxt("out.csv", delimiter=",", dtype=str, encoding="utf-8")   # PROVIDED: all TEXT
print(data.shape)                          # (5, 25)

cities = data[0, 1:]                       # PROVIDED: row 0 without its label
nice = None                                # TODO 1: row 3 without its label, as numbers: data[3, 1:].astype(int)
naughty = None                             # TODO 2: the same for row 4

share = nice / (nice + naughty) * 100      # PROVIDED: 24 shares, no loop
best = np.argmax(share)                    # PROVIDED: the POSITION of the largest share
print("Nicest:", cities[best], round(share[best], 1))
# TODO 3: the same two lines for the naughtiest city: worst = np.argmin(share), then print "Naughtiest:"
```

**Check:** `(5, 25)`, `Nicest: Silkeborg 97.0`, `Naughtiest: Herning 2.1`

**Stuck?** `TypeError: unsupported operand type(s) for /: 'NoneType' ...`: TODO 1 or 2 still says `None`. `could not convert string ... 'nice'`: you converted the label too, start at column 1 (`data[3, 1:]`). `ufunc 'divide' not supported`: you forgot `.astype(int)`.

---

### ★ Core: Growth as a function (Hand-in Task 5) (4 min)

Two `TODO`s. The formula is on the slide "Code-Along: Average Yearly Growth".

```python
stores = np.array([[100.0, 110.0, 121.0],      # PROVIDED: Nord, 3 years
                   [120.0, 118.0, 105.0],      # Syd
                   [80.0, 80.0, 80.0]])        # Vest
names = np.array(["Nord", "Syd", "Vest"])


def growth(numbers, i):
    """Return the average yearly growth in percent of row i."""
    first = numbers[i, 0]                      # PROVIDED: the first column of row i
    last = numbers[i, -1]                      # PROVIDED: the last column of row i
    intervals = 0                              # TODO 1: the number of columns MINUS 1: numbers.shape[1] - 1
    rate = 0.0                                 # TODO 2: ((last / first) ** (1 / intervals) - 1) * 100
    return rate


print(round(growth(stores, 0), 2))             # 10.0
print(round(growth(stores, 1), 2))             # -6.46
print(round(growth(stores, 2), 2))             # 0.0
```

**Check:** `10.0`, `-6.46`, `0.0`

**Stuck?** `ZeroDivisionError: division by zero`: `intervals` is still `0`. `6.56` instead of `10.0`: `intervals` is `shape[1]`, it must be `shape[1] - 1`. `0.0` everywhere: `rate` is still the placeholder.

---

### ☆ Extra: The best store, as a function (Hand-in Task 6) (3 min)

Two `TODO`s. The function **calls** `growth` for every row, exactly like Hand-in Task 6 calls Task 5. For Task 7, copy it and use `np.argmin`.

```python
def best_store(numbers, names):
    """Return the name and the index of the row with the highest growth."""
    rates = []
    for i in range(len(names)):                # PROVIDED: every row i
        rates.append(0.0)                      # TODO 1: replace 0.0 with growth(numbers, i)
    index = np.argmax(rates)                   # PROVIDED: the POSITION of the best rate
    return None, index                         # TODO 2: replace None with the name: names[index]


name, index = best_store(stores, names)
print(name, index)                             # Nord 0
```

**Check:** `Nord 0`

**Stuck?** `None 0`: TODO 2. `Vest 2` or `Nord 0` for the wrong reason: all rates are `0.0`, TODO 1 is not done (`argmax` of equal values is 0).

---

### ⌂ Home: Kids per 100 inhabitants

Row 2 is the population. What do you notice? What does it tell you about the data?

```python
population = None        # TODO: row 2 of data without its label, as int
# TODO: print((nice + naughty) / population * 100) rounded to 1 decimal (.round(1))
```

**Check:** 24 numbers
