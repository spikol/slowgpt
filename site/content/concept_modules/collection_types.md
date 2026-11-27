---
title: PPDS B2
description: Collection
paginate: true
marp: true

---

# Collection Types
![bg right](../images/spider_01.png)

---

# Python built-in data types
- Numeric Types: int, float, complex
- Boolean Type: bool
- Text Type: str​
- Sequence Types: **list**, **tuple**, range
- Mapping Type: **dict**
- Set Types: **set**, frozenset
- None Type: NoneType
- ...

---

# Types - Lists

Lists are a collection type. They allow you to gather several values and manipulate them as one.
Lists are ordered collections of items, accessible by an index.

- lines from a file
- multiple sequence alignment
- results from a series of experiments
- ...

---

# Lists - Declaration
A list is created using square brackets:

```python
my_list = [1, 2.0, "three", 4] # Lists can contain values of different types
my_list = [1,2,3,4,5,6]
```
---

# Lists - Indexing
Indexing in lists works exactly as for strings, the only difference is that **you can assign to an index for lists, but not for strings**. 

```python
my_list = ['a', 'b', 'c']
my_list[2] = 'd'
print(my_list)

my_str = ''.join(my_list) # 'abc'
my_str[2] = 'd' # Program crashes here
```

---

# Lists - Slicing
Remember: Lists and strings are both sequence types
Sequence types support slicing to extract subsequences:

```python
sequence[m:n:k]
```

This returns a sequence with the elements from index m up to n-1, with a step size of k

---

# Lists - Operators
Lists have exactly the same operators as strings:

```python
+, +=, *, *=, [], ==, !=, <, <=, >, >=, in
```

**List comparison is performed element-wise. The program runs into an error if the items to be compared are of different datatypes**

```python
a = [1,2]
b = [2,'b']
print(a > b) # TypeError pops out
```
---

<style scoped>
table {
  font-size: 25px;
}
</style>

# Lists - Methods

| Name      | Description                                                  |
| :---------- | :----------------------------------------------------------- |
| **`append()`**  | **Adds an element at the end of the list**                       |
| `count()`   | Returns the number of elements with the specified value      |
| `extend()`  | **Add the elements of a list (or any iterable), to the end of the current list** |
| `index()`   | Returns the index of the first element with the specified value |
| `pop()`     | Removes the element at the specified position                |
| `remove()`  | Removes the item with the specified value                    |
| **`reverse()`** | **Reverses the order of the list**            |
| **`sort()`**    | **Sorts the list**      |

---

# Lists - Functions


| Name      | Description                                                  |
| :---------- | :----------------------------------------------------------- |
| `len()`  | Length of a list                       |
| `max()`   | Maximum value in a list                       |
| `min()`    | Mininum value in a list                                    |
| `sorted()`   | Sort the List      |



---

# Lists - Example

Note the difference between python built-in function `sorted()` and list method `sort()

```python
zodiacs = ["rat", "ox", "tiger", "rabbit"]
zodiacs.append("dragon")

# List variables can be sorted by a function or a method
zodiacs.sort() # What is the output?
zodiacs = sorted(zodiacs, reverse=True) # What does reverse=True mean?
print(zodiacs)
```

---
<style scoped>
pre {
  font-size: 23px;
}
</style>

# Lists - Comprehension

**List comprehension offers a shorter syntax when you want to create a new list based on the values of an existing list**

```python
zodiacs = ['rat ', ' ox', 'tiger    ', 'rabbit', 
'Dragon', 'SNAKE']

# I want to normalize the text format
processed_zodiacs = []

for z in zodiacs:
    # stripping 
    z = z.strip()
    # lowercase
    z = z.lower()
    processed_zodiacs.append(z)

print(processed_zodiacs)
['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake']
```

---
# Lists - Comprehension

**With List comprehension we can do this in a single line**

```python
zodiacs = ['rat', 'ox', 'TIGER', 'rabbit', 
'dragon', 'snake']

# I want to get all zodiacs containing letter "a"
processed_zodiacs = [z.strip().lower() for z in zodiacs]
print(processed_zodiacs)

['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake']
```

---

# Tuples

---

# Tuples - Declaration

Tuples are immutable lists. This means that you cannot alter them in any way after you have created them (just like strings).

Tuples are defined using commas, and often using parentheses:

```python

zodiacs = ("rat", "ox", "tiger", "rabbit")
zodiacs = "rat", "ox", "tiger", "rabbit"    # parenthesis can be omitted

```
---

# Tuples - Assignment
You can assign to multiple variables at once by using a tuple on the left-hand side of the assignment

```python
​my_tuple = (1,2) # Creating a tuple 
x, y = my_tuple # Assigning variable x to 1 and variable y to 2
```

We can swap values easily with tuple:
```python
x, y  = y, x  #x<-y; y<-x

print((x,y))
2,1 
```

---
# Tuples - Operators

Operators for lists:

```python
+, +=, *, *=, [], ==, !=, <, <=, >, >=, in
```
They also apply to tuples with similar functionalities.

---

# Tuples - Methods


<span style="font-size:24px;">
<div align=center>

| Name      | Description|
| :---------- | :----------------------------------------------------------- |
 `count()`   | Returns the number of elements with the specified value      |
 `index()`   | Returns the index of the first element with the specified value 

</div>
</span>


---

# Exercise

1. Create a tuple called `month_abbrevs` of size 3 containing the strings `Jan`, `Feb` and `Mar`.

2. Create three variables `first_month`, `second_month` and `third_month` and use the tuple `month_abbrevs` to initialize them.
Now add one more item `Apr` to the tuple `month_abbrevs`, and try to initalize `first_month`, `second_month` and `third_month` again with `month_abbrevs`. What happens?

3. Use **tuple comprehension** to convert all items in `month_abbrevs` to lowercase, and store the result in a list variable `month_abbrevs_lower`.

---
# Solution

```python
month_abbrevs = ('Jan', 'Feb' , 'Mar')

# Initialize 3 variables with the month_abbrevs
first_month, second_month, third_month = month_abbrevs

month_abbrevs = ('Jan', 'Feb', 'Mar', 'Apr')

# It crashes!
first_month, second_month, third_month = month_abbrevs
ValueError: too many values to unpack (expected 3)

# 
month_abbrevs_lower = [s.lower() for s in month_abbrevs]
print(month_abbrevs_lower)
['jan', 'feb', 'mar', 'apr']
```

---

# Sets (brief)

---

# Sets - Declaration

A set is an unordered collection of items. **Set elements are immutable and unique.**

Like list and tuple, set elements are separated by commas, but inside curly brackets { } 

```python
s = {1,2,3,4} # a set

s = set([1,2,3,4]) # Creation by type conversion

s = {1,2,3,4,3,2} # values are unique in a set
print(s)  

{1,2,3,4}
```

---


# Sets - Operators


## Same as list:
==, !=, in

## Set operations

|, -, ^, &

## Set comparisons

<=, >=, <, >

---

# Sets - Insertion and Deletion
Set elements cannot be accessed or changed using indexing or slicing

However, we add a single element using the add() method, and multiple element using update()

```python
s = {1,2,3} # a set
s.add(4) # add a single element
s.update([6,5]) # add all elements of the list

print(s)  
{1,2,3,4,5,6} # It follows an order
```

---

# Sets - Operations

| description | method  |    operator       | A = {1,2,3}, B={1,4,5}|
| ----------- | ----------- | ----------- |----------- |
| intersection  | `A.intersection(B)` | A & B | {1} |
| union   | `A.union(B)` | A \| B | {1,2,3,4,5} |
| difference | `A.difference(B)` | A - B | {2,3} |
| symmetric difference | `A.symmetric_difference(B)` | A^B | {2,3,4,5}|


---

# Dictionaries

---

# Dictionaries - Declaration

Recall: lists give you access to a value through their index:

```python
zodiacs = ["rat", "ox", "tiger", "rabbit"]
print(zodiacs[0])

rat
```
**Dictionaries are similar, but more general: they give access to values by their key, which can for instance be strings.**

```python
# curly brackets with ":" as key/value separator
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}
print(zodiacs['2020'])

rat
```

---

# Dictionaries - Declaration

The keys and values can be of different data types in a dictionary

```python
zodiacs = {"2020":"rat", "ox":[2021, 2033], 2022:"tiger", "rabbit":2023}

print(zodiacs)
{'2020': 'rat', 'ox': [2021, 2033], 2022: 'tiger', 'rabbit': 2023}
```

---

# Dictionaries - Indexing

You can look up an element in a dictionary using [].

Individual elements are not associated with an index number, but a key. You will get a KeyError if you use a key that doesn't exist:

```python
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}

# Try to get the zodiac for the upcoming year
print(zodiacs['2024'])

KeyError: '2024'
```

---

# Dictionaries - Indexing

From Python 3.7+​, dictionaries are ordered by order of insertion. You can take the key or value by indexing (not recommended)

```python
# I want to take the first key
keys = list(zodiacs.keys())
print(keys[0])

# I want to take the first value
values = list(zodiacs.values())
print(values[0])

# I want to take the first item
items = list(zodiacs.items())
print(items[0])
```

---

# Dictionaries - Assignment

Like list, you can add new elements to a dictionary using the [] operator.

Keys are unique in dictionaries. When a value is assigned to an existing key, it replaces the current value.

```python
# Both ways can create an empty dictionary
zodiacs = {}
zodiacs = dict()

# I think year 2024 is the monkey year
zodiacs['2024'] = 'monkey'

# Oh I got it wrong! It should be the dragon year
zodiacs['2024'] = 'dragon'
```

---

# Dictionaries - Insertion and Deletion

The `update()` method allows for adding multiple items to the dictionary.

The `pop()` method deletes an item with the input key, and returns the value.


```python
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}

# Update two zodiacs to the dictionary
zodiacs.update({"2025": 'dragon', "2026": 'snake'})
print(zodiacs)

# Delete the first key
first_val = zodiacs.pop("2020")
print(first_val)
print(zodiacs)

```



---

# Dictionaries - Operators

**The only really meaningful operators for dictionaries are**

==, !=, [], in

**They have same functionality as they do lists**

`in`: checking if a key exists in the dictionary

---

# Dictionaries - Methods

| Name      | Description                                                  |
| :---------- | :----------------------------------------------------------- |
| `items()`  | Get set of (key,value) tuples                      |
| `keys()`  | Get set of keys |
| `values()`  | Get set of values |
| `pop()`     | Removes a key-value pair with the specified key, returning its value               |
| `update()`  | Add all elements from specified dictionary to current dictionary              |

---

# Dictionaries - Iteration

The `items()`, `keys()` and `values()` return an iterable object, allowing for iterating over the dictionary contents:

```python
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}

# Looping over items
for k, v in zodiacs.items():
    print(k, v)

# Looping over keys
for k in zodiacs: # zodiac.keys()
    print(k, zodiacs[k])

# Looping over values   
for v in zodiacs.values():
    print(v)
```

---

# Exercise

In a dictionary, it is quite simple to search for values with keys, but sometimes we need to search for keys with values. One solution is reversing the dictionary mappings: exchanging the key and value in each item. 

Please write a function `reverse_dict()` that generates the reverse dictionary for any input dictionary. Assume both the keys and values are unique.

```python
# Expected behavior of reverse_dict()
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}

zodiacs_reversed = reverse_dict(zodiacs)
print(zodiacs_reversed)
{'rat': '2020', 'ox':'2021', 'tiger':'2022', 'rabbit':'2023'}
```

---

# Solution

Please write a function `reverse_dict()` that generates the reverse dictionary for any input dictionary. Assume both the keys and values are unique.

```python
def reverse_dict(input_dict):
    '''
    Dictionary Reversal
    '''
    reversed_dict = dict()
    
    # For loop over dictionary items
    for k, v in input_dict.items():
        reversed_dict[v] = k

    return reversed_dict
        
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit"}
zodiacs_reversed = reverse_dict(zodiacs)
print(zodiacs_reversed)
{'rat': '2020', 'ox':'2021', 'tiger':'2022', 'rabbit':'2023'}
```

---

# Collection types – an overview
## We covered various collection types on Monday, but when do you use what?
- lists
- tuples
- sets
- dictionaries

It is natural to think about **lists** as a start. However, under different circumstances, other data types can be more suitable. In order to decide which data type to use, it is crucial to know the differences between each of the other data types vs. lists. 

---

# Collection types - Comparison

<span>
<div align=center>

| Type      | Mutable |  Ordered |Unique Elements|
| :---------- |:---------- |:----------|:----------
| Lists  | Yes | Yes | No | 
| Tuples | No | Yes | No | 
| Sets |  No | No | Yes |
| Dictionaries | Yes | Yes | Yes & No|


</div>
</span>


In order to choose the data type, here are some questions you could ask yourself:

---

# Lists vs. Tuples


##  Is the collection size naturally fixed?

Tuples should be used when the type of data you are working with always has the same number of items, and the items don't need to be changed individually

## Examples:
- 3D-coordinates
- Each line of a file containing experimental results with a fixed number of columns

---

# Lists vs. Sets

## Do I need to remove duplicate values from my data?

- Sets are often used to efficiently remove duplicate values from lists or tuples, and to perform operations such as intersections or unions

- For example, when we want to get the dictionary of a text document
    - We can read each line, split by spaces, and load the list to a set to get its dictionary
    - We can then merge per-line dictionaries by set unions

---

# Lists vs. Dictionaries

## Is my data unordered or ordered?

Examples:
- The lines in a file are often naturally ordered, and most efficiently stored in a list.

- Experimental results on different genes might be unordered, and could be stored in a dictionary using gene-names as keys.

Note: Sometimes it makes sense to use a dictionary to store ordered data - when the data is sparse.

---

# Sometimes we need complicated data structures

For many tasks, complicated data structures are required, e.g. **nested collection types**

- Multiple points on a 3D-space - list of tuples (lists) `[(x1, y1, z1), (x2, y2, z2), ...]`

- Observations of different features on different samples:
    - dictionary of lists: `{'f1': [x11, x21,...],'f2': [x12, x22, ...]}`
    - list of dictionaries: `[{'s1': x11, ...}, {'s1': x21, ...}, ...]`
    - dictionary of dictionaries: `{'f1': {'s1': x11, ...}, 'f2':{'s1': x21, ...}, ...}`

Usually more than one data types are fit for a target task, so one can choose the one that you are most comfortable with

---

# Nested collection types

**Just follow the syntax for indexing/assigning values of the basic data types, but in a nested structure**

Example: traversing all items in a **list of lists**:

```python
list_of_lists = [['1st','list'],['2nd','list'],['3rd','list']]

# I want to print each item in each list
for _list in list_of_lists:
    for _element in _list:
        print(_element, end=' ') 
    # print new line
    print('')

1st list
2nd list
3rd list
```

---

# Nested collection types

Assigning values and appending new lists:

```python
list_of_lists = [['1st','list'],['2nd','list'],['3rd','list']]

# I want to insert a new list ['5th','list']
list_of_lists.append(['5th','list'])
print(list_of_lists)
[['1st', 'list'], ['2nd', 'list'], ['3rd', 'list'], ['5th', 'list']]

# The last should be the 4th, not the 5th
list_of_lists[-1][0] = '4th'
print(list_of_lists)
[['1st', 'list'], ['2nd', 'list'], ['3rd', 'list'], ['4th', 'list']]
```
It works similarly for other **data_type of data_types**

---
# Exercise: dictionary reversal revisited

We worked on reversing the dictionary mappings on Monday. However, there is a problem when simply reversing keys and values: **values are usually not unique in a dictionary**, which leads to missing (key, values) pairs.

```python
def reverse_dict(input_dict):
    reversed_dict = dict()
    # For loop over dictionary items
    for k, v in input_dict.items():
        k, v = v, k
        reversed_dict[k] = v
    return reversed_dict
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit", "2032":"rat"}
print(reverse_dict(zodiacs))

# The item 'rat':'2020' is missing
{'rat': '2032', 'ox': '2021', 'tiger': '2022', 'rabbit': '2023'}
```
---
# Exercise: dictionary reversal revisited
In order to keep all items after reversal, it is ideal to store different keys in a list for the same value:

```python
# The ideal dictionary reversal
zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit", "2032":"rat"}
print(reverse_dict(zodiacs))
{'rat': ['2020','2032'], 'ox': ['2021'], 'tiger': ['2022'], 'rabbit': ['2023']}
```

**Task: Please re-implement the reverse_dict function to make it happen**

---

# Exercise: dictionary reversal revisited

**Hint: the way to initialize a dictionary of lists**

```python
# Declare the empty dictionary
dict_of_lists = {}
for v in values:
    # Initialize each list value
    dict_of_lists[v] = []

for k,v in items:
    # Append items to each list
```


---

# Solution: 

```python
def reverse_dict(input_dict):
    '''
    Lossless dictionary reversal
    '''

    # Initialize dictionary of lists
    reversed_dict = dict()
    for v in input_dict.values():
        reversed_dict[v] = []

    # For-loop over dictionary items
    # appending to reversed dictionary
    for k, v in input_dict.items():
        reversed_dict[v].append(k)
    return reversed_dict

zodiacs = {"2020":"rat", "2021":"ox", "2022":"tiger", "2023":"rabbit", "2032":"rat"}
print(reverse_dict(zodiacs))
{'rat': ['2020','2032'], 'ox': ['2021'], 'tiger': ['2022'], 'rabbit': ['2023']}
```