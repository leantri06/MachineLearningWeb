# C3-TrainingANN.pdf

- Pages: 64
- Type: slide

## Table of Contents
- Problem Setup (p.3)
- Training Process (p.13)
- Optimization: Common Variants (p.21)
- Training Techniques (p.53)
- Practical Considerations (p.59)
- Summary (p.63)

--- PAGE 1 ---
Training
Algorithms
ProblemSetup
TrainingProcess
Training Algorithms
Optimization:
CommonVariants
Training
Techniques
Practical
Considerations
Summary
Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 10, 2026
(HCMUT)  TrainingAlgorithms  August10,2026  1 / 64

--- PAGE 2 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  2 / 64

--- PAGE 3 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  3 / 64

--- PAGE 4 ---
Training Setup
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Training
Techniques
Practical
Considerations
Figure: Training Diagram
Summary
Goal: learn parameters θ = {W, b} to minimize a loss function.
Typical losses:
Regression: Mean Squared Error (MSE).
Classification: Binary Cross-Entropy (BCE) or Categorical Cross-Entropy.
(HCMUT)  TrainingAlgorithms  August10,2026  4 / 64

--- PAGE 5 ---
Loss Surface
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Training
Techniques
Practical
Considerations
Summary
Figure: Loss Surface with Gradient Descent Path & Floor Contours
Visualizes the high-dimensional objective function L(W1, W2) over parameter space.
Demonstrates the trajectory of Gradient Descent (GD Path) along the loss landscape
down to floor contours.
(HCMUT)  TrainingAlgorithms  August10,2026  5 / 64

--- PAGE 6 ---
Regression Losses
Training
Algorithms
ProblemSetup  Notation: dataset {(x , y )}n , prediction yˆ = f (x ).
i i i=1  i  θ i
TrainingProcess
Optimization:  Mean Squared Error (MSE)
CommonVariants
Training  n
Techniques  1
L  =  X(y − yˆ)2
Practical  MSE  n  i  i
Considerations
i=1
Summary
Meaning: penalizes squared error, amplifies large mistakes.
Note: sensitive to outliers; suitable if noise ∼N(0, σ2).
(HCMUT)  TrainingAlgorithms  August10,2026  6 / 64

--- PAGE 7 ---
Regression Losses
Training
Algorithms
ProblemSetup  Notation: dataset {(x , y )}n , prediction yˆ = f (x ).
TrainingProcess  i i i=1  i  θ i
Optimization:  Mean Absolute Error (MAE)
CommonVariants
Training  n
Techniques  1
L  =  X|y − yˆ|
Practical  MAE  n  i  i
Considerations
i=1
Summary
Meaning: measures absolute error, more robust to outliers.
Note: not differentiable at 0; may converge slower than MSE.
(HCMUT)  TrainingAlgorithms  August10,2026  7 / 64

--- PAGE 8 ---
Regression Losses
Training
Algorithms
ProblemSetup  Notation: dataset {(x , y )}n , prediction yˆ = f (x ).
i i i=1  i  θ i
TrainingProcess
Optimization:  Huber Loss
CommonVariants
Training  (1e2  if |e | ≤ δ
Techniques  L (e ) = 2 i  i
δ i  δ(|e | − 1δ) if |e | > δ
Practical  i  2  i
Considerations
Summary  with ei = yi − yˆi
Meaning: combines MSE (small errors) and MAE (large errors).
Note: hyperparameter δ controls sensitivity to outliers.
(HCMUT)  TrainingAlgorithms  August10,2026  8 / 64

--- PAGE 9 ---
Binary Classification Loss
Training
Algorithms  R  1
Notation: label yi ∈{0, 1}, logit zi ∈ , probability pi = σ(zi) =  .
1+e−zi
ProblemSetup
Binary Cross-Entropy (BCE)
TrainingProcess
Optimization:  n
CommonVariants  1
L  = − X[y log p + (1 − y ) log(1 − p )]
Training  BCE  n  i  i  i  i
Techniques  i=1
Practical
Considerations
Summary  Meaning: maximizes Bernoulli likelihood; penalizes confident but wrong predictions.
Note: use stable logits version to avoid overflow:
1 n
L  =  X(max(0, z ) − y z + log(1 + e−|zi|))
BCE-Logits  n  i  i i
i=1
(HCMUT)  TrainingAlgorithms  August10,2026  9 / 64

--- PAGE 10 ---
Binary Classification Loss
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Notation: label y ∈{0, 1}, logit z ∈ R, probability p = σ(z ) =  1 .
CommonVariants  i  i  i  i  1+e−zi
Training  Class imbalance: apply class weights or pos weight.
Techniques
Practical  Threshold: default 0.5, may tune via ROC/PR.
Considerations
Summary  Regularization: (L2, dropout) helps prevent overfitting.
(HCMUT)  TrainingAlgorithms  August10,2026  10 / 64

--- PAGE 11 ---
Multiclass Classification Loss
Training
Algorithms
Notation: K classes, one-hot label y ∈{0, 1}K, logits z ∈ RK, probabilities
ProblemSetup  i  i
TrainingProcess  pik = softmax(zi)k.
Optimization:
CommonVariants  Categorical Cross-Entropy (CE)
Training
Techniques
1 n K  1 n
Practical  XX  X
Considerations  LCE = −  yik log pik = −  log pi,y
n  n  i
Summary  i=1 k=1  i=1
Meaning: maximizes Multinoulli likelihood.
Note: always use logits version (softmax+CE combined) for stability.
(HCMUT)  TrainingAlgorithms  August10,2026  11 / 64

--- PAGE 12 ---
Multiclass Classification Loss
Training  Notation: K classes, one-hot label y ∈{0, 1}K, logits z ∈ RK, probabilities
Algorithms  i  i
pik = softmax(zi)k.
ProblemSetup
Label Smoothing
TrainingProcess
Optimization:  Replace one-hot: y  = 1 − ϵ, others y = ϵ
CommonVariants  i,yi  ik  K−1
Training  Meaning: prevents overconfidence, improves generalization.
Techniques
Practical
Considerations  Focal Loss
Summary
1 n
L  = − Xα (1 − p )γ log p
Focal  n  yi  i,yi  i,yi
i=1
Meaning: focuses on hard examples (pi,y small).
i
Note: parameters γ ≥ 0 (focusing) and αk (class balance).
(HCMUT)  TrainingAlgorithms  August10,2026  12 / 64

--- PAGE 13 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  13 / 64

--- PAGE 14 ---
Training Process: Overview
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Goal: optimize parameters θ = {W , b} to minimize loss L.
CommonVariants
Training  Direct minimization is infeasible due to:
Techniques
Practical  Non-linear models (e.g., deep networks).
Considerations  High-dimensional parameter space.
Summary  Solution: iterative procedure based on gradients.
(HCMUT)  TrainingAlgorithms  August10,2026  14 / 64

--- PAGE 15 ---
Why Three Steps?
Training
Algorithms
ProblemSetup  Forward pass: compute predictions yˆ and evaluate loss L.
TrainingProcess  Backward pass: compute gradients ∇ L via backpropagation.
θ
Optimization:
CommonVariants  Update step: adjust parameters θ using an optimizer (e.g., SGD, Adam).
Training
Techniques
Key Idea
Practical
Considerations
Splitting into 3 steps ensures:
Summary
Clear separation of computation and optimization.
Efficient reuse of intermediate activations.
Scalable training for large models.
(HCMUT)  TrainingAlgorithms  August10,2026  15 / 64

--- PAGE 16 ---
Forward Pass
Training
Algorithms
ProblemSetup
TrainingProcess  Input vector: xi
Optimization:  Prediction: yˆ = f (x )
CommonVariants  i  θ i
Training  Loss function: L = 1 Pn l(y , ˆy )
Techniques  n  i=1  i i
Practical
Considerations  Purpose
Summary
Compute outputs from current parameters.
Measure discrepancy between prediction and ground truth.
(HCMUT)  TrainingAlgorithms  August10,2026  16 / 64

--- PAGE 17 ---
Backward Pass
Training
Algorithms
ProblemSetup  Goal: compute gradients ∇θL.
TrainingProcess  Use chain rule through computational graph (backpropagation).
Optimization:
CommonVariants
Training  Example
Techniques
Practical  For parameter w ∈ W :
Considerations  ∂L  ∂L ∂yˆ ∂z
Summary  =  ·  ·
∂w  ∂yˆ ∂z ∂w
Requires saving intermediate activations during forward pass.
Gradients indicate ”direction of steepest ascent” of loss.
(HCMUT)  TrainingAlgorithms  August10,2026  17 / 64

--- PAGE 18 ---
Update Step
Training
Algorithms  Parameters are updated using optimizer.
Stochastic Gradient Descent (SGD):
ProblemSetup
TrainingProcess
θ ← θ − η∇θL
Optimization:
CommonVariants
Training  Adam (adaptive method):
Techniques
Practical  2
Considerations  mt = β1mt−1 + (1 − β1)∇θL, vt = β2vt−1 + (1 − β2)(∇θL)
Summary
mt
θ ← θ − η√
vt + ϵ
Purpose
Iteratively refine parameters until convergence (loss minimized).
(HCMUT)  TrainingAlgorithms  August10,2026  18 / 64

--- PAGE 19 ---
Pseudocode: SGD Training Algorithm
Training
Algorithms
Inputs: Dataset {(x , y )}n , model f , loss l(·, ·), learning rate η, epochs E, mini-batch
i i i=1  θ
ProblemSetup  size B.
TrainingProcess
Optimization:  1 Initialize parameters θ.
CommonVariants  for epoch = 1 to E do
Training  2
Techniques  1 Shuffle the dataset and split into mini-batches of size B.
Practical  2 for each mini-batch (X, y) do
Considerations
Forward: yˆ ← fθ(X)
Summary
Loss: L ← l(y, ˆy)
Backward: compute gradients ∇θL
Update (SGD): θ ← θ −η∇θL
3 end for
3 end for
(HCMUT)  TrainingAlgorithms  August10,2026  19 / 64

--- PAGE 20 ---
Notes on Training Terminology
Training
Algorithms
Key Concepts
ProblemSetup
Mini-batch: a small subset of the training dataset used in one
TrainingProcess
Optimization:  forward-backward-update cycle. Balances efficiency and gradient stability.
CommonVariants
Epoch: one complete pass through the entire training dataset (all mini-batches).
Training
Techniques  Iteration (step): one update of parameters using a single mini-batch.
Practical
Considerations  Learning rate η: step size for parameter updates; too large → divergence, too small
Summary  → slow convergence.
Momentum: technique to smooth updates by accumulating past gradients, reducing
oscillations.
Learning rate schedule: strategy to adjust η during training (e.g., decay, cosine
annealing).
(HCMUT)  TrainingAlgorithms  August10,2026  20 / 64

--- PAGE 21 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  21 / 64

--- PAGE 22 ---
Optimization Landscape
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Training
Techniques
Practical
Considerations
Summary
Notes
Popularity: Adam/AdamW → default in modern practice; SGD+Momentum still
(HCMUT)strong in vision  TrainingAlgorithms  August10,2026  22 / 64

--- PAGE 23 ---
SGD with Momentum — Update
Training
Algorithms
Formula
ProblemSetup
TrainingProcess  gt = ∇θLt(θ), vt = µvt−1 + gt, θ ← θ − ηvt
Optimization:
CommonVariants
θ: parameter vector (e.g., {W , b}).
Training
Techniques  g : gradient on current mini-batch.
Practical  t
Considerations  v : momentum (velocity) vector.
t
Summary
Initialization: set v0 = 0 at the beginning of training.
Note
vt is recursive: each update depends on previous momentum vt−1. Initialization with zero
is standard; after several steps, vt accumulates a smoothed history of past gradients.
(HCMUT)  TrainingAlgorithms  August10,2026  23 / 64

--- PAGE 24 ---
SGD with Momentum — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Terms
CommonVariants
Training  µ: momentum coefficient, scalar. Typical range: 0.8–0.99 (commonly 0.9).
Techniques
Practical  η: learning rate, scalar. Task-dependent; try 10−3–10−1 with schedule (cosine, step).
Considerations
Summary  λ: weight decay (optional). Often 10−4 in CNN training from scratch.
(HCMUT)  TrainingAlgorithms  August10,2026  24 / 64

--- PAGE 25 ---
SGD with Momentum — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why Momentum?
CommonVariants
Training  Accumulates a running direction (inertia).
Techniques
Practical  Dampens oscillations across steep directions.
Considerations
Accelerates along shallow valleys.
Summary
More stable than vanilla SGD in ill-conditioned landscapes.
(HCMUT)  TrainingAlgorithms  August10,2026  25 / 64

--- PAGE 26 ---
SGD with Momentum — Usage
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Practical Notes
CommonVariants
Training  Strong baseline for CNNs; often generalizes better than adaptive methods.
Techniques
Practical  Pair with cosine decay + warmup for learning rate.
Considerations
Tune η first, then adjust µ and λ.
Summary
Scale η with batch size (linear rule as heuristic).
(HCMUT)  TrainingAlgorithms  August10,2026  26 / 64

--- PAGE 27 ---
Nesterov Accelerated Gradient (NAG) — Update
Training
Algorithms
ProblemSetup
TrainingProcess  Formula
Optimization:
CommonVariants  g = ∇ L(θ − ηµv  ), v = µv   + g , θ ← θ − ηv
Training  t  θ  t−1  t  t−1  t  t
Techniques
Practical  θ: parameter vector.
Considerations
Summary  gt: gradient evaluated at the lookahead position.
vt: momentum (velocity) vector.
Initialization: set v0 = 0.
(HCMUT)  TrainingAlgorithms  August10,2026  27 / 64

--- PAGE 28 ---
Nesterov Accelerated Gradient (NAG) — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants  Terms
Training
Techniques  µ: momentum coefficient, scalar. Typical range: 0.8–0.99 (commonly 0.9).
Practical
Considerations  η: learning rate, scalar. Similar scale as in SGD with momentum; tune carefully.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  28 / 64

--- PAGE 29 ---
Nesterov Accelerated Gradient (NAG) — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why Nesterov?
CommonVariants
Training
Techniques  Anticipates the effect of the momentum step (lookahead).
Practical  Provides a correction before moving, often leading to faster convergence.
Considerations
Summary  Reduces overshoot compared to classical momentum.
(HCMUT)  TrainingAlgorithms  August10,2026  29 / 64

--- PAGE 30 ---
Nesterov Accelerated Gradient (NAG) — Usage
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Practical Notes
CommonVariants
Training  Often faster than vanilla momentum in convex and smooth settings.
Techniques
Practical  More sensitive to learning rate η; careful tuning needed.
Considerations
Used in vision tasks and sometimes in RNN training.
Summary
Common default: µ = 0.9, cosine LR decay with warmup.
(HCMUT)  TrainingAlgorithms  August10,2026  30 / 64

--- PAGE 31 ---
AdaGrad — Update
Training
Algorithms
ProblemSetup  Formula
TrainingProcess
Optimization:  G = G   + g2
CommonVariants  t  t−1  t
Training  gt
Techniques  θ ← θ − η√
Gt + ϵ
Practical
Considerations
Summary  g : gradient at step t (element-wise squared in g2).
t  t
Gt: accumulated sum of squared gradients (per parameter).
θ: parameter vector.
Initialization: set G0 = 0.
(HCMUT)  TrainingAlgorithms  August10,2026  31 / 64

--- PAGE 32 ---
AdaGrad — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants  Terms
Training
Techniques  η: global learning rate (scalar). Typical start: 0.01 or 0.1.
Practical
Considerations  ϵ: small constant for numerical stability, e.g., 10−8.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  32 / 64

--- PAGE 33 ---
AdaGrad — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why AdaGrad?
CommonVariants
Training  Adapts learning rate for each parameter individually.
Techniques
Practical  Frequent features → smaller effective step size. Infrequent features → larger effective
Considerations  step size.
Summary
Naturally well-suited for sparse data (e.g., text / NLP).
(HCMUT)  TrainingAlgorithms  August10,2026  33 / 64

--- PAGE 34 ---
AdaGrad — Usage
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Practical Notes
CommonVariants
Training  Good choice for sparse features or embeddings.
Techniques
Practical  Main drawback: effective learning rate decays monotonically, can stall long training.
Considerations
Rarely used for deep networks today; mostly replaced by RMSProp/Adam.
Summary
Still relevant in NLP and recommendation tasks with sparse gradients.
(HCMUT)  TrainingAlgorithms  August10,2026  34 / 64

--- PAGE 35 ---
RMSProp — Update
Training
Algorithms
ProblemSetup  Formula
TrainingProcess
Optimization:  s = ρs   + (1 − ρ)g2
CommonVariants  t  t−1  t
Training  gt
Techniques  θ ← θ − η√
st + ϵ
Practical
Considerations
Summary  θ: parameter vector.
gt: gradient at step t.
st: exponentially decayed average of squared gradients.
Initialization: set s0 = 0.
(HCMUT)  TrainingAlgorithms  August10,2026  35 / 64

--- PAGE 36 ---
RMSProp — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Terms
CommonVariants
Training  η: learning rate (scalar). Typical range: 10−4–10−2.
Techniques
Practical  ρ: decay rate (forgetting factor). Commonly 0.9.
Considerations
Summary  ϵ: small constant for stability, e.g., 10−8.
(HCMUT)  TrainingAlgorithms  August10,2026  36 / 64

--- PAGE 37 ---
RMSProp — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why RMSProp?
CommonVariants
Training  Fixes AdaGrad’s issue of monotonically decaying learning rates.
Techniques
Practical  Maintains a moving average of squared gradients.
Considerations
Effectively adapts learning rate per parameter in non-stationary problems.
Summary
Provides more stable training for deep neural nets.
(HCMUT)  TrainingAlgorithms  August10,2026  37 / 64

--- PAGE 38 ---
RMSProp — Usage
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Practical Notes
CommonVariants
Training  Well-suited for non-stationary objectives (e.g., RNN training).
Techniques
Practical  Popular choice before Adam; still used in reinforcement learning.
Considerations
Tune η and ρ carefully; defaults often η = 0.001, ρ = 0.9.
Summary
Consider combining with momentum for improved stability.
(HCMUT)  TrainingAlgorithms  August10,2026  38 / 64

--- PAGE 39 ---
Adam — Update
Training
Algorithms  Formula
ProblemSetup  m = β m   + (1 − β )g , v = β v   + (1 − β )g2
t  1 t−1  1 t  t  2 t−1  2 t
TrainingProcess
mt  vt
Optimization:  mˆ =  , vˆ =
CommonVariants  t  1 − βt  t  1 − βt
Training  1  2
Techniques  mˆ
θ ← θ − η√ t
Practical
Considerations  vˆt + ϵ
Summary
θ: parameter vector; gt: gradient at step t.
mt: exponential moving average of gradients (first moment).
vt: exponential moving average of squared gradients (second moment).
mˆt, ˆvt: bias-corrected estimates.
Initialization: m0 = 0, v0 = 0.
(HCMUT)  TrainingAlgorithms  August10,2026  39 / 64

--- PAGE 40 ---
Adam — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Typical Settings
CommonVariants
Training  η: learning rate (default 0.001).
Techniques
Practical  β1: decay for first moment (default 0.9).
Considerations
β2: decay for second moment (default 0.999).
Summary
ϵ: stability constant (default 10−8).
(HCMUT)  TrainingAlgorithms  August10,2026  40 / 64

--- PAGE 41 ---
Adam — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why Adam?
CommonVariants
Training  Combines benefits of Momentum (first moment) and RMSProp (second moment).
Techniques
Practical  Adaptive per-parameter learning rates.
Considerations
Bias-correction ensures stability in early iterations.
Summary
Usually fast and robust across many tasks.
(HCMUT)  TrainingAlgorithms  August10,2026  41 / 64

--- PAGE 42 ---
Adam — Usage
Training
Algorithms
ProblemSetup
TrainingProcess  Practical Notes
Optimization:  Default optimizer in many frameworks (PyTorch, TensorFlow).
CommonVariants
Training  Works well out-of-the-box for NLP and RL tasks.
Techniques
Practical  Can overfit or lead to poor generalization without weight decay.
Considerations
Summary  Often combined with learning rate schedules (cosine decay, warmup).
For vision models (CNNs, transformers), AdamW (decoupled weight decay) is
preferred.
(HCMUT)  TrainingAlgorithms  August10,2026  42 / 64

--- PAGE 43 ---
AdamW — Update
Training
Algorithms
ProblemSetup  Formula
TrainingProcess
mˆt
Optimization:  θ ← (1 − ηλ)θ − η√
CommonVariants  vˆ + ϵ
Training  t
Techniques
Practical  mˆt: bias-corrected first moment estimate.
Considerations
Summary  vˆt: bias-corrected second moment estimate.
η: learning rate.
λ: weight decay coefficient.
Initialization: same as Adam (m0 = 0, v0 = 0).
(HCMUT)  TrainingAlgorithms  August10,2026  43 / 64

--- PAGE 44 ---
AdamW — Hyperparameters
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Typical Settings
CommonVariants
Training  η: default 10−3 (transformers often 2 × 10−4 to 5 × 10−5).
Techniques
Practical  β1 = 0.9, β2 = 0.999 (same as Adam).
Considerations
ϵ = 10−8 for stability.
Summary
λ: weight decay, often 0.01 for large models.
(HCMUT)  TrainingAlgorithms  August10,2026  44 / 64

--- PAGE 45 ---
AdamW — Intuition
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Why AdamW?
CommonVariants
Training  In Adam, adding L2 regularization inside the loss couples it with adaptive step sizes →
Techniques
suboptimal.
Practical
Considerations  AdamW decouples weight decay from the gradient update.
Summary
This yields better control of regularization and significantly improves generalization.
(HCMUT)  TrainingAlgorithms  August10,2026  45 / 64

--- PAGE 46 ---
AdamW — Usage
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Practical Notes
CommonVariants
Training  Default optimizer for transformers (e.g., BERT, GPT) and modern vision backbones.
Techniques
Practical  Usually paired with cosine learning rate schedule + warmup steps.
Considerations
Tune weight decay carefully (typical 0.01, but can vary).
Summary
Outperforms Adam in most large-scale training scenarios.
(HCMUT)  TrainingAlgorithms  August10,2026  46 / 64

--- PAGE 47 ---
Nadam
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Idea: Nesterov-style correction on Adam’s momentum.
Training
Techniques  Effect: sometimes slightly faster than Adam in practice.
Practical
Considerations  Tip: start from Adam’s best LR/schedule; small gains, task-dependent.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  47 / 64

--- PAGE 48 ---
Adafactor (Memory-Efficient)
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Factorized second moment for matrices (approx. vt by row/col stats).
Training
Techniques  Pros: drastically reduced memory; suitable for very large models.
Practical
Considerations  Notes: pair with LR schedule (no fixed η); used in T5 training.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  48 / 64

--- PAGE 49 ---
LAMB (Large-Batch Training)
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Trust ratio: layer-wise scaling for stable updates at huge batch sizes.
Training
Techniques  Use: pretraining with batch > 1k; combine with warmup + cosine decay.
Practical
Considerations  Caveat: more hyperparams; verify accuracy parity with smaller-batch baselines.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  49 / 64

--- PAGE 50 ---
SAM: Sharpness-Aware Minimization
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants  Objective: prefer flat minima by penalizing sharpness.
Training  Mechanism: inner ascent to worst-case in a neighborhood, then descent.
Techniques
Practical  Pros: better generalization; Cost: ≈ 2× compute per step.
Considerations
Summary  Variants: ASAM, GSAM; can wrap around SGD/AdamW.
(HCMUT)  TrainingAlgorithms  August10,2026  50 / 64

--- PAGE 51 ---
Lion (Sign-Based Momentum)
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants
Update: uses sign(mt) for parameter step (memory-light).
Training
Techniques  Pros: strong on vision; reduces second-moment storage.
Practical
Considerations  Notes: newer; compare to AdamW on your task.
Summary
(HCMUT)  TrainingAlgorithms  August10,2026  51 / 64

--- PAGE 52 ---
Summary & Choosing the Optimizer
Training
Algorithms
General default: AdamW + cosine LR + warmup; tune weight decay.
ProblemSetup
Vision (from-scratch CNNs): SGD + Momentum often best generalization.
TrainingProcess
Optimization:  Large-batch pretraining: LAMB (or AdamW + careful scaling) + warmup.
CommonVariants
Training  Sparse features / NLP classic: AdaGrad / RMSProp still relevant.
Techniques
Flat minima / robustness: SAM (wrap your base optimizer).
Practical
Considerations  Memory-limited large models: Adafactor; New trials: Lion.
Summary
Practical Tips
Schedule matters (cosine, step, one-cycle); always try warmup.
Tune η first, then decay/momentum; log training curves and validate frequently.
(HCMUT)  TrainingAlgorithms  August10,2026  52 / 64

--- PAGE 53 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  53 / 64

--- PAGE 54 ---
Training Techniques
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Learning rate scheduling: step decay, cosine annealing, warm restarts.
CommonVariants  Regularization:
Training
Techniques  L2 (weight decay).
Practical  Dropout.
Considerations
Summary  Normalization: Batch Norm, LayerNorm.
Early stopping: stop when validation error increases.
(HCMUT)  TrainingAlgorithms  August10,2026  54 / 64

--- PAGE 55 ---
Learning Rate Scheduling
Training
Algorithms
ProblemSetup  Idea
TrainingProcess
Adjust η dynamically during training to balance exploration vs. convergence.
Optimization:
CommonVariants
Training  Step decay: reduce η by a factor every k epochs. Common in CNN training.
Techniques
Practical  Cosine annealing: η = 1η 1 + cos t π. Smooth decay; often with warmup.
Considerations  t  2 0  T
Summary  Warm restarts: periodically reset η to a higher value → escape sharp minima.
Notes
Schedules strongly affect convergence speed and generalization.
(HCMUT)  TrainingAlgorithms  August10,2026  55 / 64

--- PAGE 56 ---
Regularization
Training
Algorithms
Why?
ProblemSetup
TrainingProcess  Prevent overfitting by constraining model capacity.
Optimization:
CommonVariants  λ  2
L2 penalty (weight decay): Add ||θ|| to loss. Equivalent to multiplicative
Training  2
Techniques  shrinkage in AdamW. Typical λ: 10−4–10−2.
Practical  Dropout: Randomly set activations to zero during training. Forces network to not
Considerations
Summary  rely on single neurons. Drop prob. p = 0.1–0.5.
Notes
Both methods can be combined; dropout less used in modern transformers (replaced by
normalization + data augmentation).
(HCMUT)  TrainingAlgorithms  August10,2026  56 / 64

--- PAGE 57 ---
Normalization
Training
Algorithms
Why?
ProblemSetup
TrainingProcess  Stabilize training by reducing internal covariate shift.
Optimization:
CommonVariants
BatchNorm: normalize activations across batch. Works well for CNNs; depends on
Training
Techniques  batch size.
Practical
Considerations  LayerNorm: normalize across features per sample. Common in transformers;
Summary  independent of batch size.
Notes
Normalization smooths the optimization landscape, allows larger η, and improves
convergence.
(HCMUT)  TrainingAlgorithms  August10,2026  57 / 64

--- PAGE 58 ---
Early Stopping
Training
Algorithms
ProblemSetup  Idea
TrainingProcess
Stop training when validation error no longer decreases (to avoid overfitting).
Optimization:
CommonVariants
Training  Monitor validation loss or accuracy each epoch.
Techniques
Practical  If no improvement for p epochs (patience), stop training.
Considerations
Summary  Save best model weights (checkpointing).
Notes
Simple and effective; acts as a form of implicit regularization.
(HCMUT)  TrainingAlgorithms  August10,2026  58 / 64

--- PAGE 59 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  59 / 64

--- PAGE 60 ---
Practical Considerations — Initialization
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:  Initialization
CommonVariants
Training  Proper weight initialization stabilizes variance across layers.
Techniques
Practical  Xavier (Glorot): suitable for sigmoid/tanh activations.
Considerations
Summary  He (Kaiming): designed for ReLU and variants.
(HCMUT)  TrainingAlgorithms  August10,2026  60 / 64

--- PAGE 61 ---
Practical Considerations — Gradients
Training
Algorithms
ProblemSetup
TrainingProcess  Vanishing Gradients
Optimization:  Gradients shrink as they backprop through deep networks.
CommonVariants
Training  Mitigation: ReLU activations, residual connections, normalization layers.
Techniques
Practical
Considerations
Exploding Gradients
Summary
Gradients grow uncontrollably, causing unstable updates.
Mitigation: gradient clipping, careful initialization.
(HCMUT)  TrainingAlgorithms  August10,2026  61 / 64

--- PAGE 62 ---
Practical Considerations — Batch Size
Training
Algorithms
ProblemSetup
TrainingProcess
Optimization:
CommonVariants  Batch Size Trade-off
Training
Techniques  Small batches: noisier updates, slower throughput, often better generalization.
Practical  Large batches: faster throughput, smoother gradients, but risk poorer generalization.
Considerations
Summary  Requires careful learning rate scaling (linear scaling rule).
(HCMUT)  TrainingAlgorithms  August10,2026  62 / 64

--- PAGE 63 ---
Content
Training
Algorithms
1 Problem Setup
ProblemSetup
TrainingProcess
Optimization:  2 Training Process
CommonVariants
Training
Techniques  3 Optimization: Common Variants
Practical
Considerations
Summary  4 Training Techniques
5 Practical Considerations
6 Summary
(HCMUT)  TrainingAlgorithms  August10,2026  63 / 64

--- PAGE 64 ---
Training Neural Networks: Summary
Training
Algorithms
Key Points
ProblemSetup  Training loop consists of:
TrainingProcess
Optimization:  Forward pass: compute predictions.
CommonVariants  Loss computation: measure error vs. ground truth.
Training  Backward pass: compute gradients (backpropagation).
Techniques
Update step: adjust weights with optimizer.
Practical
Considerations  Choice of optimizer, learning rate schedule, and regularization strongly influences
Summary
convergence and generalization.
Validation monitoring is essential to detect overfitting and apply early stopping.
Pipeline:
Data → Forward → Loss → Backward → Update → Repeat
(HCMUT)  TrainingAlgorithms  August10,2026  64 / 64

