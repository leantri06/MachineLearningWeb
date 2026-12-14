# C3-LinearRegression.pdf

- Pages: 43
- Type: slide

## Table of Contents
- Problem Definition (p.3)
- Solving the Problem (p.10)
- Handling Non-linear Relationships (p.23)
- Model Evaluation (p.28)
- Mitigating Overfitting (p.32)
- Multi-target Prediction (p.42)

--- PAGE 1 ---
LinearRegression
Problem
Definition  LINEAR MODELS
Solvingthe
Problem
REGRESSION PROBLEMS
Handling
Non-linear
Relationships
ModelEvaluation
Mitigating
Overfitting
Multi-target  Faculty of Computer Science & Engineering
Prediction
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  LinearRegression  August10,2026  1 / 43

--- PAGE 2 ---
Table of Contents
LinearRegression
1 Problem Definition
Problem
Definition
Solvingthe  2 Solving the Problem
Problem
Handling
Non-linear
Relationships  3 Handling Non-linear Relationships
ModelEvaluation
Mitigating  4 Model Evaluation
Overfitting
Multi-target
Prediction
5 Mitigating Overfitting
6 Multi-target Prediction
(HCMUT)  LinearRegression  August10,2026  2 / 43

--- PAGE 3 ---
Problem Definition
Input
LinearRegression
Input
Problem
Definition  A set of N feature vectors x , n = 1, 2, . . . , N
Solvingthe  n
Problem  x = [x , x , x , . . . , x  ]T
n  n,0 n,1 n,2  n,D−1
Handling  xn,0 = 1, ∀n ∈ [1, N]
Non-linear
Relationships  Target vector1 t = [t , t , . . . , t ]T
1 2  N
ModelEvaluation  t is a dependent, measurable variable for x , n ∈ [1, N]
Mitigating  n  n
Overfitting  In this lecture, the variables t and y are interchangeable — both represent the target
Multi-target  provided by the user. Meanwhile, yˆ is the prediction from the model2.
Prediction
1Original term: target vector; translated as target/label similar to classification problems. However,
unlike classification, the target values in regression are continuous.
2Convention: in regression, t and y are targets with the same value. In classification, t is the raw label
(can be a string name), while y is the encoded label — index or one-hot format.
(HCMUT)  LinearRegression  August10,2026  3 / 43

--- PAGE 4 ---
Problem Definition
Input
LinearRegression
Problem  Data Organization: Matrix and Vector
Definition
Solvingthe
Problem  1 x11  x12 . . .  x    t1
1(D−1)
Handling  1 x  x  . . .  x  t
Non-linear    21  22  2(D−1)   2
Relationships  1 x  x  . . .  x  t
X =  31  32  3(D−1) , t =  3
ModelEvaluation  ...  ...  ...  ...  ...  ...
Mitigating
Overfitting  1 x  x  . . . x  t
Multi-target  N1  N2  N(D−1)  N
Prediction
X: dimensions N × D; t: dimensions N × 1
(HCMUT)  LinearRegression  August10,2026  4 / 43

--- PAGE 5 ---
Problem Definition
Input
LinearRegression
Problem
Definition  TRAINING DATA TABLE
Solvingthe  (Data transformed by basis functions)
Problem
Handling
Non-linear  Index  x1  x2  x3  t
Relationships
ModelEvaluation  1  0.80343 0.64550 0.51861 -0.64888
Mitigating  2  0.52752 0.27828 0.14680 -0.42270
Overfitting  3  0.11911 0.01419 0.00169  0.62447
Multi-target
Prediction
Figure 1.1: Sample data table (showing 3 data points). Note: the column x0 = 1 is omitted for
compactness.
(HCMUT)  LinearRegression  August10,2026  5 / 43

--- PAGE 6 ---
Problem Definition
Assumptions
LinearRegression
Problem  Assumptions
Definition
Solvingthe  Target t for sample x is computed as:
Problem
Handling  t = h(x) + ϵ  (1)
Non-linear
Relationships
ModelEvaluation
Mitigating  h(x) is an unknown function3 (needs to be recovered from collected data) and can be
Overfitting
Multi-target  approximated by a linear function yˆ(x, w) see Eq. (2).
Prediction  ϵ: noise following a normal distribution with mean 0 and standard deviation σ, N(0, σ2).
3Also called: optimal regression function. In many experiments, assumed known for convenience in data
generation and verification.
(HCMUT)  LinearRegression  August10,2026  6 / 43

--- PAGE 7 ---
Problem Definition
Assumptions
LinearRegression
Problem
Definition
Assumptions
Solvingthe
Problem  The i.i.d4 sampling principle applies to variables in x:
Handling
Non-linear  identically: Data points x are sampled from the same probability distribution; same
Relationships  distribution type and parameter values.
ModelEvaluation  independent: Data points x are probabilistically independent; x does not functionally
Mitigating  i
Overfitting  depend on xj, ∀i̸ = j.
Multi-target  The i.i.d sampling principle applies to generating noise ϵ.
Prediction
4independent and identically distributed
(HCMUT)  LinearRegression  August10,2026  7 / 43

--- PAGE 8 ---
Problem Definition
Assumptions
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling
Non-linear
Relationships
ModelEvaluation
Mitigating
Overfitting
Multi-target
Prediction
(HCMUT)  LinearRegression  August10,2026  8 / 43

--- PAGE 9 ---
Problem Definition
Output
LinearRegression
Linear Regression Model
Problem
Definition
Solvingthe  yˆ(x, w) = w0x0 + w1x1 + · · · + wD−1xD−1
Problem
Handling  D−1
Non-linear  = X w x
Relationships  d d
ModelEvaluation  d=0
Mitigating  = wTx  (2)
Overfitting
Multi-target
Prediction  Output: Coefficients of the Model (2)
w = [w0, w1, . . . , wD−1]
(HCMUT)  LinearRegression  August10,2026  9 / 43

--- PAGE 10 ---
Solving the Problem
General Principle
LinearRegression
Problem
Definition  General Principle
Solvingthe
Problem  Formulate the problem into an optimization form.
Handling  Model t (see Eq. (1))5 with probability distribution p(t|x, w, β).
Non-linear
Relationships
ModelEvaluation  Maximize the likelihood function.
Mitigating  Solve the optimization problem using:
Overfitting
Multi-target  Analytical solution → exact formula (preferred)
Prediction  Iterative solution via Gradient Descent (when data arrives online or is too large)
5Considered as a random variable
(HCMUT)  LinearRegression  August10,2026  10 / 43

--- PAGE 11 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Problem  From (1) and (2):
Definition
Solvingthe  t ∼N(t|yˆ(x, w), β−1)
Problem
Handling  ≜ p(t|x, w, β)
Non-linear
Relationships  1/2
β   β  
ModelEvaluation  =  exp − [t − yˆ(x, w)]2  (3)
Mitigating  (2π)1/2  2
Overfitting
Multi-target  Terminology
Prediction
β−1 = σ2: precision parameter
p(t|x, w, β): likelihood function, probability of occurrence of t given x, w, β
(HCMUT)  LinearRegression  August10,2026  11 / 43

--- PAGE 12 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Joint probability of occurrence for target values in t = [t , t , . . . , t ]T:
Problem  1 2  N
Definition
Solvingthe  N
Problem  p(t|X, w, β) = Yp(t |X, w, β)  (4)
n
Handling
Non-linear  n=1
Relationships
ModelEvaluation  (N variables are independent by the i.i.d sampling assumption)
Mitigating
Overfitting  Notation
Multi-target
Prediction  Since feature data x or X is assumed, simplified notation is used:
p(t|x, w, β) → p(t|w, β)
p(t|X, w, β) → p(t|w, β)
(HCMUT)  LinearRegression  August10,2026  12 / 43

--- PAGE 13 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Problem
Definition  T
Joint probability of occurrence for target values in t = [t1, t2, . . . , tN] :
Solvingthe
Problem
Handling  N
Non-linear  p(t|X, w, β) = Yp(t |X, w, β)  (5)
Relationships  n
ModelEvaluation  n=1
Mitigating
Overfitting
Multi-target  Objective
Prediction  Find parameters w and β that maximize p(t|X, w, β).
(HCMUT)  LinearRegression  August10,2026  13 / 43

--- PAGE 14 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Problem
Definition  Taking the negative logarithm of Eq. (5):
Solvingthe
Problem
L(w, β) ≜ −log p(t|X, w, β)
Handling
Non-linear
Relationships  N
ModelEvaluation  = −Xlog p(t |X, w, β)
n
Mitigating  n=1
Overfitting
N  N
Multi-target  = βE (w) −  log β +  log(2π)  (6)
Prediction  D  2  2
(HCMUT)  LinearRegression  August10,2026  14 / 43

--- PAGE 15 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Problem
Definition
Solvingthe
Problem  1 N
Handling  E (w) ≜ X[t  − wTx ]2  (7)
Non-linear  D  2  n  n
Relationships  n=1
ModelEvaluation  Terminology
Mitigating
Overfitting  L(w, β): Negative Log-Likelihood Function (NLL)
Multi-target
Prediction  ED(w): Sum-of-Squares Error
(HCMUT)  LinearRegression  August10,2026  15 / 43

--- PAGE 16 ---
Solving the Problem
Maximum Likelihood
LinearRegression
Problem  Objective
Definition
Solvingthe  Find w and β to minimize L(w, β):
Problem
Handling  An unconstrained optimization problem
Non-linear
Relationships  L(w, β) is convex with respect to individual variables w and β
ModelEvaluation
Mitigating  Solution Principle6
Overfitting
Multi-target  Minimize L(w, β) with respect to w first ≡ Minimize ED(w) with respect to w
Prediction
Minimize L(w, β) with respect to β second
6See p.133 ”Optimizing over some variables”, Convex Optimization, Stephen Boyd
(HCMUT)  LinearRegression  August10,2026  16 / 43

--- PAGE 17 ---
Solving the Problem
Analytical Solution
LinearRegression
Problem
Definition  Minimizing E (w) with respect to w:
Solvingthe  D
Problem  Solving ∂ED = 0T:
∂w
Handling  ∂E  N
Non-linear  D = X[wTx  − t ]xT
Relationships  n  n n
∂w
ModelEvaluation  n=1
Mitigating  N  N
Overfitting
wT Xx xT − Xt xT = 0T
Multi-target  n n  n n
Prediction
n=1  n=1
(HCMUT)  LinearRegression  August10,2026  17 / 43

--- PAGE 18 ---
Solving the Problem
Analytical Solution
LinearRegression
Problem
Definition  Solution 1: Model coefficients for Eq. (2)
Solvingthe
Problem  T  −1 T
wML = (X X) X t  (8)
Handling
Non-linear
Relationships
ModelEvaluation  X: dimensions N × D
Mitigating  XTX: dimensions D × D
Overfitting
Multi-target  t: dimensions N × 1
Prediction
wML: dimensions D × 1
(HCMUT)  LinearRegression  August10,2026  18 / 43

--- PAGE 19 ---
Solving the Problem
Analytical Solution
LinearRegression
Problem
Definition  Solution 2: Precision parameter for noise ϵ7
Solvingthe
Problem
Handling  1  1 N
Non-linear  =  X[t  − wT x ]2  (9)
Relationships  β  N  n  ML n
ML  n=1
ModelEvaluation
Mitigating  σ2 = 1 is the variance of the noise on the training set, which needs to be re-evaluated on
Overfitting  β
Multi-target  ML  8
test and validation sets .
Prediction
7Set the derivative of the NLL function from Eq. (6) with respect to β to 0 and solve for βML
8Eq. (7) is also called the Mean-Squared Error
(HCMUT)  LinearRegression  August10,2026  19 / 43

--- PAGE 20 ---
Solving the Problem
Iterative Solution
LinearRegression
Problem
Definition  9
Mean Squared Error Function
Solvingthe
Problem
Handling  ¯  1
Non-linear  E (w) ≜  E (w)
Relationships  D  B  D
ModelEvaluation  1 B
Mitigating  =  X[t  − wTx ]2  (10)
Overfitting  2B  n  n
Multi-target  n=1
Prediction
9Used instead of ED(w) to prevent error from scaling with sample size
(HCMUT)  LinearRegression  August10,2026  20 / 43

--- PAGE 21 ---
Solving the Problem
Iterative Solution
LinearRegression
Problem  For B data points sampled10 from N samples, average gradient using Eq. (10) is:
Definition
Solvingthe
Problem  B
1 X
Handling  ∆W =  (w(t−1)Tx  − t )x  (11)
Non-linear  B  B  n  n n
Relationships  n=1
ModelEvaluation
Mitigating  Terminology
Overfitting
Multi-target  w(t−1): Model weight vector from previous iteration (t − 1)
Prediction
w(t−1)T: Transpose of vector w(t−1)
10Sampling with replacement; these B points can also be received online
(HCMUT)  LinearRegression  August10,2026  21 / 43

--- PAGE 22 ---
Solving the Problem
Iterative Solution
LinearRegression
Algorithm 1 Gradient Descent
Problem  1: Initialize t = 0; randomly assign values to w; assign a large value to e .
Definition  t
Solvingthe  2: repeat
Problem  3:  t ← t + 1; sample B data points from the training set.
Handling  Compute error e using Eq. (10).
Non-linear  4:  t
Relationships  if |e − e  | is small enough then
5:  t  t−1
ModelEvaluation  Enable stopping condition.
6:
Mitigating
Overfitting  7:  else
Multi-target  8:  Compute average gradient using Eq. (11).
Prediction
9:  Update weights: w(t) = w(t−1) − η ∆W .
B
10:  end if
11: until Stopping condition is met
12: return current w.
(HCMUT)  LinearRegression  August10,2026  22 / 43

--- PAGE 23 ---
Handling Non-linear Relationships
Principle
LinearRegression
Problem
Definition
Solvingthe  Capacity of Model (2)
Problem
Handling  Only models linear relationships between input x and output yˆ(w, x)
Non-linear
Relationships
ModelEvaluation  For Non-linear Relationships
Mitigating  Map x to a new feature space to obtain xnew
Overfitting
Multi-target  Apply linear regression on the new space: model yˆ(w, xnew) is linear, see Figure 3.1
Prediction
(HCMUT)  LinearRegression  August10,2026  23 / 43

--- PAGE 24 ---
Handling Non-linear Relationships
Principle
LinearRegression
Problem
Definition
Solvingthe  Linear Regression
Problem  x −−−−−−−−−−→Feature Extraction xnew −−−−−−−−−−→ yˆ
Handling
Non-linear
Relationships  yˆ(xnew, wnew): linear
ModelEvaluation  yˆ(x, w): non-linear
Mitigating
Overfitting
Multi-target  Figure 3.1: Feature extraction and regression
Prediction
(HCMUT)  LinearRegression  August10,2026  24 / 43

--- PAGE 25 ---
Handling Non-linear Relationships
Principle
LinearRegression
Problem  Mapping methods x −→ xnew
Definition
Solvingthe  Use basis functions (next slide)
Problem
Handling  Use dual representation (next chapter)
Non-linear
Relationships  Feature transformation and selection, such as PCA, LDA, etc. (next chapter)
ModelEvaluation  Domain-specific algorithms for extraction:
Mitigating
Overfitting  Computer Vision: HOG, SIFT
Multi-target  Natural Language Processing: BoW
Prediction  Audio Processing: MFCC
Deep Learning techniques (next chapter)
(HCMUT)  LinearRegression  August10,2026  25 / 43

--- PAGE 26 ---
Handling Non-linear Relationships
Using Basis Functions
LinearRegression
Problem
Definition
Solvingthe  Transforming x using Basis Functions
Problem
Use M basis functions: ϕ0(x), ϕ1(x), . . . , ϕM−1(x); ϕ0(x) = 1 for any x.
Handling
Non-linear  Each ϕ (x), j = 0, 1, . . . , M − 1 evaluates original vector x into a scalar feature value.
Relationships  j
ModelEvaluation  Original feature vector x , n ∈ [1, N] is mapped to:
n
Mitigating
Overfitting
xnew = [ϕ (x ), ϕ (x ), . . . , ϕ  (x )]
Multi-target  0 n  1 n  M−1 n
Prediction
(HCMUT)  LinearRegression  August10,2026  26 / 43

--- PAGE 27 ---
Handling Non-linear Relationships
Using Basis Functions
LinearRegression
Data Organization after Extraction: Matrix and Vector
Problem
Definition
1 ϕ1(x1)  ϕ2(x1) . . .  ϕM−1(x1)  t1
Solvingthe
Problem  1 ϕ1(x2)  ϕ2(x2) . . .  ϕM−1(x2)  t2
     
Handling  1 ϕ (x )  ϕ (x ) . . .  ϕ  (x )  t
Non-linear  X =  1 3  2 3  M−1 3  , t =  3
Relationships  ...  ...  ...  ...  ...  ...
ModelEvaluation
Mitigating  1 ϕ1(xN) ϕ2(xN) . . . ϕM−1(xN)  tN
Overfitting
Multi-target
Prediction
X: dimensions N × M; t: dimensions N × 1
After substituting data matrix X11 from this slide for original matrix, solution derivation
remains identical.
11Note: this new matrix has dimensions N × M instead of N × D from original matrix
(HCMUT)  LinearRegression  August10,2026  27 / 43

--- PAGE 28 ---
Model Evaluation
Prediction Formula
LinearRegression
Problem  ⟨X, t⟩: Input dataset (training, testing, or validation);
Definition
Solvingthe  X : N × M
Problem
Handling  t : N × 1
Non-linear
Relationships  wML: Model coefficient vector, size: M × 1
ModelEvaluation
Mitigating  Prediction
Overfitting
Multi-target  yˆpred = XwML  (12)
Prediction
yˆpred: dimensions N × 1
(HCMUT)  LinearRegression  August10,2026  28 / 43

--- PAGE 29 ---
Model Evaluation
Evaluation Metrics
LinearRegression
Problem  Mean-Squared Error:
Definition
Solvingthe
Problem  1 N
Handling  MSE =  X[t  − wT x ]2
Non-linear  N  n  ML n
Relationships  n=1
ModelEvaluation  1
=  eTe  (13)
Mitigating  N
Overfitting
Multi-target  where e = t − yˆ  above.
Prediction  pred
MSE represents variance of errors across evaluated samples.
(HCMUT)  LinearRegression  August10,2026  29 / 43

--- PAGE 30 ---
Model Evaluation
Evaluation Metrics
LinearRegression
Problem
Definition
Solvingthe  Root Mean-Squared Error:  √
Problem
RMSE = MSE  (14)
Handling
Non-linear
Relationships
ModelEvaluation  RMSE represents standard deviation of errors across evaluated samples.
Mitigating
Overfitting  RMSE uses the same measurement unit as target variables → easy intuitive evaluation
Multi-target  of error scale.
Prediction
(HCMUT)  LinearRegression  August10,2026  30 / 43

--- PAGE 31 ---
Model Evaluation
Execution Procedure
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling  Refer to lecture
Non-linear
Relationships  MODELS AND HYPERPARAMETERS
ModelEvaluation
Evaluation and Selection
Mitigating
Overfitting
Multi-target
Prediction
(HCMUT)  LinearRegression  August10,2026  31 / 43

--- PAGE 32 ---
Mitigating Overfitting
What is Overfitting?
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling
Non-linear
Relationships
ModelEvaluation
Mitigating
Overfitting
Multi-target
Prediction
Figure 5.1: Acceptable model fit: predicted curve and ground truth curve stay reasonably close.
(HCMUT)  LinearRegression  August10,2026  32 / 43

--- PAGE 33 ---
Mitigating Overfitting
What is Overfitting?
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling
Non-linear
Relationships
ModelEvaluation
Mitigating
Overfitting
Multi-target
Prediction
Figure(HCMUT)5.2: Overfitting scenario: trainingLinearerrorRegressionis near zero (= 0), but predictionsAugustdeviate10,2026drastically from33 / 43

--- PAGE 34 ---
Mitigating Overfitting
What is Overfitting?
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling
Non-linear
Relationships
ModelEvaluation
Mitigating
Overfitting
Multi-target
Prediction
(HCMUT)  LinearRegression  August10,2026  34 / 43

--- PAGE 35 ---
Mitigating Overfitting
What is Overfitting?
LinearRegression
Problem
Definition
Solvingthe  Coefficient M = 1 M = 2 M = 3 M = 4 M = 5 M = 8  M = 9  M = 10
Problem  w0  0.71 0.92 0.12 0.07 0.07  0.04  0.04  -1.17
w1  -1.31 -2.73 10.41 12.37 12.87  63.19  -154.83  -616.15
Handling  w2  · · ·  1.42 -33.20 -43.11 -47.24 -1065.18  3970.84  15949.99
Non-linear  w3  · · · · · · 23.08 38.98 50.65 7961.97 -37399.20 -160636.58
Relationships  w4  · · · · · · · · · -7.95 -21.32 -31192.77 181907.50 866286.10
ModelEvaluation  w5  · · · · · · · · · · · ·  5.35 68127.79 -512435.36 -2804299.33
w6  · · · · · · · · · · · · · · · -83430.82 867240.45 7512072.96
Mitigating  w7  · · · · · · · · · · · · · · · 53483.92 -868571.73 -7379635.99
Overfitting  w8  · · · · · · · · · · · · · · · -13947.86 473885.94 5867786.15
w9  · · · · · · · · · · · · · · ·  · · · -108407.37 -2618939.72
Multi-target  TestRMSE 0.5573 0.5823 0.3246 0.3242 0.3265  0.5983  1.1001  2.2165
Prediction
Bestmodel: M = 4usingthetestset(N = 25): RMSE = 0.2730.
(HCMUT)  LinearRegression  August10,2026  35 / 43

--- PAGE 36 ---
Mitigating Overfitting
Regularization
LinearRegression
Problem
Definition
Principle
Solvingthe
Problem  Select a model that best describes the data while remaining as simple as possible:
Handling
Non-linear  best describes data: evaluation error across datasets is minimized.
Relationships
ModelEvaluation  simplest model: smallest possible value of M.
Mitigating
Overfitting
Multi-target  Based on the observation from the table above → prefer model weights w with smaller
Prediction  magnitudes.
(HCMUT)  LinearRegression  August10,2026  36 / 43

--- PAGE 37 ---
Mitigating Overfitting
Regularization
LinearRegression
Problem  Principle
Definition
Solvingthe  By observing table values: constrain weights w to have smaller magnitudes → add
Problem  magnitude bounds as constraints.
Handling
Non-linear
Relationships  Minimize objective function:
ModelEvaluation
Mitigating  1 N
Overfitting  L(w) = X[t  − wTx ]2  (15)
Multi-target  2  n  n
Prediction  n=1
Subject to constraint: PM |w |q ≤ η
m=1 m
(HCMUT)  LinearRegression  August10,2026  37 / 43

--- PAGE 38 ---
Mitigating Overfitting
Regularization: Ridge Regression
LinearRegression
Problem  Objective function for Ridge Regression:
Definition
Solvingthe  N
Problem  1  λ
L(w) = X[t  − wTx ]2 + w Tw  (16)
Handling  2  n  n  2
Non-linear
Relationships  n=1
ModelEvaluation
Derived from Eq. (15) by:
Mitigating
Overfitting  Using Lagrangian multipliers → convert to unconstrained optimization
Multi-target
Prediction  Or, interpreting regression from a Bayesian perspective12
λ: weight decay coefficient
12covered in another lecture
(HCMUT)  LinearRegression  August10,2026  38 / 43

--- PAGE 39 ---
Mitigating Overfitting
Regularization: Ridge Regression
LinearRegression
Problem
Definition
Solvingthe  Solution for Ridge Regression:
Problem
Handling
Non-linear  w  = (λI + XTX)−1XTt  (17)
Relationships  ridge
ModelEvaluation
Mitigating  I: identity matrix of dimensions M × M
Overfitting
Multi-target  The objective function in Eq. (16) is convex. Solve for wridge by setting ∇L(w) = 0.
Prediction
(HCMUT)  LinearRegression  August10,2026  39 / 43

--- PAGE 40 ---
Mitigating Overfitting
Regularization: LASSO Regression
LinearRegression
Problem
Definition  Objective function for LASSO13 Regression:
Solvingthe
Problem
Handling  1 N  λ M
Non-linear  L(w) = X[t  − wTx ]2 +  X |w |  (18)
Relationships  2  n  n  2  m
ModelEvaluation  n=1  m=1
Mitigating
Overfitting  Derived from Eq. (15) by:
Multi-target  Applying Lagrangian formulation → transform into unconstrained optimization
Prediction
13Least Absolute Shrinkage and Selection Operator
(HCMUT)  LinearRegression  August10,2026  40 / 43

--- PAGE 41 ---
Mitigating Overfitting
Regularization: LASSO Regression
LinearRegression
Problem
Definition
LASSO regression involves absolute values |wj|
Solvingthe
Problem  Uses l regularization
Handling  1
Non-linear  Harder to solve analytically
Relationships
ModelEvaluation  Lacks closed-form solution
Mitigating  Yields models where many w = 0 ⇒ performs implicit feature selection
Overfitting
Multi-target
Prediction
⇒ Requires iterative optimization algorithms.
(HCMUT)  LinearRegression  August10,2026  41 / 43

--- PAGE 42 ---
Multi-target Prediction
Methodology
LinearRegression
Problem
Definition
Solvingthe
Problem
Handling  Implementation Approaches
Non-linear
Relationships  Use distinct feature extractors and separate models for each target variable
ModelEvaluation
Use a shared feature extractor with separate sub-models for each target variable
Mitigating
Overfitting
Multi-target
Prediction
(HCMUT)  LinearRegression  August10,2026  42 / 43

--- PAGE 43 ---
Multi-target Prediction
LinearRegression
Problem
Definition  Single Feature Extractor + K Models:
Solvingthe
Problem  T  −1 T
W = (X X) X T  (19)
Handling
Non-linear
Relationships  w = (XTX)−1XTt  (20)
ModelEvaluation  k  k
Mitigating  T: Target matrix, size N × K14
Overfitting
Multi-target  W : Model coefficient matrix, size M × K15
Prediction
14Target vector for k-th variable is stored in k-th column
15Model coefficients for k-th target are stored in k-th column
(HCMUT)  LinearRegression  August10,2026  43 / 43

