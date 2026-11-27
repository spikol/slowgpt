# Week 03 Monday - Worksheet
30 Nov 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-4 are the core.** Do the Challenge if you finish early. Then start **Hand-in 3, Step A** (the sentence generator).

**How to work:**

- Put your answers in a **Jupyter notebook** `week3_notes.ipynb` in your course folder (**not in OneDrive**): one Markdown heading and one code cell per exercise. Remember to select the kernel.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: List comprehension
**Objective:** Build new lists with `[... for ... in ...]`.

```python
zodiacs = ["  rat", "OX ", "Tiger", " rabbit  ", "DRAGON", "snake "]

# 1. Clean every name: remove the spaces and make it lower case
clean = ___________
print(clean)       # ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake']

# 2. Only the cleaned names that contain the letter "a"
with_a = ___________
print(with_a)      # ['rat', 'rabbit', 'dragon', 'snake']

# 3. The length of every cleaned name
lengths = ___________
print(lengths)     # [3, 2, 5, 6, 6, 5]
```

Then write the first one again with a normal `for` loop and `append`.

---

### Exercise 2: Tuples
**Objective:** Use tuples, unpacking and a function with several return values.

```python
# 1. Swap the values of a and b with ONE line of code
a = 5
b = 9
___________
print(a, b)        # 9 5

# 2. Write a function min_max(numbers) that returns the smallest and the largest
#    number, and unpack the result into two variables
def min_max(numbers):
    """Return the smallest and the largest number in the list."""
    ___________

low, high = min_max([4, 9, 2, 7])
print(low, high)   # 2 9

# 3. Loop over the list of tuples and print every combination in the form
#    "2017: White Male"
combos = [(2017, "White", "Male"), (2017, "Black", "Male"), (2019, "White", "Male")]
___________
```

**Expected output for 3:**

```
2017: White Male
2017: Black Male
2019: White Male
```

**Think:** what happens if you try `combos[0][0] = 2020`? Try it. Why?

---

### Exercise 3: Dictionaries
**Objective:** Create, look up, change and loop over a dictionary.

```python
zodiacs = {"2020": "rat", "2021": "ox", "2022": "tiger", "2023": "rabbit"}

# 1. Print the animal for 2022
___________

# 2. Print the animal for 2024 WITHOUT getting an error (it is not in the dictionary).
#    Print "unknown" if the key is missing.
___________

# 3. Add 2024 -> "dragon" and 2025 -> "snake"
___________

# 4. Change 2020 to "mouse"
___________

# 5. Print every year and animal in the form "2021 -> ox"
___________

# 6. Print how many entries there are, and whether "2026" is a key
___________
```

**Expected output (steps 1 and 2 and 5 and 6):**

```
tiger
unknown
2020 -> mouse
2021 -> ox
2022 -> tiger
2023 -> rabbit
2024 -> dragon
2025 -> snake
6
False
```

---

### Exercise 4: A dictionary of lists
**Objective:** Combine a dictionary, a list and `random`. This is the same idea as Hand-in 3, Part 1, with different words.

```python
import random

words = {
    "subjects": ["The cat", "Alice", "My teacher"],
    "verbs": ["eats", "paints", "chases"],
    "objects": ["a sandwich", "the moon", "a very big dog"],
}


def make_sentence():
    """Return a random sentence: a subject, a verb and an object, ending in a full stop."""
    ___________


print(make_sentence())
print(make_sentence())
```

**Example output (it changes every run):**

```
Alice chases the moon.
The cat paints a sandwich.
```

1. Pick a random item from each list with `random.choice`.
2. Join the three parts with spaces and finish with `"."`.
3. **Return** the sentence (do not `print` inside the function).

**Careful for Hand-in 3:** there, each sentence ends with `".\n"` (a full stop **and** a newline), not just `"."`.

---

### Challenge (optional)

1. **Reverse a dictionary.** Write `reverse_dict(d)` that returns a dictionary with the keys and values swapped. `reverse_dict({"2020": "rat", "2021": "ox"})` gives `{"rat": "2020", "ox": "2021"}`.
2. **Count the words.** Write `word_count(text)` that returns a dictionary with every word in the text as a key and how many times it appears as the value. Use `text.lower().split()`.
   - `word_count("the cat and the hat")` gives `{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}`

---

### Questions for Reflection

1. When would you use a tuple instead of a list?
2. What does `in` test for a dictionary: keys or values?
3. What is the difference between `d["x"]` and `d.get("x")` when `"x"` is missing?
4. How would you pick a random item from a list that is stored in a dictionary?

Next: **Hand-in 3, Step A**. After Wednesday's CSV lecture you can do Steps B and C.
