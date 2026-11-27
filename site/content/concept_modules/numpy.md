---
title: PPDS B2
description: Numpy
paginate: true
marp: true

---
# Numpy
![bg right](../images/spider_01.png)

---
# Numpy - Basic ideas

- Make it easy to perform operations on a collection of numbers
- Make it easy to work with tables (matrices) of numbers
- Much faster than writing loops in Python

**In short: whenever you have a list of numbers, consider using numpy**

---

# Numpy array - declaration

The numpy module mainly works with the core data type `numpy.array`
Creating an array from a list or tuple:

```python
import numpy as np
a = np.array([1,2,3,4])
a = np.array((1,2,3,4))
```

In contrast to lists, numpy arrays are primarily designed to contain elements of the same type. You can specify the data type explicitly:

```python
import numpy as np
float_array = np.array([1,2,3,4], dtype=float)   
int_array = np.array([1,2,3,4], 'int')  
boolean_array = np.array([1,2,3,4]).astype('bool') 
my_array = np.array([1,2,3,4]) # auto-determined as int
```

---

# Numpy array - declaration

There are various other ways to initialize numpy arrays

```python
import numpy as np
# range between 2.0 and 2.4 with a step size of 0.1
range_array = np.arange(2.0, 2.4, 0.1)

# zero array
zero_array = np.zeros(4)

# array of all ones
one_array = np.ones(4)

# random arrays of size 3 and values between [0,1)
print(np.random.rand(3))

# multi-dimensional array
print(np.array([[1,2,3,4],[5,6,7,8]]))
```
---

# Numpy array - operation

The mathematical operators apply to numpy arrays

```python

# random matrix of shape (3,2) and values between [0,1)
a = np.random.rand(3,2)

# Common operators 
print(a, 3*a, a+a, a*a, a/a, np.cos(a))

# Assignment operator
a+=1 
print(a)
```

Note how they automatically apply element-wise

---

# Numpy array - indexing and slicing

It works just like indexing and slicing lists

```python
# Indexing a 1D array
a = np.arange(1,4)
print(a[1])

# Indexing and slicing a multi-dimensional array
a = np.array([[1,2,3,4],[5,6,7,8]])
print(a, a[0,2], a[0,1:3])
[[1 2 3 4]
 [5 6 7 8]] 3 [2 3]
```
---

# Numpy array - assignment

Just like lists, you can also using indexing to change part of an array, by assigning to it:

```python
# Indexing a 1D array
a = np.array([[1,2,3,4],[5,6,7,8]])
# Setting part of array to zero
a[:,3] = 0
print(a)

# Setting part of array with another array
a[1,:] = np.array([-1,-1,-1,-1])
print(a)
```
---

# Numpy array - assignment

You can assign a numpy array by slicing another array, but different from list, numpy doesn't make a new copy of the data

```python
a = np.array(((1,2,3), (4,5,6), (7,8,9)))
# Getting a slice of a
b = a[0:2, 0:2]
# Manipulating slice also manipulates original data
b[0,0] = 8
print(a)
[[8 2 3] [4 5 6] [7 8 9]]
```
The solution: `np.copy`

```python
b = np.copy(a[0:2, 0:2])
# Does not influence the original array a
b[0,0] = 8
```

---

# Numpy array - advanced array operations

**matrix multiplication**
```python
a = np.ones((3, 2)) #all-one matrix of shape (3,2)
b = np.ones((2, 3)) #all-one matrix of shape (2,3)
print(a.dot(b)) # AB , (3,2) * (2,3) --> (3,3)
```
**array statistics**
```python
data_samples = np.random.randint(10,size=(10,))
print(np.sum(data_samples)) # summation
print(np.min(data_samples), np.argmin(data_samples)) # min value
# average, median, standard deviation
print(np.mean(data_samples), np.median(data_samples), np.std(data_samples))
```

**file I/O**
```python
data = np.genfromtxt("array_file.txt")
np.savetxt("new.txt",data,fmt='%d')
```
---

# Exercise
The `experimental_results.txt` file contains two columns of numbers. Please download it from absalon and process it as follows:

1. Read the file into a numpy array `data` using `np.genfromtxt`
2. Calculate the average of each of the two columns
3. Create a numpy array called `data_subset`, and set it to contain the first 500 values of the second column of the data array

4. Set all entries in the `data_subset` variable to zero
5. Calculate the average of each of the two columns in the data array again. Make sure they are the same as above

---
# Solution 

```python
import numpy as np

# Read file to numpy array
data = np.genfromtxt("experimental_results.txt")

# Calculate average of columns
print(np.average(data[:,0]),
      np.average(data[:,1]))  
# or
print(np.average(data,axis=0))
0.49505237, 0.4989522
```
---
# Solution 
```python

# Get data subset
data_subset = np.copy(data[:500, 1])

# Set all entries to zero
data_subset[:] = 0

# Calculate average of columns again
print(np.average(data,axis=0))
0.49505237, 0.4989522
```
---

# Numpy - conclusion

- Numpy has functionality for handling large amounts of data efficiently
- It handles vectors and matrices in a similar way as Matlab
