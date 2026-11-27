---
title: PPDS B2
description: Loops
paginate: true
marp: true

---
# Loops
![bg right](../images/spider_01.png)

---

# Basic Loops

- While Loops
- For Loops
---
# The while loop

A while loop repeats a piece of code for as long as its condition is true:

```python
while condition:
     code block
i = 1            
while (i < 4):   
    print(i)     
    i += 1       

print("hello")    
```
---

# The while loop - infinity and beyond

Q: What would happen if we left out the `i += 1`?

---
![bg](../images/major_tom.png)
<!-- _color: red -->

# A: It would loop forever. This is called an *infinite loop*


---

# The for loop

Most of the time, writing a loop will be to iterate through a sequential container, like a list or a string.
The for command makes this easy:

```python
for variable in container:
     code block

container = ["a", "b", "c"]
for val in container:   
    print(val) 
```
---

# Interrupting a loop

There are several ways to interrupt a loop from within:

- **break** - stop loop immediately
- **continue** - immediately start on the next iteration.

```python
for i in [1,2,3,4]:
    if i==3:
        continue  # start on next iteration (skips print)
    print(i)
```

What would happen if I wrote `break` instead of `continue`?

`break` and `continue` work for both while and for loops.

---

# Nice to know: the pass statement

Since Python relies on correct indentation, you have to write *something* inside an `if`-statement or loop.

Sometimes, you want to do nothing.

There is a statement that can be used as a placeholder since it does nothing:

```python
if x < 0:
     pass    # Haven't decided what to do here yet
elif x > 0:
     print("positive")
```
---

# Loops - exercise

1. Create the following list: ["hello","how","are","you"].
2. Write a while loop that prints each element in the list.
3. Write a for loop that prints each element in the list.
4. Write a for loop that prints only words starting with the letter "h"

--- 

# Nested `for` loops
![bg right](../images/spider_01.png)

---

<!-- # Transposition 
- Transposition in a spreadsheet refers to the process of switching the rows and columns with each other. 
- This means that what was originally in a row is now in a column, and vice versa. 
- This is particularly useful when changing the data orientation for analysis, presentation, or simply for better organization.


For example, if you have a spreadsheet where the rows are dates, and the columns are product names, transposing this data would switch it so that the product names are now in rows and the dates are in columns.

---

# Excel - the spreadsheet that drives the world 💵
![bg right](../images/moneyman.png)
- Let's take a look into the corporate world
- I will demo excel👻

--- -->
# Understanding Nested For Loops

1. **Definition of a For Loop:**
   - A 'for loop' is a control flow statement that allows code to be executed repeatedly based on a given boolean condition.

2. **What are Nested For Loops?**
   - Nested for loops occur when a for loop is placed inside another for loop.
   - They are used to perform operations that require iteration over multiple dimensions, such as processing items in a matrix (2D array), grid, or any form of nested data structure.

---

# Basic Structure:

   ```python
   for i in range(outer_loop_range):
       for j in range(inner_loop_range):
           # Code to execute
   ```
   - `i` is the index for the outer loop, and `j` is the index for the inner loop.

---

# Use Case

1. **Example Use-Case:**
   - Consider a 2D array (like a chessboard), where you want to act on each cell. You can use a nested for loop to iterate through each row (`i`) and each column (`j`) within that row.
2. **Key Points:**
   - The inner loop completes all its iterations for each single iteration of the outer loop.
   - Nested loops are powerful but can be less efficient and harder to manage - especially with more than two levels of nesting.

---
# What does this do? Then code it up!

```python
seasons = ["Spring", "Summer", "Fall", "Winter"]
fruits = ["Apple", "Banana", "Cherry"]

for season in seasons:
    print(season)
    print("========")
    for fruit in fruits:
        print(fruit, "in", season)
```