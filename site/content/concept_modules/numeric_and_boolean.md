---
title: PPDS B2
description: Numeric and Boolean 
paginate: true
marp: true

---

# Numeric and Boolean
![bg right](../images/spider_01.png)

---
# Numeric - Declaration
Python supports three basic types of numbers:
- Integer - 42
- Float - 42.0
- Complex - 42.0+3.0j

```python
int_num = 2 
float_num = 2.0
complex_num = 2.0 + 3j
type(int_num), type(float_num), type(complex_num)
<class 'int'>, <class 'float'>, <class 'complex'>
```

---
# Numeric - Arithmetic operators
<style scoped>
table {
    font-size: 24px;
}
</style>
Python supports the following arithmetic operators:



| Name        | Description |
| ----------- | ----------- |
| +  | addition |
| -  | subtraction |
| *     | multiplication |
| /	      | division |
| //      | integer division|
| %  | modulo(remainder of division)|   
| **  | exponentiation | 
| -   | negative (unary) |  



---
# Numeric - Arithmetic operators

Examples

```python
a = 2
b = 3.0
print(a//b, a%b, a**b, -a)

0.0 2.0 8.0 -2
```
---
# Numeric - Assignment operators
We can perform an operation on a variable and assign the result back to the same variable

The assignment operators are based on the basic arithmetic operators:

```python
x = 4
x += 1   # same as x = x+1
x -= 2   # same as x = x-2
x *= 3   # same as x = x*3
x //= 2  # same as x = x//2
x **= 2  # same as x = x**2
x %= 5   # same as x = x%5
```

---

# Numeric - Comparisons
We can compare two numeric values


```python
a = 2
b = 3.0
    
print(a < b)
print(a > b)
print(a == b)

True
False
False
```
---
# Numeric - Conversion

`int()`, `float()`, `complex()` can be called to recast other data types to integer, float and complex

```python
a = 2.0
print(int(a))
print(complex(a))

2
2+0j
```
---

# Boolean - Declaration
You can declare a boolean variable with value "True" or "False" assigned to it

```python
x = True

y = (0 > 1)
print(x, y)

True, False
```
---
# Boolean - Conversion

You can convert numerical types to boolean with `bool()`: the converted value is always True unless the input value is 0

```python
x = 2
y = 0.0
z = 0 + 1j
print(bool(x), bool(y), bool(z))

True False True
```
---
# Boolean - Operations

`and` : logical AND
`or`  : logical OR
`not` : logical NOT 
```python
x = 1
print((x > 0) and (x < 10)) #True and True -> True
print((x > 0) or (x < 10)) # True or True -> True
print((x > 0) and (x > 10)) #True and False  -> False
True 
True 
False
```

---
# Order of operators


When an expression contains more than one operator, the order of evaluation depends on the **order of operations**. For mathematical operators, Python follows mathematical convention. Specifically, **not > and > or** for boolean operators

**Parentheses** have the highest precedence and can be used to force an expression to evaluate in the order you want. 

**It is recommended to enclose boolean expressions with parentheses () for a higher clarity**

---


# Boolean expressions in an if statement

```python
from random import sample

# Randomly sample 10 integers from 0 to 100
data = sample(range(100), 10)

# I want to print out the integers that are in between 20 and 30
# Iterate over the list
for one_value in data:
    # Check if each item satisfies the condition, print if yes
    if (one_value > 20) and (one_value < 30):
        print(one_value)
23
22
```


---

<style scoped>
code {
    width: 60%;
    font-size: 16px;
    margin: 0;
}
</style>

# Exercise
1. I want to calculate the average of 4 and 6. What's wrong with the following expression:
```python
4+6 / 2
```
2. What is x after executing these lines (try without Python first):
```python
x = 4
x += 1
x //= 2
x **= 2
x %= 5
print(x)
```
---

<style scoped>
code {
    width: 60%;
    font-size: 16px;
    margin: 0;
}
</style>
# Solution
1. I want to calculate the average of 4 and 6. What's wrong with the following expression:
```python
(4+6) / 2
```
2. What is x after executing these lines (try without Python first):
```python
x = 4                          # 4
x += 1  # same as x = x+1      # 5
x //= 2 # same as x = x//2     # 2
x **= 2 # same as x = x^2      # 4
x %= 5 # same as x = x%5       # 4
print(x)
```