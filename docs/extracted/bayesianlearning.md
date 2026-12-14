# BayesianLearning.pdf

- Pages: 30
- Type: slide

## Table of Contents
- Introduction (p.3)
- Bayes Rule (p.8)
- Parameter Estimation (p.11)
- Parameter Estimation: Example (p.16)
- Priors in Bayesian Learning (p.23)
- Naive Bayes - Short Intro (p.27)

--- PAGE 1 ---
Bayesian
Learning
Introduction
BayesRule
Bayesian Learning
Parameter
Estimation
Parameter
Estimation:
Example
PriorsinBayesian
Learning
NaiveBayes-  Faculty of Computer Science & Engineering
ShortIntro  Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
September 19, 2026
(HCMUT)  BayesianLearning  September19,2026  1 / 30

--- PAGE 2 ---
Content
Bayesian
Learning
1 Introduction
Introduction
BayesRule
Parameter  2 Bayes Rule
Estimation
Parameter
Estimation:  3 Parameter Estimation
Example
PriorsinBayesian
Learning  4 Parameter Estimation: Example
NaiveBayes-
ShortIntro
5 Priors in Bayesian Learning
6 Naive Bayes - Short Intro
(HCMUT)  BayesianLearning  September19,2026  2 / 30

--- PAGE 3 ---
Bayesian Learning
Bayesian
Learning
Introduction
BayesRule
Parameter  Learning is formulated as the manipulation of probabilities to evaluate and compare
Estimation  hypotheses.
Parameter
Estimation:  All quantities of interest (parameters, hypotheses, predictions) are represented as
Example
PriorsinBayesian  probability distributions.
Learning
Optimal decisions are derived by reasoning about posterior probabilities or expected
NaiveBayes-
ShortIntro  utilities.
(HCMUT)  BayesianLearning  September19,2026  3 / 30

--- PAGE 4 ---
Why Bayesian Learning?
Bayesian
Learning
Introduction
BayesRule  Key Motivations
Parameter
Estimation  Bayesian learning algorithms are among the most practical approaches for certain
Parameter  classes of learning problems.
Estimation:
Example
PriorsinBayesian  They provide a principled probabilistic framework that unifies learning and inference.
Learning
Bayesian reasoning offers useful insights for understanding many learning algorithms
NaiveBayes-
ShortIntro  that do not explicitly manipulate probabilities.
(HCMUT)  BayesianLearning  September19,2026  4 / 30

--- PAGE 5 ---
Features of Bayesian Learning
Bayesian
Learning
Introduction
BayesRule
Parameter
Estimation  Each training example can incrementally update hypothesis probability
Parameter  Prior knowledge + data → final posterior probability
Estimation:
Example
Can handle multiple hypotheses with probabilities
PriorsinBayesian
Learning  Classify new instances by combining weighted hypotheses
NaiveBayes-
ShortIntro
(HCMUT)  BayesianLearning  September19,2026  5 / 30

--- PAGE 6 ---
Bayesian Learning Pipeline
Bayesian
Learning
Introduction
BayesRule
Parameter
Estimation
Parameter
Estimation:
Example
PriorsinBayesian
Learning  Note
NaiveBayes-
ShortIntro  Prior P(H): initial belief
Likelihood P(D|H): evidence from data
Posterior P(H|D): updated belief
Loop: posterior → new prior
Key idea: learning = belief update
(HCMUT)  BayesianLearning  September19,2026  6 / 30

--- PAGE 7 ---
Learning vs. Inference and Decision
Bayesian
Learning
Introduction
BayesRule
Parameter
Estimation
Parameter
Estimation:
Example
PriorsinBayesian
Learning
NaiveBayes-
ShortIntro  Note
Learning: prior + likelihood → posterior
Inference: posterior predictive P(y|x, D)
Decision: choose a∗ = arg max  E[U|a, D]
a
Key idea: update belief, predict, then act
(HCMUT)  BayesianLearning  September19,2026  7 / 30

--- PAGE 8 ---
Bayes’ Theorem
Bayesian
Learning
Introduction
BayesRule
P(D|h)P(h)
Parameter  P(h|D) =
Estimation  P(D)
Parameter
Estimation:
Example  P(h): prior probability of hypothesis h
PriorsinBayesian  P(D): prior probability of training data D
Learning
NaiveBayes-  P(h|D): posterior probability of h given D
ShortIntro
P(D|h): likelihood of observing D given h
(HCMUT)  BayesianLearning  September19,2026  8 / 30

--- PAGE 9 ---
Bayes’ Rule Example: Spam Detection
Bayesian
Learning
Introduction
BayesRule  Goal: classify an email as Spam or Not Spam.
Parameter  Bayes’ theorem:
Estimation
Parameter
Estimation:  P(Spam|Email) ∝ P(Email|Spam) · P(Spam)
Example
PriorsinBayesian  Components:
Learning
NaiveBayes-  P(Spam): prior probability of spam (based on past data).
ShortIntro
P(Email|Spam): likelihood of observing the words if email is spam.
P(Spam|Email): posterior probability we want to compute.
(HCMUT)  BayesianLearning  September19,2026  9 / 30

--- PAGE 10 ---
Illustration: Word “Free” in Email
Bayesian
Learning
Suppose:
Introduction  P(Spam) = 0.3 (30% emails are spam).
BayesRule  P(“free”|Spam) = 0.8.
Parameter  P(“free”|Not Spam) = 0.1.
Estimation
Parameter  Compute posterior:
Estimation:
Example
PriorsinBayesian  P(Spam|“free”) ∝ 0.8 × 0.3 = 0.24
Learning
NaiveBayes-  P(Not Spam|“free”) ∝ 0.1 × (1 − 0.3) = 0.07
ShortIntro
Normalize:
0.24
P(Spam|“free”) =  ≈ 0.77
0.24 + 0.07
Posterior shows that an email containing “free” is likely spam (77%).
(HCMUT)  BayesianLearning  September19,2026  10 / 30

--- PAGE 11 ---
Parameter Estimation
Bayesian
Learning
Introduction
BayesRule
Parameter  Goal: Estimate parameters θ of a model from training data D.
Estimation
Parameter  Common in probabilistic learning (e.g., Naive Bayes, Gaussian models).
Estimation:
Example  Two main approaches:
PriorsinBayesian
Learning  Maximum Likelihood Estimation (MLE)
NaiveBayes-  Maximum A Posteriori Estimation (MAP)
ShortIntro
(HCMUT)  BayesianLearning  September19,2026  11 / 30

--- PAGE 12 ---
Maximum Likelihood Estimation (MLE)
Bayesian
Learning
Introduction  Choose parameter θ that maximizes likelihood of observed data:
BayesRule
Parameter  θˆ  = arg maxP(D|θ)
Estimation  MLE
θ
Parameter
Estimation:  Uses only observed data, no prior knowledge.
Example
PriorsinBayesian  Works well when training data is large.
Learning
NaiveBayes-  Example:
ShortIntro
In regression: minimizing MSE corresponds to MLE under Gaussian noise.
In classification: minimizing Cross-Entropy corresponds to MLE under categorical
distribution.
(HCMUT)  BayesianLearning  September19,2026  12 / 30

--- PAGE 13 ---
Maximum A Posteriori Estimation (MAP)
Bayesian
Learning
Introduction  Incorporates both data and prior knowledge:
BayesRule
Parameter  ˆ  |  |
Estimation  θMAP = arg maxP(θ D) = arg maxP(D θ)P(θ)
Parameter  θ  θ
Estimation:
Example  Prior P(θ) represents background knowledge or assumptions.
PriorsinBayesian
Learning  Useful when data is limited or noisy.
NaiveBayes-  Examples:
ShortIntro
In regression: Ridge Regression = MAP with Gaussian prior on weights.
In classification: Logistic Regression with L2 regularization = MAP estimation.
(HCMUT)  BayesianLearning  September19,2026  13 / 30

--- PAGE 14 ---
Connection: Bayes’ Rule, MLE, and MAP
Bayesian
Learning
Introduction
BayesRule  Bayes’ Rule:
Parameter  P(D|θ)P(θ)
Estimation  P(θ|D) =
P(D)
Parameter
Estimation:
Example  MLE: maximize likelihood P(D|θ) (equivalent to Bayes with uniform prior P(θ)).
PriorsinBayesian
Learning  MAP: maximize posterior P(θ|D) ∝ P(D|θ)P(θ) (non-uniform prior encodes
NaiveBayes-  knowledge or preference).
ShortIntro
Key insight: MLE and MAP are both special cases of Bayesian inference.
(HCMUT)  BayesianLearning  September19,2026  14 / 30

--- PAGE 15 ---
MLE vs MAP
Bayesian
Learning
Introduction
BayesRule
Parameter  MLE: relies only on observed data.
Estimation
Parameter  MAP: combines data with prior distribution.
Estimation:
Example  When data is abundant → MLE and MAP give similar results.
PriorsinBayesian  When data is scarce → Prior has stronger influence.
Learning
NaiveBayes-  MAP is a generalization of MLE (MLE is MAP with uniform prior).
ShortIntro
(HCMUT)  BayesianLearning  September19,2026  15 / 30

--- PAGE 16 ---
Example: Setup & Likelihood
Bayesian
Learning
Introduction
BayesRule  Bernoulli/Binomial Model
Parameter  Observations: D with h heads and t tails (N = h + t).
Estimation
Parameter  Parameter: coin bias p ∈ (0, 1).
Estimation:
Example  Binomial likelihood (ignoring the constant N for optimization):
PriorsinBayesian  h
Learning
P(D|p) ∝ ph(1 − p)t
NaiveBayes-
ShortIntro
We maximize w.r.t. p, so constants not depending on p can be dropped.
(HCMUT)  BayesianLearning  September19,2026  16 / 30

--- PAGE 17 ---
MLE: Bernoulli/Binomial
Bayesian
Learning
Log-likelihood:
Introduction
l(p) = log P(D|p) = h log p + t log(1 − p) + const.
BayesRule
Parameter
Estimation  First derivative and stationary point:
Parameter
Estimation:  dl  h  t  h  h
Example  =  −  = 0 ⇒ pˆ  =  =
PriorsinBayesian  dp  p  1 − p  MLE  h + t  N
Learning
NaiveBayes-  Second derivative (concavity check):
ShortIntro
d2l  h  t
= −  −  < 0 (maximum)
dp2  p2  (1 − p)2
Boundary cases: if h = 0 ⇒ pˆMLE = 0; if t = 0 ⇒ pˆMLE = 1.
(HCMUT)  BayesianLearning  September19,2026  17 / 30

--- PAGE 18 ---
MLE: Bernoulli/Binomial (Cont.)
Bayesian
Learning
Introduction
BayesRule  Example: h = 7, t = 3 (N = 10)
Parameter
Estimation  7
Parameter  pˆMLE =  = 0.7
Estimation:  10
Example
PriorsinBayesian  Interpretation:
Learning
NaiveBayes-  pˆMLE equals the sample mean of Bernoulli outcomes.
ShortIntro  Uses only observed data (no prior); works well with large N.
Serves as the data-driven baseline to compare with MAP (which adds a prior).
(HCMUT)  BayesianLearning  September19,2026  18 / 30

--- PAGE 19 ---
MAP: Bernoulli/Binomial
Bayesian
Learning
Introduction  Beta Prior and Posterior Conjugacy
BayesRule  Prior: p ∼ Beta(α, β) with density
Parameter
Estimation
Parameter  P(p) ∝ pα−1(1 − p)β−1
Estimation:
Example
PriorsinBayesian  Posterior (by Bayes): P(p|D) ∝ P(D|p)P(p)
Learning
NaiveBayes-  P(p|D) ∝ ph(1 − p)t · pα−1(1 − p)β−1 = ph+α−1(1 − p)t+β−1
ShortIntro
p|D ∼ Beta(α + h, β + t)
(HCMUT)  BayesianLearning  September19,2026  19 / 30

--- PAGE 20 ---
MAP: Maximizing the Posterior
Bayesian
Learning  MAP definition
Introduction  pˆMAP = arg max P(p|D) = arg maxlog P(p|D)
BayesRule  p∈(0,1)  p
Parameter
Estimation
Parameter  log P(p|D) = (h + α − 1) log p + (t + β − 1) log(1 − p) + const.
Estimation:
Example
PriorsinBayesian  Take derivative and set to zero:
Learning
NaiveBayes-  d  h + α − 1  t + β − 1
ShortIntro  log P(p|D) =  −  = 0
dp  p  1 − p
Solve for p:
h + α − 1
pˆMAP =  (valid when α > 1, β > 1)
h + t + α + β − 2
Notes: If α ≤ 1 or β ≤ 1, the mode (MAP) lies at the boundary 0 or 1.
(HCMUT)  BayesianLearning  September19,2026  20 / 30

--- PAGE 21 ---
MAP: Bernoulli/Binomial Example
Bayesian
Learning
Example: h = 7, t = 3, Prior Beta(2, 2)
Introduction
BayesRule  Posterior: P(p|D) ∼ Beta(α + h, β + t) = Beta(9, 5)
Parameter  MAP (mode of Beta when α, β > 1):
Estimation
Parameter   −
Estimation:  9  1  8
Example  pˆMAP =  =  ≈ 0.67
9 + 5 − 2  12
PriorsinBayesian
Learning
NaiveBayes-  Posterior mean (Bayesian estimator):
ShortIntro
α + h  9
E[p|D] =  =  ≈ 0.643
α + β + h + t  14
(HCMUT)  BayesianLearning  September19,2026  21 / 30

--- PAGE 22 ---
MLE vs MAP: Example Review
Bayesian
Learning
Data: h = 7 heads, t = 3 tails (N = 10).
Introduction  MLE:
7
BayesRule  pˆ  =  = 0.70
MLE  10
Parameter
Estimation
Relies only on observed data; sensitive to small sample size.
Parameter
Estimation:  MAP with Beta(2,2) prior:
Example
PriorsinBayesian
Learning  8
NaiveBayes-  pˆMAP =  ≈ 0.67
ShortIntro  12
Incorporates prior belief of fairness (p ≈ 0.5); posterior shrinks estimate toward prior.
Comparison:
With little data, MAP is more stable than MLE.
As N →∞, MAP → MLE (prior influence vanishes).
(HCMUT)  BayesianLearning  September19,2026  22 / 30

--- PAGE 23 ---
Priors in Bayesian Learning
Bayesian
Learning
Introduction
BayesRule
Parameter  Prior distribution P(θ) expresses beliefs about parameters before observing data.
Estimation
Parameter  Appears in Bayes’ rule:
Estimation:  P(D|θ)P(θ)
Example  P(θ|D) =
PriorsinBayesian  P(D)
Learning
NaiveBayes-  Plays a role similar to regularization in machine learning.
ShortIntro
(HCMUT)  BayesianLearning  September19,2026  23 / 30

--- PAGE 24 ---
Types of Priors
Bayesian
Learning
Introduction
BayesRule
Parameter  Informative priors: reflect domain knowledge or past data.
Estimation
Non-informative / Weakly informative priors: aim to minimize prior influence
Parameter
Estimation:  (e.g., uniform).
Example
PriorsinBayesian  Conjugate priors: chosen so posterior is in the same family, simplifying computation.
Learning
Beta prior for Bernoulli/Binomial
NaiveBayes-
ShortIntro  Normal prior for Normal mean
(HCMUT)  BayesianLearning  September19,2026  24 / 30

--- PAGE 25 ---
Role of Priors
Bayesian
Learning
Introduction
BayesRule
Parameter  With limited or noisy data: prior strongly influences results, providing stability.
Estimation
Parameter  With abundant data: likelihood dominates, posterior ≈ MLE.
Estimation:
Example  Provide a natural way to encode assumptions or domain expertise.
PriorsinBayesian  Regularization in ML ↔ priors in Bayesian learning:
Learning
NaiveBayes-  L penalty ∼ Gaussian prior on weights.
ShortIntro  2
(HCMUT)  BayesianLearning  September19,2026  25 / 30

--- PAGE 26 ---
Example of Priors
Bayesian
Learning
Introduction
BayesRule
Parameter
Estimation  Coin toss: Beta(2,2) prior reflects belief in fairness (pulls MAP estimate toward 0.5).
Parameter  Regression: Gaussian prior on coefficients θ ∼N(0, τ2I) leads to Ridge Regression
Estimation:
Example  (MAP estimate).
PriorsinBayesian
Learning  Priors act as a “soft constraint” that guides learning when data is scarce.
NaiveBayes-
ShortIntro
(HCMUT)  BayesianLearning  September19,2026  26 / 30

--- PAGE 27 ---
Naive Bayes (Short Intro)
Bayesian
Learning
Based on Bayes’ rule:
Introduction
BayesRule  P(y|x , . . . , x ) ∝ P(y)YP(x |y)
1  n  i
Parameter  i
Estimation
Parameter  Key idea: MAP classification with conditional independence assumption.
Estimation:
Example
Strengths: simple, efficient, effective for high-dimensional data (e.g., text).
PriorsinBayesian
Learning  Weakness: independence assumption rarely holds in practice.
NaiveBayes-
ShortIntro  Naive Bayes can be seen as a special case of Bayesian Networks.
Next Chapter
Details of Naive Bayes will be discussed in the context of Bayesian Networks.
(HCMUT)  BayesianLearning  September19,2026  27 / 30

--- PAGE 28 ---
Naive Bayes Example: Setup
Bayesian
Learning
Introduction
BayesRule  Features:
Parameter  x : word “free” appears
Estimation  1
Parameter  x2: word “win” appears
Estimation:  x : contains “!!!”
Example  3
PriorsinBayesian  Classes (priors):
Learning
P(Spam) = 0.4, P(Not Spam) = 0.6
NaiveBayes-
ShortIntro
Goal: classify an email with all features present (x1 = x2 = x3 = 1).
(HCMUT)  BayesianLearning  September19,2026  28 / 30

--- PAGE 29 ---
Naive Bayes Example: Setup (Cont.)
Bayesian
Learning
Introduction
BayesRule  Conditional probabilities (likelihoods):
Parameter  P(x = 1|Spam) = 0.7, P(x = 1|Not Spam) = 0.1
Estimation  1  1
Parameter  P(x2 = 1|Spam) = 0.6, P(x2 = 1|Not Spam) = 0.05
Estimation:  P(x = 1|Spam) = 0.5, P(x = 1|Not Spam) = 0.2
Example  3  3
PriorsinBayesian  Naive Bayes assumption:
Learning
NaiveBayes-
ShortIntro  P(x1, x2, x3|y) = P(x1|y)P(x2|y)P(x3|y)
(HCMUT)  BayesianLearning  September19,2026  29 / 30

--- PAGE 30 ---
Naive Bayes Example: Posterior Inference
Bayesian
Learning
Introduction
Compute unnormalized posteriors:
BayesRule
Parameter
Estimation  P(Spam|x) ∝ 0.4 × 0.7 × 0.6 × 0.5 = 0.084
Parameter
Estimation:
Example  P(Not Spam|x) ∝ 0.6 × 0.1 × 0.05 × 0.2 = 0.0006
PriorsinBayesian
Learning  Normalize:
NaiveBayes-  0.084
ShortIntro  P(Spam|x) =  ≈ 0.993
0.084 + 0.0006
Conclusion: With all features present, email is almost certainly Spam.
(HCMUT)  BayesianLearning  September19,2026  30 / 30

