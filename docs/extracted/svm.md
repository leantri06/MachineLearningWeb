# SVM.pdf

- Pages: 39
- Type: slide

## Table of Contents
- Review of analytical geometry (p.3)
- Maximum margin classifiers (p.5)
- Optimization using Lagrange multipliers (p.14)
- Kernel trick for non-linearly separable data (p.29)
- Soft-margin SVMs (p.36)

--- PAGE 1 ---
SupportVector
Machines
Reviewof
analytical
geometry
SUPPORT VECTOR MACHINES
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata  Faculty of Computer Science & Engineering
Soft-margin  Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
SVMs
August 11, 2026
(HCMUT)  SupportVectorMachines  August11,2026  1 / 37

--- PAGE 2 ---
Table of Contents
SupportVector
Machines
Reviewof  1 Review of analytical geometry
analytical
geometry
Maximummargin
classifiers  2 Maximum margin classifiers
Optimization
usingLagrange
multipliers
3 Optimization using Lagrange multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin  4 Kernel trick for non-linearly separable data
SVMs
5 Soft-margin SVMs
(HCMUT)  SupportVectorMachines  August11,2026  2 / 37

--- PAGE 3 ---
REVIEW OF ANALYTICAL GEOMETRY
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
Bishop,C.M.(2006)PatternRecognitionandMachineLearning.
(HCMUT)  SupportVectorMachines  August11,2026  3 / 37

--- PAGE 4 ---
REVIEW OF ANALYTICAL GEOMETRY
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
Bishop,C.M.(2006)PatternRecognitionandMachineLearning.
(HCMUT)  SupportVectorMachines  August11,2026  4 / 37

--- PAGE 5 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers  Assume that the data are linearly separable.
Optimization
usingLagrange  Decision boundary equation:
multipliers
Kerneltrickfor  y(x) = w · x + b
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  5 / 37

--- PAGE 6 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector  Margin: the smallest distance between the decision boundary and any of the samples.
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  6 / 37

--- PAGE 7 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Margin: the smallest distance between the decision boundary and any of the samples.
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  7 / 37

--- PAGE 8 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector  Support vectors: samples at the two margins.
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  8 / 37

--- PAGE 9 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector  Scaling y(support vectors) to be 1 or −1:
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  9 / 37

--- PAGE 10 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers  Signed distance between the decision boundary and a sample xn:
Optimization
usingLagrange  y(x )
multipliers  n
Kerneltrickfor  ∥w∥
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  10 / 37

--- PAGE 11 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Reviewof  Signed distance between the decision boundary and a sample x :
analytical  n
geometry
Maximummargin  y(xn)
classifiers
Optimization  ∥w∥
usingLagrange
multipliers  Absolute distance between the decision boundary and a sample x :
Kerneltrickfor  n
non-linearly
separabledata  t  · y(x )
n  n
Soft-margin  ∥ ∥
SVMs  w
tn = +1 iffy(xn) > 0 and tn = −1 iffy(xn) < 0
(HCMUT)  SupportVectorMachines  August11,2026  11 / 37

--- PAGE 12 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Maximum margin:
classifiers
 1  
Optimization  arg max  min(t  · (w · x  + b))
usingLagrange  ∥w∥ n  n  n
multipliers  w,b
Kerneltrickfor  with the constraint:
non-linearly
separabledata  t  · (w · x  + b) ≥ 1
n  n
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  12 / 37

--- PAGE 13 ---
MAXIMUM MARGIN CLASSIFIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  To be optimized:
classifiers  1
Optimization  arg min ∥w∥2
usingLagrange  w,b 2
multipliers
Kerneltrickfor  with the constraint:
non-linearly
separabledata  tn · (w · xn + b) ≥ 1
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  13 / 37

--- PAGE 14 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines  Joseph-Louis Lagrange
1736–1813
Reviewof
analytical  Although widely considered to be a French mathematician,
geometry
Maximummargin  Lagrange was born in Turin in Italy. By the age of nineteen, he
classifiers  had already made important contributions to mathematics and
Optimization  had been appointed as Professor at the Royal Artillery School in
usingLagrange
multipliers  Turin.
Kerneltrickfor  For many years, Euler worked hard to persuade Lagrange to
non-linearly
separabledata  move to Berlin, which he eventually did in 1766 where he
Soft-margin  succeeded Euler as Director of Mathematics at the Berlin
SVMs  Academy. Later he moved to Paris, narrowly escaping with his
life during the French revolution thanks to the personal
intervention of Lavoisier who himself was later executed at the
guillotine. Lagrange made key contributions to the calculus of
variations and the foundations of dynamics.
(HCMUT)  SupportVectorMachines  August11,2026  14 / 37

--- PAGE 15 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Problem:
classifiers
Optimization  arg maxf (x)
usingLagrange  x
multipliers
Kerneltrickfor  with the constraint:
non-linearly  g(x) = 0
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  15 / 37

--- PAGE 16 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof  Solution is the stationary point of the Lagrange function:
analytical
geometry
Maximummargin  L(x, λ) = f (x) + λ · g(x)
classifiers
Optimization
usingLagrange  such that:
multipliers  ∂L(x, λ)  ∂f (x)  ∂g(x)
Kerneltrickfor  =  + λ ·  = 0
non-linearly  ∂x  ∂x  ∂x
separabledata  n  n  n
Soft-margin  and
SVMs  ∂L(x, λ)
= g(x) = 0
∂λ
(HCMUT)  SupportVectorMachines  August11,2026  16 / 37

--- PAGE 17 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Example:
classifiers
Optimization  f (x) = 1 − u2 − v2
usingLagrange
multipliers
with the constraint:
Kerneltrickfor
non-linearly  g(x) = u + v − 1 = 0
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  17 / 37

--- PAGE 18 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Lagrange function:
Reviewof
analytical
geometry  L(x, λ) = f (x) + λ · g(x) = (1 − u2 − v2) + λ · (u + v − 1)
Maximummargin
classifiers
Optimization  ∂L(x, λ)  ∂f (x)  ∂g(x)
usingLagrange  =  + λ ·  = −2u + λ = 0
multipliers  ∂u  ∂u  ∂u
Kerneltrickfor  ∂L(x, λ)  ∂f (x)  ∂g(x)
non-linearly  =  + λ ·  = −2v + λ = 0
separabledata
∂v  ∂v  ∂v
Soft-margin
SVMs  ∂L(x, λ)
= g(x) = u + v − 1 = 0
∂λ
Solution: u = 1/2 and v = 1/2
(HCMUT)  SupportVectorMachines  August11,2026  18 / 37

--- PAGE 19 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Example:
classifiers  f (x) = 1 − u2 − v2
Optimization
usingLagrange  with the constraint:
multipliers
Kerneltrickfor  g(x) = u + v − 1 = 0
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  19 / 37

--- PAGE 20 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Problem:
classifiers
Optimization  arg maxf (x)
usingLagrange  x
multipliers
Kerneltrickfor  with the inequality constraint:
non-linearly  g(x) ≥ 0
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  20 / 37

--- PAGE 21 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Solution is the stationary point of the Lagrange function:
Reviewof
analytical
geometry  L(x, λ) = f (x) + λ · g(x)
Maximummargin
classifiers
Optimization  such that:
usingLagrange  ∂L(x, λ)  ∂f (x)  ∂g(x)
multipliers  =  + λ ·  = 0
Kerneltrickfor  ∂xn  ∂xn  ∂xn
non-linearly
separabledata  and
Soft-margin  g(x) ≥ 0
SVMs
λ ≥ 0
λ · g(x) = 0
(HCMUT)  SupportVectorMachines  August11,2026  21 / 37

--- PAGE 22 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof  To be optimized: arg min  1∥w∥2 with the constraint: t  · (w · x  + b) ≥ 1
analytical  w,b 2  n  n
geometry  Lagrange function for maximum margin classifier:
Maximummargin
classifiers
1  N
Optimization  2 − X
usingLagrange  L(w, b, a) = ∥w∥  an · (tn · (w · xn + b) − 1)
multipliers  2
Kerneltrickfor  n=1
non-linearly
separabledata  t  · (w · x  + b) − 1 ≥ 0
n  n
Soft-margin
SVMs  a ≥ 0
n
an · (tn · (w · xn + b) − 1) = 0
(HCMUT)  SupportVectorMachines  August11,2026  22 / 37

--- PAGE 23 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Lagrange function for maximum margin classifier:
Reviewof
analytical  1  N
geometry  2 − X
L(w, b, a) = ∥w∥  an · (tn · (w · xn + b) − 1)
Maximummargin  2
classifiers  n=1
Optimization
usingLagrange  Solution for w: ∂L(w, b, a)/∂w = 0
multipliers
Kerneltrickfor
non-linearly  N
separabledata  X
w =  an · tn · xn
Soft-margin
SVMs  n=1
∂L(w, b, a)  N
= Xa  · t = 0
∂b  n n
n=1
(HCMUT)  SupportVectorMachines  August11,2026  23 / 37

--- PAGE 24 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines  Lagrange function for maximum margin classifier:
Reviewof  N
analytical  1   −
geometry  L(w, b, a) = ∥w∥2  Xa  · (t  · (w · x  + b) − 1)
2  n  n  n
Maximummargin
classifiers  n=1
Optimization
usingLagrange  Solution for a: dual representation to be minimized
multipliers
Kerneltrickfor  N  N N
non-linearly  1
separabledata  L∗(a) = Xa  − X X a  · a  · t  · t  · x  · x
n  2  n  m n m  n  m
Soft-margin
SVMs  n=1  n=1 m=1
with the constraints:
N
a ≥ 0, Xa  · t = 0
n  n n
n=1
(HCMUT)  SupportVectorMachines  August11,2026  24 / 37

--- PAGE 25 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Lagrange function for maximum margin classifier:
Reviewof
analytical
geometry  1  N
L(w, b, a) = ∥w∥2 − Xa  · (t  · (w · x  + b) − 1)
Maximummargin  n  n  n
classifiers  2
Optimization  n=1
usingLagrange
multipliers  Solution for a: dual representation to be minimized
Kerneltrickfor
non-linearly  N  N N
separabledata  1
L∗(a) = Xa  − X X a  · a  · t  · t  · x  · x
Soft-margin  n  n  m n m  n  m
SVMs  2
n=1  n=1 m=1
Why optimization via dual representation?
(HCMUT)  SupportVectorMachines  August11,2026  25 / 37

--- PAGE 26 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Lagrange function for maximum margin classifier:
Reviewof
analytical
geometry  1  N
L(w, b, a) = ∥w∥2 − Xa  · (t  · (w · x  + b) − 1)
Maximummargin  n  n  n
classifiers  2
Optimization  n=1
usingLagrange
multipliers  Solution for a: dual representation to be minimized
Kerneltrickfor
non-linearly  N  N N
separabledata  1
L∗(a) = Xa  − X X a  · a  · t  · t  · x  · x
Soft-margin  n  n  m n m  n  m
SVMs  2
n=1  n=1 m=1
Why optimization via dual representation?
Sparsity: an = 0 if xn is not a support vector.
(HCMUT)  SupportVectorMachines  August11,2026  25 / 37

--- PAGE 27 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Lagrange function for maximum margin classifier:
Reviewof
analytical
geometry  N
1   − X
Maximummargin  L(w, b, a) = ∥w∥2  a  · (t  · (w · x  + b) − 1)
classifiers  2  n  n  n
Optimization  n=1
usingLagrange
multipliers  Solution for b:
Kerneltrickfor
non-linearly  an · (tn · (w · xn + b) − 1) = 0
separabledata
Soft-margin  1  !
SVMs  b =  X t  − X a  · t  · x  · x
|S|  n  m m  m  n
n∈S  m∈S
where S is the set of support vectors (an̸ = 0).
(HCMUT)  SupportVectorMachines  August11,2026  26 / 37

--- PAGE 28 ---
OPTIMIZATION USING LAGRANGE MULTIPLIERS
SupportVector
Machines
Reviewof
analytical
geometry
Classification:
Maximummargin
classifiers  N
Optimization  y(x) = w · x + b = Xa  · t  · x  · x + b
usingLagrange  n n  n
multipliers  n=1
Kerneltrickfor  y(x) > 0 =⇒ +1
non-linearly
separabledata
Soft-margin  y(x) < 0 =⇒−1
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  27 / 37

--- PAGE 29 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector  Mapping the data points into a high dimensional feature space.
Machines
Example 1:
Reviewof  Original space: (x)
analytical  2
geometry  New space: (x, x )
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  28 / 37

--- PAGE 30 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector
Machines  Example 2:
Original space: (u, v)
Reviewof  New space: ((u2 + v2)1/2, arctan(v/u))
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  29 / 37

--- PAGE 31 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector  Example 3: XOR function
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  30 / 37

--- PAGE 32 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector
Machines
Reviewof
analytical  Classification in the new space:
geometry
Maximummargin
classifiers  N
Optimization  y(x) = w · ϕ(x) + b = Xa  · t  · ϕ(x ) · ϕ(x) + b
usingLagrange  n n  n
multipliers  n=1
Kerneltrickfor
non-linearly  Computational complexity of ϕ(x ) · ϕ(x) is high due to the high dimension of ϕ(·).
separabledata  n
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  31 / 37

--- PAGE 33 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector
Machines
Reviewof
analytical  Classification in the new space:
geometry
Maximummargin
classifiers  N
Optimization  y(x) = w · ϕ(x) + b = Xa  · t  · ϕ(x ) · ϕ(x) + b
usingLagrange  n n  n
multipliers  n=1
Kerneltrickfor
non-linearly  Computational complexity of ϕ(x ) · ϕ(x) is high due to the high dimension of ϕ(·).
separabledata  n
Soft-margin  Kernel trick:
SVMs
ϕ(xn) · ϕ(xm) = K(xn, xm)
(HCMUT)  SupportVectorMachines  August11,2026  31 / 37

--- PAGE 34 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector
Machines
Reviewof  A typical kernel function:
analytical
geometry  K(u, v) = (1 + u · v)2
Maximummargin  √  √  √
classifiers  ϕ((u , u , . . . , u )) = (1, 2u , 2u , . . . , 2u ,
Optimization  1 2  d  1  2  d
usingLagrange  √  √  √
multipliers  2u u , 2u u , . . . , 2u  u , u2, u2, . . . , u2)
1 2  1 3  d−1 d 1 2  d
Kerneltrickfor
non-linearly  d  d−1 d  d
separabledata  X  X X  X 2  2
ϕ(u) · ϕ(v) = 1 + 2  uivi + 2  uiviujvj +  u v
Soft-margin  i i
SVMs  i=1  i=1 j=i+1  i=1
ϕ(u) · ϕ(v) = K(u, v)
(HCMUT)  SupportVectorMachines  August11,2026  32 / 37

--- PAGE 35 ---
KERNEL TRICK FOR NON-LINEARLY SEPARABLE DATA
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange  Is ϕ(x) guaranteed to be linearly separable?
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  33 / 37

--- PAGE 36 ---
SOFT-MARGIN SVM
SupportVector  Soft-margin SVM: to allow some of the training samples to be misclassified.
Machines
Slack variable: ξ
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization
usingLagrange
multipliers
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  34 / 37

--- PAGE 37 ---
SOFT-MARGIN SVM
SupportVector
Machines
Reviewof
analytical  New constraints:
geometry
Maximummargin  tn · (w · xn + b) ≥ 1 − ξn
classifiers
Optimization  ξn ≥ 0
usingLagrange
multipliers  To be minimized:
Kerneltrickfor  N
non-linearly  1   + X
separabledata  ∥w∥2  C  ξ
2  n
Soft-margin  n=1
SVMs
C > 0: controls the trade-offbetween the margin and slack variable penalty.
(HCMUT)  SupportVectorMachines  August11,2026  35 / 37

--- PAGE 38 ---
SUMMARY
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin
classifiers
Optimization  SVM is a sparse kernel method.
usingLagrange
multipliers  Soft-margin SVM is to deal with non-linearly separable data after kernel mapping.
Kerneltrickfor
non-linearly
separabledata
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  36 / 37

--- PAGE 39 ---
HOMEWORK
SupportVector
Machines
Reviewof
analytical
geometry
Maximummargin  Read Appendix E about Lagrange multipliers in Bishop (2006), Pattern Recognition
classifiers
Optimization  and Machine Learning.
usingLagrange
multipliers  Verify all computations and equations in the lecture slides.
Kerneltrickfor  Read the section about soft-margin SVMs in Bishop (2006), Pattern Recognition and
non-linearly
separabledata  Machine Learning.
Soft-margin
SVMs
(HCMUT)  SupportVectorMachines  August11,2026  37 / 37

