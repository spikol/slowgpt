---
title: PPDS B2
description: Input and Output
paginate: true
marp: true

---
# Input and Output
![bg right](../images/spider_01.png)

---

# Input - via the terminal

The input() function allows us to read from terminal input:

```python
name = input("please type in your full name: ")
print("Your name is :",name)
 
please type in your full name: Qiuchi
Your name is: Qiuchi
```
---
# Input - via the terminal

The output of input() is a string object, so type conversion is required if we need to process inputs as numbers

```python
x = input("Num 1: ")
y = input("Num 2: ")

print(int(x) + int(y))

Num 1: 1
Num 2: 2
3
```
---
# Output - to the terminal

For printing multiple objects to the terminal, you can pass them as arguments: `print(obj1, obj2,...)`

```python
print('Hello world!',(2+1j),[1,2,3])

Hello world! (2+1j) [1, 2, 3]
```

Alternatively, you can convert them to a single string object with *string formatting*.

---


# Exercise

1. Last week, we had an exercise where we translated our birth years to the Chinese Zodiac and the numerical value of birth month to a letter abbreviation of the month. For example, 06 month would be Jun.
2. Now, we will make a simple function for the numerical.
3. Start with a simple list `birth_months=["Jan","Feb","Mar"]`
4. Write your own function called `def convert_month(month):`
5. Create an `input()` function to capture your numerical month, e.g., `3` and pass the value to the function e.g. `convert_month(month)`
6. Call your function and print the result. 
