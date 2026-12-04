# Chapter 4 - Genetic Algorithms.pdf

- Pages: 22
- Type: slide

## Table of Contents
- Introduction (p.3)
- Genetic Algorithm (p.6)

--- PAGE 1 ---
Machine Learning
Genetic Algorithm
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Introduction
2. Genetic Algorithm
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 19

--- PAGE 3 ---
Introduction

--- PAGE 4 ---
Motivation
• Evolution is known to be a successful, robust method of nature
• How do we search the space of hypotheses containing complex interacting parts, where
the impact of each part on overall hypothesis is hard to model.
• Computer programs are evolved to certain ﬁtness criteria.
• Evolutionary computation = Genetic algorithms + genetic programming
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 19

--- PAGE 5 ---
Genetic Algorithm
• Learning as searching
• Analogy to biological evolution
• The best hypothesis is searched through several generations of hypotheses.
• Next generation hypotheses are produced by mutating and recombining parts of the best
current generation hypotheses
• It is not recommended to search from general-to-speciﬁc or from simple-to-complex
hypotheses.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  3 / 19

--- PAGE 6 ---
Genetic Algorithm

--- PAGE 7 ---
GA Overview
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  4 / 19

--- PAGE 8 ---
A Prototypical GA
• Initialize population: P = randomly generated p hypotheses.
• Evaluate ﬁtness: compute Fitness(h), for each h ∈ P
• While maxh∈P Fitness(h) < Fitnessthreshold do:
• Create new generation
• Evaluate ﬁtness
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 19

--- PAGE 9 ---
New Generation Creation
• Selection
• Crossover
• Mutation
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  6 / 19

--- PAGE 10 ---
New Generation Creation
• Selection:
Probabilistically select (1 − r)p hypotheses of P to add to the new generation.
The selection probability of a hypothesis
Fitness(hi)
Pr(hi) =
P  Fitness(h)
h∈P
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  7 / 19

--- PAGE 11 ---
New Generation Creation
• Crossover:
• Probabilistically select (r/2)p pairs of hypotheses from P according to Pr(h)
• For each pair (h1, h2), produce two oﬀsprings by applying a Crossover operator.
• Add all oﬀspring to the new generation.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 19

--- PAGE 12 ---
New Generation Creation
• Mutation:
• Choose m percent of the added hypotheses with uniform distribution.
• For each, invert one randomly selected bit in its representation.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  9 / 19

--- PAGE 13 ---
Hypotheses Representation
• A classiﬁcation rule as a bit string:
If expr(A1) ∧ ... ∧ expr(Ai ∧ ... ∧ expr(An) Then C = c
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 19

--- PAGE 14 ---
Hypothesis Representation
• Example:
If Wind = Strong Then PlayTennis = Y es
⇓
1 1 1 1 0 1 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  11 / 19

--- PAGE 15 ---
Hypothesis Representation
• A set of rules as concatenated bit strings:
1 1 1 1 0 1 0 1 0 0 0 1 0 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  12 / 19

--- PAGE 16 ---
Crossover Operator
• Single-point
• Two-point
• Uniform
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  13 / 19

--- PAGE 17 ---
Crossover Operator
• Single-point
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  14 / 19

--- PAGE 18 ---
Crossover Operator
• Two-point
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 19

--- PAGE 19 ---
Crossover Operator
• Uniform
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  16 / 19

--- PAGE 20 ---
Crossover Operator
• Variable-length bit strings
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 19

--- PAGE 21 ---
Fitness Function
• Example:
Fitness(h) = (correct(h))2
correct(h) = percent of all training examples correctly classiﬁed by hypothesis h
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  18 / 19

--- PAGE 22 ---
Inductive bias?
• What is inductive bias?
• Where is inductive bias in GA?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  19 / 19

