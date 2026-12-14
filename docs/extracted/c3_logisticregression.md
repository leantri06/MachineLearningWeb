# C3-LogisticRegression.pdf

- Pages: 24
- Type: slide

## Table of Contents
- Problem Definition (p.3)
- Model Construction (p.7)
- Parameter Estimation (p.12)

--- PAGE 1 ---
Logistic
Regression
Problem
Definition  LINEAR MODELS
Model
Construction  TWO-CLASS CLASSIFICATION
Parameter
Estimation
Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  LogisticRegression  August10,2026  1 / 24

--- PAGE 2 ---
Table of Contents
Logistic
Regression
Problem
Definition
Model  1 Problem Definition
Construction
Parameter
Estimation
2 Model Construction
3 Parameter Estimation
(HCMUT)  LogisticRegression  August10,2026  2 / 24

--- PAGE 3 ---
Problem Definition
Input
Logistic
Regression
Problem  1. Input Data:
Definition  1 x  x  . . .  x  
1,1  1,2  1,(M−1)
Model  1 x  x  . . .  x
Construction    2,1  2,2  2,(M−1)
Parameter  X = 1 x3,1  x3,2 . . .  x3,(M−1)
Estimation  ...  ...  ...  ...  ...
1 xN,1 xN,2 . . . xN,(M−1)
Assumption: The original data has been feature-extracted, and each data point is a
row in the above matrix with M features.
X has size N × M.
(HCMUT)  LogisticRegression  August10,2026  3 / 24

--- PAGE 4 ---
Problem Definition
Input
Logistic
Regression
Problem
Definition  2. Label Set:
Model
Construction  In this problem, the label set contains only 2 labels.
Parameter  Each label is usually the name of the class; for example, classifying fruits into ”apple”
Estimation
and ”not apple”.
⇒ Needs to encode labels in a way that is easy to process and convenient for model
construction.
⇒ Use indices: one label indexed as 0, the other as 11.
1This convention facilitates model building later.
(HCMUT)  LogisticRegression  August10,2026  4 / 24

--- PAGE 5 ---
Problem Definition
Input
Logistic
Regression
3. Data Labels:
Problem  A vector of N labels corresponding to N data points.
Definition
Model
Construction  Conventions
Parameter
Estimation  1 X: Data matrix; size N × M
2 t: Vector containing label names/indices; size N × 1
3 y: Index representation of label vector t; size N × 1 ⇒ y and t can be used
interchangeably in some cases
4 N: Number of data points
5 M: Number of features per data point
6 yˆ: Model predictions
(HCMUT)  LogisticRegression  August10,2026  5 / 24

--- PAGE 6 ---
Problem Definition
Objective
Logistic
Regression
Problem
Definition
Model
Construction  Objective
Parameter  The objective is to build a predictive model from the training set so that upon receiving a
Estimation
new sample x, it predicts its label (outputs a value belonging to the label set).
This lecture guides the construction of a linear model2 for the classification problem.
2Linear: indicates that the decision boundary between classes is linear.
(HCMUT)  LogisticRegression  August10,2026  6 / 24

--- PAGE 7 ---
Model Construction
Idea
Logistic
Regression
Problem
Definition
Model
Construction
Parameter
Estimation
Figure 2.1: 2-class Logistic Regression Model
(HCMUT)  LogisticRegression  August10,2026  7 / 24

--- PAGE 8 ---
Model Construction
Idea
Logistic
Regression
Problem
Definition  Two classes are C and C .
Model  0  1
Construction  The model receives feature vector x, computes and outputs yˆ, which is the probability
Parameter  of x belonging to class C (see Figure 2.1).
Estimation  1
Implicitly: 1 − yˆ is the probability of x belonging to class C0.
Internally:
1 Uses a linear model to output score z = wTx3.
2 Passes z through the sigmoid function to output the probability.
3w: model parameters
(HCMUT)  LogisticRegression  August10,2026  8 / 24

--- PAGE 9 ---
Model Construction
Idea
Logistic
Regression
Problem
Definition
Model
Construction
Parameter
Estimation
Figure 2.2: Sigmoid function f (z) = 1  and derivative f ′(z) = f (z)(1 −f (z))
1+e−z
(HCMUT)  LogisticRegression  August10,2026  9 / 24

--- PAGE 10 ---
Model Construction
Predictive Model
Logistic
Regression
Problem
Definition
Model  Model Formula:
Construction
Parameter  yˆ ≜ p(C |x, w)
Estimation  1
= σ(wTx)
1
=  (2.1)
1 + exp(−wTx)
(HCMUT)  LogisticRegression  August10,2026  10 / 24

--- PAGE 11 ---
Model Construction
Predictive Model
Logistic
Regression
Problem
Definition
Model  Prediction Procedure:
Construction
1 Input: Data point x
Parameter
Estimation  Input: Model parameters w and threshold λ
2
3 Compute predicted probability yˆ using Eq. (2.1)
4 If yˆ ≥ λ, x belongs to class C1;
Otherwise, x belongs to class C0.
(HCMUT)  LogisticRegression  August10,2026  11 / 24

--- PAGE 12 ---
Parameter Estimation
General Principle
Logistic
Regression
Problem
Definition  General Principle
Model  Formulate as an optimization problem.
Construction
Parameter  Use the likelihood function.
Estimation
Maximize likelihood for the input dataset.
Solve the optimization problem:
Analytical solution is non-tractable → use iterative methods:
Gradient Descent
Iterative Re-Weighted Least Squares (IRLS)
(HCMUT)  LogisticRegression  August10,2026  12 / 24

--- PAGE 13 ---
Parameter Estimation
Objective Function
Logistic
Regression
Problem  4
Definition  For a single data point ⟨x, y⟩ :
Model  The predicted probability is:
Construction
Parameter  (
Estimation  yˆ  if y = 1
p(y|x, w) =
1 − yˆ if y = 0
Compact form:
p(y|x, w) = yˆy(1 − yˆ)1−y  (3.1)
4Note: y takes values only from {0, 1}
(HCMUT)  LogisticRegression  August10,2026  13 / 24

--- PAGE 14 ---
Parameter Estimation
Objective Function
Logistic
Regression
Problem  5
Definition  For a data point ⟨xn, yn⟩ :
Model  The predicted probability is:
Construction
Parameter  (
Estimation  yˆn  if yn = 1
p(yn|xn, w) =
1 − yˆn if yn = 0
Compact form:
p(y |x , w) = yˆyn(1 − yˆ )1−yn  (3.2)
n n  n  n
5Note: yn takes values only from {0, 1}
(HCMUT)  LogisticRegression  August10,2026  14 / 24

--- PAGE 15 ---
Parameter Estimation
Objective Function
Logistic
Regression
Problem  Probability of N training labels6:
Definition
Model
Construction  N
Parameter  p(t|X, w) = Yyˆyn(1 − yˆ )1−yn  (3.3)
Estimation  n  n
n=1
Objective: Maximum Likelihood Principle
Find w to maximize p(t|X, w).
Note: yˆn = p(yn|X, w), depends on w as in Eq. (2.1).
6Sampled according to i.i.d principle
(HCMUT)  LogisticRegression  August10,2026  15 / 24

--- PAGE 16 ---
Parameter Estimation
Objective Function
Logistic
Regression
Problem  Using Negative Log-Likelihood:
Definition
Model
Construction  L(w) ≜ −log p(t|X, w)
Parameter
Estimation  N
= −X[y  log ˆy  + (1 − y ) log(1 − yˆ )]  (3.4)
n  n  n  n
n=1
Objective: Maximum Likelihood Principle
Find w to minimize L(w)7.
7Cross-entropy loss function
(HCMUT)  LogisticRegression  August10,2026  16 / 24

--- PAGE 17 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition
Model  Principle
Construction
Parameter  Analytical solutions are difficult for optimizing Eq. (3.4).
Estimation
Minimizing L(w) is an unconstrained optimization problem; iterative methods can be
applied:
1st-order derivative based: Gradient Descent
2nd-order derivative based: Newton-Raphson
(HCMUT)  LogisticRegression  August10,2026  17 / 24

--- PAGE 18 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition
Model
Construction  Requirement:
Parameter  Find the derivative of the loss function L with respect to parameters w:
Estimation
∂L(w; x, y)
∆w ≜
∂w
(HCMUT)  LogisticRegression  August10,2026  18 / 24

--- PAGE 19 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition
Model  Method:
Construction
Parameter  Apply the chain rule (see Figure 3.1):
Estimation
∂L(w; x, y)  ∂L ∂z
=  ·
∂w  ∂z ∂w
(The · symbol denotes the dot product)
(HCMUT)  LogisticRegression  August10,2026  19 / 24

--- PAGE 20 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition
Model
Construction
Parameter
Estimation
Figure 3.1: Computation and parameter update process (w = w −η × ∆w)
(HCMUT)  LogisticRegression  August10,2026  20 / 24

--- PAGE 21 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem  Derivatives of functions in the computation graph (Figure 3.1):
Definition
Model  dL(w; x, y)  yˆ − y
Construction  =  (3.5)
Parameter  d ˆy  yˆ(1 − yˆ)
Estimation
d ˆy
= yˆ(1 − yˆ)  (3.6)
dz
∂z
= x  (3.7)
∂w
Note: According to Jacobian, ∂z = xT; transposed here to match dimension of w (M × 1).
∂w
(HCMUT)  LogisticRegression  August10,2026  21 / 24

--- PAGE 22 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition  Combining Equations (3.5), (3.6), and (3.7):
Model  The derivative of L(w; x, y) evaluated on a single sample ⟨x, y⟩ is:
Construction
Parameter  ∂L(w; x, y)
Estimation
∆w =
∂w
dL(w; x, y)  d ˆy  ∂z
=  ×  ×
d ˆy  dz  ∂w
= (ˆy − y)x  (3.8)
(HCMUT)  LogisticRegression  August10,2026  22 / 24

--- PAGE 23 ---
Parameter Estimation
Finding Model Coefficients
Logistic
Regression
Problem
Definition  The derivative of L(w; X, y) evaluated on a set of N data points ⟨X, y⟩ is:
Model
Construction  ∂L(w; X, y)
Parameter  ∆w =
Estimation  ∂w
N
= X(ˆy  − y )x
n  n n
n=1
= XT(ˆy − y)  (3.9)
(HCMUT)  LogisticRegression  August10,2026  23 / 24

--- PAGE 24 ---
Parameter Estimation
2nd-Order Derivative Iterative Method
Logistic
Regression
Problem
Definition  2nd-Order derivative (Hessian matrix) of L(w):
Model
Construction  ≜ ∇∇L
H  (w)
Parameter
Estimation  N
= Xyˆ (1 − yˆ )x xT
n  n n n
n=1
= XTRX  (3.10)
where R is a diagonal matrix with elements Rnn = yˆn(1 − yˆn).
(HCMUT)  LogisticRegression  August10,2026  24 / 24

