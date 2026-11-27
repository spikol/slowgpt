---
title: PPDS B2
description: Strings
paginate: true
marp: true

---

<!-- _color: white -->
# Strings
![bg cover](../images/rabbit.png)

---

# Strings - Declaration
A string is a sequence of characters. Specified using either: 
- single quotes (')
- double quotes ('')
- triple quotes (''' or """)


```python
str1 = "Hello" # Only support single-line strings
str2 = 'Hello' # Exactly the same as double quotes
str3 = '''Hello, 
World!''' # Support multi-line strings
```

---
# Strings - Operators
- \+ -> concatenation
- \* -> repetition
- in -> test
- [] -> indexing

```python
str1 = "Linux" 
str2 = 'Python' 
print(str1 + str2, str1 * 5, 'ux' in str1)
'LinuxPython', 'LinuxLinuxLinuxLinuxLinux', True
```
---
# Strings - Comparisons
Comparisons from strings are done based on how they would appear in a phone book (lexicographically):
- `>` -> after
- `>=` -> after or equal
- `<` -> before

```python
str1 = "hell" 
str2 = 'hello'
print(str1 < str2)
True
```
---
# Strings - Special characters
Special characters can appear in a string, starting with the backslash character - \
- \n -> newline
- \t -> tab
- \\', \\''-> single quote, double quote
- \\\ -> backslash

```python
print("1\t2\n3\"")
1   2
3"
```
---
# Strings - Conversion
`str()` is the most common way for converting instances of other types to string, e.g. when printing them to screen

```python
number_of_apples = 6
print("I have " + str(number_of_apples) + " apples.")

I have 6 apples.
```
---

# String - Indexing

| H    | E    | L    | L    | O    |      | W    | O    | R    | L    | D    |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    | 8    | 9    | 10   |

- **Zero-Based Indexing**  
  Strings in Python are indexed starting from **0** for the first character, **1** for the second, and so on.
- **Negative Indexing**  
  Use negative indices to count from the end of the string: **-1** for the last character, **-2** for the second-to-last, etc.


---

# Strings - Indexing
You can index in string using square brackets:
`str_object[n]`

This will return the (n+1)'th character in the list.

Example:
```python
my_str = "hello"
print(my_str[2])

l
```
---
# Strings - Indexing
In python, *sequence* types are zero indexed. The first element has index 0

For indexing from the end of the string, use negative indices. 

Example:
```python
my_str = "hello"
print(my_str[-1])

o
```
---
# Strings - Indexing

In a for-loop, we can iterate over strings with indexing

```python
my_str = "hello"
str_len = len(my_str)
for i in range(str_len):
    print(my_str[i])
h
e
l
l
o
```
---

# Strings - Slicing

All *sequence* types support *slicing* to extract subsequences:
```python
my_substring = my_str[m:n]
```
This returns a sequence with the elements from index m up to **n-1**. Example:

```python
my_str = "hello"
print(my_str[1:4])
print(my_str[-4:-2]) # Negative indices can be used
ell
el
```
---
# Strings - Slicing

You can also provide a third argument to a slice, specifying a step-size:

```python
my_substring = my_str[m:n:k]
```
This returns a sequence with the elements from index m up to **n-1**, with a step size of k. Example:

```python
my_str = 'A B C D E F G H I'
characters = my_str[0:len(my_str):2] # Get all characters
print(characters)
ABCDEFGHI
```
---
# Strings - Slicing

Negative step sizes could be specified for backward slicing:

```python
my_str = 'A B C D E F G H I'
print(my_str[0:len(my_str):2]) # All characters
print(my_str[len(my_str):0:-2]) # Reversed order
ABCDEFGHI
IHGFEDCB # Why is it the case?
```
---
# Strings - Slicing
The parameters can be omitted indicating that everything in that direction should be included: 

```python
my_str = 'A B C D E F G H I'
print(my_str[:5]) # First 5 characters
print(my_str[1:]) # All but the first
print(my_str[::-1]) # string reversal 
```
---
# Exercise
Create three variables. One called *firstname* with your first name, one called *lastname* with your last name and one called *age* with your age. Merge them into one string, which should look like:

```
Name: myfirstname mylastname
Age: age
```
---
# Solution

```python
firstname = "Qiuchi"
lastname = "Li"
age = 29

print("Name: " + firstname + " " + lastname + "\nAge: " + str(age))

Name: Qiuchi Li
Age: 29
```
This is actually a way of *string formatting*

---

# Interlude: functions and methods
<style scoped>
code {
    height: 50%;
    width: 100%;
    font-size: 20px;
    margin-top: 0px;
    margin-bottom: 0px;
}
p{
    margin-top: 1px;
}
</style>
A *function* is a piece of code that has a name, and can be *called* from anywhere in the program as:
`
functionname(argument-list)
`
A method is similar to a function, but belongs to an *object*:
`
object.methodname(argument-list)
`

Example:

```python
my_str = 'A B C D E F G H I'
print(len(my_str)) # function taking 1 argument
print(my_str.replace('A','a')) # method taking 2 arguments
17
'a B C D E F G H I'
```
---
# Interlude: default argument
<style scoped>

p {
    font-size: 28px;
}
</style>
Functions and methods can have *default values* for their arguments. The arguments will take the *default values* when no values are passed for these arguments during the function/method call.

Example: 
```python
my_str = 'A B C D E F G H I'
print(my_str.replace(' ','*', 1)) # replace the first whitespace
print(my_str.replace(' ','*')) # replace all whitespaces

A*B C D E F G H I
A*B*C*D*E*F*G*H*I
```

Default parameters of slicing **s[m:n:k]**: **m=0, n=len(s), k=1**

---
<style scoped>
table {
  font-size: 25px;
}
</style>

# Strings - Methods
Commonly used string methods:


| Name        | Description |
| ----------- | ----------- |
| captalize/lower/upper   | capitalizes/converts to lowercase/uppercase |
| title   | capitalizes each word in the string |
| strip/rstrip/lstrip| removing all/leading/tailing whitespaces |
| replace     | replace substring |
| join	      | join list of strings |
| split	      | split into smaller strings |
| find/index  | find index of substring |
| count | get occurrences of substring |     


---

# Strings - Methods

Examples

```python
my_str = 'A B C D E F G H I'
print(my_str.lower()) 
print(my_str.find('C'))

'a b c d e f g h i'
4
``` 
```python
characters = my_str.split()
all_character_str = ''.join(characters)
print(all_character_str)

'ABCDEFGHI'
``` 
---

# Strings - Formatting
You can insert values at certain places in a string
using string formatting in different ways

- Conversion and concatenation
- str.format()
- f-strings

---
# Strings - Formatting
Converting other data types to string and conduct concatenation with + or `str.join(' ')`

```python
name = "Zaphod"
heads = 2
arms = 3
out_str = name + " has " + str(heads) + " heads and "+ str(arms) + " arms"
 
out_str = ' '.join([name, "has", str(heads), "heads and", str(arms),"arms"])
print(out_str)
Zaphod has 2 heads and 3 arms
```

---
# Strings - Formatting
str.format(): the string object contains one or more {} brackets  and the arguments contain their corresponding values. The arguments *do not have to be strings*.

```python
name = "Zaphod"
heads = 2
arms = 3
out_str = '{} has {} heads and {} arms'.format(name, heads, arms)
print(out_str)

Zaphod has 2 heads and 3 arms
```
---
# Strings - Formatting

f-strings: Formatted strings starting with 'f' and variable names inside {} brackets

```python
name = "Zaphod"
heads = 2
arms = 3
out_str = f'{name} has {heads} heads and {arms} arms'
print(out_str)

Zaphod has 2 heads and 3 arms
```
---
# Strings - Formatting

We can even perform operations inside the brackets

```python
name = "Zaphod"
heads = 2
arms = 3
out_str = f'{name} has a total number of {heads+arms} heads and arms'
print(out_str)

Zaphod has a total number of 5 heads and arms
```
