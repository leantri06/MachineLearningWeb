# NaiveBayes.pdf

- Pages: 38
- Type: slide

## Table of Contents
- What is the Naïve Bayes Model? (p.3)
- Parameter Estimation of the Bayes Model (p.17)

--- PAGE 1 ---
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Na¨ıve Bayes Model
Estimationofthe
BayesModel
Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  Na¨ıveBayes  August10,2026  1 / 38

--- PAGE 2 ---
Content
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter
Estimationofthe
BayesModel  1 What is the Na¨ıve Bayes Model?
2 Parameter Estimation of the Bayes Model
(HCMUT)  Na¨ıveBayes  August10,2026  2 / 38

--- PAGE 3 ---
What is the Na¨ıve Bayes Model?
Na¨ıveBayes
C
WhatistheNa¨ıve
BayesModel?
Parameter
Estimationofthe
BayesModel
X  X  X  . . .  X
1  2  3  D
Na¨ıve Bayes assumes:
Xi ⊥X−i | C
where X−i = X \ {Xi}
(The variables Xi are conditionally independent of all other variables given C)
Na¨ıve Bayes is a simple case of a Bayesian Network.
X = {X1, X2, . . . , XD}: the set of observed variables in the model.
(HCMUT)  Na¨ıveBayes  August10,2026  3 / 38

--- PAGE 4 ---
What is the Na¨ıve Bayes Model?
Na¨ıveBayes
C
WhatistheNa¨ıve
BayesModel?
Parameter
Estimationofthe
BayesModel  . . .
X1  X2  X3  XD
Na¨ıve Bayes assumes:
Xi ⊥X−i | C
where X−i = X \ {Xi}
(The variables Xi are conditionally independent of all other variables given C)
Na¨ıve Bayes is a simple case of a Bayesian Network.
X = {X1, X2, . . . , XD}: the set of observed variables in the model.
Reason it is called ”na¨ıve”: because the assumption is too strict/strong.
(HCMUT)  Na¨ıveBayes  August10,2026  4 / 38

--- PAGE 5 ---
What is the Na¨ıve Bayes Model?
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?  Na¨ıve Bayes assumes:
Parameter  X ⊥X | C where X = X \ {X }
Estimationofthe  i  −i  −i  i
BayesModel
Joint probability distribution:
D
P(C, X , X , . . . , X ) = P(C)YP(X | C)
1 2  D  i
i=1
where X = {X1, X2, . . . , XD} is the set of observed variables in the model.
(HCMUT)  Na¨ıveBayes  August10,2026  5 / 38

--- PAGE 6 ---
Model Parameters
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?  C
Parameter
Estimationofthe
BayesModel
X  X  X  . . .  X
1  2  3  D
Model parameters = the set of values describing probability distributions:
P(C)
P(Xi | C) for i = 1, 2, . . . , D
(HCMUT)  Na¨ıveBayes  August10,2026  6 / 38

--- PAGE 7 ---
Model Parameters: Discrete X variables
Na¨ıveBayes  Prior Distribution P(C):
c  c  . . .  c   = 1
1  2  K  P
WhatistheNa¨ıve  p  p  . . .  p
BayesModel?  1  2  K
Parameter
Estimationofthe  Conditional Probability Distributions P(Xi | C):
BayesModel
C  X1  P  C  XD  P
c1  x1,1  p1,1  c1  xD,1  pD,1
c1  x1,2  p1,2  c1  xD,2  pD,2
c1  . . .  . . .  c1  . . .  . . .
c1  x1,V  p1,V  c1  xD,V  pD,V
1  1  D  D
c2  x2,1  p2,1  c2  xD,1  pD,1
. . .  . . .  . . .  . . .  . . .  . . .
K: size of value set of variable C (number of classes)
D: number of features dependent on C
Vi: size of value set of discrete variable Xi
(HCMUT)  Na¨ıveBayes  August10,2026  7 / 38

--- PAGE 8 ---
Model Parameters: Continuous X variables
Na¨ıveBayes
Prior Distribution P(C):
WhatistheNa¨ıve  c  c  . . .  c   = 1
BayesModel?  1  2  K  P
p1  p2  . . .  pK
Parameter
Estimationofthe
BayesModel  Conditional Probability Distributions:
C  P(X1 | C)  C  P(XD | C)
c1  P(θ1,1)  c1  P(θ1,D)
c2  P(θ2,1)  . . .  c2  P(θ2,D)
. . .  . . .  . . .  . . .
cK  P(θK,1)  cK  P(θK,D)
P(θc,d): Conditional probability distribution of variable Xd given C = c.
θc,d: Set of parameters for the probability model; e.g., (µ, σ) for a Gaussian model.
(HCMUT)  Na¨ıveBayes  August10,2026  8 / 38

--- PAGE 9 ---
Na¨ıve Bayes for Classification
Na¨ıveBayes
Training Phase:
WhatistheNa¨ıve  X1  X2  . . .  XD  C
BayesModel?
x(1)  x(1)  . . .  x(1)  c(1)
Parameter  1  2  D
Estimationofthe  (2)  (2)  (2)  (2)
BayesModel  x  x  . . .  x  c  −→ Model Parameters
1  2  D
...  ...  ...  ...  ...
x(N)  x(N)  . . .  x(N)  c(N)
1  2  D
Inference Phase: Predict label c for feature vector x = [x1, x2, . . . , xD] where
c ∈{c1, c2, . . . , cK}:
X1  X2  . . .  XD  C
x1  x2  . . .  xD  ?
(HCMUT)  Na¨ıveBayes  August10,2026  9 / 38

--- PAGE 10 ---
Na¨ıve Bayes for Classification
Na¨ıveBayes
Inference Phase:
WhatistheNa¨ıve  Predict label c for feature vector x = [x , x , . . . , x ]:
BayesModel?  1 2  D
Parameter  1 Calculate: P(C | x)
Estimationofthe
BayesModel
2 Determine label: c = arg maxC P(C | x)
Bayes Formula:
Prior probability  Likelihood
z }| {P(C)  ×zP(x}|| C{)
P(C | x)  =
P(x)
| {z }
Posterior probability  |{z}
Evidence probability
(HCMUT)  Na¨ıveBayes  August10,2026  10 / 38

--- PAGE 11 ---
Na¨ıve Bayes for Classification
Na¨ıveBayes  Bayes formula applied to Na¨ıve Bayes:
P(C) × QD P(x | C)
P(C | x) =  i=1  i
WhatistheNa¨ıve  P(x)
BayesModel?
Parameter  Since P(x) is independent of C:
Estimationofthe
BayesModel
"  D  #
P(C | x) ∝ P(C) × YP(x | C)
i
i=1
Determining label for x:
"  D  #
c = arg maxP(C | x) = arg max P(C) × YP(x | C)
i
C  C
i=1
"  D  #
c = arg max log  P(C) + Xlog  P(x | C)
2  2  i
C
i=1
(HCMUT)  Na¨ıveBayes  August10,2026  11 / 38

--- PAGE 12 ---
Example 1
Na¨ıveBayes
WhatistheNa¨ıve  Lung Cancer (K)
BayesModel?
Parameter  +  0.001
Estimationofthe  −  0.999
BayesModel
Shortness of Breath (B)  Chest Pain (P)  Cough (C)
K  B  P(·)  K  P  P(·)  K  C  P(·)
+  +  0.8  +  +  0.95  +  +  0.7
+  −  0.2  +  −  0.05  +  −  0.3
−  +  0.3  −  +  0.2  −  +  0.4
−  −  0.7  −  −  0.8  −  −  0.6
*(Data for illustration purposes only, may not reflect medical reality)*
(HCMUT)  Na¨ıveBayes  August10,2026  12 / 38

--- PAGE 13 ---
Example 1
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Symptoms:
Estimationofthe
BayesModel  Shortness of breath (B): +
Chest pain (P): +
Cough (C): −
⇒ Feature vector: x = [+, +, −]
Question: Is lung cancer likely?
(HCMUT)  Na¨ıveBayes  August10,2026  13 / 38

--- PAGE 14 ---
Example 1 Solution
Na¨ıveBayes
Feature vector: x = [+, +, −]
WhatistheNa¨ıve
BayesModel?
Parameter  P(K = + | x) ∝ P(K = +) × P(B = + | +) × P(P = + | +) × P(C = −| +)
Estimationofthe
BayesModel
= 0.001 × 0.8 × 0.95 × 0.3 = 0.000228
P(K = −| x) ∝ P(K = −) × P(B = + | −) × P(P = + | −) × P(C = −| −)
= 0.999 × 0.3 × 0.2 × 0.6 = 0.035964
Since P(K = + | x) < P(K = −| x):
Conclusion: No Lung Cancer!
(HCMUT)  Na¨ıveBayes  August10,2026  14 / 38

--- PAGE 15 ---
Example 2
Na¨ıveBayes
Suppose the doctor still suspects the result in Example 1 and orders a chest X-Ray (X).
WhatistheNa¨ıve
BayesModel?  X-Ray (X)
Parameter
Estimationofthe  K  X  P(·)
BayesModel  +  +  0.999
+  −  0.001
−  +  0.002
−  −  0.998
Symptoms: Shortness of breath (B): +; Chest pain (P): +; Cough (C): −; X-Ray (X):
+
⇒ Feature vector: x = [+, +, −, +]
Question: Is lung cancer likely?
(HCMUT)  Na¨ıveBayes  August10,2026  15 / 38

--- PAGE 16 ---
Example 2 Solution
Na¨ıveBayes
Feature vector: x = [+, +, −, +]
WhatistheNa¨ıve
BayesModel?
Parameter  P(K = + | x) ∝ P(K = +) × P(B = + | +) × P(P = + | +) × P(C = −| +) × P(X = + | +
Estimationofthe
BayesModel  = 0.001 × 0.8 × 0.95 × 0.3 × 0.999 = 0.000228
P(K = −| x) ∝ P(K = −) × P(B = + | −) × P(P = + | −) × P(C = −| −) × P(X = + | −
= 0.999 × 0.3 × 0.2 × 0.6 × 0.002 = 0.000072
Since P(K = + | x) > P(K = −| x):
Conclusion: Lung Cancer!
(HCMUT)  Na¨ıveBayes  August10,2026  16 / 38

--- PAGE 17 ---
Parameter Estimation
Na¨ıveBayes
Training Data:
WhatistheNa¨ıve
BayesModel?  X1  X2  . . .  XD  C
Parameter  x(1)  x(1)  . . .  x(1)  c(1)
Estimationofthe  1  2  D
BayesModel  x(2)  x(2)  . . .  x(2)  c(2)  (i)
1  2  D  c ∈{c1, c2, . . . , cK}
...  ...  ...  ...  ...
x(N)  x(N)  . . .  x(N)  c(N)
1  2  D
Calculate histogram for column C:
k  1  2  . . .  K
Count(ck) count(c1) count(c2) . . .  count(cK)
(HCMUT)  Na¨ıveBayes  August10,2026  17 / 38

--- PAGE 18 ---
Parameter Estimation
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter
Estimationofthe  Prior Probability Estimation P(C):
BayesModel
c1  c2  . . .  cK
count(c1)  count(c2)  . . .  count(cK )
N  N  N
(HCMUT)  Na¨ıveBayes  August10,2026  18 / 38

--- PAGE 19 ---
Parameter Estimation
Na¨ıveBayes
WhatistheNa¨ıve  Estimating P(X | C = c ):
BayesModel?  d  1
Parameter  1 Select rows where column C equals c1.
Estimationofthe
BayesModel  2 Compute P(X | C = c ) using the histogram on column X .
d  1  d
X1  X2  . . .  XD  C
. . .  . . .  . . .  . . .  c1
. . .  . . .  . . .  . . .  c1
...  ...  ...  ...  ...
. . .  . . .  . . .  . . .  c1
(HCMUT)  Na¨ıveBayes  August10,2026  19 / 38

--- PAGE 20 ---
Parameter Estimation
Na¨ıveBayes
WhatistheNa¨ıve  Estimating P(X | C = c ):
BayesModel?  d  2
Parameter  1 Select rows where column C equals c2.
Estimationofthe
BayesModel  2 Compute P(X | C = c ) using the histogram on column X .
d  2  d
X1  X2  . . .  XD  C
. . .  . . .  . . .  . . .  c2
. . .  . . .  . . .  . . .  c2
...  ...  ...  ...  ...
. . .  . . .  . . .  . . .  c2
(HCMUT)  Na¨ıveBayes  August10,2026  20 / 38

--- PAGE 21 ---
Parameter Estimation
Na¨ıveBayes
WhatistheNa¨ıve  Estimating P(X | C = c ):
BayesModel?  d  K
Parameter  1 Select rows where column C equals cK.
Estimationofthe
BayesModel  2 Compute P(X | C = c ) using the histogram on column X .
d  K  d
X1  X2  . . .  XD  C
. . .  . . .  . . .  . . .  cK
. . .  . . .  . . .  . . .  cK
...  ...  ...  ...  ...
. . .  . . .  . . .  . . .  cK
(HCMUT)  Na¨ıveBayes  August10,2026  21 / 38

--- PAGE 22 ---
Case of Continuous X Variables
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?  Partition dataset into groups based on class c :
k
Parameter
Estimationofthe  Subset  Number of samples
BayesModel
C = c1  N1
C = c2  N2
. . .  . . .
C = cK  NK
Note: N1 + N2 + · · · + NK = N
(HCMUT)  Na¨ıveBayes  August10,2026  22 / 38

--- PAGE 23 ---
Case of Continuous X Variables
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Assumption: The probability model for X given C = c is a single Gaussian distribution:
Estimationofthe  d  k
BayesModel
1  1 (x − µ  )2!
p(x; µ  , σ2 ) =  exp −  ck,d
ck,d ck,d  q  2  σ2
2πσ2  c ,d
ck,d  k
for d = 1, 2, . . . , D and k = 1, 2, . . . , K.
(HCMUT)  Na¨ıveBayes  August10,2026  23 / 38

--- PAGE 24 ---
Case of Continuous X Variables
Na¨ıveBayes
WhatistheNa¨ıve  Sampling from a Gaussian distribution for observed values x(1), x(2), . . . , x(Nk):
BayesModel?  d  d  d
Parameter
Estimationofthe  Mean estimation:
BayesModel  N
1  k
µ  =  Xx(i)
ck,d  N  d
k i=1
Variance estimation:
1  Nk
σ2  =  X(x(i) − µ  )2
ck,d  N − 1  d  ck,d
k  i=1
(HCMUT)  Na¨ıveBayes  August10,2026  24 / 38

--- PAGE 25 ---
Example Dataset
Na¨ıveBayes
WhatistheNa¨ıve  Features:
BayesModel?
Parameter  No.  Outlook  Temperature Humidity  Wind  Play  Outlook (O): Sunny, Overcast,
Estimationofthe  1  Sunny  Hot  High  Weak  No  Rain
BayesModel  2  Sunny  Hot  High  Strong  No
3  Overcast  Hot  High  Weak  Yes
4  Rain  Mild  High  Weak  Yes  Temperature (T): Hot, Mild,
5  Rain  Cool  Normal  Weak  Yes
6  Rain  Cool  Normal  Strong  No  Cool
7  Overcast  Cool  Normal  Strong  Yes
8  Sunny  Mild  High  Weak  No  Humidity (H): High, Normal
9  Sunny  Cool  Normal  Weak  Yes
10  Rain  Mild  Normal  Weak  Yes
11  Sunny  Mild  Normal  Strong  Yes  Wind (W ): Strong, Weak
12  Overcast  Mild  High  Strong  Yes
13  Overcast  Hot  Normal  Weak  Yes  Target:
14  Rain  Mild  High  Strong  No
Play (Y ): Yes (+), No (-)
(HCMUT)  Na¨ıveBayes  August10,2026  25 / 38

--- PAGE 26 ---
Example Model
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Features: O, T, H, W  Target: Y ∈{Yes, No}
Estimationofthe
BayesModel
Na¨ıve Bayes Model Formula:
P(Y | x) = arg maxhP(Y ) × P(O | Y ) × P(T | Y ) × P(H | Y ) × P(W | Y )i
Y
where x = [O =?, T =?, H =?, W =?].
(HCMUT)  Na¨ıveBayes  August10,2026  26 / 38

--- PAGE 27 ---
Example: Prior Distribution P(Y )
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Histogram on Play column: {Yes: 9, No: 5}
Estimationofthe
BayesModel
P(Y )
Yes 9/14 = 0.64
No  5/14 = 0.36
(HCMUT)  Na¨ıveBayes  August10,2026  27 / 38

--- PAGE 28 ---
Example: Select Play = Yes
Na¨ıveBayes
Filtering rows with Play = Yes gives N1 = 9 rows:
WhatistheNa¨ıve
BayesModel?
Parameter  No.  Outlook  Temperature Humidity  Wind  Play
Estimationofthe  1  Overcast  Hot  High  Weak  Yes
BayesModel
2  Rain  Mild  High  Weak  Yes
3  Rain  Cool  Normal  Weak  Yes
4  Overcast  Cool  Normal  Strong  Yes
5  Sunny  Cool  Normal  Weak  Yes
6  Rain  Mild  Normal  Weak  Yes
7  Sunny  Mild  Normal  Strong  Yes
8  Overcast  Mild  High  Strong  Yes
9  Overcast  Hot  Normal  Weak  Yes
(HCMUT)  Na¨ıveBayes  August10,2026  28 / 38

--- PAGE 29 ---
Example: Select Play = No
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Filtering rows with Play = No gives N2 = 5 rows:
Parameter
Estimationofthe
BayesModel  No. Outlook Temperature Humidity  Wind  Play
1  Sunny  Hot  High  Weak  No
2  Sunny  Hot  High  Strong  No
3  Rain  Cool  Normal  Strong  No
4  Sunny  Mild  High  Weak  No
5  Rain  Mild  High  Strong  No
(HCMUT)  Na¨ıveBayes  August10,2026  29 / 38

--- PAGE 30 ---
Example: Histograms for Play = Yes
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  Histograms on columns when Play = Yes:
Estimationofthe
BayesModel
Outlook: {Overcast: 4, Rain: 3, Sunny: 2}
Temperature: {Hot: 2, Mild: 4, Cool: 3}
Humidity: {High: 3, Normal: 6}
Wind: {Weak: 6, Strong: 3}
(HCMUT)  Na¨ıveBayes  August10,2026  30 / 38

--- PAGE 31 ---
Example: Conditional Probabilities for Play = Yes
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  P(O | Y = Yes)  P(T | Y = Yes)
Estimationofthe
BayesModel  Yes Overcast 4/9 = 0.44  Yes  Hot  2/9 = 0.23
Yes  Rain  3/9 = 0.33  Yes  Mild  4/9 = 0.44
Yes  Sunny  2/9 = 0.23  Yes Cool 3/9 = 0.33
P(W | Y = Yes)  P(H | Y = Yes)
Yes  Weak  6/9 = 0.67  Yes  High  3/9 = 0.33
Yes Strong 3/9 = 0.33  Yes Normal 6/9 = 0.67
(HCMUT)  Na¨ıveBayes  August10,2026  31 / 38

--- PAGE 32 ---
Example: Histograms for Play = No
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Filtering rows with Play = No gives N2 = 5 rows.
Parameter
Estimationofthe
BayesModel  Histograms on columns when Play = No:
Outlook: {Overcast: 0, Rain: 2, Sunny: 3}
Temperature: {Hot: 2, Mild: 2, Cool: 1}
Humidity: {High: 4, Normal: 1}
Wind: {Weak: 2, Strong: 3}
(HCMUT)  Na¨ıveBayes  August10,2026  32 / 38

--- PAGE 33 ---
Example: Conditional Probabilities for Play = No
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  P(O | Y = No)  P(T | Y = No)
Estimationofthe
BayesModel  No Overcast 0/5 = 0.0  No  Hot  2/5 = 0.4
No  Rain  2/5 = 0.4  No  Mild  2/5 = 0.4
No  Sunny  3/5 = 0.6  No Cool 1/5 = 0.2
P(H | Y = No)  P(W | Y = No)
No  High  4/5 = 0.8  No  Weak  2/5 = 0.4
No Normal 1/5 = 0.2  No Strong 3/5 = 0.6
(HCMUT)  Na¨ıveBayes  August10,2026  33 / 38

--- PAGE 34 ---
Example Summary: P(O | Y )
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?  P(O | Y )
Parameter
Estimationofthe  Y  O  P(O | Y )
BayesModel
Yes Overcast 4/9 = 0.44
Yes  Rain  3/9 = 0.33
Yes  Sunny  2/9 = 0.23
No  Overcast  0/5 = 0.0
No  Rain  2/5 = 0.4
No  Sunny  3/5 = 0.6
(HCMUT)  Na¨ıveBayes  August10,2026  34 / 38

--- PAGE 35 ---
Example Summary: P(T | Y )
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?  P(T | Y )
Parameter
Estimationofthe  Y  T  P(T | Y )
BayesModel
Yes  Hot  2/9 = 0.23
Yes  Mild  4/9 = 0.44
Yes Cool 3/9 = 0.33
No  Hot  2/5 = 0.4
No  Mild  2/5 = 0.4
No  Cool  1/5 = 0.2
(HCMUT)  Na¨ıveBayes  August10,2026  35 / 38

--- PAGE 36 ---
Example Summary: P(H | Y )
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  P(H | Y )
Estimationofthe
BayesModel  Y  H  P(H | Y )
Yes  High  3/9 = 0.33
Yes Normal 6/9 = 0.67
No  High  4/5 = 0.8
No  Normal  1/5 = 0.2
(HCMUT)  Na¨ıveBayes  August10,2026  36 / 38

--- PAGE 37 ---
Example Summary: P(W | Y )
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  P(W | Y )
Estimationofthe
BayesModel  Y  W  P(W | Y )
Yes  Weak  6/9 = 0.67
Yes Strong 3/9 = 0.33
No  Weak  2/5 = 0.4
No  Strong  3/5 = 0.6
(HCMUT)  Na¨ıveBayes  August10,2026  37 / 38

--- PAGE 38 ---
Complete Model Parameters
Na¨ıveBayes
WhatistheNa¨ıve
BayesModel?
Parameter  P(H | Y )
Estimationofthe
BayesModel  Yes  High  0.33
P(O | Y )  P(T | Y )  Yes Norm 0.67
Yes O.cast 0.44  Yes  Hot  0.23  No  High  0.8
P(Y )  Yes  Rain  0.33  Yes  Mild  0.44  No  Norm  0.2
Yes 0.64  Yes  Sunny  0.23  Yes Cool 0.33
No  0.36  No  O.cast  0.0  No  Hot  0.4  P(W | Y )
No  Rain  0.4  No  Mild  0.4  Yes Weak 0.67
No  Sunny  0.6  No  Cool  0.2  Yes  Str.  0.33
No  Weak  0.4
No  Str.  0.6
(HCMUT)  Na¨ıveBayes  August10,2026  38 / 38

