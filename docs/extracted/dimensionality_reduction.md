# Dimensionality Reduction.pdf

- Pages: 74
- Type: slide

## Table of Contents
- Matrix calculus (p.3)
- LDA (p.22)
- PCA (p.39)
- Feature selection & text classification (p.49)
- t-SNE (p.67)

--- PAGE 1 ---
Machine Learning
Dimensionality Reduction
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Matrix calculus
2. LDA
3. PCA
4. Feature selection & text classiﬁcation
5. t-SNE
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 45

--- PAGE 3 ---
Matrix calculus

--- PAGE 4 ---
Review of Vector and Matrix calculus
• A vector as a column matrix
• Dot product in matrix notation:
aTb
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 45

--- PAGE 5 ---
Review of Vector and Matrix calculus
• Vector projection of a on b:
b
a1 = r.
∥b∥
a.b
r =
∥b∥
a.b is a linear combination of a’s dimensions.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  3 / 45

--- PAGE 6 ---
Review of Vector and Matrix calculus
• Matrix diﬀerentiation:
y = Ψ(x)
yi = Ψi(x)
 ∂y1  ∂y1  . . .  ∂y1 
∂x1  ∂x2  ∂xn
 ∂y2  ∂y2  . . .  ∂y2 
∂y  ∂x  ∂x  ∂x
=  ...1  ...2  ...  ...n
∂x
∂ym  ∂ym . . . ∂ym
∂x1  ∂x2  ∂xn
y is an m × 1 matrix, x is an 1 × n matrix
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  4 / 45

--- PAGE 7 ---
Review of Vector and Matrix calculus
• Proposition 1:
α = xTAx
∂α   (   )
= xT A + AT
∂x
x is n × 1, A is n × n, A does not depend on x
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 45

--- PAGE 8 ---
Review of Vector and Matrix calculus
• Proposition 1:
α = xTAx
∂α   (   )
= xT A + AT
∂x
x is n × 1, A is n × n, A does not depend on x
• Proof
n n
α = XXa x x
ij i j
j=1 i=1
∂α  n  n
= Xa x + Xa x
∂x  kj j  ik i
k  j=1  i=1
∂α   A   A   (
= xT T + xT  = xT AT + A)
∂x
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 45

--- PAGE 9 ---
Review of Vector and Matrix calculus
• Proposition 2: A is symmetric
α = xTAx
∂α   A
= 2xT
∂x
x is n × 1, A is n × n, A does not depend on x
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  6 / 45

--- PAGE 10 ---
Review of Vector and Matrix calculus
• Proposition 3: A is symmetric
α = xTAx
∂αT
= 2Ax
∂x
x is n × 1 A is n × n, A does not depend on x
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  7 / 45

--- PAGE 11 ---
Review of Vector and Matrix calculus
• Eigenvalues and eigenvectors:
Av = λv
A is n × n (linear transformation)
v is n × 1
λ is an eigenvalue of A’s
v is an eigenvector of A’s
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 45

--- PAGE 12 ---
Review of Vector and Matrix caluculus
Example:
Av = λv
 19  20 −16  1
A =  20  13  4 , v = 2, λ = 27
−16  4  31  2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  9 / 45

--- PAGE 13 ---
Review of Vector and Matrix calculus
• To ﬁnd eigenvalues:
(A − λl)v = 0
det(A − λl) = 0
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 45

--- PAGE 14 ---
Review of Vector and Matrix calculus
• To ﬁnd eigenvalues:
(A − λl)v = 0
det(A − λl) = 0
• Example:
".8 .3#
A =
.2 .7
".8 − λ  .3 #
det(A − λl) = det
.2  .7 − λ
λ2 − 3λ + 1 = 0 → λ = 1 and λ = 1
2  2  1  2  2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 45

--- PAGE 15 ---
Review of Vector and Matrix calculus
• To ﬁnd eigenvetors:
(A − λl)v = 0
• Example:
".8 .3#
A =
.2 .7
λ1 = 1 and λ2 = 1/2
".6#
(A − l)v = 0 → v1 =
.4
1  " 1 #
(A − l)v = 0 → v2 =
2  −1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  11 / 45

--- PAGE 16 ---
Review of Vector and Matrix calculus
• Proposition 4: A is a n × n symmetric matrix
• All of its eigenvalues are real
• There are n linearly independent eigenvectors for A.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  12 / 45

--- PAGE 17 ---
Review of Vector and Matrix calculus
• Proposition 5: v1, v2, ..., vn are linearly independent eigenvectors of A, and λ1, λ2, ..., λn
are their corresponding eigenvalues
A = PDP−1
where
λ  0  . . .  0 
1
 0  λ2 . . .  0 
D =  ...  ...  ...  ...
0  0  . . . λn
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  13 / 45

--- PAGE 18 ---
Review of Vector and Matrix calculus
Proof:
P = [v , v , ..., v ], P−1P = l, P−1v = e
1 2  n  i  i
P−1AP = P−1A[v , v , ..., v ]
1 2  n
= P−1[Av , Av , ..., Av ]
1  2  n
= P−1[λ v , λ v , ..., λ v ]
1 1 2 2  n n
= [λ P−1v λ P−1v ], ..., λ P−1v ]
1  1 2  2  n  n
λ  0 . . .  0 
1
 0  λ . . .  0 
= [λ1e1, λ2e2, ..., λnen] =  ...  ...  ...  ...
0  0 . . . λn
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  14 / 45

--- PAGE 19 ---
Review of Vector and Matrix calculus
Example:
 19  20 −16
A =  20  13  4 
−16  4  31
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 45

--- PAGE 20 ---
Review of Vector and Matrix calculus
Example:
 19  20 −16
A =  20  13  4 
−16  4  31
1  −2   2 
v1 = 2, v2 = −1, v3 = −2
2  2  1
λ1 = 27, λ2 = 45, λ3 = −9
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 45

--- PAGE 21 ---
Review of Vector and Matrix calculus
1 −2  2 
P = 2 −1 −2
2  2  1
 1  2  2
1
P−1 = −2 −1 2
9
2  −2 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  16 / 45

--- PAGE 22 ---
LDA

--- PAGE 23 ---
Dimensionality Reduction
Case 1: feature combinations that are suﬃcient to classify samples.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 45

--- PAGE 24 ---
Dimensionality Reduction
Example 1: linear combination of features.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  18 / 45

--- PAGE 25 ---
Dimensionality Reduction
Case 2: a feature with invariant values over the samples is not useful for classiﬁcation.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  19 / 45

--- PAGE 26 ---
Dimensionality Reduction
Example 2:
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 45

--- PAGE 27 ---
Linear Discriminant Analysis (LDA)
• To project a high dimensional vector to one dimension (linear combination of features so
that:)
• The between-class distance is maximized
• The within-class variance is minimized
To optimize w in: y = wTx
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 45

--- PAGE 28 ---
Linear Discriminant Analysis (LDA)
• Two-class problem: N1 points of class C1 and N2 points of class C2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 45

--- PAGE 29 ---
Linear Discriminant Analysis (LDA)
• Two-class problem: N1 points of class C1 and N2 points of class C2
• Mean vectors:
1 X  1 X
m1 =  xn, m2 =  xn
N1  N2
n∈C1  n∈C2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 45

--- PAGE 30 ---
Linear Discriminant Analysis (LDA)
• Two-class problem: N1 points of class C1 and N2 points of class C2
• Mean vectors:
1 X  1 X
m1 =  xn, m2 =  xn
N1  N2
n∈C1  n∈C2
• Mean of projected data:
m = wTm
k  k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 45

--- PAGE 31 ---
Linear Discriminant Analysis (LDA)
• Two-class problem: N1 points of class C1 and N2 points of class C2
• Mean vectors:
1 X  1 X
m1 =  xn, m2 =  xn
N1  N2
n∈C1  n∈C2
• Mean of projected data:
m = wTm
k  k
• To be maximized:
(m  − m )2
2  1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 45

--- PAGE 32 ---
Linear Discriminant Analysis (LDA)
• Within-class variance:
s2 = X (y  − m )2
k  n  k
n∈Ck
• To be minimized:
s2 + s2
1  2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  23 / 45

--- PAGE 33 ---
Linear Discriminant Analysis (LDA)
• To be maximized:
(m  − m )2
J(w) =  2  1
s2 + s2
1  2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  24 / 45

--- PAGE 34 ---
Linear Discriminant Analysis (LDA)
• To be maximized:
(m  − m )2
J(w) =  2  1
s2 + s2
1  2
• Between-class covariance matrix:
S = (m  − m )(m  − m )T
B  2  1  2  1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  24 / 45

--- PAGE 35 ---
Linear Discriminant Analysis (LDA)
• To be maximized:
(m  − m )2
J(w) =  2  1
s2 + s2
1  2
• Between-class covariance matrix:
S = (m  − m )(m  − m )T
B  2  1  2  1
• Within-class covariance matrix:
S = X (x  − m )(x  − m )T + X (x  − m )(x  − m )T
W  n  1  n  1  n  2  n  2
n∈C1  n∈C2
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  24 / 45

--- PAGE 36 ---
Linear Discriminant Analysis (LDA)
• To be maximized:
wT S w
J(w) =  B
wTSww
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  25 / 45

--- PAGE 37 ---
Linear Discriminant Analysis (LDA)
• To be maximized:
wT S w
J(w) =  B
wTSww
• We have
∂J(w)/∂w = 0
→ 2wTS  (wTS w) = 2wTS (wTS  w)
W  B  B  W
→ (wTS w)S  w = (wTS  w)S w
B  W  W  B
→ (wTS w)w = S−1(wT S  w)S w
B  W  W  B
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  25 / 45

--- PAGE 38 ---
Linear Discriminant Analysis (LDA)
• Solution:
(wTS w)w = S−1(wT S  w)S w
B  W  W  B
(wTS w) and (wTS  w): scalar factors
B  W
S w = (m  − m )(m  − m )Tw: in the direction of (m  − m )
B  2  1  2  1  2  1
→ w is in the direction of S−1(m  − m )
W  2  1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  26 / 45

--- PAGE 39 ---
PCA

--- PAGE 40 ---
Principal Component Analysis (PCA)
To ﬁnd the dimensions for which the projected data have the largest variance.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  27 / 45

--- PAGE 41 ---
Principal Component Analysis (PCA)
• Consider N points of unlabeled data {xn}
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  28 / 45

--- PAGE 42 ---
Principal Component Analysis (PCA)
• Consider N points of unlabeled data {xn}
• Mean vector:
1 X
m =  xn
N
n=1..N
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  28 / 45

--- PAGE 43 ---
Principal Component Analysis (PCA)
• Consider N points of unlabeled data {xn}
• Mean vector:
1 X
m =  xn
N
n=1..N
• Variance of projected data on dimension u1:
1 X
(uT.x − uT.m) = uT.S.u
N  1 n  1  1  1
n=1..N
where S is the data covariance matrix:
1 X
S =  (x  − m).(x  − m)T
N  n  n
n=1..N
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  28 / 45

--- PAGE 44 ---
Principal Component Analysis (PCA)
• To be maximized:
1 X
(uT.x − uT.m) = uT.S.u
N  1 n  1  1  1
n=1..N
with the constraint on the unit vector u1:
uT.u = 1
1 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 45

--- PAGE 45 ---
Principal Component Analysis (PCA)
• To be maximized:
1 X
(uT.x − uT.m) = uT.S.u
N  1 n  1  1  1
n=1..N
with the constraint on the unit vector u1:
uT.u = 1
1 1
• Lagrange function to be maximized:
uT.S.u + λ .(1 − uT.u )
1  1  1  1 1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 45

--- PAGE 46 ---
Principal Component Analysis (PCA)
• To be maximized:
1 X
(uT.x − uT.m) = uT.S.u
N  1 n  1  1  1
n=1..N
with the constraint on the unit vector u1:
uT.u = 1
1 1
• Lagrange function to be maximized:
uT.S.u + λ .(1 − uT.u )
1  1  1  1 1
• Solution:
S.u1 = λ1.u1
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 45

--- PAGE 47 ---
Principal Component Analysis (PCA)
• Soluution is an eigenvalue and eigenvector:
S.u1 = λ1.u1
• PCA:
• Compute the data covariance matrix (square and symmetric) in the original space of D
dimensions.
• Find D eigenvalues and eigenvectors of the covariance matrix.
• Select the largest M < D eigenvalues and the corresponding eigenvectors to be the new
space.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  30 / 45

--- PAGE 48 ---
Principal Component Analysis (PCA)
λ  0  . . .  0 
1
 0  λ2 . . .  0 
S = [u , u , ..., u ]  ...  ...  ...  [u , u , ..., u ]−1
1 2  D  ...  1 2  D
0  0  . . . λn
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  31 / 45

--- PAGE 49 ---
Feature selection & text
classiﬁcation

--- PAGE 50 ---
Feature selection for text classiﬁcation
This is important because of:
• High dimensionality of text features.
• Existence of irrelevant/noisy features (not only redundant, but also with negative eﬀects).
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  32 / 45

--- PAGE 51 ---
Feature selection for text classiﬁcation
Representation of a document:
• Bag of words.
• Sequence of words (strings).
• Plus grammatical and semantic elements.
• Probabilistic distribution on topics (topic modeling).
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  33 / 45

--- PAGE 52 ---
Feature selection for text classiﬁcation
The most basic and common feature ﬁltering:
• Removal of stop-words (the common words such as articles, conjunctions, prepositions,...)
• Stemming: diﬀerent forms (e.g. singular, plural, diﬀerence tenses, ...) of the same word
are consolidated into a single word.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  34 / 45

--- PAGE 53 ---
Feature selection for text classiﬁcation
• The basic idea of word feature selection: retain only those words that discriminate
document classes.
• How to measure the discriminative power of a word?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  35 / 45

--- PAGE 54 ---
GINI Index
• Consider a word w and assume k class-labels.
• Let pn(w) be the fraction of those documents containing w that belong to class n:
pn(w) = Prob(a document ∈ class n|it contains w)
X p (w) = 1
n
n=1..k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  36 / 45

--- PAGE 55 ---
GINI Index
• Consider a word w and assume k class-labels.
• Let pn(w) be the fraction of those documents containing w that belong to class n:
pn(w) = Prob(a document ∈ class n|it contains w)
X p (w) = 1
n
n=1..k
• Gini-index of w:
G(w) = X p (w)2 ∈ [1/k, 1]
n
n=1..k
the higher, the greater discriminative power of w.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  36 / 45

--- PAGE 56 ---
Gini index
Criticism: pn(w) may be biased when the global class distribution of documents is usually not
uniform.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  37 / 45

--- PAGE 57 ---
Gini index
• Let Pn be the fraction of documents that belong to class n.
• Deﬁne the normalized probability qn(w):
pn(w)/Pn
qn(w) =
P  pm(w)/Pm
m=1..k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  38 / 45

--- PAGE 58 ---
Gini index
• Let Pn be the fraction of documents that belong to class n.
• Deﬁne the normalized probability qn(w):
pn(w)/Pn
qn(w) =
P  pm(w)/Pm
m=1..k
• New gini-index of w:
G(w) = X q (w)2 ∈ [1/k, 1]
n
n=1..k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  38 / 45

--- PAGE 59 ---
Information gain
• Prior inhomogeneity of a set of documents:
E = − X P . log(P )
n  n
n=1..k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  39 / 45

--- PAGE 60 ---
Information gain
• Prior inhomogeneity of a set of documents:
E = − X P . log(P )
n  n
n=1..k
• Let F(w) be the fraction of documents that contains w
• Inhomogeneity after using w:
E(w) = −F(w). X p (w). log(p (w))
n  n
n=1..k
−(1 − F(w)). X (1 − p (w)). log(1 − p (w))
n  n
n=1..k
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  39 / 45

--- PAGE 61 ---
Information gain
• Prior inhomogeneity of a set of documents:
E = − X P . log(P )
n  n
n=1..k
• Let F(w) be the fraction of documents that contains w
• Inhomogeneity after using w:
E(w) = −F(w). X p (w). log(p (w))
n  n
n=1..k
−(1 − F(w)). X (1 − p (w)). log(1 − p (w))
n  n
n=1..k
• Information gain
I(w) = E − E(w)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  39 / 45

--- PAGE 62 ---
Mutual information
• How a word w and a class n are correlated?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  40 / 45

--- PAGE 63 ---
Mutual information
• How a word w and a class n are correlated?
• Expected co-occurrence of w and class n:
Pn.F(w)
• True co-occurrence of w and class n:
pn(w).F(w)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  40 / 45

--- PAGE 64 ---
Mutual information
• How a word w and a class n are correlated?
• Expected co-occurrence of w and class n:
Pn.F(w)
• True co-occurrence of w and class n:
pn(w).F(w)
• Mutual information of w and class n:
pn(w).F(w)  pn(2)
Mn(w) = log(  ) = log(  )
Pn.F(w)  Pn
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  40 / 45

--- PAGE 65 ---
Mutual information
• Mutual information of w and class n:
pn(w).F(w)  pn(2)
Mn(w) = log(  ) = log(  )
Pn.F(w)  Pn
• Mn(w) = 0: w is not relevant to class n.
• Mn(w) > 0: w is positively correlated to class n.
• Mn(w) < 0: w is negatively correlated to class n.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  41 / 45

--- PAGE 66 ---
Mutual information
• Mutual information of w and class n:
pn(w).F(w)  pn(2)
Mn(w) = log(  ) = log(  )
Pn.F(w)  Pn
• Average and maximum values of Mn(w):
M  (w) = X P − n.M − n(w)
avg
n=1..k
Mmax(w) = maxn {Mn(w)}
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  42 / 45

--- PAGE 67 ---
t-SNE

--- PAGE 68 ---
What is t-SNE
• t-Distributed Stochastic Neighbor Embedding (t-SNE): an unsupervised, non-linear
technique.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  43 / 45

--- PAGE 69 ---
What is t-SNE
• t-Distributed Stochastic Neighbor Embedding (t-SNE): an unsupervised, non-linear
technique.
• Primarily used for data exploration and visualizing high-dimensional data.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  43 / 45

--- PAGE 70 ---
What is t-SNE
• t-Distributed Stochastic Neighbor Embedding (t-SNE): an unsupervised, non-linear
technique.
• Primarily used for data exploration and visualizing high-dimensional data.
• t-SNE gives an intuition of how data is arranged in high dimensional space.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  43 / 45

--- PAGE 71 ---
t-SNE
• Calculating the probability of similarity of points in high-dimensional space and
calculating the probability of similarity of points in the corresponding low-dimensional
space.
1https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  44 / 45

--- PAGE 72 ---
t-SNE
• Calculating the probability of similarity of points in high-dimensional space and
calculating the probability of similarity of points in the corresponding low-dimensional
space.
• Minimize the diﬀerence between these conditional probabilities (or similarities) in
higher-dimensional and lower-dimensional space for a perfect representation of data points
in lower-dimensional space.
1https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  44 / 45

--- PAGE 73 ---
t-SNE
• Calculating the probability of similarity of points in high-dimensional space and
calculating the probability of similarity of points in the corresponding low-dimensional
space.
• Minimize the diﬀerence between these conditional probabilities (or similarities) in
higher-dimensional and lower-dimensional space for a perfect representation of data points
in lower-dimensional space.
• Minimizes the sum of Kullback-Leibler divergence of overall data points using a gradient
descent method.1
1https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  44 / 45

--- PAGE 74 ---
What is t-SNE
• PCA vs. t-SNE?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  45 / 45

