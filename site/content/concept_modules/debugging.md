---
title: PPDS B2
description: Debugging
paginate: true
marp: true

---
# Debugging
![bg right](../images/spider_01.png)

---
# Debugging - Basics 

How do you find bugs in your program?
Simple tricks:
- Use **print()** to explore variable values
- Comment lines out

Advanced approach:
- Use python debugger

---
# Debugging - Printing 

```python
x = 4                          
x += 1      
x //= 0 
x **= 2 
x %= 5 
print(x)

ZeroDivisionError: integer division or modulo by zero
```
To check which line goes wrong, we can add print() to before and after suspicious lines

---
# Debugging - Printing 

```python
x = 4                          
x += 1     
print(x) # 5
x //= 0 
print(x) # ZeroDivisionError
x **= 2 
x %= 5 
```
So it is `x //= 0 ` that causes the bug of the program

---
# Debugging - Commenting out code 


```python
x = 4                          
x += 1     
# x //= 0 
x **= 2 
x %= 5 
print(x)

0
```

So we know that the commented line causes the bug of the program

---
<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - breakpoints

You can tell the program to temporarily pause its execution by inserting a breakpoint.


![height:6cm center](../images/set_breakpoint.png)

In VS Code, you can set a breakpoint by left-clicking in the left margin of the editor window

---

<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - Start debugging

![height:5cm weight:9cm center](../images/start_debug.png)

---

<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - Program pauses

![height:5cm weight:9cm center](../images/program_stops.png)

The program pauses at line of the first checkpoint

---

<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - Program jumps to next line

![height:5cm weight:9cm center](../images/proceeds.png)

Press the second button on the left, program jumps to next line

---

<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - Check variable values

![height:8cm center](../images/check_variable_value.png)
We can type in variable names in the debug console to inspect their values on-the-fly

---

<style>
img[alt~="center"] {
  display: block;
  margin: 0 auto;
}
</style>
# VS Code Debugging - Error message pops out

![height:7cm center](../images/error_pops_out.png)

An error message pops out when we try to proceed to the next line, which means this line is buggy

---

# Understanding Debugging:

   - **Definition:** Debugging is the process of finding and resolving errors or bugs in your code.
   - **Purpose:** Helps ensure your code runs correctly and efficiently.*
   - **Read Error Messages:** They often explain what and where things went wrong.
   - **Check Your Logic:** Logical errors are harder to spot; always question if your code is doing what you expect it to do.
   - **Keep Calm and Debug On:** Debugging can be challenging but crucial for any programmer.


---
# Key Debugging Steps:

   - **Setting Breakpoints:** Click to the left of the line number in your code to set breakpoints. Your program will pause here during execution.
   - **Starting the Debugger:** Press F5 or click the green play button in the debugging panel to start. Select Python as the debug environment if prompted.
   - **Inspecting Variables:** Use the Debug Console to check and modify variable values. Watch variables in the sidebar to see their values change in real-time.
   - **Stepping Through Code:** Use 'Step Over' (F10), 'Step Into' (F11), and 'Step Out' (Shift+F11) to navigate through your code.

---
# Tips and Tricks for Efficient Debugging

1. **Reading the Call Stack:**
   - Understanding the call stack to trace the flow of execution.

2. **Conditional Breakpoints:**
   - Setting breakpoints that only activate under certain conditions (e.g., when a variable reaches a specific value).

3. **Common Pitfalls:**
   - Avoiding common beginner mistakes, like not saving files before debugging or misinterpreting error messages.

---
# Exercise - Debugging example together

```python
def find_max(numbers):
    max_number = numbers[0]
    for number in numbers:
        if number > max_number:
            max_number = number
    return max_number

# Main program
numbers_list = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]

# We will set a breakpoint on the function call and inside the function
max_value = find_max(numbers_list)
print("The maximum number in the list is:", max_value)


```
---
# Steps to follow
<span style="font-size:20px;">

1. **Setting Breakpoints:**
   - Set a breakpoint at the line where `find_max` is called (e.g., line 12).
   - Set another breakpoint inside the `find_max` function, for example, on the line with the `if` statement (e.g., line 4).

2. **Start Debugging:**
   - Press F5 or click the green play button to start debugging. The program will run and pause at the first breakpoint.

3. **Step Into the Function:**
   - When the program pauses at the call to `find_max`, use 'Step Into' (F11) to move into the function.

4. **Inspect Variables and Step Through the Code:**
   - Inside the function, observe how the value of `max_number` changes as the loop progresses.
   - Use 'Step Over' (F10) to execute and move through each line in the loop.

4. **Resume and Complete Execution:**
   - After stepping through the loop, press F5 or click the continue button to finish the execution of the rest of the program.

</span>

---

<!-- _color: Red -->
![bg](../../images/racoon.png)
# DEBUGGING <!--fit-->

---
# More Debugging

Three kinds of errors can occur in a program: **syntax errors, runtime errors, and semantic errors**. It is helpful to distinguish between them to track them down more quickly.

---

# Syntax error:

- **Syntax** refers to the structure of a program and the rules about that structure. For example, parentheses must come in matching pairs, so (1 + 2) is legal, but 8) is a **syntax error**.

- If there is a **syntax error** anywhere in your program, Python displays an error message and quits, and you cannot run the program. 

- During the first few weeks of your programming career, you might spend much time tracking down **syntax errors**. 
- As you gain experience, you will make fewer errors and find them faster.

---

# Runtime error:

- The second type of error is a **runtime error** because the error appears after the program has started running. 
- These errors are also called **exceptions** because they usually indicate that something exceptional (and wrong) has happened.
- **Runtime errors** are rare in the simple programs you will see in the first few chapters, so it might be a while before you encounter one.

---
# Runtime error example 

```python
# Human needs with a run-time error
dog_needs = 0
human_mode = "happy"
dog_accident = 0

for dog_walks in range(1, 5):
    dog_needs = dog_needs + 1

dog_needs = dog_needs/dog_accident

print("My dog was outside " + str(dog_needs) + " times today, and the owner is " + dog_mode)
```
---

# Semantic error:

- The third type of error is **semantic**, which means related to meaning. If your program has a **semantic error**, it will run without generating error messages, but it will not do the right thing. 
- It will do something else. Specifically, it will do what you told it to do.
- Identifying **semantic errors** can be tricky because it requires you to work backward by looking at the program's output and trying to figure out what it is doing.

---
# Semantic error example:
```python
# Human needs with a run-time error
dog_needs = 0
human_mode = "happy"
dog_accident = 1

for dog_walks in range(1, 5):
    dog_needs = dog_needs + 1

dog_needs = dog_needs/dog_accident

print("My dog was outside " + str(dog_needs) + " times today, and the owner is " + dog_mode)
```