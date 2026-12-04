# Chapter 3 - Bayesian Learning.pdf

- Pages: 40
- Type: slide

## Table of Contents
- Linear Prediction (p.3)
- Bayesian Learning (p.11)

--- PAGE 1 ---
Machine Learning
Bayesian Learning
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Linear Prediction
2. Bayesian Learning
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 30

--- PAGE 3 ---
Linear Prediction

--- PAGE 4 ---
Linear Prediction
Linear supervised learning
• Many real processes can be approximated with linear models
• Linear regression often appears as a module of larger systems
• Linear problems can be solved analytically
• Linear prediction provides an introduction to many of the core concepts in machine
learning.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 30

--- PAGE 5 ---
Linear Prediction
Energy demand prediction
Wind speed  People inside building  Energy requirement
100  2  5
50  42  25
45  31  22
60  35  18
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  3 / 30

--- PAGE 6 ---
Linear Prediction
Teen Birth Rate and Poverty Level Data
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  4 / 30

--- PAGE 7 ---
Linear Prediction
Lung Function in 6 to 10 Year Old Children
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 30

--- PAGE 8 ---
Linear Prediction
Lung Function in 6 to 10 Year Old Children
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  6 / 30

--- PAGE 9 ---
Linear Prediction
• In general the linear model is expressed as follows
d
yˆ = Xx θ
i  ij j
j=1
• In matrix form
yˆ = Xθ
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  7 / 30

--- PAGE 10 ---
Linear Prediction
• We can use optimization approach
J(θ) = (y − yˆ)⊤(y − yˆ)
• Least squares estimates
• Probabilistic approach
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 30

--- PAGE 11 ---
Bayesian Learning

--- PAGE 12 ---
Bayesian Learning
• It involves direct manipulation of probabilities in order to ﬁnd correct hypotheses.
• The quantities of interest are governed by probability distributions.
• Optimal decisions can be made by reasoning about those probabilities.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  9 / 30

--- PAGE 13 ---
Bayesian Learning
• Bayesian learning algorithms are among the most practical approaches to certain type of
learning problems
• Provide a useful perspective for understanding many learning algorithms that do not
explicitly manipulate probabilities.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 30

--- PAGE 14 ---
Features of Bayesian Learning
• Each training example can incrementally decrease or increase the estimated probability
that a hypothesis is correct.
• Prior knowledge can be combined with observed data to determine the ﬁnal probability
of a hypothesis
• Hypotheses with probabilities can be accommodated
• New instances can be classiﬁed by combining multiple hypotheses weighted by the
probabilities.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  11 / 30

--- PAGE 15 ---
Bayes Theorem
P(D|h)P(h)
P(h|D) =  (1)
P(D)
• P(h): prior probability of hypothesis h
• P(D): prior probability of training data D
• P(h|D): probability that h holds given D
• P(D|h): probability that D is observed given h
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  12 / 30

--- PAGE 16 ---
Bayes Theorem
• Maximum A-posteriori hypothesis (MAP):
hMAP = arg maxP(h|D) = arg maxP(D|h)P(h)  (2)
h∈H  h∈H
P(h) is not a uniform distribution over H.
P(D|h)P(h)
P(h|D) =  (3)
P(D)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  13 / 30

--- PAGE 17 ---
Bayes Theorem
• Maximum Likelihood hypothesis (ML):
hML = arg maxP(h|D) = arg maxP(D|h)  (4)
h∈H  h∈H
If P(h) is a uniform distribution over H.
P(D|h)P(h)
P(h|D) =  (5)
P(D)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  14 / 30

--- PAGE 18 ---
Bayes Theorem
• 0.008 of the population have cancer
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 30

--- PAGE 19 ---
Bayes Theorem
• 0.008 of the population have cancer
• Only 98% patients are correctly classiﬁed as positive
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 30

--- PAGE 20 ---
Bayes Theorem
• 0.008 of the population have cancer
• Only 98% patients are correctly classiﬁed as positive
• Only 97% non-patiants are correctly classiﬁed as negative
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 30

--- PAGE 21 ---
Bayes Theorem
• 0.008 of the population have cancer
• Only 98% patients are correctly classiﬁed as positive
• Only 97% non-patiants are correctly classiﬁed as negative
• Would a person with a positive result have cancer or not?
P(cancer|⊕) >< P(¬cancer|⊕)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 30

--- PAGE 22 ---
Bayes Theorem
• Maximum A-posteriori hypothesis (MAP):
hMAP =  arg max  P(h|⊕)
h∈(cancer,¬cancer)
(6)
=  arg max  P(⊕|h)P(h)
h∈(cancer,¬cancer)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  16 / 30

--- PAGE 23 ---
Bayes Theorem
• P(cancer) = .008 → P(¬cancer) = .992
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 30

--- PAGE 24 ---
Bayes Theorem
• P(cancer) = .008 → P(¬cancer) = .992
• P(⊕|cancer) = .98
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 30

--- PAGE 25 ---
Bayes Theorem
• P(cancer) = .008 → P(¬cancer) = .992
• P(⊕|cancer) = .98
• P(⊖|¬cancer) = .97 → P(⊕|¬cancer) = .03
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 30

--- PAGE 26 ---
Bayes Theorem
• P(cancer) = .008 → P(¬cancer) = .992
• P(⊕|cancer) = .98
• P(⊖|¬cancer) = .97 → P(⊕|¬cancer) = .03
• P(cancer|⊕) ≈ P(⊕|cancer)p(cancer) = .0078
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 30

--- PAGE 27 ---
Bayes Theorem
• P(cancer) = .008 → P(¬cancer) = .992
• P(⊕|cancer) = .98
• P(⊖|¬cancer) = .97 → P(⊕|¬cancer) = .03
• P(cancer|⊕) ≈ P(⊕|cancer)p(cancer) = .0078
• P(¬cancer|⊕) ≈ P(⊕|¬cancer)P(¬cancer) = .0298
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 30

--- PAGE 28 ---
Bayes Theorem
• Maximum A-posteriori hypothesis (MAP):
hMAP =  arg max  P(h|⊕)
h∈(cancer,¬cancer)
=  arg max  P(⊕|h)P(h)  (7)
h∈(cancer,¬cancer)
= ¬cancer
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  18 / 30

--- PAGE 29 ---
Bayes Optimal Classiﬁer
• What is the most probable hypothesis given the training data?
• What is the most probable classiﬁcation of a new instance given the training data?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  19 / 30

--- PAGE 30 ---
Bayes Optimal Classiﬁer
• Hypothesis space = {h1, h2, h3}
• Posterior probabilities = {.4, .3, .3} (h1 is hMAP )
• New instance x is classiﬁed positive by h1 and negative by h2 and h3
What is the most probable classiﬁcation of x?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 30

--- PAGE 31 ---
Bayes Optimal Classiﬁer
• The most probable classiﬁcation of a new instance is obtained by combining the
predictions of all hypotheses weighted by their posterior probabilities:
arg maxP(c|D) = arg max X P(c|h).P(h|D)
(8)
c∈C  c∈C h∈H
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 30

--- PAGE 32 ---
Naive Bayes Classiﬁer
Example  Sky  AirTemp  Humidity  Wind  Water  Forecast  EnjoySport
1  Sunny  Warm  Normal  Strong  Warm  Same  Yes
2  Sunny  Warm  High  Strong  Warm  Same  Yes
3  Rainy  Cold  High  Strong  Warm  Change  No
4  Sunny  Warm  High  Strong  Cool  Change  Yes
5  Cloudy  Warm  High  Weak  Cool  Same  Yes
6  Sunny  Cold  High  Weak  Cool  Same  No
7  Sunny  Warm  Normal  Strong  Warm  Same  ?
8  Sunny  Warm  Low  Strong  Cool  Same  ?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 30

--- PAGE 33 ---
Naive Bayes Classiﬁer
• Each instance x is described by a conjunction of attribute values < a1, a2, ..., an >
• The target function f(x) can take on any value from a ﬁnite set C
• It is to assign the most probable target value to a new instance
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  23 / 30

--- PAGE 34 ---
Naive Bayes Classiﬁer
CMAP = arg maxP(c|a1, a2, ..., an)
c∈C  (9)
= arg maxP(a1, a2, ..., an|c)P(c)
c∈C
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  24 / 30

--- PAGE 35 ---
Naive Bayes Classiﬁer
CMAP = arg maxP(c|a1, a2, ..., an)
c∈C
= arg maxP(a1, a2, ..., an|c)P(c)
c∈C  (10)
C  = arg max Y P(a |c)P(c)
NB  i
c∈C i=1,n
assuming that a1, a2, ..., an are independent given c
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  25 / 30

--- PAGE 36 ---
Naive Bayes Classiﬁer
Example  Sky  AirTemp  Humidity  Wind  Water  Forecast  EnjoySport
1  Sunny  Warm  Normal  Strong  Warm  Same  Yes
2  Sunny  Warm  High  Strong  Warm  Same  Yes
3  Rainy  Cold  High  Strong  Warm  Change  No
4  Sunny  Warm  High  Strong  Cool  Change  Yes
5  Cloudy  Warm  High  Weak  Cool  Same  Yes
6  Sunny  Cold  High  Weak  Cool  Same  No
7  Sunny  Warm  Normal  Strong  Warm  Same  ?
8  Sunny  Warm  Low  Strong  Cool  Same  ?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  26 / 30

--- PAGE 37 ---
Naive Bayes Classiﬁer
Estimating probabilities:
• Probability: the fraction of times the event is observed to occur over the total number of
opportunities nc/n
• What if the fraction is too small, or even zero?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  27 / 30

--- PAGE 38 ---
Naive Bayes Classiﬁer
Estimating probabilities:
nc + mp
(11)
n + m
• n: total number of training examples of a particular class.
• nc: number of training examples having a particular attribute value in that class.
• m: equivalent sample size
• p: prior estimate of the probability (equals 1/k where k is the number of possible values of
the attribute)
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  28 / 30

--- PAGE 39 ---
Naive Bayes Classiﬁer
Learning to classify text:
C  = arg max Y P(a = w |c).P(c)
NB  i  k
c∈C i=1,n
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  29 / 30

--- PAGE 40 ---
Naive Bayes Classiﬁer
Learning to classify text:
C  = arg max Y P(a = w |c).P(c)
NB  i  k
c∈C i=1,n
(12)
= arg max Y P(w |c).P(c)
k
c∈C i=1,n
assuming that all words have equal chance occurring in every position
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  30 / 30

