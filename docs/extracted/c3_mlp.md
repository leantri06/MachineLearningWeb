# C3-MLP.pdf

- Pages: 24
- Type: slide

## Table of Contents
- Linear Regression and Logistic Regression: Recap (p.3)
- MLP: Computational Architecture View (p.9)
- MLP: Mathematical Model (p.12)
- MLP: Layers (p.15)
- MLP: Summary (p.24)

--- PAGE 1 ---
MLP
LinearRegression
andLogistic
Regression:
Recap  Multilayer Perceptron (MLP)
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
Faculty of Computer Science & Engineering
MLP:Summary  Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  MLP  August10,2026  1 / 24

--- PAGE 2 ---
Content
MLP
LinearRegression  1 Linear Regression and Logistic Regression: Recap
andLogistic
Regression:
Recap
MLP:  2 MLP: Computational Architecture View
Computational
ArchitectureView
MLP:
Mathematical  3 MLP: Mathematical Model
Model
MLP:Layers
MLP:Summary  4 MLP: Layers
5 MLP: Summary
(HCMUT)  MLP  August10,2026  2 / 24

--- PAGE 3 ---
Linear Regression: Single Output
MLP
Goal: Predict one numeric target y from feature vector x ∈ Rd.
LinearRegression  Model:
andLogistic
Regression:  yˆ = w⊤x + b
Recap
MLP:  Training: Minimize Mean Squared Error (MSE).
Computational
ArchitectureView
MLP:  1 n
Mathematical  MSE =  X(y − yˆ)2
Model  n  i  i
MLP:Layers  i=1
MLP:Summary
Limitation
Captures only linear relationships between inputs and output. Cannot represent complex
nonlinear patterns.
(HCMUT)  MLP  August10,2026  3 / 24

--- PAGE 4 ---
Linear Regression: Multiple Outputs
MLP
Goal: Predict a vector of targets y ∈ Rm from input x ∈ Rd.
LinearRegression  Model:
andLogistic
Regression:  yˆ = W⊤x + b, W ∈ Rd×m, b ∈ Rm
Recap
MLP:  Training: Minimize sum of squared errors across all output dimensions.
Computational
ArchitectureView
MLP:  1 n
Mathematical  MSE =  X∥y − yˆ∥2
Model  i  i
n
MLP:Layers  i=1
MLP:Summary
Limitation
Still restricted to linear mappings from inputs to outputs. Nonlinear dependencies remain
unmodeled.
(HCMUT)  MLP  August10,2026  4 / 24

--- PAGE 5 ---
Logistic Regression: Binary (BCE)
MLP  Goal: Binary classification (y ∈{0, 1}) from x ∈ Rd.
Model:
LinearRegression  1
pˆ = P(y = 1 | x) = σ(w⊤x + b), σ(z) =
andLogistic  1 + e−z
Regression:
Recap
MLP:  Loss (Binary Cross-Entropy, BCE):
Computational
ArchitectureView  n
1 X
MLP:  L  = −  [y log ˆp + (1 − y ) log(1 − pˆ )]
Mathematical  BCE  n  i  i  i  i
Model  i=1
MLP:Layers
MLP:Summary  Prediction: yˆ = I{pˆ ≥ τ} (default τ = 0.5).
Decision Boundary
w⊤x + b = 0
Linear (line/hyperplane) in feature space.
(HCMUT)  MLP  August10,2026  5 / 24

--- PAGE 6 ---
Softmax Regression: Multiclass (Categorical CE)
MLP  Goal: Multiclass classification (y ∈{1, . . . , K}).
Model:
LinearRegression  exp(w⊤x + b )
andLogistic  pˆ = P(y = k | x) =  k  k  , k = 1, . . . , K
Regression:  k  K   ⊤
Recap  P  exp(w x + bj)
j=1  j
MLP:  Loss (Categorical Cross-Entropy):
Computational
ArchitectureView
MLP:  n K
Mathematical  1 XX
Model  L  = −  I{y = k} log ˆp
CE  n  i  i,k
MLP:Layers  i=1 k=1
MLP:Summary
Prediction: yˆ = arg maxk pˆk
Decision Boundaries
Between class k and j: (w − w )⊤x + (b − b ) = 0.
k  j  k  j
Piecewise-linear partitions of the input space.
(HCMUT)  MLP  August10,2026  6 / 24

--- PAGE 7 ---
Linear vs Logistic Regression
MLP
LinearRegression
andLogistic
Regression:
Recap
MLP:  Linear regression: predicts real-valued outputs.
Computational
ArchitectureView  Logistic regression: predicts probabilities ∈ [0, 1], thresholded for classification.
MLP:
Mathematical  Both are linear models: decision boundary is linear in feature space.
Model
MLP:Layers  Limitation: cannot capture complex nonlinear patterns.
MLP:Summary
(HCMUT)  MLP  August10,2026  7 / 24

--- PAGE 8 ---
Motivation for MLP
MLP
LinearRegression
andLogistic
Regression:
Recap  Linear/Logistic regression: decision boundary is strictly linear in the input space.
MLP:
Computational  MLP idea: add hidden layers as nonlinear feature transformers.
ArchitectureView
MLP:  After transformation:
Mathematical  For regression: the output can be modeled by a linear function in feature space.
Model
MLP:Layers  For classification: classes become more (or nearly) linearly separable.
MLP:Summary  In essence: Deep learning = learn good nonlinear features + apply a linear head.
(HCMUT)  MLP  August10,2026  8 / 24

--- PAGE 9 ---
MLP: Computational Architecture View
MLP
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model  Notes
MLP:Layers
MLP:Summary  Feature Transformer: learn nonlinear features from raw input x.
For Regression: the linear head outputs a single numeric prediction yˆ.
For Classification: the head outputs class probabilities p via logistic or softmax.
Essence: Deep learning = nonlinear feature extraction + simple linear head.
(HCMUT)  MLP  August10,2026  9 / 24

--- PAGE 10 ---
Inside the Feature Transformer
MLP
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
FC = Fully Connected (Linear)
A = Activation (Nonlinear)
(HCMUT)  MLP  August10,2026  10 / 24

--- PAGE 11 ---
Inside the Feature Transformer
MLP
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Notes
In MLP, the Feature Transformer is a stack of 0 to many pairs [FC + A]; each pair
[FC + A] is called a layer.
If 0 layers are used, then MLP reduces to a simple linear model:
Linear Regression (for regression head),
(HCMUT) Logistic Regression (for binary classificationMLP  head)  August10,2026  11 / 24

--- PAGE 12 ---
MLP: Forward Pass
MLP
LinearRegression
andLogistic
Regression:  Each hidden layer computes:
Recap
MLP:
Computational  h(l) = ϕ(W(l)h(l−1) + b(l)), l = 1, . . . , L
ArchitectureView
MLP:
Mathematical  Input: h(0) = x (feature vector).
Model
MLP:Layers  ϕ(·): nonlinear activation (ReLU, sigmoid, tanh, ...).
MLP:Summary  Interpretation: alternating linear + nonlinear transforms build new features.
(HCMUT)  MLP  August10,2026  12 / 24

--- PAGE 13 ---
MLP: Output Layer
MLP
LinearRegression  Classification (Softmax)
andLogistic
Regression:
Recap  Regression  ⊤   +
exp(w h(L)  b )
MLP:  pˆ =  k  k
Computational  (L+1) (L)  (L+1)  k  P exp(w ⊤h(L) + b )
ArchitectureView  yˆ = W  h  + b  j  j  j
MLP:  for k = 1, . . . , K
Mathematical
Model
MLP:Layers
MLP:Summary  Final head = linear mapping from learned features.
Regression: outputs real values.
Classification: outputs class probabilities.
(HCMUT)  MLP  August10,2026  13 / 24

--- PAGE 14 ---
MLP as Function Composition
MLP
LinearRegression
andLogistic
Regression:
Recap  General form:
MLP:  f (x; θ) = f (L+1) ◦ ϕ ◦ f (L) ◦· · · ◦ ϕ ◦ f (1)(x)
Computational
ArchitectureView  (l)  (l)  (l)
Each f (u) = W u + b .
MLP:
Mathematical  MLP = composition of linear transforms and nonlinear activations.
Model
MLP:Layers  Key insight: More layers ⇒ higher representation power (ability to model complex
MLP:Summary  nonlinear patterns).
(HCMUT)  MLP  August10,2026  14 / 24

--- PAGE 15 ---
Fully Connected (Linear) Layer — Math
MLP  Vector (single sample): for x ∈ RN, W ∈ RM×N, b ∈ RM
y = Wx + b ∈ RM
LinearRegression
andLogistic  RB×N
Regression:  Matrix (mini-batch): for X ∈  (rows are samples)
Recap
MLP:  Y = XW⊤ + 1b⊤ ∈ RB×M
Computational
ArchitectureView
MLP:  where 1 ∈ RB (broadcasting adds the bias to each row).
Mathematical
Model
MLP:Layers  Remarks
MLP:Summary  FC is a linear mapping; no nonlinearity is applied here.
Stacking only FC layers (without activations) collapses to a single FC.
Parameter count: M × N (weights) +M (biases).
Bias can be absorbed by feature augmentation: x˜ = [x; 1],W˜ = [W b].
Common shapes: input (B, N), weight (M, N), output (B, M).
(HCMUT)  MLP  August10,2026  15 / 24

--- PAGE 16 ---
Fully Connected (Linear) Layer — Implementations
MLP  NumPy
LinearRegression  import numpy as np
andLogistic
Regression:  # Shapes : x : (N, ) , X: (B,N) , W: (M,N) , b : (M, )
Recap
y = W @ x + b
MLP:
Computational  Y = X @ W.T + b # mini−batch ( broadcasts b over rows )
ArchitectureView
MLP:
Mathematical
Model  PyTorch
MLP:Layers
MLP:Summary
import torch
N, M = 128 , 64
fc = torch . nn . Linear (N, M, b i a s=True )
x = torch . randn (32 , N) # batch of 32
y = f c ( x )  # shape : (32 , M)
# Equivalent manual form :
y2 = x @ fc . weight .T + fc . b i a s
(HCMUT)  MLP  August10,2026  16 / 24

--- PAGE 17 ---
Fully Connected (Linear) Layer — Implementations
MLP
LinearRegression
andLogistic  Keras (TensorFlow)
Regression:
Recap
MLP:
Computational  from t e n s o r f l o w . keras import l a y e r s , models , Input
ArchitectureView
MLP:
Mathematical  N, M = 128 , 64
Model
inp = Input ( shape=(N, ) )
MLP:Layers
MLP:Summary  out = l a y e r s . Dense (M, u s e b i a s=True )( inp )
model = models . Model ( inp , out )
(HCMUT)  MLP  August10,2026  17 / 24

--- PAGE 18 ---
Fully Connected (Linear) Layer — Diagram (N = 4, M = 3)
MLP
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Calculation
Each output neuron yj:
4
y = XW x + b
j  j,i i  j
i=1
(HCMUT)  MLP  August10,2026  18 / 24

--- PAGE 19 ---
Activation: Sigmoid
MLP  Definition σ(z) =  1
1+e−z
Derivative σ′(z) = σ(z)(1 − σ(z))
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Notes
Range (0, 1), probabilistic interpretation.
Saturates for large |z| ⇒ vanishing gradients.
Not zero-centered.
(HCMUT)  MLP  August10,2026  19 / 24

--- PAGE 20 ---
Activation: Tanh
MLP  Definition tanh(z) = ez−e−z
ez+e−z
Derivative d tanh(z) = 1 − tanh2(z)
LinearRegression  dz
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Notes
Range (−1, 1), zero-centered.
Still saturates for large |z|.
(HCMUT)  MLP  August10,2026  20 / 24

--- PAGE 21 ---
Activation: ReLU
MLP  Definition ReLU(z) = max(0, z)
Derivative
(0, z < 0
LinearRegression  ReLU′(z) =  (at z = 0 set to 0 or 1)
andLogistic
Regression:  1, z > 0
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Notes
Simple, efficient; mitigates vanishing gradients.
Risk of ”dead neurons” (z < 0).
(HCMUT)  MLP  August10,2026  21 / 24

--- PAGE 22 ---
Activation: Leaky ReLU
MLP
Definition (with slope α ∈ (0, 1), e.g., 0.01)
LinearRegression
andLogistic  (z,  z ≥ 0,
Regression:  LReLU(z) =
Recap  αz, z < 0.
MLP:
Computational
ArchitectureView  Derivative
MLP:  (1, z > 0,
Mathematical  LReLU′(z) =
Model  α, z < 0.
MLP:Layers
MLP:Summary
Notes
Avoids dead neurons by keeping a small
negative slope.
Behaves like ReLU when α → 0.
(HCMUT)  MLP  August10,2026  22 / 24

--- PAGE 23 ---
Activation: SiLU (Swish)
MLP  Definition SiLU(z) = zσ(z), σ(z) =  1
1+e−z
Derivative d [zσ(z)] = σ(z) + zσ(z)(1 − σ(z))
dz
LinearRegression
andLogistic
Regression:
Recap
MLP:
Computational
ArchitectureView
MLP:
Mathematical
Model
MLP:Layers
MLP:Summary
Notes
Smooth, non-monotonic; strong empirical performance.
(HCMUT)Widely used in modern architecturesMLP(e g ConvNets/TransformersAugustvariants)10,2026  23 / 24

--- PAGE 24 ---
MLP: Summary
MLP
LinearRegression  Architecture View: MLP = Feature Transformer (stack of [FC + Activation] layers)
andLogistic  + a simple output head (regression or classification).
Regression:
Recap
MLP:  Mathematical Model: Each hidden layer applies a linear mapping followed by a
Computational  non-linear activation. Overall: composition of affine + nonlinear transformations.
ArchitectureView
MLP:  Representation Power: With enough hidden units, MLPs can approximate any
Mathematical
Model  continuous function (Universal Approximation Theorem).
MLP:Layers  Comparison to Linear/Logistic Regression: Adds nonlinear feature transformation
MLP:Summary
⇒ can model complex, nonlinear patterns.
Limitations: Requires careful training (optimization, regularization). Prone to
overfitting without sufficient data or regularization.
(HCMUT)  MLP  August10,2026  24 / 24

