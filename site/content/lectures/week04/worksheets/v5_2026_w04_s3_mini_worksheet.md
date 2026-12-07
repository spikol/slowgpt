# Week 4, Session 3: Mini Worksheet (v5)
Monday 7 Dec 2026 · **11 minutes** in class (the ★ Core exercises), the rest at home

**Needs:** `out.csv` from Session 1.
**Goal:** a figure with two panels, drawn by a **function** and started from `main()` (Hand-in 4, Step C).

**How this worksheet works**

- **★ Core** = everyone, in class. **☆ Extra** = if you finish early, otherwise at home. **⌂ Home** = at home.
- Lines marked `PROVIDED` are done: read them, do not change them.
- Each `TODO` says **what** to write and gives the **pattern** from the slides. Replace the placeholder (`None`, `0`, `False` or `pass`) with your code.
- Run after **every** TODO and compare with **Check**. Stuck for more than 3 minutes? Read **Stuck?**, then ask your neighbour or a TA.
- Error? **Read the last line first.**

Work in **one** new file, `s3_plots.py`, next to `out.csv`. Copy the blocks in order: first `plot_shares`, then `main()` at the bottom.

---

### ★ Core: `plot_shares`: the bottom panel (5 min)

The **top** panel is complete. One `TODO`: copy it into the bottom panel and change six things.

```python
import numpy as np
import matplotlib.pyplot as plt


def plot_shares(rank, share, filename):
    """Save a figure: the nice share on top (green), the naughty share below (red)."""
    plt.figure(figsize=(8, 6))                                  # PROVIDED

    plt.subplot(2, 1, 1)                                        # PROVIDED: the TOP panel, complete
    plt.plot(rank, share, color="green", marker="o", label="nice")
    plt.title("Nice share")
    plt.xlabel("City rank by population (1 = biggest)")
    plt.ylabel("Nice kids (%)")
    plt.grid(True)
    plt.legend()

    plt.subplot(2, 1, 2)                                        # PROVIDED: the BOTTOM panel starts here
    # TODO 1: copy the 6 lines of the top panel (plot ... legend) here, then change:
    #         share -> 100 - share,  "green" -> "red",  "o" -> "s",  "nice" -> "naughty",
    #         the title and the ylabel

    plt.tight_layout()                                          # PROVIDED: no overlapping titles
    plt.savefig(filename)                                       # PROVIDED: save BEFORE show
    plt.show()
```

**Check:** Nothing yet: the function runs only when `main()` calls it (Core 2).

**Stuck?** `IndentationError`: your copied lines must have the **same** indent (4 spaces) as the top panel. Only one panel: the line `plt.subplot(2, 1, 2)` is missing.

---

### ★ Core: `main()` (3 min)

Two `TODO`s. `main()` must be at the **bottom** of the file, under `plot_shares`.

```python
def main():
    """Load out.csv, print the nicest city and save the figure."""
    data = np.genfromtxt("out.csv", delimiter=",", dtype=str, encoding="utf-8")   # PROVIDED (as in Session 2)
    cities = data[0, 1:]
    nice = data[3, 1:].astype(int)
    naughty = data[4, 1:].astype(int)
    share = nice / (nice + naughty) * 100
    # TODO 1: print "Nicest:" and the nicest city:  print("Nicest:", cities[np.argmax(share)])
    # TODO 2: call  plot_shares(np.arange(1, 25), share, "nice_naughty.png")


if __name__ == "__main__":                                      # PROVIDED: the guard
    main()
```

**Check:** prints `Nicest: Silkeborg`; `nice_naughty.png`: green circles on top, red squares below, each panel with a title, labels and a legend. **Open the PNG**: is it empty? Then `savefig` came after `show`.

**Stuck?** Nothing happens: TODO 2 is missing, or the guard is spelled wrong (`"__main__"`, two underscores each side). `NameError: name 'plot_shares' is not defined`: `plot_shares` must be **above** the guard.

---

### ☆ Extra: The Hand-in Task 8 figure, for stores (3 min)

One `TODO`: the bottom panel. This is the **shape** of Hand-in 4, Task 8: `label=names[...]` makes the legend show the name.

```python
years = [2020, 2021, 2022]                                         # PROVIDED
two_stores = np.array([[100.0, 110.0, 121.0], [120.0, 118.0, 105.0]])
store_names = ["Nord", "Syd"]


def plot_trends(numbers, names, years, growth_idx, loss_idx):
    """Save a figure: the growth row on top (green), the loss row below (red)."""
    plt.figure(figsize=(8, 6))
    plt.subplot(2, 1, 1)                                           # PROVIDED: the top panel
    plt.plot(years, numbers[growth_idx, :], color="green", marker="o", label=names[growth_idx])
    plt.title("Highest growth: " + names[growth_idx])
    plt.xlabel("Year")
    plt.ylabel("Sales")
    plt.grid(True)
    plt.legend()
    plt.subplot(2, 1, 2)
    # TODO 1: the same 6 lines for loss_idx: color="red", marker="s", title "Greatest loss: " + ...
    plt.tight_layout()
    plt.savefig("stores.png")
    plt.show()


plot_trends(two_stores, store_names, years, 0, 1)
```

**Check:** `stores.png`: Nord on top (green circles), Syd below (red squares); each legend shows the store name.

---

### ⌂ Home: `main()` for the stores (like Hand-in Task 9)

Copy `growth` and `best_store` from Mini worksheet 2 into this file first. Then three `TODO`s. Call `main_stores()` at the end.

```python
def main_stores():
    """Print the best store and its rate, then save the figure."""
    name, index = best_store(two_stores, store_names)     # from Mini worksheet 2 (copy growth and best_store)
    rate = growth(two_stores, index)
    # TODO 1: print("Best store:", name)
    # TODO 2: print("Average annual growth rate:", round(rate, 2), "%")
    # TODO 3: call plot_trends(two_stores, store_names, years, 0, 1)
```

**Check:** `Best store: Nord`, then `Average annual growth rate: 10.0 %`, then the figure
