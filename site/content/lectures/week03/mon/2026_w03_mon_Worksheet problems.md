# Week 03 Monday - Worksheet
30 Nov 2026

**Time:** about a small hour. It is recommended to work through the exercises **in order**.
Start with the short **Warm-up**. **Exercises 1-5 are the core.** Do Exercise 6 and the Challenge if you finish early. Then start **Hand-in 3, Step A** (the sentence generator).

**How to work:**

- Put your answers in a **Jupyter notebook** `week3_notes.ipynb` in your course folder (**not in OneDrive**): one Markdown heading and one code cell per exercise. Remember to select the kernel.
- Type the code yourself. Every function needs a **docstring**.
- Error? **Read the last line first.** Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Warm-up: Markdown and the last line
**Objective:** Use a Markdown cell, and see what a notebook shows without `print()`. About 5 minutes.

1. Add a **Markdown** cell (`+ Markdown`). Write a heading with your name, one sentence with a **bold** word and an *italic* word, and a bullet list with two things you want to learn this week. Run it with **Shift+Enter**.

<!-- nb: markdown cell -->

2. Run this code cell. How many values do you see?

```python
x = 5
x + 1
x * 2
```

**Think:** only the **last line** of a cell is shown without `print()`. What would a `.py` file show for the same three lines? Add `print()` so that both values are shown.

---

### Exercise 1: Lists and lists of lists
**Objective:** Refresh lists, then index and change a list that holds other lists. About 10 minutes.

**Part A: a list**

```python
zodiacs = ["rat", "ox", "tiger", "rabbit"]

# 1. Print the first and the last animal
___________

# 2. Add "dragon" at the end, and change "ox" to "buffalo"
___________

# 3. Print the first two animals with a slice
___________

# 4. Print a sorted copy of the list WITHOUT changing zodiacs, then print zodiacs
___________
```

**Expected output:**

```
rat rabbit
['rat', 'buffalo']
['buffalo', 'dragon', 'rabbit', 'rat', 'tiger']
['rat', 'buffalo', 'tiger', 'rabbit', 'dragon']
```

**Part B: a list of lists**

```python
animals = [["rat", 2020], ["ox", 2021], ["tiger", 2022]]

# 5. Print the second inner list
___________

# 6. Print the year of the tiger (use two indexes)
___________

# 7. Add a new inner list for the rabbit, with the year 2024
___________

# 8. Oops: the rabbit year is 2023. Fix that ONE item, without retyping the list
___________

# 9. Print how many inner lists there are
___________

# 10. Print every animal in the form "2020: rat" with ONE for loop
___________
```

**Expected output:**

```
['ox', 2021]
2022
4
2020: rat
2021: ox
2022: tiger
2023: rabbit
```

**Think:** what does `animals[0][0][0]` give? Predict first, then try it.

---

### Exercise 2: List comprehension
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

### Exercise 3: Tuples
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

### Exercise 4: Dictionaries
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

### Exercise 5: A dictionary of lists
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

### Exercise 6: Nested dictionaries (if you have time)
**Objective:** Index, change and loop over a dictionary that holds other dictionaries.

```python
countries = {
    "Denmark": {"capital": "Copenhagen", "population": 6.0},
    "Norway": {"capital": "Oslo", "population": 5.6},
}

# 1. Print the capital of Norway (use two keys)
___________

# 2. Add Sweden: the capital is Stockholm and the population is 10.6
___________

# 3. The population of Denmark should be 6.1. Change that ONE value
___________

# 4. Print every country in the form "Copenhagen is the capital of Denmark"
___________

# 5. Add up the population of all the countries. Print the total, rounded to 1 decimal
___________
```

**Expected output:**

```
Oslo
Copenhagen is the capital of Denmark
Oslo is the capital of Norway
Stockholm is the capital of Sweden
22.3
```

**Think:** here is the same data as a list of lists. How do you print the capital of Norway now? Which version is easier to read?

```python
table = [["Denmark", "Copenhagen", 6.1], ["Norway", "Oslo", 5.6], ["Sweden", "Stockholm", 10.6]]
___________
```

---

### Challenge (optional)

1. **Reverse a dictionary.** Write `reverse_dict(d)` that returns a dictionary with the keys and values swapped. `reverse_dict({"2020": "rat", "2021": "ox"})` gives `{"rat": "2020", "ox": "2021"}`.
2. **Count the words.** Write `word_count(text)` that returns a dictionary with every word in the text as a key and how many times it appears as the value. Use `text.lower().split()`.
   - `word_count("the cat and the hat")` gives `{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}`

---

### Questions for Reflection

1. What is the difference between `animals[1]` and `animals[1][0]` for a list of lists?
2. When would you use a tuple instead of a list?
3. What does `in` test for a dictionary: keys or values?
4. What is the difference between `d["x"]` and `d.get("x")` when `"x"` is missing?
5. How would you pick a random item from a list that is stored in a dictionary?
6. A notebook cell ends with the line `total`. What do you see? What do you see if the same line is in a `.py` file?
7. Give one real-world example each of data you would store in a list, in a tuple and in a dictionary.

Next: **Hand-in 3, Step A**. After Wednesday's CSV lecture you can do Steps B and C.
