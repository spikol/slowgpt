---
title: PPDS B2
description: Lab Session - Transcription
paginate: true
marp: true

---

<!-- _color: white -->
# Lab Session
![bg cover](../images/rabbit.png)

---
#  Task: translating DNA sequence to mRNA sequence

- The process by which DNA is translated into mRNA is called transcription

  - DNA can be seen as a string sequence where each letter is A, C, G or T

  - mRNA can be seen as a string sequence where each letter is U, G, C, A
  - The translation rule is:
    - A -> U
    - C -> G
    - G -> C
    - T -> A
  - e.g. TCGTTCAGT -> AGCAAGUCA
- **Please implement this process as a Python function**

---
#  Task: translating DNA sequence to mRNA sequence

- Define a function `transcription(input_sequence)` that takes the input DNA sequence as argument and returns the translated mRNA sequence

- Call `transcription` in the main code, print the input and output to verify correctness

- Hint: you may **loop over input sequence** or directly utilize **string methods**
---

# Solution - for loop

```python
def transcription(input_sequence):
  '''DNA to mRNA translation'''
  output_sequence = ''
  for s in input_sequence:
    if s == 'A':
      l = 'U'
    elif s == 'T':
      l = 'A'
    elif s == 'G':
      l = 'C'
    elif s == 'C':
      l = 'G'
    output_sequence = output_sequence + l
  return output_sequence

input_seq = 'TCGTTCAGT'
print(transcription(input_seq))
```
---

# Solution - string methods

```python
def transcription(input_sequence):
  '''DNA to mRNA translation'''
  # A -> U 
  output_sequence = input_sequence.replace('A','U')
  # T -> A
  output_sequence = output_sequence.replace('T','A')
  # C -> G; G -> C
  # A very nice trick
  output_sequence = output_sequence.replace('C','X')
  output_sequence = output_sequence.replace('G','C')
  output_sequence = output_sequence.replace('X','G')

  return output_sequence

input_seq = 'TCGTTCAGT'
print(transcription(input_seq))
```