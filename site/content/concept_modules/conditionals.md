---
title: PPDS B2
description: Conditional Statements
paginate: true
marp: true

---

# Conditional Statements
![bg right](../images/spider_01.png)

---

# Boolean
A boolean expression is an expression that is either true or false. The following examples use the operator `==`, which compares two operands and produces `True` if they are equal and `False` otherwise:
```python
>>> 5 == 5
True
>>> 5 == 6
False

True and False are special values that belong to the type bool; they are not strings:

>>> type(True)
<class 'bool'>
>>> type(False)
<class 'bool'>
```

---

# Boolean Data Type
- Has only two values `True` or `False` (Character case is key)
- When an expression is testing for being  `True` or `False`, the result will be a Boolean tday type
- A boolean expression is an expression that is either true or false. The following examples use the operator `==`, which compares two operands and produces True if they are equal and False otherwise:

---

# Logical Operators
| Logical Operators | Description                                             | Example               |
| ---------------- | ------------------------------------------------------- | --------------------- |
| `and`            | Returns True if both statements are true                | x < 5 and x < 10      |
| `or`             | Returns True if one of the statements is true           | x < 5 or x < 4        |
| `not`            | Reverse the result, returns False if the result is true | not(x < 5 and x < 10) |

---

# Conditional Execution
Conditional statements give us this ability. The simplest form is the `if` statement

```python
if x > 0:
    print('x is positive')
```   
    
The boolean expression after if is called the condition. If it is true, the indented statement runs. If not, nothing happens.

`if` statements have the same structure as function definitions: a header followed by an indented body. Statements like this are called compound statements.

**The pass statement**, which does nothing.
```python
if x < 0:
    pass          # TODO: need to handle negative values!
```
---
# Nested
A second form of the if statement is “alternative execution”, in which there are two possibilities and the condition determines which one runs. The syntax looks like this:
```python
if x % 2 == 0:
    print('x is even')
else:
    print('x is odd')
```

- If the remainder when x is divided by 2 is 0, then we know that x is even, and the program displays an appropriate message. If the condition is false, the second set of statements runs. - 
- Since the condition must be true or false, exactly one of the alternatives will run. The alternatives are called branches, because they are branches in the flow of execution.
---
# Chained Conditionals I
Sometimes there are more than two possibilities and we need more than two branches.
```python
if x < y:
    print('x is less than y')
elif x > y:
    print('x is greater than y')
else:
    print('x and y are equal')
```
---
# Chained Conditionals II

`elif` is an abbreviation of “else if”. Again, exactly one branch will run. There is no limit on the number of elif statements. If there is an else clause, it has to be at the end, but there doesn’t have to be one.
```python
if choice == 'a':
    draw_a()
elif choice == 'b':
    draw_b()
elif choice == 'c':
    draw_c()
```
Each condition is checked in order. If the first is false, the next is checked, and so on. If one of them is true, the corresponding branch runs and the statement ends. Even if more than one condition is true, only the first true branch runs.

---
# Nested Conditionals
One conditional can also be nested within another. We could have written the example in the previous section like this:
```python
if x == y:
    print('x and y are equal')
else:
    if x < y:
        print('x is less than y')
    else:
        print('x is greater than y')
```
The outer conditional contains two branches. The first branch contains a simple statement. The second branch contains another if statement, which has two branches of its own. Those two branches are both simple statements, although they could have been conditional statements as well.

---
<style scoped>
pre,p {
font-size: 21px;
}
</style>

# Logically Nested

Logical operators often provide a way to simplify nested conditional statements. For example, we can rewrite the following code using a single conditional:

```python
if 0 < x:
    if x < 10:
        print('x is a positive single-digit number.')
```
        
The print statement runs only if we make it past both conditionals, so we can get the same effect with the and operator:
```python
if 0 < x and x < 10:
    print('x is a positive single-digit number.')
```
For this kind of condition, Python provides a more concise option:
```python
if 0 < x < 10:`
    print('x is a positive single-digit number.')
```
---
<style scoped>
li {
font-size: 25px;
}
</style>

# Mini Exercise: Basic Age Group Classifier
Write a Python program that classifies a person's age group based on their age. 
1. **Input**: 
   - The program should take one input: `age` (an integer).
2. **Conditions to Check**:
   - If the age is less than 13, print "Child".
   - If the age is between 13 and 19, print "Teenager".
   - If the age is between 20 and 59, print "Adult".
   - If the age is 60 or above, print "Senior". 
   - Use nested `if-elif-else` statements to check these conditions.
3. Expected Output:
The program should print the age group the person belongs to based on the input.
