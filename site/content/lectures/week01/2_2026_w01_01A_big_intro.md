---
title: PPDS B2 W1 M
description: Intro and Information PPDS (2026 short live version; admin and background are on the admin page)
paginate: true
marp: true

---
<!-- _color: yellow -->
# Python programmering til datavidenskab<!--fit-->
## 2026 Block 2
![bg cover](../../images/moebius/rain.png)


---

# Welcome to Python Programming for Data Science
### Daniel Spikol & Karl-Emil Bilstrup
ds@di.ku.dk & keb@di.ku.dk

Guest teacher **Fabian Gieseke** (DIKU & University of Münster)
Instructors: **Qianqian** Fang, **Thomas** Krüger Andersen, & **Siri** Sant

<!--add emails --->

![height:50](../../images/ku_logo_small.png)

---
# Quick Introductions
1. The teaching team
2. You peers around you, talk to someone you don't know!

---

# Reach us on DISCORD

## https://discord.gg/PAWTZ67wa


---

# Today's Plan

| Time | What |
| ---- | ---- |
| 13:00 | Welcome and how the course works |
| 13:15 | What is programming? What is Python? |
| 13:35 | *Break* |
| 13:45 | Let's code: VS Code, variables, errors, types, strings |
| 14:40 | *Break* |
| 14:50 | Worksheet with the TAs |

<!--
TIMING (about 155 min net, plus two breaks):
13:00-13:15 admin (15 min). Details are NOT presented: they are on the admin page, 2_2026_w01_admin.md / Absalon.
13:15-13:35 what is programming (20 min). Background reading about formal languages etc. is also on the admin page.
-->

---

# What this course is about

- **Computational thinking** using Python: break problems down, write precise steps, test and fix them
- **Core programming:** data types, control structures, loops, functions, modules
- **Data science in practice:** NumPy, Pandas, Matplotlib and a first taste of machine learning
- **Craft:** programming is learned by doing, a little every week

---
# Intended Learning Outcomes

1. You will gain an **understanding** of **core programming** concepts, such as data types, control structures, loops, and functions.

2. You will develop the ability to solve **small to medium-sized programming tasks** in Python using well-structured programs and debugging techniques.

3. You will acquire competencies in **computational thinking** and be able to apply your programming knowledge and skills to solve programming tasks related to data science.

---
# Course Structure 2026-27 🎄

<style scoped>
table {
  font-size: 17px;
}
</style>

| Week  Agenda                                          | Mondays   | Wednesdays | Wednesday Workshops | Assignments | Assignment Due Date |
| ----------------------------------------------------- | --------- | ---------- | ------------------- | ----------- | ------------------- |
| Week 1:  Python Basics – Variables, Strings & Numbers | 16-Nov-26 | 18-Nov     | Install Python      | Hand-in 1   | 23-Nov-26           |
| Week 2:  AI Tools, Functions, Lists & Loops           | 23-Nov    | 25-Nov     |                     | Hand-in 2   | 30-Nov              |
| Week 3:  Notebooks, Tuples, Dictionaries & CSV Files  | 30-Nov    | 2-Dec      | RegX                | Hand-in 3   | 7-Dec               |
| Week 4:  NumPy Basics & First Plots                   | 7-Dec     | 9-Dec      | Unix Pipes          | Hand-in 4   | 14-Dec              |
| Week 5:  Matplotlib & Intro to Pandas                 | 14-Dec    | 16-Dec     | OOP                 | Hand-in 5   | 4-Jan-27            |
|                                                       |           |            |                     |             |                     |
| Week 6: Data  Hackathon            | 4-Jan-27  | 6-Jan      | Hackathon           | Hand-in 6   | 11-Jan-27           |
| Week 7:  Intro to Machine Learning                    | 11-Jan    | 13-Jan     |                     | Hand-in 7   | 18-Jan              |
| Week 8:  Data Science Projects & Review               | 18-Jan    | 20-Jan     |                     | Mock Exams  |                     |
| EXAM                                                  |           | 27-Jan     |                     |             |                     |

---

<style scoped>
p, li {
  font-size: 21px;
}
</style>
# Weekly Assignments (Hand-Ins)👋

![bg right 75%](../../images/assignment_example.png)

- **Handed out** every Monday at 18:00 from week 47
- **Handed in** the Monday after, 18:00
- **Graded** by the Monday after that, 18:00*

### How do I pass?

- Your submission must pass the tests (greater than 80%)
- **You need 50% by the deadline each week!**
- You have until the end of day Jan 18, 2027 to submit all your assignments to qualify for the exam*

---

# Exam

![bg right 80%](../../images/itx_exam.png)
- **ITX**, 2 hours
- Support material: paper and uploaded PDF **only**
- 20-25 multiple choice questions

### It is a NO AI exam

---
# Expectations

**Programming is a craft.** You need to plan to work every week and practise regularly. Reading about code is not the same as writing it.

- Do the worksheets, even when they feel slow
- Make mistakes, read the error messages, ask questions
- Bring your laptop to every session

---
# Survey

![bg left](../../images/jelly_1.png)
- Please take 5 or so minutes to answer
- [Click here](https://www.survey-xact.dk/LinkCollector?key=59SAFAR8SP9K) or see Absalon

---
![bg 60%](../../images/QR-1000.gif)

---
# Everything else is on the admin info page
![bg right 95%](../../images/ppds_aba.png)
- Install checklist and course hours
- Materials (books) and what changed since last year
- Background reading: formal languages, poetry, prose & code
- Absalon: a module per week, slides, if we have any prerecorded lectures, CodeGrade

---
<!-- _color: yellow -->
# Questions? Now is the time to ask
![bg cover](../../images/moebius/monkey_tank.png)

---

<!-- _color: white -->
# What is Programming?
![bg](../../images/jelly_3.png)

<!--
TIMING: 13:15-13:35 (20 min) for everything until "Let's get coding".
-->

---

# The Way of the Program

- **Understand** and **formulate** the problem
- **Think creatively** about solutions
- **Express a solution** clearly and accurately

### The basic ingredients

- **Input:** keyboard, file, network, other device
- **Output:** screen, file, network
- **Math:** addition, multiplication and so on
- **Conditional execution:** run different code depending on a condition
- **Repetition:** do something again, usually with some variation

---
<style scoped>
li {
font-size: 18px;
}
</style>

# Programs are Written in a Formal Language

**Programming languages are formal languages designed to express computations.**

- Natural languages (Danish, English) are ambiguous and full of idioms. We cope with context.
- Formal languages have **strict syntax** and exactly **one meaning**.
- A missing quote or bracket is a **SyntaxError**. Python reads your code *literally*.

*Background reading: syntax, ambiguity, poetry vs prose vs code (admin page).*

![bg right](../../images/formal_fox.png)

---

# What is Python?

- **Readable:** simple syntax that reads close to plain English
- **Versatile:** web, data analysis, AI, scientific computing, and more
- **Large community:** documentation, tutorials, forums

**How it runs:** your code is translated into an intermediate form, which Python's interpreter then runs statement by statement.

![bg right](../../images/elements.png)

---

<!--
Assembly vs Java vs Python comparison lives on the admin page (background reading).
-->
# Where Are My Files? (File Paths)

You will save, open and run files all course. Files have specific locations.

- **Absolute path:** starts at the root of the file system (`/` on Mac, `C:\` on Windows) and gives the complete address, wherever you are
- **Relative path:** starts from the *current working directory*, so it changes depending on where the program runs

**Windows: keep course files out of OneDrive. Mac: keep them out of iCloud-synced folders.**

---

# Absolute File Path
![](../../images/absolute.png)

---

# Relative File Path
![bg left 90%](../../images/relative.png)

---

# Ten Ideas in Programming
## A Minimal Introduction

Based on work by Morten Misfeldt, Morten Aagaard Schultz & Karl Emil Kjær Bistrup
Adapted by Daniel Spikol

---
<style scoped>
table {
  font-size: 24px;
}
</style>
# The Ten Ideas, and When We Meet Them

| Idea | What it is | When |
| --- | --- | --- |
| **1. Data** | numbers, text, images, readings | **today** |
| **2. Variables** | named containers for data | **today** |
| **3. Functions** | actions: `print()`, `input()`, `len()` | **today** (calling); week 2 (writing your own) |
| **4. Sequential processes** | steps run one after another | **today** |
| **5. Conditionals** | if / else decisions | week 2 |
| **6. Loops** | repeating work | week 2 |
| **7. Data structures** | lists, dictionaries, tables | weeks 2-3 and onwards |
| **8-10. Models, abstraction, functional thinking** | represent a problem, hide detail, organise code | later weeks |

---
# Ideas 1-4 in Four Lines

```python
my_var = 42                              # data + variable
name = input("What is your name? ")      # function: a prompt in, text out
print("Hello, " + name)                  # function: text in, shown on screen
print(len(name))                         # function: text in, its length out
```

The computer runs the lines **one after another, top to bottom**.

**Five key practices:** specify before you code (pseudocode) · test and debug · organise your thinking · comment your code · collaborate

> Everyone makes mistakes. Making mistakes and fixing them is a normal and important part of programming.

---
![bg](../../images/bugs-2.png)
<!-- _color: yellow -->
# Break, then Let's get coding!

