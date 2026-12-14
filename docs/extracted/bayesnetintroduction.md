# BayesNetIntroduction.pdf

- Pages: 37
- Type: slide

## Table of Contents
- What is a Bayesian Network? (p.3)
- Why use Bayesian Networks? (p.17)
- Common Types of Inference in Bayesian Networks (p.21)
- Factors (p.27)

--- PAGE 1 ---
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?  Introduction to Bayesian Networks
WhyuseBayesian
Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors  Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  BayesianNetworkIntroduction  August10,2026  1 / 37

--- PAGE 2 ---
Content
Bayesian
Network
Introduction
Whatisa  1 What is a Bayesian Network?
Bayesian
Network?
WhyuseBayesian
Networks?
2 Why use Bayesian Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors  3 Common Types of Inference in Bayesian Networks
4 Factors
(HCMUT)  BayesianNetworkIntroduction  August10,2026  2 / 37

--- PAGE 3 ---
What is a Bayesian Network?
Syntax
Bayesian
Network
Introduction
A Bayesian Network is a Directed Acyclic Graph (DAG) annotated with local probability
Whatisa  models at each node of the graph; where:
Bayesian
Network?  Node: Random variable;
WhyuseBayesian  Edge X → Y : Describes the direct influence of variable X on variable Y ;
Networks?
CommonTypes  The probability of Y depends on the value assigned to X.
ofInferencein
Bayesian  DAG: Directed Acyclic Graph
Networks
Factors  Local probability model: Local probability distribution model
X  Y
Cause (Covid-19) → Effect/Consequence (Shortness of Breath)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  3 / 37

--- PAGE 4 ---
What is a Bayesian Network?
Syntax
Bayesian
Network  Intelligence
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?  Grade
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Intelligence: {Low, High}
Job
Grade: {Low, High}
Job: {-, +}
(-): Not aligned with major, poor prospects
(+): Aligned with major, promising prospects
(Ignoring other factors in the network for now)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  4 / 37

--- PAGE 5 ---
What is a Bayesian Network?
Syntax
Bayesian  Conditional Probability Table (CPD)
Network
Introduction
I  P(I)
Whatisa  Intelligence (I)  Low  0.6 (Σ = 1)
Bayesian  High  0.4
Network?
WhyuseBayesian
Networks?  I  S  P(S|I)
CommonTypes  Low  Low  0.99
ofInferencein
Bayesian  Grade (S)  Low  High  0.01  (Σ = 1)
Networks  High  Low  0.3
Factors
High High  0.7
S  J  P(J|S)
Job (J)  Low  -  0.7
Low  +  0.3  (Σ = 1 )
High  -  0.4
High +  0.6
(HCMUT)  BayesianNetworkIntroduction  August10,2026  5 / 37

--- PAGE 6 ---
What is a Bayesian Network?
Syntax
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Table 1.1: Meaning of variables and value domains
No. Var  Meaning  ValueSet
1  D  Isthecoursedifficult?  {easy,hard}
2  I  Student’sintelligencelevel?  {high,low}
3  S  HighSATscore?  {high,low}
4  G  Coursegrade?  {A,B,C}
5  L  Evaluationlevelofrecommendationletter? {strong,weak}
(HCMUT)  BayesianNetworkIntroduction  August10,2026  6 / 37

--- PAGE 7 ---
What is a Bayesian Network?
Syntax
Bayesian  DAG annotated with Conditional Probability Distributions
Network
Introduction  P(D)  P(I)
easy hard  low high
Whatisa
Bayesian  0.6  0.4  0.7  0.3
Network?
WhyuseBayesian  I  D  P(G|I, D)
Networks?
CommonTypes  I  P(S|I)  A  B  C
ofInferencein  low  high  low  easy  0.3  0.4  0.3
Bayesian
Networks  low  0.95 0.05  low  hard 0.05 0.25  0.7
Factors  high  0.2  0.8  high  easy  0.9  0.08 0.02
high hard  0.5  0.3  0.2
G  P(L|G)
weak strong
A  0.1  0.9
B  0.4  0.6
C  0.99  0.01
(HCMUT)  BayesianNetworkIntroduction  August10,2026  7 / 37

--- PAGE 8 ---
What is a Bayesian Network?
Syntax
Bayesian
Network
Introduction  Conditional Probability Distribution Table (CPD):
Purpose: Describes the probability of occurrence of a variable according to each
Whatisa  combination of values upon which it directly depends.
Bayesian
Network?
Example: P(G | I = Low, D = Easy) = [0.3, 0.4, 0.3]
WhyuseBayesian
Networks?  Given that I = Low and D = Easy, the probabilities for a student to achieve grades A,
CommonTypes  B, and C are 30%, 40%, and 30% respectively.
ofInferencein
Bayesian  Example: P(L | G = A) = [0.1, 0.9]
Networks
Factors  For students receiving grade A, 90% of professors highly recommend them in the letter,
and only 10% rate them low.
Note:
The sum of probabilities of a variable for each value combination of its parent nodes
equals 1.
The total sum of all probabilities in the entire table does not necessarily equal 1.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  8 / 37

--- PAGE 9 ---
What is a Bayesian Network?
Syntax
Bayesian
Network
Introduction  Smoking  Polluted Environment
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?
Lung Cancer
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Shortness of Breath  Cough
Chest Pain
Exercise: Build reasonable CPD tables based on realistic intuition.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  9 / 37

--- PAGE 10 ---
What is a Bayesian Network?
Syntax
Bayesian  Major Expertise  Soft Skills  Foreign Language
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian  Job  Responsibility
Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Salary
Expertise → Job: Technical skills directly affect whether one gets a good job (large or small
company).
Soft skills and foreign language proficiency similarly impact job outcomes.
Conversely, job quality depends on these three primary factors.
Exercise: Construct appropriate CPD tables for this network.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  10 / 37

--- PAGE 11 ---
What is a Bayesian Network?
Semantics
Bayesian
Network
Introduction
Whatisa  Notations:
Bayesian
Network?  B: Bayesian network
WhyuseBayesian  X: Set of variables in network B
Networks?
CommonTypes  Val(X): Set of possible values of variable X
ofInferencein
Bayesian
Networks  |Val(X)|: Size of the value set
Factors  Pa(X ): Set of parent nodes of variable X
i  i
NonDescendants(Xi): Set of nodes that are not descendants of Xi along any directed
path
(HCMUT)  BayesianNetworkIntroduction  August10,2026  11 / 37

--- PAGE 12 ---
What is a Bayesian Network?
Semantics
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Figure: A Bayesian network representing factors related to a student.
Variable Parents Pa(Xi) NonDescendants(Xi)
D  ∅  I, S
I  ∅  D
Given X = {D, I, G, S, L}:
G  I, D  D, I, S
S  I  D, I, G, L
L  G  D, I, G, S
(HCMUT)  BayesianNetworkIntroduction  August10,2026  12 / 37

--- PAGE 13 ---
What is a Bayesian Network?
Semantics
Bayesian
Network
Introduction
Let G be a Bayesian network over a set of variables X.
Whatisa  The following two-way relationship holds:
Bayesian
Network?  G represents a joint probability distribution P(X , X , . . . , X ) of the form:
1 2  n
WhyuseBayesian
Networks?  n
CommonTypes  P(X , X , . . . , X ) = YP(X | Pa(X ))
ofInferencein  1 2  n  i  i
Bayesian
Networks  i=1
Factors
For each variable Xi:
Xi ⊥ NonDescendants(Xi) | Pa(Xi)
Exercise: Prove the equivalence of the relationship above.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  13 / 37

--- PAGE 14 ---
What is a Bayesian Network?
Semantics
Bayesian
Network
Introduction
Let G be a Bayesian network over a set of variables X.
Whatisa
Bayesian  Therefore:
Network?
WhyuseBayesian  1 A Bayesian network can represent a joint probability distribution.
Networks?
CommonTypes  2 A Bayesian network encodes a set of conditional independence assertions.
ofInferencein
Bayesian
Networks  n
Factors  P(X , X , . . . , X ) = YP(X | Pa(X ))
1 2  n  i  i
i=1
For each variable Xi : Xi ⊥ NonDescendants(Xi) | Pa(Xi)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  14 / 37

--- PAGE 15 ---
What is a Bayesian Network?
Semantics: Example
Bayesian
Network
Introduction
Whatisa  For each variable Xi: (Xi ⊥ NonDescendants(Xi) | Pa(Xi))
Bayesian
Network?
P(Xi | Pa(Xi), NonDescendants(Xi)) = P(Xi | Pa(Xi))
WhyuseBayesian
Networks?
CommonTypes  Var  Parents NonDescendants  Conditional Independence
ofInferencein
Bayesian  D  ∅  I, S  P(D | I, S) = P(D)
Networks
Factors  I  ∅  D  P(I | D) = P(I)
G  I, D  S  P(G | D, I, S) = P(G | I, D)
S  I  D, G, L  P(S | D, I, G, L) = P(S | I)
L  G  D, I, S  P(L | D, I, G, S) = P(L | G)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  15 / 37

--- PAGE 16 ---
What is a Bayesian Network?
Semantics: Example
Bayesian
Network
Introduction  Network Joint Distribution:
Whatisa  P(I, S, J) = P(I)P(S | I)P(J | S)
Bayesian
Network?
WhyuseBayesian
Networks?  Probability that a student is intelligent, has a high GPA, and secures a promising job:
CommonTypes
ofInferencein  P(I = High, S = High, J = +) = 0.4 × 0.7 × 0.6 = 0.168 = 16.8%
Bayesian
Networks
Factors  Probability that a student is intelligent, has a low GPA, and secures an unpromising
job:
P(I = High, S = Low, J = −) = 0.4 × 0.3 × 0.7 = 0.084 = 8.4%
P(I = High, S = High, J = +) > P(I = High, S = Low, J = −): Does this result make
intuitive sense?
(HCMUT)  BayesianNetworkIntroduction  August10,2026  16 / 37

--- PAGE 17 ---
Why Use Bayesian Networks?
Bayesian  Bayesian networks represent causal relationships in an intuitive manner.
Network
Introduction
Expertise  Soft Skills  Language
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?  Job  Responsibility
CommonTypes
ofInferencein
Bayesian
Networks
Factors
Salary
Why do universities strive for learning outcomes like:
Strong technical/domain knowledge,
Good communication and language skills?
⇒ To help students secure good employment upon graduation.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  17 / 37

--- PAGE 18 ---
Why Use Bayesian Networks?
Bayesian
Network
Introduction
Bayesian networks represent joint probability distributions with significantly lower
Whatisa  memory cost compared to direct joint representation.
Bayesian
Network?
WhyuseBayesian  {  }
Networks?  Variables D, I, G, S, L :
CommonTypes  |Val(D)| = 2; |Val(I)| = 2; |Val(G)| = 3; |Val(S)| = 2; |Val(L)| = 2
ofInferencein
Bayesian
Networks
Factors  Bayesian Network Representation:
Number of parameters = 1 + 1 + 8 + 2 + 3 = 15
Direct Joint Representation:
Number of parameters = 2 × 2 × 3 × 2 × 2 − 1 = 47 ≫ 15
(HCMUT)  BayesianNetworkIntroduction  August10,2026  18 / 37

--- PAGE 19 ---
Why Use Bayesian Networks?
Bayesian
Network
Introduction  Adding or removing variables or edges only has local impact on the graph ⇒ Bayesian
networks are much easier to maintain than direct full joint distributions.
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?
CommonTypes
ofInferencein
Bayesian
Networks
Factors
(HCMUT)  BayesianNetworkIntroduction  August10,2026  19 / 37

--- PAGE 20 ---
Why Use Bayesian Networks?
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian
Networks?
Efficient (fast) inference algorithms exist for Bayesian networks — see slides on
CommonTypes
ofInferencein  inference algorithms.
Bayesian
Networks
Factors
(HCMUT)  BayesianNetworkIntroduction  August10,2026  20 / 37

--- PAGE 21 ---
Common Types of Inference
Bayesian
Network
Introduction
Whatisa  Inference without Evidence
Bayesian
Network?  Uses only the structure and parameters of the Bayesian network.
WhyuseBayesian  Examples:
Networks?
CommonTypes  Predict overall SAT score distribution: P(S)
ofInferencein
Bayesian  Predict recommendation letter content: P(L)
Networks  Predict grade distribution: P(G)
Factors
General Form: P(Y )
where Y is the set of target query variables.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  21 / 37

--- PAGE 22 ---
Common Types of Inference
Bayesian
Network
Introduction  Inference with Evidence
Uses:
Whatisa
Bayesian  Information from the Bayesian network
Network?
WhyuseBayesian  Observed evidence (additional information): e.g., external test shows high intelligence,
Networks?  extra recommendation submitted, transcripts provided, etc.
CommonTypes  Examples:
ofInferencein
Bayesian
Networks  When a student has a high SAT score and high grade, what is the probability they are
Factors  intelligent? P(I | G, S)
In a hard course, what is the probability of getting a strong recommendation letter?
P(L = strong | D = hard)
General Form: P(Y | E = e)
Y : query variables, E: evidence variables, e: observed values.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  22 / 37

--- PAGE 23 ---
Common Types of Inference
Bayesian
Network
Introduction
Whatisa
Bayesian  Causal Reasoning / Prediction
Network?
WhyuseBayesian  Given causes, calculate the probability of effects/outcomes.
Networks?
Example:
CommonTypes
ofInferencein  Given that a student is known to be highly intelligent, how likely are they to receive a
Bayesian
Networks  strong recommendation letter from a professor?
Factors
arg maxP(L | I = high)
L
(HCMUT)  BayesianNetworkIntroduction  August10,2026  23 / 37

--- PAGE 24 ---
Common Types of Inference
Bayesian
Network
Introduction
Whatisa
Bayesian  Explanatory / Diagnostic Reasoning
Network?
WhyuseBayesian  Given effects/symptoms, infer the underlying cause.
Networks?
Example:
CommonTypes
ofInferencein  An employer receives a highly favorable professor recommendation letter for an
Bayesian
Networks  applicant. What is the probability that the student is intelligent?
Factors
arg maxP(I | L = strong)
I
(HCMUT)  BayesianNetworkIntroduction  August10,2026  24 / 37

--- PAGE 25 ---
Common Types of Inference
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?  Explanatory / Diagnostic Reasoning
WhyuseBayesian
Networks?  A patient exhibits ”shortness of breath” and ”chest pain”. What is the probability
CommonTypes  that this person has lung cancer?
ofInferencein
Bayesian
Networks
P(Lung Cancer = + | Breath = +, Chest Pain = +)
Factors
(HCMUT)  BayesianNetworkIntroduction  August10,2026  25 / 37

--- PAGE 26 ---
Common Types of Inference
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?  Intercausal Reasoning
WhyuseBayesian  Given certain causes and effects, infer other potential causes (explaining away).
Networks?
CommonTypes  Example:
ofInferencein
Bayesian  How is a student’s intelligence estimated when they receive grade C in a difficult course?
Networks
Factors  P(I | G = C, D = hard)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  26 / 37

--- PAGE 27 ---
Factors
Definition
Bayesian
Network
Introduction
Whatisa
Bayesian  A Factor ϕ(X) is defined as a mapping: X 7→ R+
Network?
WhyuseBayesian  ϕ(X) takes a set of variables X and returns a non-negative real number.
Networks?
CommonTypes  X: called the scope of ϕ, denoted as scope[ϕ].
ofInferencein
Bayesian  Note: A factor is a general concept that represents both joint probability distributions
Networks
Factors  and conditional probability distributions. Therefore, the sum of values in a factor does
not necessarily equal 1.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  27 / 37

--- PAGE 28 ---
Factors
Examples
Bayesian
Network
Introduction
A  B  P(A, B)  A  B  P(B|A)
Whatisa  + +  0.1  + +  1/4  A  P(A)
Bayesian  P(A, B) +  -  0.3  P(B | A) +  -  3/4  P(A) +  0.4
Network?
WhyuseBayesian  -  +  0.2  -  +  1/3  -  0.6
Networks?  -  -  0.4  -  -  2/3
CommonTypes
ofInferencein
Bayesian  Each table above represents a factor:
Networks
Factors  ϕ1(A, B) = P(A, B)
ϕ2(A) = P(A)
ϕ3(A, B) = P(B | A)
Since P(A, B) = P(A)P(B | A) ⇒ ϕ1(A, B) = ϕ2(A) · ϕ3(A, B)
(HCMUT)  BayesianNetworkIntroduction  August10,2026  28 / 37

--- PAGE 29 ---
Factors
Multiplication
Bayesian
Network
Introduction
Factor product operation:
Whatisa
Bayesian
Network?  ψ(X, Y , Z) = ϕ1(X, Y ) · ϕ2(Y , Z)
WhyuseBayesian
Networks?
Defined by mapping entries:
CommonTypes
ofInferencein  (xi, yj, zk) ← p
Bayesian
Networks
Factors  where (xi, yj, zk) is a combination of variables X, Y , Z.
(xi, yj) ← p1 from ϕ1
(yj, zk) ← p2 from ϕ2
p = p1 × p2
(HCMUT)  BayesianNetworkIntroduction  August10,2026  29 / 37

--- PAGE 30 ---
Factors
Multiplication Example
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
ϕ1(A, B) = ϕ2(A) · ϕ4(A, B)
WhyuseBayesian
Networks?
CommonTypes  ϕ4(A, B)  ϕ1(A, B)
ofInferencein
Bayesian  ϕ2(A)  + + 1/4  + + 0.1
Networks  + 0.4 × +  -  3/4  +  -  0.3
=
Factors
-  0.6  -  + 1/3  -  + 0.2
-  -  2/3  -  -  0.4
(HCMUT)  BayesianNetworkIntroduction  August10,2026  30 / 37

--- PAGE 31 ---
Factors
Multiplication Example
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian  A Bayesian Network over variable set X represents the joint distribution as factor
Networks?  multiplication:
CommonTypes  n
ofInferencein  Y
Bayesian  P(X) =  ϕi(Xi | Pa(Xi))
Networks
Factors  i=1
(HCMUT)  BayesianNetworkIntroduction  August10,2026  31 / 37

--- PAGE 32 ---
Factors
Variable Elimination
Bayesian
Network
Introduction
Eliminating variable Y from factor ϕ is denoted as: P ϕ
Y
Whatisa
Bayesian  ψ(X , X , . . . , X ) = Xϕ(X , X , . . . , X , Y )
Network?  1 2  k  1 2  k
WhyuseBayesian  Y
Networks?
CommonTypes  For each combination (x1,l, x2,m, . . . , xk,n):
ofInferencein
Bayesian  (x , x  , . . . , x , y ) ← p in ϕ
Networks  1,l 2,m  k,n 1  1
Factors  (x , x  , . . . , x , y ) ← p in ϕ
1,l 2,m  k,n 2  2
. . .
(x1,l, x2,m, . . . , xk,n, yd) ← pd in ϕ
p = p1 + p2 + · · · + pd
(HCMUT)  BayesianNetworkIntroduction  August10,2026  32 / 37

--- PAGE 33 ---
Factors
Variable Elimination Example
Bayesian
Network
Introduction
Whatisa
Bayesian  A  B  ϕ
Network?  1
WhyuseBayesian  + + 0.1  A  ϕ5
Networks?  ϕ (A, B) +  -  0.3  P ϕ  ϕ (A) + 0.1 + 0.3 = 0.4
1  −−−−→B 1  5
CommonTypes  -  + 0.2  -  0.2 + 0.4 = 0.6
ofInferencein
Bayesian
Networks  -  -  0.4
Factors
Equivalent to marginalization: P(A) = P P(A, B)
B
(HCMUT)  BayesianNetworkIntroduction  August10,2026  33 / 37

--- PAGE 34 ---
Factors
Variable Elimination Example
Bayesian
Network
Introduction
Whatisa  X
Bayesian  ψ(A, B) =  ϕ(A, B, C)
Network?
WhyuseBayesian  C
Networks?
CommonTypes  A  B  C  ϕ(A, B, C)
ofInferencein
Bayesian  + + c1  0.01
Networks  + + c  0.02  A  B  ψ(A, B)
Factors  2
+ + c3  0.03  ⇒ + + 0.01 + 0.02 + 0.03 = 0.06
+  -  c1  0.04  +  -  0.04 + 0.35 + 0.25 = 0.64
+  -  c2  0.35
+  -  c3  0.25
(HCMUT)  BayesianNetworkIntroduction  August10,2026  34 / 37

--- PAGE 35 ---
Factors
Factor Reduction
Bayesian
Network
Introduction
Whatisa
Bayesian
Network?
WhyuseBayesian  Reduction operation for C = c1 on factor ϕ(A, B, C) is denoted as:
Networks?
CommonTypes  ϕ[C = c ](A, B, C)
ofInferencein  1
Bayesian
Networks
Factors  Meaning: Retain only the rows in factor ϕ(A, B, C) where C = c1.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  35 / 37

--- PAGE 36 ---
Factors
Factor Reduction Example
Bayesian
Network
Introduction
Whatisa  Original Factor ϕ(A, B, C)
Bayesian  Reduced Factor ϕ[C = c1]
Network?  A  B  C  ϕ
A  B  C  ϕ[C = c1]
WhyuseBayesian  + + c1  0.01
Networks?  + + c1  0.01
+ + c2  0.02
CommonTypes  +  -  c1  0.04
ofInferencein  +  -  c1  0.04
Bayesian  -  + c1  0.05
Networks  -  + c1  0.05
-  -  c1  0.06
Factors  -  -  c1  0.06
Note: Variable C remains present in the resulting scope of the factor.
(HCMUT)  BayesianNetworkIntroduction  August10,2026  36 / 37

--- PAGE 37 ---
Factors
Properties of Factor Operations
Bayesian
Network
Introduction
Commutative Property
Whatisa
Bayesian  ϕ  · ϕ = ϕ  · ϕ
Network?  1  2  2  1
WhyuseBayesian  P P ϕ = P P ϕ
Networks?  X  Y  Y  X
CommonTypes
ofInferencein  Associative Property
Bayesian
Networks
ϕ1 · ϕ2 · ϕ3 = (ϕ1 · ϕ2) · ϕ3 = ϕ1 · (ϕ2 · ϕ3)
Factors
Order of Multiplication and Summation
P (ϕ1 · ϕ2) = ϕ1 · P ϕ2 if X ∈/ scope[ϕ1]
X  X
(HCMUT)  BayesianNetworkIntroduction  August10,2026  37 / 37

