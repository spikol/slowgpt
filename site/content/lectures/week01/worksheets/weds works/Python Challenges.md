# Python Challenges

## Strings

### 1: Real-World Application - Data Cleaning
Clean and format user input data:

```python
# Raw user input with extra spaces and inconsistent capitalization
user_input = "  JOHN doe  "

# 1. Clean the input (remove spaces, proper capitalization)
# Expected: "John Doe"
clean_name = ___________

# 2. Convert snake_case to Pascal case
snake_case = "user_first_name"
# Expected: "UserFirstName"
pascal_case = ___________

# 3. Extract domain from email
email = "student@university.edu"
# Expected: "university.edu"
domain = ___________

print(f"Clean name: {clean_name}")
print(f"Pascal case: {pascal_case}")
print(f"Domain: {domain}")
```

**Expected Output:**
```
Clean name: John Doe
Pascal case: UserFirstName
Domain: university.edu
```

---

### 2. Challenge Exercise: Decoder 
You are given an encoded message. Decode it step by step:

```python
# Encoded message
encoded = "!dlroW ,olleH"

# Step 1: Reverse the string
decoded = ___________

# Step 2: Remove the exclamation mark
decoded = ___________

# Step 3: Split into words
words = ___________

# Step 4: Capitalize each word
final_message = ___________

print(f"Encoded: {encoded}")
print(f"Decoded: {final_message}")
```

**Expected Output:**
```
Encoded: !dlroW ,olleH
Decoded: Hello, World
```

## Numerics

### 3: Complex Boolean Logic
Solve real-world conditional problems:

```python
# Student grade calculation
homework_score = 85
midterm_score = 78
final_score = 82

# 1. Passed? (all scores >= 60)
passed = ___________

# 2. Honor roll? (all scores >= 90)
honor_roll = ___________

# 3. Needs tutoring? (any score < 70)
needs_tutoring = ___________

# 4. Above average? (average >= 80)
# Calculate average first!
average = ___________
above_average = ___________

print(f"Passed: {passed}")                # Expected: True
print(f"Honor roll: {honor_roll}")        # Expected: False
print(f"Needs tutoring: {needs_tutoring}") # Expected: True
print(f"Average: {average:.2f}")          # Expected: 81.67
print(f"Above average: {above_average}")  # Expected: True
```

---

### 4. Temperature Converter
Create a temperature conversion function:

```python
def fahrenheit_to_celsius(fahrenheit):
    """
    Convert Fahrenheit to Celsius
    Formula: C = (F - 32) * 5/9
    """
    celsius = ___________
    return celsius

def celsius_to_fahrenheit(celsius):
    """
    Convert Celsius to Fahrenheit
    Formula: F = C * 9/5 + 32
    """
    fahrenheit = ___________
    return fahrenheit

# Test your functions
temp_f = 98.6
temp_c = fahrenheit_to_celsius(temp_f)
print(f"{temp_f}°F = {temp_c:.2f}°C")  # Expected: ~37.00°C

temp_c2 = 0
temp_f2 = celsius_to_fahrenheit(temp_c2)
print(f"{temp_c2}°C = {temp_f2:.2f}°F")  # Expected: 32.00°F

# Verify round-trip conversion
original = 25
converted = celsius_to_fahrenheit(original)
back = fahrenheit_to_celsius(converted)
print(f"Round-trip: {original}°C -> {converted}°F -> {back:.2f}°C")
```

---

### 5. Challenge Exercise: BMI Calculator
Create a BMI calculator with health category determination:

```python
def calculate_bmi(weight_kg, height_m):
    """
    Calculate BMI (Body Mass Index)
    Formula: BMI = weight / (height^2)
    """
    bmi = ___________
    return bmi

def get_bmi_category(bmi):
    """
    Determine health category based on BMI
    Underweight: < 18.5
    Normal: 18.5 - 24.9
    Overweight: 25 - 29.9
    Obese: >= 30
    """
    # Use boolean expressions!
    is_underweight = ___________
    is_normal = ___________
    is_overweight = ___________
    is_obese = ___________
    
    if is_underweight:
        return "Underweight"
    elif is_normal:
        return "Normal"
    elif is_overweight:
        return "Overweight"
    else:
        return "Obese"

# Test
weight = 70  # kg
height = 1.75  # meters

bmi = calculate_bmi(weight, height)
category = get_bmi_category(bmi)

print(f"Weight: {weight} kg")
print(f"Height: {height} m")
print(f"BMI: {bmi:.2f}")
print(f"Category: {category}")
```

## Lists

### 6. Sorting and Reversing
Understand the difference between `sort()` vs `sorted()` and `reverse()` vs `[::-1]`:

```python
numbers = [5, 2, 8, 1, 9, 3]

# 1. Use list.sort() method (modifies original list)
numbers_copy1 = numbers.copy()  # Make a copy first
___________  # Sort numbers_copy1
print(f"After sort(): {numbers_copy1}")

# 2. Use sorted() function (returns new list)
numbers_copy2 = numbers.copy()
sorted_numbers = ___________
print(f"Original: {numbers_copy2}")
print(f"Sorted version: {sorted_numbers}")

# 3. Sort in descending order
numbers_copy3 = numbers.copy()
___________  # Sort in reverse
print(f"Descending: {numbers_copy3}")

# 4. Reverse the list (different from sorting!)
numbers_copy4 = numbers.copy()
___________  # Reverse the order
print(f"Reversed: {numbers_copy4}")

# 5. Reverse using slicing
reversed_slice = ___________
print(f"Reversed (slice): {reversed_slice}")
```

---

### 7. Real-World Application - Grade Management
Manage a list of student grades:

```python
# List of test scores
scores = [85, 92, 78, 90, 88, 95, 82, 89, 91, 87]

# 1. Calculate the class average
average = ___________

# 2. Find the highest score
highest = ___________

# 3. Find the lowest score
lowest = ___________

# 4. Count how many students scored 90 or above
high_scorers = 0
for score in scores:
    ___________  # Increment if score >= 90

# 5. Get the top 3 scores
top_3 = ___________

# 6. Get scores between 85 and 92 (inclusive)
mid_range = []
for score in scores:
    ___________  # Append if 85 <= score <= 92

# 7. Remove all scores below 80
passing_scores = []
for score in scores:
    ___________  # Append if score >= 80

print(f"Average: {average:.2f}")
print(f"Highest: {highest}")
print(f"Lowest: {lowest}")
print(f"High scorers (>=90): {high_scorers}")
print(f"Top 3: {top_3}")
print(f"Mid-range (85-92): {mid_range}")
print(f"Passing (>=80): {passing_scores}")
```

---

### 8. List Manipulation for Data Analysis
This connects directly to Handin 1 requirements!

```python
# Simulate reading lines from a file (like COVID data in Handin 1)
data_lines = [
    "# This is a comment",
    "# Another comment line",
    "2020,Male,Asian,5",
    "2020,Female,White,8",
    "2021,Male,Black,3",
    "# Final comment",
    "2021,Female,Asian,6"
]

# Task 1: Count comment lines (lines starting with '#')
comment_count = 0
for line in data_lines:
    ___________  # Increment if line starts with '#'

# Task 2: Get total line count
total_lines = ___________

# Task 3: Calculate data point count (non-comment lines)
data_point_count = ___________

# Task 4: Get the last data line and count columns
last_line = ___________  # Get last element
columns = ___________  # Split by comma
column_count = ___________

# Task 5: Extract all data lines (no comments) into a new list
data_only = []
for line in data_lines:
    ___________  # Append if line doesn't start with '#'

print(f"Comment lines: {comment_count}")      # Expected: 3
print(f"Total lines: {total_lines}")          # Expected: 7
print(f"Data points: {data_point_count}")     # Expected: 4
print(f"Columns: {column_count}")             # Expected: 4
print(f"\nData lines:")
for line in data_only:
    print(f"  {line}")
```

**This exercise directly prepares you for the Handin 1 Project part!**

## File I/O

### 9. COVID Data Analysis Preparation
Create a data file similar to the COVID dataset structure:

```python
# Create sample data file with comments
with open("sample_data.txt", "w") as file:
    file.write("# This is a comment line\n")
    file.write("# Dataset: Sample COVID-like data\n")
    file.write("2020,Male,Asian,5\n")
    file.write("2020,Female,White,8\n")
    file.write("2021,Male,Black,3\n")
    file.write("# Another comment\n")
    file.write("2021,Female,Asian,6\n")

# Task 1: Read entire file as string and count comment character
with open("sample_data.txt", "r") as file:
    file_content = ___________

comment_line_count = ___________  # Count occurrences of '#'
print(f"Comment lines (by counting '#'): {comment_line_count}")

# Task 2: Read file as list of lines
with open("sample_data.txt", "r") as file:
    list_of_lines = ___________

total_line_count = ___________
print(f"Total lines: {total_line_count}")

# Task 3: Calculate data point count
data_point_count = ___________  # total - comments
print(f"Data points: {data_point_count}")

# Task 4: Get last line and count columns
last_line = ___________  # Get last element from list
columns = ___________  # Split by comma
column_count = ___________
print(f"Columns: {column_count}")

# Task 5: Extract only data lines (no comments)
data_lines = []
for line in list_of_lines:
    if ___________:  # Check if line starts with '#'
        continue
    data_lines.append(line.strip())

print(f"\nData lines:")
for line in data_lines:
    print(f"  {line}")

# Task 6: Parse first data line
if data_lines:
    first_data = data_lines[0]
    parts = ___________  # Split by comma
    year = parts[0]
    gender = parts[1]
    race = parts[2]
    count = parts[3]
    
    print(f"\nFirst data point:")
    print(f"  Year: {year}")
    print(f"  Gender: {gender}")
    print(f"  Race: {race}")
    print(f"  Count: {count}")
```

**Expected Output:**
```
Comment lines (by counting '#'): 3
Total lines: 7
Data points: 4
Columns: 4

Data lines:
  2020,Male,Asian,5
  2020,Female,White,8
  2021,Male,Black,3
  2021,Female,Asian,6

First data point:
  Year: 2020
  Gender: Male
  Race: Asian
  Count: 5
```

---

### 10. Complete File Statistics
Build a complete file analyzer (combines everything!):

```python
def analyze_data_file(filename):
    """
    Comprehensive analysis of a data file with comments
    Returns dictionary with statistics
    """
    stats = {}
    
    # Read file as string for comment counting
    with open(filename, "r") as file:
        content = file.read()
        stats["comment_lines"] = ___________  # Count '#' occurrences
    
    # Read file as list for line analysis
    with open(filename, "r") as file:
        lines = file.readlines()
        stats["total_lines"] = ___________
    
    # Calculate data points
    stats["data_points"] = ___________
    
    # Get column count from last non-comment line
    for line in reversed(lines):
        if not line.startswith("#"):
            columns = ___________
            stats["columns"] = ___________
            break
    
    # Extract and count data by year
    data_by_year = {}
    for line in lines:
        if not line.startswith("#"):
            parts = line.strip().split(",")
            year = parts[0]
            if year in data_by_year:
                data_by_year[year] += 1
            else:
                data_by_year[year] = 1
    
    stats["by_year"] = data_by_year
    
    return stats

# Test the analyzer
with open("test_data.txt", "w") as file:
    file.write("# COVID-19 Sample Data\n")
    file.write("2020,Male,Asian,5\n")
    file.write("2020,Female,White,8\n")
    file.write("2020,Male,Black,3\n")
    file.write("# Data continues\n")
    file.write("2021,Female,Asian,6\n")
    file.write("2021,Male,White,4\n")

results = analyze_data_file("test_data.txt")

print("File Analysis Results:")
print(f"  Comment lines: {results['comment_lines']}")
print(f"  Total lines: {results['total_lines']}")
print(f"  Data points: {results['data_points']}")
print(f"  Columns: {results['columns']}")
print(f"  Data by year: {results['by_year']}")
```
