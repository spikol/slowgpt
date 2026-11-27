# Week 01 Monday - Worksheet
16 Nov 2026

**Time:** about 60 minutes. Work through the exercises **in order**.
**Exercises 1-5 are the core.** Do Exercise 6 and the Challenge if you finish early.

**How to work:**

- Create one file per exercise (for example `ex1.py`, `ex2.py`) in your course folder, **not in OneDrive**.
- Type the code yourself. Do not copy and paste.
- When you get an error, **read the last line first**, then look at the line number it points to.
- Stuck for more than 5 minutes? Ask a neighbour or a TA.

---

### Exercise 1: Variables and print
**Objective:** Create variables, print them, and change them.

1. Create these three variables:
   - `my_name` with your first name (a string)
   - `my_course` with the string `"Python Programming for Data Science"`
   - `week` with the number `1`
2. Print one line that looks like this (with your own name):

   ```
   Hi, I'm Alex. This is week 1 of Python Programming for Data Science.
   ```

   *Hint: `week` is a number. What must you do to it before you can join it to a string with `+`?*
3. Change `week` to `2` (assign it again) and print the same line again. What changed? What stayed the same?
4. Add a comment (`#`) above each group of lines saying what it does.

---

### Exercise 2: Find the bug
**Objective:** Read error messages and fix mistakes.

Each snippet below has **one** mistake. For each one:

1. Type it into a file and run it.
2. **Read the last line of the error message** and write down the error type (`NameError`, `SyntaxError`, `TypeError`...).
3. Fix it so that it runs and prints what the comment says.

```python
# a) should print: Hello
pring("Hello")
```

```python
# b) should print: Hello, world
print("Hello, world)
```

```python
# c) should print: Alex
1st_place = "Alex"
print(1st_place)
```

```python
# d) should print: I am 20 years old
age = 20
print("I am " + age + " years old")
```

```python
# e) should print: Hej
greeting = "Hej"
print(Greeting)
```

---

### Exercise 3: Ask the user
**Objective:** Use `input()`, convert types, and do a little arithmetic.

Write a program that:

1. Asks for the user's name and stores it in a variable.
2. Asks for the year the user was born and stores it as a **number**.
3. Works out the age the user turns in 2026.
4. Prints two lines.

Example run (what the user types is shown after the prompt):

```
What is your name? Maja
What year were you born? 2005
Hello, Maja!
In 2026 you turn 21.
```

*Hint: `input()` always gives back a string. Which function turns a string into an integer?*

---

### Exercise 4: Extract substrings
**Objective:** Use indexing and slicing to take strings apart.

You are given the string `the_word = "PythonProgramming"`.

Remember: `the_word[start:end]` includes `start` but **stops before** `end`. The word `"Python"` has 6 letters, so it is `[0:6]`.

Starter file:

```python
the_word = "PythonProgramming"

# 1. The first character
print(the_word[])

# 2. The last character (use a negative index)
print(the_word[])

# 3. Extract "Python" (the first 6 characters)
print(the_word[:])

# 4. Extract "Programming" (from index 6 to the end)
print(the_word[:])

# 5. Every second character
print(the_word[::])

# 6. Reverse the string
print(the_word[::])

# 7. Print how many characters the string has
print(...)
```

Fill in the blanks so that every line prints what the comment says. Check each answer by looking at the output.

---

### Exercise 5: Decoder - Cryptography 101
**Objective:** Combine reversing and slicing to decode secret messages.

**Message 1.** A spy has sent you a reversed message with some extra characters. Decode it by reversing it and then slicing out the word `code`.

Fill in the blanks:

```python
# Given reversed string
reversed_string = "do4gtac3edoc"

# Step 1: Reverse the string
decoded_string = ____________________

# Step 2: Slice the decoded string to get the word "code"
word = ____________________

# Step 3: Print the results
print("Reversed string:", ____________________)
print("Decoded string:", ____________________)
print("Extracted word:", ____________________)
```

**Message 2.** A second message has `*` hidden between every letter **and** has been reversed:

```python
secret = "n*u*f* *s*i* *g*n*i*c*i*l*s"
```

Decode it with **one** slice. Print the decoded message.

*Hint: you need a step. What step gets every second character? What if the step is negative?*

---

### Exercise 6 (optional): Word explorer
**Objective:** Use several string tools together.

Write a program that asks the user for a word and then prints:

- the word
- how many characters it has
- its first letter
- its last letter
- the word reversed
- the word repeated three times, with a `-` between each copy

Example run:

```
Type a word: python
Word: python
Length: 6
First letter: p
Last letter: n
Reversed: nohtyp
Three times: python-python-python
```

---

### Challenge (optional)

1. **Initials.** Given `firstname` and `lastname`, print the initials in capital letters, for example `MH` for Maja Hansen. Use indexing.
2. **Palindrome?** A palindrome reads the same forwards and backwards, like `level`. Try this and explain what it prints and why:

   ```python
   word = "level"
   print(word == word[::-1])
   ```

   Now try it with `"python"`. Then make it ask the user for the word with `input()`.

---

### Questions for Reflection

1. What does the slice `[::-1]` do, and why?
2. Why does `the_word[0:6]` give `"Python"` and not `[0:5]`?
3. What is the difference between `"5"` and `5`? When did that matter today?
4. Which error message did you see the most today? What did it usually mean?
5. Can you think of a situation where reversing or slicing a string would be useful with real data?

Happy coding! 😊
