---
title: PPDS B2
description: Functions
paginate: true
marp: true

---
# Functions
![bg right](../images/spider_01.png)

---
# What is a Function

A function is a way of bundling a piece of code and assigning it a name. It can hereafter be *called* multiple times with different input values.

Why functions?

1. Splitting code into small (named) pieces helps readability
2. Code reuse - avoid writing almost the same code many times

---

# Functions - calling

Functions take *arguments* as input and send back *return values*.

```python 
length_of_hello = len('hello') 
print(length_of_hello)
```

Here `'hello'` is an argument, and `5` is the return value

---
# Functions - Can I define my own?

Functions are defined using the def keyword.

```python
def function_name(argument1, argument2, ...):
    code block
```

(*argument1*, *argument2*, ...) a tuple of variable names is used to receive the values you *pass* to the function when *calling* it.

```python
def a_simple_function():                  
    (my_argument): 
    
a_simple_function()
```
---

# Functions - defining - example

```python
def repeat_text(text, copies):
    for i in range(copies):
        print(text)

repeat_text("hello", 3)
output
hello
hello
hello
```


---
# Functions - Optional arguments

You can specify optional arguments by giving them a default value.

```python
def repeat(text, copies, new_lines=False):  # default value for new_lines
    '''my text printing function'''
    new_text = ""
    for i in range(copies):
        new_text+=text
        if new_lines:
            new_text += "\n"
    return new_text
```
---
# Functions - Documenting

In VS Code, you can see a help message that explains what a function does, just by hovering over it

If you want others to be able to find help on the functions you write, specify a *doc-string* as the first line of your function definition.

```python
def repeat_text(text, copies):
    '''Simple function that repeats a piece of text'''
    for i in range(copies):
        print(text)
```

**In this course, we will expect to see doc-strings in all the functions that you hand in**

---
# Namespaces and Scopes
- Variables defined inside a function do not conflict with variables defined outsid
```python
a = 2

def my_f():
    a=3
    return a

print(my_f())

print(a)
```
## What happens here?

---
# Global and Local Namespaces
- Every function call results in the creation of a new namespace
- Namespace: Mapping from names to values
- When the function call ends, the namespace disappears.
- When you define a new variable, it is done in the current namespace. It might shadow over a variable in the global namespace, but it will not overwrite it.
---

# Scope
The scope of a variable is a term used to describe where in the program a particular variable can be used.
When you refer to a variable, Python uses scope rules to determine which variable you mean:

- Looks in current name space
- Looks in enclosing namespaces (nested functions – ignore this)
- Looks in global namespace (the namespace of the file)
- Looks in built-in namespace