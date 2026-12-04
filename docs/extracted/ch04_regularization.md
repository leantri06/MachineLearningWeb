# Ch04-Regularization.pdf

- Pages: 37
- Type: slide

## Table of Contents
- Parameter Norm Penalties (p.3)
- Constrained optimization (p.10)
- Dataset Augmentation (p.16)
- Other Regularization Approaches (p.21)
- Dropout (p.27)

--- PAGE 1 ---
Deep Learning
Regularization
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Parameter Norm Penalties
2. Constrained optimization
3. Dataset Augmentation
4. Other Regularization Approaches
5. Dropout
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  1/31

--- PAGE 3 ---
Parameter Norm Penalties

--- PAGE 4 ---
Regularization
• Problem in ML: generalization!
• Regularization: strategies are explicitly designed to reduce the test error, possibly at the
expense of increased training error.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  2/31

--- PAGE 5 ---
Regularization
• Most regularization strategies are based on regularizing estimators
• Regularization of an estimator works by trading increased bias for reduced variance
• An effective regularizer: makes a profitable trade, reducing variance significantly while
not overly increasing the bias
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  3/31

--- PAGE 6 ---
Parameter Norm Penalties
• Main regularization approaches: limiting the capacity of the model by adding a parameter
norm penalty Ω(θ) to the objective function J
J˜(θ, X, y) = J(θ, X, y) + αΩ(θ)  (1)
• Different choices of the parameter norm Ω can result in different solutions being referred
• In NNs, Ω is chosen to penalize only the weights of the affine transformation at each layer
(leave the bias unregularized)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  4/31

--- PAGE 7 ---
Parameter Norm Penalties
• The most common parameter norm penalty: L2 (weight decay), also called ridge
regression, or Tikhonov regularization
˜  α
J(w, X, y) = J(w, X, y) + αΩ(w) = J(θ, X, y) + w⊤w  (2)
2
with the corresponding parameter gradient
∇ J˜(w; X, y) = αw + ∇ J(w; X, y)  (3)
w  w
• Gradient step
w ← w − ϵ(αw + ∇wJ(w; X, y)) = (1 − ϵα)w − ϵ∇wJ(w; X, y)  (4)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  5/31

--- PAGE 8 ---
Parameter Norm Penalties
• L1 regularization
Ω(θ) = ∥w∥ = X|w |  (5)
1  i
i
• Regularized objective function
J˜(w, X, y) = J(w, X, y) + α∥w∥  (6)
1
with the corresponding parameter gradient
∇ J˜(w; X, y) = αsign(w) + ∇ J(w; X, y)  (7)
w  w
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  6/31

--- PAGE 9 ---
Parameter Norm Penalties
• The regularization contribution to the gradient no longer scale linearly with each wi
• L1 regularization results in a solution that is more spare, comparing to L2: some
parameters have an optimal value of zero.
• Sparsity property of L1 regularization has been used extensively as a feature selection
mechanism
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  7/31

--- PAGE 10 ---
Constrained optimization

--- PAGE 11 ---
Constrained Optimization
Constrained optimization
• Find the maximal or minimal value of f(x) for values of x in some set S
• Feasible points: points x that lie within the set S
• Find a solution that is small in some sense
• Common approach: impose a norm constraint, such as ∥x∥≤ 1
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  8/31

--- PAGE 12 ---
Constrained Optimization
Approach to constrained optimization
• Modify gradient descent taking the constraint into account
• If we use a small constant step size ϵ, we can make gradient descent steps, then project
the result back into S.
• If we use a line search, we can search only over step sizes ϵ that yield new x points that
are feasible, or we can project each point on the line back into the constraint region.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  9/31

--- PAGE 13 ---
Constrained Optimization
Karush–Kuhn–Tucker (KKT): a very general solution to constrained optimization.
• KKT multipliers: introduce new variables λi and αj for each constraint
• The generalized Lagrangian is then defined as
L(x, λ, α) = f(x) + Xλ g(i)(x) + Xα h(j)(x).  (8)
i  j
i  j
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  10/31

--- PAGE 14 ---
Constrained Optimization
• Solve a constrained minimization problem using unconstrained optimization of the
generalized Lagrangian
• Minimize minx∈S f(x) is equivalent to
minmax max L(x, λ, α).  (9)
x  λ α,α≥0
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  11/31

--- PAGE 15 ---
Constrained Optimization
• This follows because any time the constraints are satisfied,
max max L(x, λ, α) = f(x)  (10)
λ α,α≥0
while any time a constraint is violated
max max L(x, λ, α) = ∞  (11)
λ α,α≥0
• No infeasible point will ever be optimal
• The optimum within the feasible points is unchanged
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  12/31

--- PAGE 16 ---
Dataset Augmentation

--- PAGE 17 ---
Dataset Augmentation
• Making ML model generalize better: train on more data!
• In practice: the amount of data is limited!
• Solution: create fake data for training
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  13/31

--- PAGE 18 ---
Dataset Augmentation
• Dataset augmentation: a particularly effective technique for object recognition
• Image: high dimensional, enormous variety of factors of variation
• E.g.: rotating, scaling, affine transformation, etc.
• Dataset augmentation is effective for speech recognition tasks as well
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  14/31

--- PAGE 19 ---
Dataset Augmentation
• Injecting noise
• NN prove not to be very robust to noise
• Unsupervised learning: denoising autoencoder
• Noise in hidden units: dataset augmentation at multiple levels of abstraction
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  15/31

--- PAGE 20 ---
Dataset Augmentation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  16/31

--- PAGE 21 ---
Other Regularization Approaches

--- PAGE 22 ---
Semi-Supervised Learning
• Semi-supervised learning: usually refers to learning a representation h = f(x)
• Learn a representation so that examples from the same class have similar representations
• Provide useful cues for how to group examples in representation space
• A linear classifier in the new space may achieve better generalization in many cases
• Principal components analysis (PCA): a pre-processing step before applying a classifier
(on the projected data)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  17/31

--- PAGE 23 ---
Semi-Supervised Learning
• Construct models in which a generative model of either P(x) or P(x, y) shares
parameters with a discriminative model of P(y|x)
• Trade-off the supervised criterion −log P(y|x) with the unsupervised or generative one
(such as −log P(x) or −log P(x, y))
• The generative criterion expresses a particular form of prior belief about the solution to
the supervised learning problem
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  18/31

--- PAGE 24 ---
Multitask Learning
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  19/31

--- PAGE 25 ---
Early Stopping
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  20/31

--- PAGE 26 ---
Parameter Typing and Parameter Sharing
• Parameter sharing: force sets of parameters to be equal
• Interpret the various models or model components as sharing a unique set of parameters.
• Only a subset of the parameters (the unique set) need to be stored
• CNN
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  21/31

--- PAGE 27 ---
Dropout

--- PAGE 28 ---
Bagging
• Bagging (bootstrap aggregating): a techniques to reduce generalization error by
combining several models (Breiman, 1994)
• General strategy in ML: model averaging → ensemble method
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  22/31

--- PAGE 29 ---
Bagging
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  23/31

--- PAGE 30 ---
Dropout
• Dropout: provides a computationally inexpensive but powerful method of regularizing a
broad family of models
• A method of making bagging practical for ensembles of very large neural networks.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  24/31

--- PAGE 31 ---
Dropout
• Good for five to ten neural networks
• Dropout trains the ensemble consisting of all sub-networks that can be formed by
removing non-output units from an underlying base network
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  25/31

--- PAGE 32 ---
Dropout
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  26/31

--- PAGE 33 ---
Dropout
• Bagging
• The models are independent
• Each model is trained to convergence on its respective training set
• Dropout
• Models share parameters
• most models are not explicitly trained at all
• It is infeasible to sample all possible subnetworks within the lifetime of the universe
• The remaining sub-networks to arrive at good settings of the parameters
• Dropout can represent an exponential number of models with a tractable amount of
memory
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  27/31

--- PAGE 34 ---
Dropout
• Assume that the model’s role is to output a probability distribution
• Bagging:
• each model i produces a probability distribution p(i)(y|x)
• The prediction of the ensemble is given by the arithmetic mean of all of these distributions
1 k
Xp(i)(y|x)  (12)
k
i=1
• Dropout:
• Each sub-model defined by mask vector µ defines a probability distribution p(y|x, µ)
• The arithmetic mean over all masks is given by
Xp(µ)p(y|x, µ)  (13)
µ
where p(µ) is the probability distribution that was used to sample µ at training time
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  28/31

--- PAGE 35 ---
Dropout
• Very computationally cheap
• Using dropout during training requires only O(n) computation per example per update, to
generate n random binary numbers and multiply them by the state
• Dropout does not significantly limit the type of model or training procedure that can be
used
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  29/31

--- PAGE 36 ---
Dropout
• The cost of using dropout in a complete system can be significant
• Increase the size of the model
• Typically the optimal validation set error is much lower when using dropout
• The cost: a much larger model and many more iterations of the training algorithm
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  30/31

--- PAGE 37 ---
Dropout
• For very large datasets
• Regularization confers little reduction in generalization error
• The computational cost may outweigh the benefit of regularization
• Very few data samples
• Dropout is less effective
• When additional unlabeled data is available, unsupervised feature learning can gain an
advantage over dropout
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  31/31

