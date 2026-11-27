---
title: PPDS B2
description: Data Science Story
paginate: true
marp: true

math: mathjax
---
# Data Science Story 
![bg right](../images/spider_01.png)

---

![bg 95% right](../images/data_science_process.png)

# Data Science Process Life Cycle

**Data Collection**
- Gather data that can help the analysis and manipulation
    
**Cleaning**
- Clean the raw data and convert it into the desired form format 

**Exploratory Data Analaysis (EDA)**
- Analyze the data, identify the relevant factors, suggests directions towards modeling


---

![bg 95% right](../images/data_science_process.png)

# Data Science Process Life Cycle

**Model Building**
- Choose the right type of model, and train the model with the data

**Model Deployment**
- Deploy the model to the real-world data and evaluate its performance

---

# Data Science Story (I)

## Data Collection and Cleaning

![bg 95% right](../images/data_science_process_1.png)
---


---
# Life Expectancy Prediction

**Task:** Predicting the life expectancy based on different factors, including immunization factors, mortality factors, economic factors, social factors and other health related factors.

**Implications:** Identifying the factors contributing to lower value of life expectancy for a country, suggesting a country which area should be given importance in order to efficiently improve the life expectancy.

**Dataset:** Life Expectancy Dataset (WHO)
- 193 countries, 2000 - 2015
- 20 predicting variables of 4 categories: immunization factors, mortality factors, economic factors, social factors

---

# Let's switch to the python notebook

---

# Data Science Story (II)

**Data Cleaning and Exploratory Data Analysis (EDA)** 

![bg 95% right](../images/data_science_process_2.png)

---


# Data Science Story (III)

![bg 95% right](../images/data_science_process_3.png)

**Building Model and Model Deployment** 

---
# Building Model and Model Deployment

---
# Linear Regression
Linear regression is a fundamental statistical and machine learning technique, and it can be explained concisely as follows:

1. **Modeling Relationships**: Linear regression is used to model the relationship between a dependent variable and one or more independent variables. It assumes that this relationship is linear, i.e., a change in the independent variable(s) will result in a proportional change in the dependent variable.

2. **Prediction and Analysis**: It's primarily used for prediction and forecasting, where future values of the dependent variable are estimated. Linear regression is also used for understanding the strength and direction of the relationship between variables, which helps in identifying key trends and making informed decisions.
---
# The math behind it: Equation and Parameters


- **Simple Formula**: Think of linear regression like a recipe. The outcome we want (like a cake) is represented by $h(x)$. This outcome depends on a mix of ingredients, which are your data points or variables ($x_1, x_2, ..., x_n$). 

- **Ingredients (Data Points)**: Each of these variables ($x_1, x_2, ..., x_n$) can be something like the amount of flour, sugar, or eggs in the recipe. They are the different pieces of information you use to predict or understand your outcome.

- **Weights or Parameters**: The symbols $\theta_0, \theta_1, ..., \theta_n$ are like the specific amounts of each ingredient you need. $\theta_0$ is a special one—it's like the base amount you start with before adding anything else. The others ($\theta_1, \theta_2, ..., \theta_n$) tell you how much each variable (ingredient) changes the outcome. If $\theta_1$ is large, it means that a little bit of $x_1$ (say, flour) will have a big impact on your outcome (the cake).

---

# Let's switch to the python notebook
