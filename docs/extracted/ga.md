# GA.pdf

- Pages: 19
- Type: slide

## Table of Contents
- Definitions of Genetic Algorithms (p.3)
- Generation Creation (p.6)
- Fitness Function (p.18)

--- PAGE 1 ---
Genetic
Algorithms
Definitionsof
Genetic
Algorithms  Genetic Algorithms
Generation
Creation
FitnessFunction
Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
September 28, 2026
(HCMUT)  GeneticAlgorithms  September28,2026  1 / 19

--- PAGE 2 ---
Table of Contents
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
1 Definitions of Genetic Algorithms
Generation
Creation
FitnessFunction
2 Generation Creation
3 Fitness Function
(HCMUT)  GeneticAlgorithms  September28,2026  2 / 19

--- PAGE 3 ---
Genetic Algorithms
Genetic
Algorithms
Definitionsof
Genetic
Algorithms  Learning as searching.
Generation
Creation  Analogy to biological evolution: the best hypothesis is searched thru several
FitnessFunction  generations of hypotheses.
Next generation hypotheses are produced by mutating and recombining parts of the
best current generation hypotheses.
(Rather than search from general-to-specific or from simple-to-complex hypotheses)
(HCMUT)  GeneticAlgorithms  September28,2026  3 / 19

--- PAGE 4 ---
GA Advantages
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation  Evolution is a successful, robust method for adaptation within biological systems.
FitnessFunction
GAs can search spaces of hypotheses containing complex interacting parts.
GAs are easily parallelized.
(HCMUT)  GeneticAlgorithms  September28,2026  4 / 19

--- PAGE 5 ---
A Prototypical GA
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation  Initialize population: P = randomly generated p hypotheses.
Creation
FitnessFunction  Evaluate fitness: compute Fitness(h), for each h ∈ P.
While maxh∈P Fitness(h) < Fitness threshold do
Create a new generation
Evaluate fitness
(HCMUT)  GeneticAlgorithms  September28,2026  5 / 19

--- PAGE 6 ---
New Generation Creation
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
Selection
FitnessFunction
Crossover
Mutation
(HCMUT)  GeneticAlgorithms  September28,2026  6 / 19

--- PAGE 7 ---
New Generation Creation
Genetic
Algorithms
Definitionsof
Genetic
Algorithms  Selection:
Generation
Creation  Probabilistically select (1 − r) · p hypotheses of P to add to the new generation.
FitnessFunction  The selection probability of a hypothesis:
Fitness(hi)
Pr(hi) =
P  Fitness(h)
h∈P
(HCMUT)  GeneticAlgorithms  September28,2026  7 / 19

--- PAGE 8 ---
New Generation Creation
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation  Crossover:
Creation
FitnessFunction  Probabilistically select (r/2) · p pairs of hypotheses from P according to Pr(h).
For each pair (h1, h2), produce two offspring by applying a Crossover operator.
Add all offspring to the new generation.
(HCMUT)  GeneticAlgorithms  September28,2026  8 / 19

--- PAGE 9 ---
New Generation Creation
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation  Mutation:
FitnessFunction
Choose m percent of the added hypotheses with uniform distribution.
For each, invert one randomly selected bit in its representation.
(HCMUT)  GeneticAlgorithms  September28,2026  9 / 19

--- PAGE 10 ---
Hypothesis Representation
Genetic
Algorithms  A classification rule as a bit string:
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction
(HCMUT)  GeneticAlgorithms  September28,2026  10 / 19

--- PAGE 11 ---
Hypothesis Representation
Genetic  Example:
Algorithms
Definitionsof  IF Wind = Strong THEN PlayTennis = Yes
Genetic
Algorithms
Generation
Creation
Outlook  Wind PlayTennis
FitnessFunction
1 1 1 0  1  1  0
111  01  10
Any value  Strong  Yes
111  01  10
|{z}  |{z}  |{z}
Outlook: any value Wind: Strong PlayTennis: Yes
(HCMUT)  GeneticAlgorithms  September28,2026  11 / 19

--- PAGE 12 ---
Hypothesis Representation
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation  A set of rules as concatenated bit strings:
Creation
FitnessFunction
1111010 1000101
Rule 1  Rule 2
(HCMUT)  GeneticAlgorithms  September28,2026  12 / 19

--- PAGE 13 ---
Crossover Operator
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
Single-point
FitnessFunction
Two-point
Uniform
(HCMUT)  GeneticAlgorithms  September28,2026  13 / 19

--- PAGE 14 ---
Crossover Operator: Single-point
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction
(HCMUT)  GeneticAlgorithms  September28,2026  14 / 19

--- PAGE 15 ---
Crossover Operator: Two-point
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction
(HCMUT)  GeneticAlgorithms  September28,2026  15 / 19

--- PAGE 16 ---
Crossover Operator: Uniform
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction
(HCMUT)  GeneticAlgorithms  September28,2026  16 / 19

--- PAGE 17 ---
Crossover Operator: Variable-length bit strings
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction
(HCMUT)  GeneticAlgorithms  September28,2026  17 / 19

--- PAGE 18 ---
Fitness Function
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation  Example:
Creation
Fitness(h) = (correct(h))2
FitnessFunction
correct(h) = percent of all training examples correctly classified by hypothesis h.
(HCMUT)  GeneticAlgorithms  September28,2026  18 / 19

--- PAGE 19 ---
Where is GA inductive bias? Exercises
Genetic
Algorithms
Definitionsof
Genetic
Algorithms
Generation
Creation
FitnessFunction  Exercises
In Mitchell’s ML (Chapter 9): 9.1, 9.2
(HCMUT)  GeneticAlgorithms  September28,2026  19 / 19

