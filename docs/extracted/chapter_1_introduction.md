# Chapter 1 - Introduction.pdf

- Pages: 32
- Type: slide

--- PAGE 1 ---
Machine Learning
Chapter 1 - Introduction
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Machine Learning
What is Machine learning?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 23

--- PAGE 3 ---
Machine Learning
What is Machine learning?
• Arthur Samuel (1959): "Field of study that gives computers the ability to learn without
being explicitly programmed"
• Tom Mitchell (1997): "A computer program is said to learn from experience E with
respect to some class of tasks T and performance measure P, if its performance at tasks in
T, as measured by P, improves with experience E".
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  1 / 23

--- PAGE 4 ---
Machine Learning
Machine Learning
• How to construct programs that automatically improve with experience.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 23

--- PAGE 5 ---
Machine Learning
Machine Learning
• How to construct programs that automatically improve with experience.
• The scientiﬁc study of algorithms and statistical models that computer systems use to
perform a speciﬁc task without using explicit instructions, relying on patterns and
inference instead.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 23

--- PAGE 6 ---
Machine Learning
Machine Learning
• How to construct programs that automatically improve with experience.
• The scientiﬁc study of algorithms and statistical models that computer systems use to
perform a speciﬁc task without using explicit instructions, relying on patterns and
inference instead.
• A subset of artiﬁcial intelligence.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  2 / 23

--- PAGE 7 ---
Example
Experience
Example Gray?  Mammal? Large?  Vegetarian? Wild?  Elephant
1  +  +  +  +  +  +
2  +  +  +  -  +  +
3  +  +  -  +  +  -
4  -  +  +  +  +  -
5  +  -  +  -  +  -
1  +  +  +  +  -  +
Prediction
7  +  +  +  -  +  ?
8  +  -  +  -  +  ?
9  +  +  +  -  -  ?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  3 / 23

--- PAGE 8 ---
Machine Learning
What is learning?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  4 / 23

--- PAGE 9 ---
Machine Learning
Learning is an (endless) generalization or
induction process.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  5 / 23

--- PAGE 10 ---
Types of Machine Learning
• Supervised learning: the learner (learning algorithm) are trained on labeled examples, i.e.,
input where the desired output is known.
• Unsupervised learning: the learner operates on unlabeled examples, i.e., input where the
desired output is unknown.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  6 / 23

--- PAGE 11 ---
Types of Machine Learning
• Reinforcement learning: between supervised and unsupervised learning. It is told when an
answer is wrong, but not how to correct it.
• Evolutionary learning: biological evolution can be seen as a learning process, to improve
survival rates and chance of having oﬀspring.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  7 / 23

--- PAGE 12 ---
Types of Machine Learning
• The most common type: supervised learning.
– Classiﬁcation: to ﬁnd the class of an instance given its selected features.
– Regression: to ﬁnd a function whose curve passes as close as possible to all of the given
data points.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  8 / 23

--- PAGE 13 ---
Phases of Machine Learning
How many phase do we have in machine
learning?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  9 / 23

--- PAGE 14 ---
Phases of Machine Learning
F?KS;S;Q  FO@AS;Q  4==VcS;Q
F?KS;S;Q  FO@AS;Q  DOKV
7KAK  7KAK  7KAK
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  10 / 23

--- PAGE 15 ---
Phases of Machine Learning
• K-fold cross validation:
– Randomly partitioned k equal sized sub-samples.
– k - 1 for training and 1 for testing.
– k times (folds) of validation and taking the average.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  11 / 23

--- PAGE 16 ---
Phases of Machine Learning
Statistical signiﬁcance test: to reject the null-hypothesis that the two
compared systems are equivalently eﬃcient although their performance measures
are diﬀerent.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  12 / 23

--- PAGE 17 ---
Phases of Machine Learning
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  13 / 23

--- PAGE 18 ---
Phases of Machine Learning
Overﬁtting
• There is noise in the data
• The number of training examples is too small to produce a representative sample of the
target concept.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  14 / 23

--- PAGE 19 ---
Performance Measures
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  15 / 23

--- PAGE 20 ---
Performance Measures
• Precision:
number of correct system answers
P =
number of system answers
• Recall:
number of correct system answers
R =
number of correct problem answers
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  16 / 23

--- PAGE 21 ---
Performance Measures
TP
Precision =
TP + FP
TP
Recall =
TP + FN
TP + TN
Accuracy =
TP + TN + FP + FN
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  17 / 23

--- PAGE 22 ---
Performance Measures
F1 score: want to seek a balance between Precision and Recall
It is good when there is an uneven class distribution.
P ∗ R
F1 = 2
P + R
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  18 / 23

--- PAGE 23 ---
Inductive Bias
Example Quality  Price  Buy
1  Good  Low  Yes
2  Bad  High  No
3  Good  High  ?
4  Bad  Low  ?
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  19 / 23

--- PAGE 24 ---
Inductive Bias
• A learner that makes no prior assumptions regarding the identity of the target
concept cannot classify any unseen instances.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 23

--- PAGE 25 ---
Inductive Bias
• A learner that makes no prior assumptions regarding the identity of the target
concept cannot classify any unseen instances.
• A learner that makes no a priori assumptions regarding the identity of the target concept
has no rational basic for classifying any unseen instances.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 23

--- PAGE 26 ---
Inductive Bias
• A learner that makes no prior assumptions regarding the identity of the target
concept cannot classify any unseen instances.
• A learner that makes no a priori assumptions regarding the identity of the target concept
has no rational basic for classifying any unseen instances.
• The inductive bias (learning bias): the set of assumptions that the learner uses to predict
outputs given inputs that it has not encountered.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  20 / 23

--- PAGE 27 ---
Inductive Bias
Common inductive bias in ML:
• Maximum conditional independence: if the hypothesis can be cast in a Bayesian
framework, try to maximize conditional independence (Naive Bayes classiﬁer).
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 23

--- PAGE 28 ---
Inductive Bias
Common inductive bias in ML:
• Maximum conditional independence: if the hypothesis can be cast in a Bayesian
framework, try to maximize conditional independence (Naive Bayes classiﬁer).
• Minimum cross-validation error: when trying to choose among hypotheses, select the
hypothesis with the lowest cross-validation error.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 23

--- PAGE 29 ---
Inductive Bias
Common inductive bias in ML:
• Maximum conditional independence: if the hypothesis can be cast in a Bayesian
framework, try to maximize conditional independence (Naive Bayes classiﬁer).
• Minimum cross-validation error: when trying to choose among hypotheses, select the
hypothesis with the lowest cross-validation error.
• Maximum margin: when drawing a boundary between two classes, attempt to maximize
the width of the boundary (SVM). The assumption is that distinct classes tend to be
separated by wide boundaries.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  21 / 23

--- PAGE 30 ---
Inductive Bias
Common inductive bias in ML:
• Minimum description length: when forming a hypothesis, attempt to minimize the
length of the description of the hypothesis. The assumption is that simpler hypotheses are
more likely to be true.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 23

--- PAGE 31 ---
Inductive Bias
Common inductive bias in ML:
• Minimum description length: when forming a hypothesis, attempt to minimize the
length of the description of the hypothesis. The assumption is that simpler hypotheses are
more likely to be true.
• Minimum features: unless there is good evidence that a feature is useful, it should be
deleted.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 23

--- PAGE 32 ---
Inductive Bias
Common inductive bias in ML:
• Minimum description length: when forming a hypothesis, attempt to minimize the
length of the description of the hypothesis. The assumption is that simpler hypotheses are
more likely to be true.
• Minimum features: unless there is good evidence that a feature is useful, it should be
deleted.
• Nearest neighbors: assume that most of the cases in a small neighborhood in feature
space belong to the same class.
Lecturer: Duc Dung Nguyen, PhD. Contact: nddung@hcmut.edu.vn  Machine Learning  22 / 23

