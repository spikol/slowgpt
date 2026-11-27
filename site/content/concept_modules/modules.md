---
title: PPDS B2
description: Modules
paginate: true
marp: true

---
# Modules <!--fit-->
<!--![bg right](../images/spider_01.png)-->

---
# Introduction to Python Modules
1. **Definition**: A module in Python is a file containing Python definitions and statements. The file name is the module name with the suffix `.py` appended.

2. **Purpose**: Modules are used to organize code logically, making the code easier to understand and use. They help in breaking down large programs into manageable and reusable parts.

3. **Importing Modules**: Use the `import` statement to use a module. For example, `import math` loads the `math` module.

4. **Accessing Module Content**: After importing, use the module name followed by a dot to access its attributes. Example: `math.sqrt(4)`.

---

# A Bit on Modules
## Modules
- Another way of creating structural building blocks
- Modules, like functions, are a collection of statements, functions, statements, and classes.
- Every `.py` file is a module. 
- The module is the name of the file without the `.py` extension.

5. **Import Variants**: 
    - Specific attribute: `from math import sqrt`
    - Alias: `import math as m`
    - All attributes: `from math import *`

---
# Importing Modules
- Modules define a namespace.
- By importing a module, you gain access to this namespace.
- Importing can be done in two ways: `import` or `from`
  
---
# Into Practice `import` and `from`
### import
```Python
import module_name
#imports the module as a single object in your namespace

import random
random.randint(1,6)    # all names are accessed through "random"
```
### from... import
```python
from module_name import names
#import individual names from the module into your current namespace

from random import randint
randint(1,6)   # the randint name has been imported into the namespace
```
---
# Module: 2 exercise + Functions
1. Functions with import random
2. Make a simple module with random
---
# Exercise 1 `import`
1. Use the `import` function for `random`
2. Create a function called `roll_dice()` 
3. This function needs to `return` dice role between 1 and 9
4. Use the `randint` random integer from the `random` module.
5. Print to the terminal
---
# Exercise 2 `from x import y`
1. Use the `from x import y` just to import randint from the random module
2. Make a new function called `roll_two(one, two)` to roll 2 dice at once
3. Simply use 2 print statements to roll twice with the function's parameters of `one` and `two`
4. Call the function with different dice, e.g., 6 and 12 sided.
---

# Creating and Using Custom Modules - I 
1. **Creating a Module**: Any Python file can be a module. Define functions, variables, or classes in a file, say `mymodule.py`.

2. **Example of a Custom Module**:
   - File: `mymodule.py`
   - Content: 
   ```python 
   def greet_bot(name):
    '''funtion greet human bot'''
    print(f'Hello human {name}, I am the module')
    ```

---

# Creating and Using Custom Modules - II

3. **Create new Python file** 
   - Remeber to save the `mymodule.py`
   - Also to create the new file `hello_mod.py`  in the same director and save it.
4. **Using the Custom Module**:
   - Import it using `import mymodule`
   - Use its function: 
```python 
import mymodule

name = input('What is your name? ')
mymodule.greet_bot(name)
```

---
# Benefits

   - Reusability: Write once, use multiple times.
   - Namespace Separation: Avoids naming conflicts between identifiers.

---

# Exercise: Happy Dice Throw
1. Create a python file called `diceroll_module.py`
   - Use the built in `random` module
   - Create a function called `dice_throw` with a parameter called `sides`
   - Use the random interger function inside `random()`
   - return the value as `roll`
2. Create a second python file (same diretory) `diceroll.py`
   - import `diceroll_module.py` as a module
   - use a `print` function to call `dice_throw` with number of sides you want the die to have

---

# Scoping
![bg right](../images/spider_01.png)

---
# Scoping
1. **Local**: If you refer to `x` inside a function, then the interpreter first searches for it in the innermost scope that’s local to that function.
2. **Enclosing**: If `x` isn’t in the local scope but appears in a function that resides inside another function, then the interpreter searches in the enclosing function’s scope.
3. **Global**: If neither of the above searches is fruitful, then the interpreter looks in the global scope next.
4. **Built-in**: If it can’t find `x` anywhere else, then the interpreter tries the built-in scope.

---

<style scoped>
li {
font-size: 26px;
}
</style>

# LEGB
![bg right 90%](../images/legb.png)
- This is the **LEGB** rule as it’s commonly called in Python literature (although the term doesn’t actually appear in the Python documentation). 
- The interpreter searches for a name from the inside out, looking in the local, enclosing, global, and finally the built-in scope.
- If the interpreter doesn’t find the name in any of these locations, then Python raises a `NameError exception`.
