---
title: PPDS B2
description: File I/O
paginate: true
marp: true

---

<!-- _color: white -->
# File I/O
![bg cover](../images/rabbit.png)

---

# Files - Declaration

Before you can read or write a file, you need to open it. The easiest way is to use the built-in `open` function:
```python
    open(filename, mode)
```
where the mode can be
- 'r' - read  
- 'w' - write 
- 'r+w' - read and write 
- 'a' - append

---
# Files - Declaration
The open function returns a File object. Remember to save this object to a variable.
```python
    reader = open('hello.txt', 'r')
    writer = open('outputfile.txt','w')
```

---
# Files - Methods

Commonly used methods:
<div align=center>

| Name        | Description |
| ----------- | ----------- |
| read       | Read the whole content as a string |
| readline   | Read one line as a string |
| readlines   | Read file as a list of string |
| write | Write string to file|
| writelines  | Write list to file (as lines) |
| close		  | Close file |    
</div>

---

# Files - Methods

Example:
```python
    reader = open('hello.txt', 'r')
    lines = reader.readlines()
    first_line = lines[0]
    reader.close()
    print(first_line)
```
The `first_line` variable stores the first line of the file - including a new line at the end. You can remove the newline character `\n` with the `strip()` method.

**Remember to call `f.close()` to close a file**

---
# Files - Paths
Directories (folders) and files can be referred to by using either an absolute or a relative path: 

Absolute path: the full path in the system
- `C:\Users\qiuchi\Documents\python\ppds2024\hello.txt` (windows)
- `/home/qiuchi/python/ppds2024/hello.txt` (Unix)

Relative path: the relative path to the workspace directory
- `hello.txt`

**In Python, always use forward slashs (/) for path strings**

---
# Files - I/O for other file types

- The built-in `open` function reads and writes in the text file (.txt) format 

- Python has support of I/O for almost all types of files
    - .csv file -> `csv` or `pandas` module
    - .json file -> `json` module
    - .xlsx file -> `pandas` module
    - .jpg file -> `PIL` module
    - .wav file -> `open` module
---

# Exercise
- Create a folder named `myfolder`. Under the folder, create a text file called `hello.txt`, and write 5 lines of text. A single word on each line is enough.
- Create a new program called `file_test.py`. In this program, use the open function to read the `hello.txt` file.
- Read its content into a list of strings
- Print the last two lines to screen
---

# Solution

```python
file_name = "myfolder/hello.txt"
reader = open(file_name, 'r')
lines = reader.readlines()
print(lines[-2].strip())
print(lines[-1].strip())
```

---
<!-- _color: white -->
# CSV read
![bg cover](../images/rabbit.png)

---

# What is a CSV
<span style="font-size:23px;">

1. **Definition of CSV:**
   - CSV stands for Comma-Separated Values.
   - A plain text format is used for representing tabular data.

2. **Structure of a CSV File:**
   - Each line in the file represents a data record.
   - Records are divided into fields separated by commas.
   - The first line often contains headers describing each field.

3. **Common Usage:**
   - Widely used in data exchange between applications.
   - Easy to read and write by both humans and machines.
   - Common in data processing, spreadsheets, and databases.
   </span>

---
# What it looks like
4. **Example of CSV Format:**
   ```
   Name,Age,City
   Alice,30,New York
   Bob,25,San Jose
   ```

5. **Key Points:**
   - Simple format with great flexibility.
   - Easily editable with text editors.
   - Supported by most programming languages and data tools.


---
# Encoding
**UTF Encoding:** This is a method for encoding text, where "UTF" stands for Unicode Transformation Format. The most common forms are UTF-8, UTF-16, and UTF-32. UTF-8 is widely used because it's compatible with ASCII and can represent any character in the Unicode standard.

**Reading Files** in Python: Python provides built-in functions for reading files, and it's important to specify the correct encoding when opening a file, especially if it contains characters outside the basic ASCII range.

---

# UTF Encoding & Reading Files in Python

**UTF (Unicode Transformation Format)** is a way to encode characters.
Common types: UTF-8, UTF-16, UTF-32.

**UTF-8:** Most popular, compatible with ASCII, variable-width encoding (1-4 bytes per character).

**Python uses 'utf-8'** encoding by default for reading/writing files.
Specify encoding to handle non-ASCII characters correctly.

```python
# Open and read a UTF-8 encoded file
with open('example.txt', 'r', encoding='utf-8') as file:
    content = file.read()
    print(content)
```

---

# Reading CSV Files in Python with UTF-8 Encoding
**Reading a CSV File with UTF-8 Encoding:**
   - Python's `csv` module for handling CSV files.
   - Ensures compatibility with various text formats.
   - Use `open()` with `encoding='utf-8'`.
   - `csv.reader` to process the file.

   ```python
   import csv

   with open('example.csv', mode='r', encoding='utf-8') as file:
       csv_reader = csv.reader(file)
       for row in csv_reader:
           print(row)
   ```

---

# Creating a New CSV File
   - `csv.writer` for creating and writing.
   - Specify UTF-8 encoding for broader compatibility.
   - Open in write mode ('w') with UTF-8 encoding.
   - Write rows using `writer.writerow()`.

   ```python
   import csv

   header = ['Name', 'Age', 'City']
   data = [['Alice', 30, 'New York'], ['Bob', 25, 'San Jose']]

   with open('new_file.csv', mode='w', newline='', encoding='utf-8') as file:
       writer = csv.writer(file)
       writer.writerow(header)
       writer.writerows(data)
   ```
---

# Appending to an Existing CSV
1. **Appending with UTF-8:**
   - Open in append mode ('a') with UTF-8 encoding.
   - Ideal for updating records with diverse characters.
   ```python
   import csv
   
   new_data = ['Charlie', 28, 'San Francisco']
   
   with open('existing_file.csv', mode='a', newline='', encoding='utf-8') as file:
       writer = csv.writer(file)
       writer.writerow(new_data)
   ```
    **Key Points:**
   - Preserves existing data integrity.
   - Adds new rows with the correct encoding.

---
# Mini Exercise 2B
1. Open a new window in Visual Code
2. Type in
```
Name,Age,City
Alice,30,New York
Bob,25,San Jose
Henry,28,Boston
Wendy,21,Memphis
```
3. Save as `city.csv` in a directory 
4. In the same directory, make a new `reader.py` file

---
# Mini Exercise 2B
```python
import csv

   with open('example.csv', mode='r', encoding='utf-8') as file:
       csv_reader = csv.reader(file)
       for row in csv_reader:
           print(row)

```