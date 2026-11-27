---
title: PPDS B2
description: Matplotlib
paginate: true
marp: true

---
# Matplotlib
![bg right](../images/spider_01.png)

---

# matplotlib - simple plot

**Basic Plotting function: plt.plot(x,y)**


```python
import matplotlib.pyplot as plt
import numpy as np
x = np.arange(0, 10, 0.1)
y = np.cos(x)
plt.plot(x,y)
# Show the plot
plt.show()
```

![bg 90% right](../images/simple_plot.png)

---

# matplotlib - saving to a file 

```python
x = np.arange(0, 10, 0.1)
y = np.cos(x)
plt.plot(x,y)
# Note that you can use transparent=True 
# for transparent backgrounds.
plt.savefig('plot.png',
            transparent=True) 
plt.show()
```
![bg 90% right](../images/simple_plot.png)

---

# matplotlib - multiple plots

​**Multiple plots in a single figure**

```python
x = np.arange(0, 10, 0.1)

y1 = np.cos(x)
y2 = np.sin(x)

plt.plot(x,y1)
plt.plot(x,y2)

plt.show()
```
or

```python
plt.plot(x,y1,x,y2)
plt.show()
```

![bg 90% right](../images/multi_plot.png)

---

# matplotlib - multiple plots

​**​Each in a single figure**

```python
x = np.arange(0, 10, 0.1)

y1 = np.cos(x)
y2 = np.sin(x)

plt.figure()
plt.subplot(211)
plt.plot(x, y1)
plt.subplot(212)
plt.plot(x, y2)
```

![bg 90% right](../images/multi_plot_2.png)

---

# matplotlib - formatting

![bg 90% right](../images/formatting_plot.png)

```python
x = np.arange(0, 10, 0.1)
y1 = np.cos(x)
plt.plot(x, y1, '.', label='cosine', 
color='r', linewidth=2.0)
y2 = np.sin(x)

plt.plot(x, y2, '^', label='sine', 
color='b', linewidth=1.5)
# Set X range
plt.xlim([0,5]) 
# Set y range
plt.ylim([-2,2]) 
# Set title
plt.title('Cosine and Sine functions') 
plt.legend() # Add legend box
plt.show() 
```
---

# matplotlib - other types of plots

![bg 60% right](../images/other_plots.png)
```python
# Set the size of the whole figure
plt.figure(figsize=[6.4, 15.2])
plt.subplot(311)
# Histogram of normal distribution
x = np.random.standard_normal(10000)
plt.hist(x, bins=100)

plt.subplot(312)
# Scatter plot of 2D-Gauss distribution

x = np.random.multivariate_normal(
      mean=(1,2),
      cov=[[1,-0.5],[-0.5,1]],
      size=1000)
plt.scatter(x[:,0],x[:,1])
plt.subplot(313)
# boxplot of two normal distributions
data = [np.random.normal(0, 1,
                         1000),
        np.random.normal(1, 0.5,
                         1000)]
plt.boxplot(data)

plt.show()
```

---
# Exercise

**Draw plots for the data in experimental_results.txt**

1. Read the file into a numpy array `data` 
2. Draw the distributions of both columns as histograms in a single figure using `plt.subplot()`, and save the figure to `feature_distributions.png`

3. Draw a single 2D-scatter plot for `data`, where each row is a 2D point. Save it to `scatter_plot.png`

---

# Solution

![bg vertical 80% right](../images/scatter_plot.png)
![bg vertical 80% right](../images/feature_distributions.png)

```python
import numpy as np
from matplotlib import pyplot as plt
data = np.genfromtxt("experimental_results.txt")
# feature distributions

plt.figure()
plt.subplot(211)
# Histogram of normal distribution
plt.hist(data[:,0], bins=100)

plt.subplot(212)
plt.hist(data[:,1], bins=100)

plt.savefig('feature_distributions.png')
# Scatter plot of 2D-Gauss dist

# Creating a new figure
plt.figure()
plt.scatter(data[:,0],data[:,1])
plt.savefig('scatter_plot.png')
```
