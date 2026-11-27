# Week 01 Wednesday - Worksheet
18 Nov 2026

**Time:** about 55 minutes. Work through the exercises **in order**.
**Exercises 1-5 are the core.** Do Exercise 6 and the Challenge if you finish early. Then start Hand-in 1 (due **Monday 23 Nov at 18:00**).

**How to work:**

- Open your course folder in VS Code (**File → Open Folder**) and keep all the files for this worksheet **in that folder**. This matters for the file exercises.
- Type the code yourself. Replace every `___________` with your own code.
- When you get an error, **read the last line first**, then look at the line number it points to.
- Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: String methods
**Objective:** Clean and search text with string methods.

```python
raw = "  data SCIENCE is fun  "

# 1. Remove the spaces at both ends
clean = ___________

# 2. Make it title case: "Data Science Is Fun"
title = ___________

# 3. Split clean into a list of words
words = ___________

# 4. Count how many times the letter "s" appears (upper and lower case)
#    Hint: first turn everything into lower case
s_count = ___________

# 5. Find the position where "is" first appears in clean
position = ___________

# 6. Is the word "fun" in clean? (True or False)
has_fun = ___________

print(f"Clean: '{clean}'")
print(f"Title: {title}")
print(f"Words: {words}")
print(f"Number of s: {s_count}")
print(f"'is' starts at: {position}")
print(f"Has fun: {has_fun}")
```

**Expected output:**

```
Clean: 'data SCIENCE is fun'
Title: Data Science Is Fun
Words: ['data', 'SCIENCE', 'is', 'fun']
Number of s: 2
'is' starts at: 13
Has fun: True
```

---

### Exercise 2: Numbers and f-strings
**Objective:** Do arithmetic, use `import math`, and print neatly with f-strings.

```python
import math

# 1. 125 minutes is how many hours and minutes? (use // and %)
minutes = 125
hours = ___________
rest = ___________

# 2. The average of four test scores (use parentheses!)
s1, s2, s3, s4 = 7, 9, 12, 6
average = ___________

# 3. The area of a circle with radius 3 (use math.pi and **)
radius = 3
area = ___________

# 4. Booleans: can this person enter?
#    Rule: age 18 or older, OR has permission
age = 17
has_permission = True
can_enter = ___________

print(f"{minutes} minutes = {hours} h {rest} min")
print(f"Average: {average:.1f}")
print(f"Area: {area:.2f}")
print(f"Can enter: {can_enter}")
```

**Expected output:**

```
125 minutes = 2 h 5 min
Average: 8.5
Area: 28.27
Can enter: True
```

**Think:** what would `int(19.99)` give, and what would `round(19.99)` give? Try both.

---

### Exercise 3: Lists
**Objective:** Create, index, slice and change lists.

```python
# 1. Create a list called fruits with five fruits
fruits = ___________

# 2. The first and the last fruit
first = ___________
last = ___________

# 3. The first three fruits (a slice)
first_three = ___________

# 4. Change the second fruit to "mango"
___________

# 5. Add "kiwi" to the end of the list
___________

# 6. How many fruits are in the list now?
count = ___________

# 7. A new list with the fruits in alphabetical order (the original must stay the same)
alphabetical = ___________

print(f"Fruits: {fruits}")
print(f"First: {first}, last: {last}")
print(f"First three: {first_three}")
print(f"Count: {count}")
print(f"Alphabetical: {alphabetical}")
```

**Then:** turn the string `"red,green,blue"` into a list of three colours, and print the last colour using `[-1]`.

---

### Exercise 4: Files
**Objective:** Write a file, add to it, and read it back.

All three steps use `with open(...)`.

```python
# 1. Write three lines to a new file called notes.txt (mode "w")
with open("notes.txt", "w") as file:
    file.write("First line\n")

    ___________
    ___________

# 2. Add one more line to the END of the file (mode "a")
___________

# 3. Read the whole file into one string called content and print it
___________

# 4. Read the file again into a list called lines, then print
#    how many characters there are in the last line WITHOUT the newline at the end
___________
```

**Expected output (3 and 4):**

```
First line
Second line
Third line
Fourth line

11
```

**Think:** what happens to the file if you run step 1 a second time? Try it. Why?

---

### Exercise 5: A mini data task
**Objective:** Combine strings, numbers, lists and files, like in Hand-in 1.

Create a file called `weather.txt` in your course folder with **exactly** this content (copy-paste is fine for this file):

```
# Daily weather in Copenhagen
# Source: made-up data for the course
date,temp_c,rain_mm
2026-11-01,8.5,0.0
2026-11-02,7.0,2.4
2026-11-03,6.5,5.1
2026-11-04,9.0,0.2
2026-11-05,5.5,1.2
```

Write a program `weather.py` in the same folder that does the following, storing each answer in a variable with the name given:

1. Read the whole file into one string: `file_content`
2. Count the comment lines (lines that start with `#`): `comment_count`
3. Read the file again as a list of lines: `list_of_lines`
4. Count the total number of lines: `total_lines`
5. Work out the number of **data rows** (not comments, not the header line): `data_rows`
6. Count the columns by splitting the **header line** (`list_of_lines[2]`) on `,`: `column_count`
7. Take the **last line** of the file and get its temperature (the second value) as a **number**: `last_temp`
8. Convert `last_temp` from degrees Celsius to Fahrenheit (`F = C * 9 / 5 + 32`): `last_temp_f`
9. Print a report.

**Expected output:**

```
Comment lines: 2
Total lines: 8
Data rows: 5
Columns: 3
Last temperature: 5.5 C = 41.9 F
```

*Hints: `count("#")`, `len()`, `strip()`, `split(",")`, `list_of_lines[-1]`, `float()`, f-string with `:.1f`.*

---

### Exercise 6 (optional): Clean the file
**Objective:** Write a new file from part of a list.

Using `list_of_lines` from Exercise 5, write a new file `weather_clean.txt` that contains **only the five data rows** (no comments, no header). Then read `weather_clean.txt` back and print how many lines it has.

*Hint: a slice of a list, `list_of_lines[3:]`, and `file.writelines(...)`.*

---

### Challenge (optional)

1. **Data cleaning.** The raw name `"  JOHN doe  "` should become `"John Doe"`. Do it in **one line** of code by chaining methods.
2. **Domain.** From the email `"student@university.edu"`, get the part after the `@` (`"university.edu"`). Use `split`.
3. **Decoder.** The message `"!dlroW ,olleH"` is reversed. Decode it with a slice, then print it.
4. **Dates.** From the string `"2026-11-03"`, get the year, the month and the day as three separate strings (two different ways: slicing, and `split("-")`).

---

### Questions for Reflection

1. What is the difference between `read()` and `readlines()`? When would you use each?
2. Why do we use `with open(...)` instead of `open(...)` alone?
3. What happens when you open an existing file in `"w"` mode? What should you use instead if you want to keep its content?
4. Why does `"2026-11-03".split("-")` give strings, and what do you need to do to get the month as a number?
5. What is the difference between `=` and `==`?
6. What is the difference between `sorted(my_list)` and `my_list.sort()`?

Good luck with Hand-in 1! 🐍
