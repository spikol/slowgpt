---
title: PPDS B2
description: Pandas
paginate: true
marp: true

---
# Pandas
![bg right](../images/spider_01.png)

---

# What is pandas?

- A library for data manipulation and analysis
- Make it easy to work with structured tables of numbers
- Much faster than writing loops in Python


**In short: whenever you have a list of numbers, consider using numpy and pandas.**

**Main difference from numpy: data is labeled.**

---

# pandas - core data types

## Pandas is centered around two data types

- **pd.Series**
Like a 1D numpy array - but with labels
- **pd.Dataframe**
Like a 2D numpy array - but with labels

---

# pandas - Series - declaration

A Series is basically a numpy array with an index which defines labels for each entry

```python
import pandas as pd
import numpy as np

# Create series from list or tuple
pd_series = pd.Series([1.0, 2.0, 3.0], index=['a', 'b', 'c'])

# Create series from numpy array
pd_series = pd.Series(np.array([1.0, 2.0, 3.0]), index=['a', 'b', 'c'])

# Create series from dictionary
pd_series = pd.Series({'a':1.0, 'b':2.0, 'c':3.0})

print(pd_series)

a    1.0
b    2.0
c    3.0
dtype: float64
```
---

# pandas - Series - operations

Series behave the same as numpy arrays under operators

```python
pd_series = pd.Series({'a':1.0, 'b':2.0, 'c':3.0})
print(pd_series*2, '\n', pd_series+1, '\n', pd_series*pd_series)

a    2.0
b    4.0
c    6.0
dtype: float64 
a    2.0
b    3.0
c    4.0
dtype: float64 
a    1.0
b    4.0
c    9.0
dtype: float64
```
---

# pandas - Series - operations

The mathematical operators apply to Series of different lengths and different labels, where labels are used for alignment

```python
pd_series_1 = pd.Series({'a':1.0, 'b':2.0, 'c':3.0})
pd_series_2 = pd.Series({'a':1.0, 'b':2.0, 'd':3.0,'e':4.0})
print(pd_series_1 + pd_series_2)
print(pd_series_1 * pd_series_2)
a    2.0
b    4.0
c    NaN
d    NaN
e    NaN

a    1.0
b    4.0
c    NaN
d    NaN
e    NaN
```

---

# pandas - Series - indexing and slicing

The indexing and slicing approaches for **both dictionaries and numpy arrays** work

```python
# Indexing a 1D array
pd_series = pd.Series({'a':1.0, 'b':2.0, 'c':3.0})

# Slicing like a numpy
print(pd_series[0:2])

# Indexing like a dictionary
print(pd_series['b'])

# Slicing by keys
print(pd_series['a':'b'])
```
---

# pandas - Series - methods

Numpy functions apply to series

```python
# Indexing a 1D array
pd_series = pd.Series({'a':1.0, 'b':2.0, 'c':3.0})

# element-wise cosine
print(np.cos(pd_series))

# stats
print(np.mean(pd_series), np.std(pd_series), np.median(pd_series))

# inner dot
print(np.dot(pd_series, pd_series.T))
```
---

# pandas - Series - accessors

Pandas provides specific support for Series of certain types, through so-called Accessors.

<span style="font-size:24px;">
<div align=center>

|     Data type    | Accessor | 
| ----------- | ----------- | 
| String  | str |  
| Categorical | cat | 
| Datetime | dt | 
| Sparse | sparse |  

</div>
</span>

---

# pandas - Series - string

With string accessor, we can manipulate series element-wise with string methods:

```python
pd_series = pd.Series({'a':'happy', 'b':'new', 'c':'year'})
print(pd_series.str.upper())

a    HAPPY
b      NEW
c     YEAR
dtype: object

```
---

# pandas - Series - categorical

In addition to the types known from numpy, pandas also has a categorical type

```python
# Create a categorical pandas series
series = pd.Series(['male', 'female', 'female'], dtype="category")

# Print the categories via categorical accessor
print(series.cat.categories)

Index(['female', 'male'], dtype='object')
```

---

# Exercise

1. Use `range` to create a list with values from 0 to 99 and use it to initialize a `series`, without providing the index (labels). Print the series and think about why it is the case.

2. Now do the same, but set the index (labels) to be from 100 to 199.

3. Convert the entries in the `series` to type string using `astype()` method, and calculate the lengths of each of the entries using string accessor

---

# Solution

```python
# Initialize series with a list
series = pd.Series(range(100))
print(series)

# set the range to 100 - 199
series = pd.Series(range(100), index=range(100,200))
print(series)

# Convert to string series and calculate the length
series = series.astype('str')
print(series.str.len())
```

---

# pandas - Dataframe

- The main data type in pandas
- Equivalent to an R data frame or an SQL table
- Can be thought of as a dict of Series

---

# pandas - Dataframe - declaration
A dataframe has two sets of labels

- **index**: row labels

- **columns**: column labels

Dataframes can be created from numpy arrays by providing labels for the **index** and the **columns**:

```python
np_array = np.arange(6).reshape((2,3))
df = pd.DataFrame(np_array, index=['a', 'b'], columns=['col1', 'col2', 'col3'])
print(df)

    col1  col2  col3
a     0     1     2
b     3     4     5
```

---

# pandas - Dataframe - declaration

Other ways to create a pandas dataframe:

```python

# From dict of lists
dict_of_lists = {'col1': [0,3], 'col2': [1,4], 'col3': [2,5]}
df = pd.DataFrame(dict_of_lists, index=['a', 'b'])
print(df)

# From list of dicts
list_of_dicts = [{'col1': 0, 'col2': 1,'col3': 2}, {'col1': 3, 'col2': 4,'col3': 5}]
df = pd.DataFrame(list_of_dicts, index=['a', 'b'])
print(df)

```
There are many more ways to initialize DataFrames...

---

# pandas - Dataframe - attributes

```python
np_array = np.arange(6).reshape((3,2))
df = pd.DataFrame(np_array,
                  index=['a', 'b', 'c'],
                  columns=['col1', 'col2'])
print(df.index, df.columns, df.values, df.shape, df.dtypes)

Index(['a', 'b', 'c'], dtype='object')
Index(['col1', 'col2'], dtype='object')
[[0 1]
 [2 3]
 [4 5]]

(2, 3)
col1    int64
col2    int64
col3    int64
dtype: object

```

---

# pandas - Dataframe - indexing and slicing


<span style="font-size:24px;">
<div align=center>

|   |    By label    | By index | 
|-----------| ----------- | ----------- | 
| Support slicing | `df.loc[row_label, col_label]` | `df.iloc[row_index, col_index]` |  
| Indexing only | `df.at[row_label, col_label]` | `df.iat[row_index, col_index]` | 
| Slicing columns or rows | `df[col_label]`-> series <br> `df[[col_label_1,...]]` -> dataframe  | `df[start:end]`<br> `df[start_idx:end_idx]`  | 

</div>
</span>

--- 

# pandas - Dataframe - indexing and slicing - example

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
# note that both endpoints are included
print(df.loc['a':'b', :'col1'])
# Save as above
print(df.iloc[0:2,:1])


print(df['a':'b'])
# Save as above
print(df[:2])

col1  
a     0     
b     3

   col1  col2  col3
a     0     1     2
b     3     4     5

```

--- 

# pandas - Dataframe - operations

Operators on Dataframes are just like operators on 2D numpy arrays

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])

print(df*2, df * df.iloc['a':'b', :'col1'])

    col1  col2  col3
a     0     2     4
b     6     8    10
c    12    14    16
    col1  col2  col3
a   0.0   NaN   NaN
b   9.0   NaN   NaN
c   NaN   NaN   NaN
```

--- 

# pandas - Dataframe - methods

Numpy functions apply to dataframes

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])

# stats
print(df.mean(axis=0), df.std(axis=0), df.median(axis=0))

# matrix multiplication
print(np.dot(df, df.T))

```
---

# pandas - Dataframe -  I/O in various formats

<span style="font-size:24px;">
<div align=center>

|           |  Read       |  Write      | 
|-----------| ----------- | ----------- | 
| general | `read_table()` |  |  
| csv | `read_csv()` | `to_csv()` | 
| html | `read_html()`  | `to_html()` | 
| json | `read_json()`  | `to_json()` | 
| excel | `read_excel()` | `to_excel()` | 
| sql | `read_sql()` | `to_sql()` | 
| ... |  |  | 
</div>
</span>

---

# pandas - Dataframe - selecting with boolean array

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
# I want to take all values greater than 4
mask = (df > 4)
print(df[mask])
    col1  col2  col3
a   NaN   NaN   NaN
b   NaN   NaN   5.0
c   6.0   7.0   8.0
# I want to zero out all large values
df[mask] = 0
print(df)
col1  col2  col3
a     0     1     2
b     3     4     0
c     0     0     0

```

---

# pandas - Dataframe - selecting with boolean array

You can also create masks for selecting whole rows or columns

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])

# take all rows whose first element is greater than 2
row_mask = df.iloc[:,0] > 2
print(df[row_mask])
print(df.loc[row_mask])
   col1  col2  col3
b     3     4     5
c     6     7     8
# take all columns whose elements sum to greater 10
col_mask = df.sum(axis=0) > 10
df.loc[:,col_mask]
col2  col3
a     1     2
b     4     5
c     7     8
```

---
# Exercise

1. Download the `british-english` file from absalon 
2. Read it into a `DataFrame` (please use the `keep_default_na=False` option to `read_table`). Are there other options you need to add to make it work?

3. Figure out how to assign a different column name - e.g. 'words'
4. Figure out how to select all rows starting with the letter A. **Hint: using string accessor to obtain row masks**

---

# Solution


```python
# Read it into a Dataframe
df = pd.read_table('british-english', keep_default_na=False, header=None)

# assign a different column name
df.columns = ['words']

#or

df = df.rename(columns = {df.columns[0]:'words'})

# Select all rows starting with the letter A
print(df[df['words'].str.startswith('A')])

```

---

# pandas - Dataframe - adding columns

**Add a new column by assigning to the relevant label**

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
# Adding a copy of col1 to col4
df.loc[:,'col4'] = [0,3,6] 
# Using df.assign
df = df.assign(col4 = df.loc[:,'col1'])
# Using df.insert
df.insert(0, 'col4', df.loc[:,'col1'])
print(df)
   col1  col2  col3  col4
a     0     1     2     0
b     3     4     5     3
c     6     7     8     6
```

---

# pandas - Dataframe - adding columns

**If columns don't have the expected index, missing elements will be set to NaN**

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
# Adding a copy of col1 to col4
df.loc[:,'col4'] = df.loc['b':,'col1']
print(df)
   col1  col2  col3  col4
a     0     1     2   NaN
b     3     4     5     3
c     6     7     8     6
```

---

# pandas - Dataframe - adding rows

**Add a new row by assigning to the relevant label**

```python
np_array = np.arange(9).reshape((3,3))
df = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
# Adding a copy of a to d
df.loc['d',:] = df.loc['a',:]
# df.insert and df.assign only support adding columns
print(df)
   col1  col2  col3  
a     0     1     2     
b     3     4     5    
c     6     7     8   
d     0     1     2
```

---

# pandas - Dataframe - merging

**`pd.merge()` combines two dataframes based on a shared column label**

```python
df1 = pd.DataFrame({'id' : [1, 2, 3],
'gender' : pd.Categorical(['male', 'female', 'female'])})
df2 = pd.DataFrame({'id' : [1, 2, 3],
'name' : pd.Categorical(['Bob', 'Alice', 'Anna'])})
df = pd.merge(df1, df2, on='id')
print(df)

    id  gender   name
0   1    male    Bob
1   2  female  Alice
2   3  female   Anna
```
---

# pandas - Dataframe - merging

**You can also merge on the index labels**

```python
df1 = pd.DataFrame({'id' : [1, 2, 3],
'gender' : pd.Categorical(['male', 'female', 'female'])})
df2 = pd.DataFrame({'id' : [1, 2, 3],
'name' : pd.Categorical(['Bob', 'Alice', 'Anna'])})
df = pd.merge(df1, df2, left_index=True,right_index=True)
print(df)

    id_x  gender  id_y   name
0     1    male     1    Bob
1     2  female     2  Alice
2     3  female     3   Anna
```

---

# pandas - Dataframe - concatenation 

**`pd.concat()` combines multiple dataframes along columns or rows, controlled by the argument `axis`**

```python
np_array = np.arange(9).reshape((3,3))
df1 = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
df2 = pd.DataFrame(np_array, index=['d', 'e', 'f'],
                  columns=['col1', 'col2','col3'])

# Concatenation along index
df = pd.concat([df1,df2],axis='index')
print(df)
   col1  col2  col3          
a     0     1     2
b     3     4     5
c     6     7     8
d     0     1     2
e     3     4     5
f     6     7     8
```
---

# pandas - Dataframe - concatenation 

**`pd.concat()` combines multiple dataframes along columns or rows, controlled by the argument `axis`**

```python
np_array = np.arange(9).reshape((3,3))
df1 = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col1', 'col2','col3'])
df2 = pd.DataFrame(np_array, index=['a', 'b', 'c'],
                  columns=['col4', 'col5','col6'])

# Concatenation along index
df = pd.concat([df1,df2],axis='columns')
print(df)
    col1  col2  col3  col4  col5  col6
a     0     1     2     0     1     2
b     3     4     5     3     4     5
c     6     7     8     6     7     8
```
---

# pandas - Dataframe - groupby 

**`df.groupby()` splits the dataframe `df` into different groups**

**the keyword `by=` determines the grouping rule**

```python
df = pd.DataFrame({'Animal': ['Falcon', 'Falcon',
                              'Parrot', 'Parrot'],
                   'Max Speed': [380., 370., 24., 26.]})
# I want to calculate the average speed of both species
groups = df.groupby(['Animal'])
# Apply mean to every animal group
avg_speed_df = groups.mean()
print(avg_speed_df)

        Max Speed
Animal
Falcon      375.0
Parrot       25.0
```

---

# pandas - DataFrame - groupby

**You can group a table by values in multiple columns**


```python
df = pd.DataFrame({'Animal': ['Falcon', 'Falcon',
                              'Parrot', 'Parrot'],
                   'Type': ['Captive', 'Wild', 'Captive', 'Wild'],
                   'Max Speed': [380., 370., 24., 26.]})
# I want to calculate the average speed of both species
groups = df.groupby(['Animal','Type'])
# Apply mean to every animal group
avg_speed_df = groups.mean()
print(avg_speed_df)

                Max Speed
Animal Type
Falcon Captive      380.0
       Wild         370.0
Parrot Captive       24.0
       Wild          26.0
```
---

# pandas - DataFrame - groupby

**There are many groupby methods defined in Pandas. Check the [web API](https://pandas.pydata.org/docs/reference/groupby.html)**

**One can loop over the returned variable to check what the groups are**

```python
df = pd.DataFrame({'Animal': ['Falcon', 'Falcon',
                              'Parrot', 'Parrot'],
                   'Type': ['Captive', 'Wild', 'Captive', 'Wild'],
                   'Max Speed': [380., 370., 24., 26.]})
# I want to calculate the average speed of both species
groups = df.groupby(['Animal','Type'])
# I want to check what the groups are
for name, value in groups:
    print(name,value)
('Falcon', 'Captive')       Animal  Type  Max Speed
                        0  Falcon  Captive   380.0
('Falcon', 'Wild')          Animal  Type  Max Speed
                        1  Falcon  Wild      370.0
('Parrot', 'Captive')       Animal  Type  Max Speed
                        2  Parrot  Captive   24.0
('Parrot', 'Wild')          Animal  Type  Max Speed
                        3  Parrot  Wild      26.0
```

---

# pandas - DataFrame - sorting values
**`df.sort_values(by=label)` sorts either by row or
column values:**

```python
np_array = np.random.rand(3,3)
df = pd.DataFrame(np_array,
index=['a', 'b', 'c'],
columns=['col1', 'col2','col3'])

print(df)
print(df.sort_values(by='col2', ascending=False))
print(df.sort_values(by='a',axis='columns'))
```

---
# pandas - Remarks

- Indexing and slicing - return type:
    - `[:,:]` -> dataframe
    - `[:,i]`, `[i,:]`-> series
    - `[i,j]`-> single element
- pandas functions/methods are not in-place by default. 
    - Some have argument `inplace`, and you may do `df.method_name(...,inplace=True)` instead of `df = df.method_name(...)`

- keywords:
    - axis: `0` or `index` -> along index; `1` or `columns` -> along columns
    - types: `str`, `category`, `float`, `int`


---
# Exercise

1. Download `british-english_a-e` and `american-english_a-e` file from absalon 
2. Read them into two `DataFrame` variables `df1` and `df2` in the same way as the Monday exercise. Also, set the column name to `words` for both dataframes
3. Merge the two word lists to a dataframe `df`. **Hint: check the argument `how` in pd.merge()**

---
# Solution

```python
import pandas as pd
df1 = pd.read_table('british-english_a-e', keep_default_na=False, header=None)

df2 = pd.read_table('american-english_a-e', keep_default_na=False, header=None)

df1.columns=['words']
df2.columns=['words']

df = pd.merge(df1, df2, how='outer',on='words')
print(df)
```