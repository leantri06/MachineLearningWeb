# Ch05-Optimization for Training Deep Models.pdf

- Pages: 52
- Type: slide

## Table of Contents
- Learning vs. Pure Optimization (p.3)
- Challenges in Neural Network Optimization (p.11)
- Basic Algorithms (p.23)
- Parameter Initialization Strategies (p.31)
- Algorithms with Adaptive Learning Rates (p.36)
- Approximate Second-Order Methods (p.45)

--- PAGE 1 ---
Deep Learning
Optimization for Training Deep Models
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Learning vs. Pure Optimization
2. Challenges in Neural Network Optimization
3. Basic Algorithms
4. Parameter Initialization Strategies
5. Algorithms with Adaptive Learning Rates
6. Approximate Second-Order Methods
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  1/45

--- PAGE 3 ---
Learning vs. Pure Optimization

--- PAGE 4 ---
Learning vs. Pure Optimization
• Machine learning usually acts indirectly
• Typically, the cost function can be written as an average over the training set, such as
J(θ) = E  L(f(x; θ), y),  (1)
(x,y)≈pˆdata
where L is the per-example loss function, f(x; θ) is the predicted output when the input
is x, and pˆdata is the empirical distribution. In the supervised learning case, y is the target
output.
• → Objective function with respect to the training set
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  2/45

--- PAGE 5 ---
Learning vs. Pure Optimization
1. Empirical Risk Minimization
• The goal of a ML algorithm is to reduce the expected generalization error → risk.
• If we knew the true distribution pdata(x, y), risk minimization would be an optimization
task solvable by an optimization algorithm
• We only have a training set of samples → we have a machine learning problem
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  3/45

--- PAGE 6 ---
Learning vs. Pure Optimization
• Minimize the expected loss on the training set
• Minimize the empirical risk
1 m
E  [L(f(x; θ), y)] =  XL(f(x(i); θ), y(i))  (2)
(x,y)≈pˆdata  m
i=1
where m is the number of training examples.
• DL: rarely use empirical risk minimization!
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  4/45

--- PAGE 7 ---
Learning vs. Pure Optimization
2. Surrogate Loss Functions and Early Stopping
• Sometimes, the loss function is not one that can be optimized eﬃciently
• Optimizes a surrogate loss function: acts as a proxy but has advantages
• Minimizes a surrogate loss function but halts when a convergence criterion based on early
stopping is satisﬁed
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  5/45

--- PAGE 8 ---
Learning vs. Pure Optimization
3. Batch and Minibatch Algorithms
• Objective function usually decomposes as a sum over the training examples
• Optimization: update the parameters based on an expected value of the cost function
estimated using only a subset of the full cost function
• Batch or deterministic gradient methods: process all of the training examples
simultaneously in a large batch
• Stochastic (or online methods): use only a single example at a time
• Most algorithms used for DL fall somewhere in between, using more than one but less
than all of the training examples
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  6/45

--- PAGE 9 ---
Learning vs. Pure Optimization
Minibatch sizes:
• Larger batches: provide a more accurate estimate of the gradient, but with less than
linear returns.
• Multicore architectures are usually underutilized by extremely small batches
• Using some absolute minimum batch size: no reduction in the time to process a minibatch
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  7/45

--- PAGE 10 ---
Learning vs. Pure Optimization
• Batch size deﬁnes performance
• Small batch size vs. regularizing → tradeoﬀ?
• Mini bacthes should be selected randomly!
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  8/45

--- PAGE 11 ---
Challenges in Neural Network
Optimization

--- PAGE 12 ---
Ill-Conditioning
• Causing SGD to get “stuck”: even very small steps increase the cost function
• Given the Taylor expansion of cost function:
1
f(x(0) − ϵg) ≈ f(x(0)) − ϵg⊤g + ϵ2g⊤Hg  (3)
2
a gradient descent step −ϵg will add to the cost:
1
ϵ2g⊤Hg − ϵg⊤g  (4)
2
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  9/45

--- PAGE 13 ---
Local Minima
• Convex optimization: local minima = global minima
• What about ﬂat area?
• We have reached a good solution if we ﬁnd a critical point of any kind
• Non-convex functions (NN): many local minima
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  10/45

--- PAGE 14 ---
Local Minima
• Model identiﬁability problem: a suﬃciently large training set can rule out all but one
setting of the model’s parameters
• Models with latent variables are often not identiﬁable (e.g. weight space symmetry)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  11/45

--- PAGE 15 ---
Local minima
• Local minima can be problematic if they have high cost in comparison to the global
minimum
• Serious problem for gradient-based optimization algorithms
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  12/45

--- PAGE 16 ---
Local minima
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  13/45

--- PAGE 17 ---
Plateaus, Saddle Points and Other Flat Regions
• Saddle point: point with zero gradient
• A local minimum along one cross-section of the cost function and a local maximum along
another cross-section
• In low-dimensional spaces: local minima are common
• In higher dimensional spaces: local minima are rare and saddle points are more common
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  14/45

--- PAGE 18 ---
Plateaus, Saddle Points and Other Flat Regions
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  15/45

--- PAGE 19 ---
Plateaus, Saddle Points and Other Flat Regions
• Important properties of many random functions: eigenvalues of the Hessian become
more likely to be positive as we reach regions of lower cost
• Critical points with high cost are far more likely to be saddle points
• Critical points with extremely high cost are more likely to be local maxima
• Gradient descent empirically seems to be able to escape saddle points in many cases
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  16/45

--- PAGE 20 ---
Cliﬀs and Exploding Gradients
• NN with many layers: often have extremely steep regions resembling cliﬀs
• Reason: multiplication of several large weights together
• The gradient update step can move the parameters extremely far, usually jumping oﬀof
the cliﬀstructure altogether
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  17/45

--- PAGE 21 ---
Cliﬀs and Exploding Gradients
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  18/45

--- PAGE 22 ---
Cliﬀs and Exploding Gradients
• Cliﬀstructures are most common in the cost functions for RNN
• Involve a multiplication of many factors, with one factor for each time step
• Long temporal sequences → extreme amount of multiplication
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  19/45

--- PAGE 23 ---
Basic Algorithms

--- PAGE 24 ---
Stochastic Gradient Descent (SGD)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  20/45

--- PAGE 25 ---
Stochastic Gradient Descent (SGD)
• SGD gradient estimator introduces a source of noise: the random sampling of m training
examples
• Does not vanish!
• Crucial parameter: learning rate ϵ
• → Should be adapted over time
• A suﬃcient condition to guarantee convergence
∞  ∞
Xϵ = ∞, and Xϵ2 < ∞  (5)
k  k
k=1  k=1
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  21/45

--- PAGE 26 ---
Stochastic Gradient Descent (SGD)
• Common practice: decay the learning rate linearly until iteration τ
ϵk = (1 − α)ϵ0 + αϵτ  (6)
with α = k
τ
• After iteration τ, leave ϵ constant
• Computation time per update does not grow with the number of training examples
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  22/45

--- PAGE 27 ---
Momentum
• Accelerate learning: high curvature, small but consistent gradients, or noisy gradients
• Accumulate an exponentially decaying moving average of past gradients and continues to
move in their direction
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  23/45

--- PAGE 28 ---
Momentum
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  24/45

--- PAGE 29 ---
Momentum
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  25/45

--- PAGE 30 ---
Nesterov Momentum
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  26/45

--- PAGE 31 ---
Parameter Initialization
Strategies

--- PAGE 32 ---
Parameter Initialization Strategies
• Modern initialization strategies: simple and heuristic
• The initial parameters need to “break symmetry” between diﬀerent units
• Set the biases for each unit to heuristically chosen constants
• Extra parameters (e.g. parameters encoding the conditional variance of a prediction) are
usually set to heuristically chosen constants
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  27/45

--- PAGE 33 ---
Parameter Initialization Strategies
• Initialize all the weights in the model to values drawn randomly from a Gaussian or
uniform distribution
• The scale of the initial distribution has a large eﬀect
• The outcome of the optimization procedure
• The ability of the network to generalize
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  28/45

--- PAGE 34 ---
Parameter Initialization Strategies
• Larger initial weights → stronger symmetry breaking eﬀect, helping to avoid redundant
units
• Too large initial weights → exploding values during forward propagation or
back-propagation
• How to choose?
• Optimization: the weights should be large enough to propagate information successfully
• Regularization: encourage making the weights smaller
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  29/45

--- PAGE 35 ---
Parameter Initialization Strategies
Choosing bias
• If a bias is for an output unit
• Initialize the bias to obtain the right marginal statistics of the output
• Assume that the initial weights are small enough that the output of the unit is determined
only by the bias
• Set the bias to the inverse of the activation function applied to the marginal statistics of the
output in the training set
• Sometimes we may want to choose the bias to avoid causing too much saturation at
initialization
• When a unit controls whether other units are able to participate in a function
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  30/45

--- PAGE 36 ---
Algorithms with Adaptive
Learning Rates

--- PAGE 37 ---
AdaGrad
• Individually adapts the learning rates of all model parameters: scaling them inversely
proportional to the square root of the sum of all of their historical squared values
• Decreasing rate depends on partial derivative of parameter
• The net eﬀect is greater progress in the more gently sloped directions of parameter space
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  31/45

--- PAGE 38 ---
AdaGrad
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  32/45

--- PAGE 39 ---
RMSProp
• Modify AdaGrad to perform better in the non-convex setting
• Change the gradient accumulation into an exponentially weighted moving average
• Compared to AdaGrad: introduces a new hyperparameter, ρ, that controls the length scale
of the moving average
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  33/45

--- PAGE 40 ---
RMSProp
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  34/45

--- PAGE 41 ---
Adam
• “Adam” derives from the phrase “adaptive moments”
• A variant on the combination of RMSProp and momentum with a few important
distinctions
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  35/45

--- PAGE 42 ---
Adam
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  36/45

--- PAGE 43 ---
Adam
• RMSProp: lacks the correction factor → second-order moment estimate may have high
bias early in training
• Adam: fairly robust to the choice of hyperparameters
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  37/45

--- PAGE 44 ---
Choosing the Right Optimization Algorithm
• Which algorithm should one choose?
• SGD, SGD with momentum, RMSProp, RMSProp with momentum, AdaDelta, Adam
• Your choice is depend largely on the familiarity with the algorithm (for ease of
hyperparameter tuning)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  38/45

--- PAGE 45 ---
Approximate Second-Order
Methods

--- PAGE 46 ---
Newton’s Method
• An optimization scheme based on using a second-order Taylor series expansion to
approximate J(θ) near some point θ0
1
J(θ) ≈ J(θ ) + (θ − θ )⊤∆ J(θ ) + (θ − θ )⊤H(θ − θ ),  (7)
0  0  θ  0  2  0  0
where H is the Hessian of J with respect to θ evaluated at θ0
• Newton parameter update rule:
θ∗ = θ  − H−1∆ J(θ )  (8)
0  θ  0
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  39/45

--- PAGE 47 ---
Newton’s Method
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  40/45

--- PAGE 48 ---
Conjugate Gradients
• Eﬃciently avoid the calculation of the inverse Hessian by iteratively descending conjugate
directions
• Seek to ﬁnd a search direction that is conjugate to the previous line search direction,
i.e. it will not undo progress made in that direction
• At training iteration t, the next search direction dt takes the form:
dt = ∆θJ(θ) + βtdt−1  (9)
• βt is a coeﬃcient whose magnitude controls how much of the direction, dt−1, we should
add back to the current search direction
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  41/45

--- PAGE 49 ---
Conjugate Gradients
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  42/45

--- PAGE 50 ---
Conjugate Gradients
• d and d  , are deﬁned as conjugate if d⊤H(J)d  = 0
t  t−1  t  t−1
d⊤Hd  = 0  (10)
t  t−1
• Can we calculate the conjugate directions without resorting to these calculations?
Two directions, d and d  , are deﬁned as conjugate if d⊤H(J)d  = 0
t  t−1  t  t−1
d⊤Hd  = 0  (11)
t  t−1
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  43/45

--- PAGE 51 ---
Conjugate Gradients
Two popular methods for computing the βt:
• Fletcher-Reeves:
∇ J(θ )θ∇ J(θ )
β =  θ  t  θ  t  (12)
t  ∇ J(θ  )θ∇ J(θ  )
θ  t−1  θ  t−1
• Polak-Ribi`ere:
(∇ J(θ ) −∇θJ(θ  ))⊤∇θJ(θ )
β =  θ  t  t−1  t  (13)
t  ∇θJ(θ  )⊤∇θJ(θ  )
t−1  t−1
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  44/45

--- PAGE 52 ---
BFGS
• The Broyden–Fletcher–Goldfarb–Shanno (BFGS): bring some of the advantages of
Newton’s method without the computational burden
• BFGS is similar to CG
• Newton’s update is given by
θ∗ = θ  − H − 1∇θJ(θ ),  (14)
0  0
where H is the Hessian of J with respect to θ evaluated at θ0
→ approximate the inverse with a matrix Mt that is iteratively reﬁned by low rank updates
to become a better approximation of H−1
• Unlike CG, the success of BFGS is not heavily dependent on the line search ﬁnding a point
very close to the true minimum along the line
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  45/45

