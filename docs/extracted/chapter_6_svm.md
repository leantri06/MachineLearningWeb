# Chapter 6 - SVM.pdf

- Pages: 44
- Type: slide

## Table of Contents
- Analytical Geometry (p.3)
- Maximum Margin Classifiers (p.6)
- Lagrange Multipliers (p.16)
- Non-linearly Separable Data (p.31)
- Soft-margin (p.40)

--- PAGE 1 ---
Machine Learning
Support Vector Machine
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Analytical Geometry
2. Maximum Margin Classiﬁers
3. Lagrange Multipliers
4. Non-linearly Separable Data
5. Soft-margin
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 33

--- PAGE 3 ---
Analytical Geometry

--- PAGE 4 ---
Analytical Geometry
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 33

--- PAGE 5 ---
Analytical Geometry
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  3 / 33

--- PAGE 6 ---
Maximum Margin Classiﬁers

--- PAGE 7 ---
Maximum margin classiﬁers
• Assume that the data are linearly separable
• Decision boundary equation:
y(x) = w.x + b
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  4 / 33

--- PAGE 8 ---
Maximum margin classiﬁers
• Margin: the smallest distance between the decision boundary and any of the samples.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 33

--- PAGE 9 ---
Maximum margin classiﬁers
• Margin: the smallest distance between the decision boundary and any of the samples.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 33

--- PAGE 10 ---
Maximum margin classiﬁers
• Support vectors: samples at the two margins.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  6 / 33

--- PAGE 11 ---
Maximum margin classiﬁers
• Scaling y (support vectors) to be 1 or -1:
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  7 / 33

--- PAGE 12 ---
Maximum margin classiﬁers
• Signed distance between the decision boundary and a sample xn:
y(xn)
||w||
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 33

--- PAGE 13 ---
Maximum margin classiﬁers
• Signed distance between the decision boundary and a sample xn:
y(xn)
||w||
• Absolute distance between the decision boundary and a sample xn:
tn.y(xn)
||w||
tn = +1 iﬀ y(xn) > 0 and tn = −1 iﬀ y(xn) < 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 33

--- PAGE 14 ---
Maximum margin classiﬁers
• Maximum margin:
 1  
arg max  minn(tn.(w.xn + b))
w,b  ||w||
with the constraint:
tn.(w.xn + b) ≥ 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  9 / 33

--- PAGE 15 ---
Maximum margin classiﬁers
• To be optimized:
1
arg min ∥w∥2
w,b  2
with the constraint:
tn.(w.xn + b) ≥ 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 33

--- PAGE 16 ---
Lagrange Multipliers

--- PAGE 17 ---
Optimization using Lagrange multipliers
Joseph-Louis Lagrange born 25 January 1736 – Paris, 10
April 1813; also reported as Giuseppe Luigi Lagrange,
was an Italian Enlightenment Era mathematician and as-
tronomer. He made signiﬁcant contributions to the ﬁelds
of analysis, number theory, and both classical and celestial
mechanics.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  11 / 33

--- PAGE 18 ---
Optimization using Lagrange multipliers
• Problem:
arg maxf(x)
x
with the constraint:
g(x) = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  12 / 33

--- PAGE 19 ---
Optimization using Lagrange multipliers
• Solution is the stationary point of the Lagrange function:
L(x, λ) = f(x) + λ.g(x)
such that:
∂L(x, λ)/∂xn = ∂f(x)/∂xn + λ.∂g(x)/∂xn = 0
and
∂L(x, λ)/∂λ = g(x) = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  13 / 33

--- PAGE 20 ---
Optimization using Lagrange multipliers
• Example:
f(x) = 1 − u2 − v2
with the constraint:
g(x) = u + v − 1 = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  14 / 33

--- PAGE 21 ---
Optimization using Lagrange multipliers
• Lagrange function:
L(x, λ) = f(x) + λ.g(x) = (1 − u2 − v2) + λ.(u + v − 1)
∂L(x, λ)/∂u = ∂f(x)/∂u + λ.∂g(x)/∂u = −2u + λ = 0
∂L(x, λ)/∂v = ∂f(x)/∂v + λ.∂g(x)/∂v = −2v + λ = 0
∂L(x, λ)/∂λ = g(x) = u + v − 1 = 0
• Solution: u = 1/2 and v = 1/2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 33

--- PAGE 22 ---
Optimization using Lagrange multipliers
• Example:
f(x) = 1 − u2 − v2
with the constraint:
g(x) = u + v − 1 = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  16 / 33

--- PAGE 23 ---
Optimization using Lagrange multipliers
• Problem:
arg maxf(x)
x
with the inequality constraint:
g(x) ≥ 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 33

--- PAGE 24 ---
Optimization using Lagrange multipliers
Solution is the stationary point of the Lagrange function:
L(x, λ) = f(x) + λ.g(x)
such that:
∂L(x, λ)/∂xn = ∂f(x)/∂xn + λ.∂g(x)/∂xn = 0
and
g(x) ≥ 0
λ ≥ 0
λ.g(x) = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  18 / 33

--- PAGE 25 ---
Optimization using Lagrange multipliers
• To be optimized:
1
arg min ∥w∥2
w,b  2
with the constraint:
tn.(w.xn + b) ≥ 1)
• Lagrange function for maximum margin classiﬁer:
1   − X
L(w, b, a) = ∥w∥2  a .(t .(w.x  + b) − 1)
2  n n  n
n=1..N
tn.(w.xn + b) − 1 ≥ 0
an ≥ 0
an.(tn.(w.xn + b) − 1) = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  19 / 33

--- PAGE 26 ---
Optimization using Lagrange multipliers
• Lagrange function for maximum margin classiﬁer:
1   − X
L(w, b, a) = ∥w∥2  a .(t .(w.x  + b) − 1)
2  n n  n
n=1..N
• Solution for w:
∂(w, b, a)/∂w = 0
w = X a .t .x
n n n
n=1..N
∂L(w, b, a)/∂b = X a .t = 0
n n
n=1..N
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 33

--- PAGE 27 ---
Optimization using Lagrange multipliers
• Lagrange function for maximum margin classiﬁer:
1   − X
L(w, b, a) = ∥w∥2  a .(t .(w.x  + b) − 1)
2  n n  n
n=1..N
• Solution for a: dual representation to be optimized
X  1 X  X
L∗(a) =  a  −  a .a .t .t .x .x
n  2  n m n m n m
n=1..N  n=1..N m=1..N
with the constraints:
an ≥ 0
X a .t = 0
n n
n=1..N
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 33

--- PAGE 28 ---
Optimization using Lagrange multipliers
• Lagrange function for maximum margin classiﬁer:
1   − X
L(w, b, a) = ∥w∥2  a .(t .(w.x  + b) − 1)
2  n n  n
n=1..N
• Solution for a: dual representation to be optimized
X  1 X  X
L∗(a) =  a  −  a .a .t .t .x .x
n  2  n m n m n m
n=1..N  n=1..N m=1..N
Why optimization via dual representation?
• Sparsity: an = 0 if xn is not a support vector.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 33

--- PAGE 29 ---
Optimization using Lagrange multipliers
• Lagrange function for maximum margin classiﬁer:
1   − X
L(w, b, a) = ∥w∥2  a .(t .(w.x  + b) − 1)
2  n n  n
n=1..N
an.(tn.(w.xn + b) − 1) = 0
• Solution for b:
1 X
b =  am.tm.xm.xn
|S|
n∈S
where S is the set of support vectors (an̸ = 0)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  23 / 33

--- PAGE 30 ---
Optimization using Lagrange multipliers
• Classiﬁcation:
y(x) = w.x + b = X a .t .x .x + b
n n n
n=1..N
y(x) > 0 → +1
y(x) < 0 →−1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  24 / 33

--- PAGE 31 ---
Non-linearly Separable Data

--- PAGE 32 ---
Kernel trick for non-linearly separable data
• Mapping the data points into a high dimensional feature space.
• Example 1:
• Original space: (x)
• New space: (x, x2)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  25 / 33

--- PAGE 33 ---
Kernel trick for non-linearly separable data
• Example 2:
• Original space: (u, v)
• New space: ((u2 + v2)1/2, arctan(v/u))
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  26 / 33

--- PAGE 34 ---
Kernel trick for non-linearly separable data
Example 3: XOR function
In1  In2  t
0  0  0
0  1  1
1  0  1
1  1  0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  27 / 33

--- PAGE 35 ---
Kernel trick for non-linearly separable data
Example 3: XOR function
In1  In2  In3  Output
0  0  1  1
0  1  0  0
1  0  0  0
1  1  0  1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  28 / 33

--- PAGE 36 ---
Kernel trick for non-linearly separable data
• Classiﬁcation in the new space:
y(x) = w.φ(x) + b = X a .t .φ(x ).φ(x) + b
n n  n
n=1..N
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 33

--- PAGE 37 ---
Kernel trick for non-linearly separable data
• Classiﬁcation in the new space:
y(x) = w.φ(x) + b = X a .t .φ(x ).φ(x) + b
n n  n
n=1..N
• Computational complexity of φ(xn).φ(x) is high due to the high dimension of φ(.).
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 33

--- PAGE 38 ---
Kernel trick for non-linearly separable data
• Classiﬁcation in the new space:
y(x) = w.φ(x) + b = X a .t .φ(x ).φ(x) + b
n n  n
n=1..N
• Computational complexity of φ(xn).φ(x) is high due to the high dimension of φ(.).
• Kernel trick:
φ(xn).φ(xm) = K(xn, xm)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 33

--- PAGE 39 ---
Kernel trick for non-linearly separable data
• A typical kernel function:
K(u, v) = (1 + u.v)2
√  √  √
φ((u1.u2, ..., ud)) = (1, 2u1, 2u2, ..., 2ud,
√  √  √
2u1.u2, 2u1.u3, ..., 2ud−1.ud,
u2, u2, ..., u2)
1 2  d
φ(u).φ(v) = 1 + 2 X u .v  + 2 X  X u .v .u .v + X u2v2
i i  i i j j  i i
i=1..d  i=1..d−1j=i+1..d  i=1..d
φ(u.φ(v) = K(u, v)
• Is φ(x) guaranteed to be separable?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  30 / 33

--- PAGE 40 ---
Soft-margin

--- PAGE 41 ---
Soft margin SVM
• Soft-margin SVM: to allow some of the training samples to be misclassiﬁed.
• Slack variable: ξ
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  31 / 33

--- PAGE 42 ---
Soft margin SVM
• New constraints:
tn.(w.xn + b) ≥ 1 − ξn
ξn ≥ 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  32 / 33

--- PAGE 43 ---
Soft margin SVM
• New constraints:
tn.(w.xn + b) ≥ 1 − ξn
ξn ≥ 0
• To be minimized:
1  X
||w||2 = C  ξ
2  n
n=1..N
C > 0: controls the trade-oﬀbetween the margin and slack variable penalty
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  32 / 33

--- PAGE 44 ---
Summary
• SVM is a sparse kernel method.
• Soft margin SVM is to deal with non-linearly separable data after kernel mapping.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  33 / 33

