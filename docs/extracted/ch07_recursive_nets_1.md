# Ch07-Recursive Nets (1).pdf

- Pages: 54
- Type: slide

## Table of Contents
- Unfolding Computational Graphs (p.3)
- Recurrent Neural Networks (p.8)
- Bidirectional RNNs (p.32)
- Encoder-Decoder Architectures (p.36)
- Other RNNs (p.42)
- The Long Short-Term Memory (p.48)

--- PAGE 1 ---
Deep Learning
Recurrent Neural Networks
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Unfolding Computational Graphs
2. Recurrent Neural Networks
3. Bidirectional RNNs
4. Encoder-Decoder Architectures
5. Other RNNs
6. The Long Short-Term Memory
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  1/47

--- PAGE 3 ---
Unfolding Computational Graphs

--- PAGE 4 ---
Unfolding Computational Graphs
• Computational graph: a way to formalize the structure of a set of computations
• Unfolding a recursive or recurrent computation into a computational graph that has a
repetitive structure
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  2/47

--- PAGE 5 ---
Unfolding Computational Graphs
• The classical form of a dynamical system
s(t) = f(s(t−1); θ)  (1)
where s(t) is called the state of the system
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  3/47

--- PAGE 6 ---
Unfolding Computational Graphs
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  4/47

--- PAGE 7 ---
Unfolding Computational Graphs
• Any function involving recurrent can be considered as a feedforward network
• A single, shared model allows generalization to sequence lengths that did not appear in the
training set
• Allows the model to be estimated with far fewer training examples
• The unfolded graph provides an explicit description of which computations to perform
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  5/47

--- PAGE 8 ---
Recurrent Neural Networks

--- PAGE 9 ---
Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  6/47

--- PAGE 10 ---
Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  7/47

--- PAGE 11 ---
Recurrent Neural Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  8/47

--- PAGE 12 ---
Recurrent Neural Networks
Some examples of important design patterns:
• RNNs that produce an output at each time step and have recurrent connections between
hidden units
• RNNs that produce an output at each time step and have recurrent connections only from
the output at one time step to the hidden units at the next time step
• RNNs with recurrent connections between hidden units, that read an entire sequence and
then produce a single output
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  9/47

--- PAGE 13 ---
Recurrent Neural Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  10/47

--- PAGE 14 ---
Recurrent Neural Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  11/47

--- PAGE 15 ---
Recurrent Neural Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  12/47

--- PAGE 16 ---
Teacher Forcing and Networks with Output Recurrence
• Less powerful: lacks hidden-to-hidden recurrent connections
• Cannot simulate a universal Turing machine
• The output units are explicitly trained to matched the training set targets → unlikely to
capture the necessary information about the past history
• Describe full state of the system?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  13/47

--- PAGE 17 ---
Teacher Forcing and Networks with Output Recurrence
Teacher forcing
• A procedure that emerges from the maximum likelihood criterion: during training, the
model receives the ground truth output y(t) as input at time t + 1.
• The conditional maximum likelihood criterion is
log py(1), y(2)|x(1), x(2) = log py(2)|y(1), x(1), x(2) + log py(1)|x(1), x(2)  (2)
• During training: feeding the model’s own output back into itself → these connections
should be fed with the target values specifying what the correct output should be
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  14/47

--- PAGE 18 ---
Teacher Forcing and Networks with Output Recurrence
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  15/47

--- PAGE 19 ---
Teacher Forcing and Networks with Output Recurrence
Disadvantages
• When the network is going to be used in an open-loop mode → problem!
• Inputs in training can be quite different from the test time
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  16/47

--- PAGE 20 ---
Computing the Gradient in a Recurrent Neural Network
• Training: applies the generalized back-propagation algorithm to the unrolled
computational graph
• Back-propagation through time (BPTT) algorithm
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  17/47

--- PAGE 21 ---
Computing the Gradient in a Recurrent Neural Network
• The nodes of our computational graph include the parameters U, V, W, b and c
• The sequence of nodes are indexed by t for x(t), h(t), o(t) and L(t)
• For each node N we need to compute the gradient ∇NL recursively
• Start the recursion with the nodes immediately preceding the final loss
∂L
= 1  (3)
∂L(t)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  18/47

--- PAGE 22 ---
Computing the Gradient in a Recurrent Neural Network
• Assume:
• Outputs o(t) are used as the argument to the softmax function to obtain the vector yˆ of
probabilities over the output
• The loss is the negative log-likelihood of the true target y(t)
• The gradient ∇ (t)L on the outputs at time step t, for all i,t:
o
∂L  ∂L ∂L(t)
(∇  L) =  =  = yˆ(t) − 1  (4)
o(t) i  (t)  ∂L(t)  (t)  i  i,y(t)
∂o  ∂o
i  i
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  19/47

--- PAGE 23 ---
Computing the Gradient in a Recurrent Neural Network
Back-propagation
• Starting from the end of the sequence
• At the final time step τ , h(τ) only has o(τ) as a descendent, so its gradient is simple:
⊤   ∂o  ⊤
∂h(t+1)    (t) 
∇ (t)L =  (∇ (t+1)L) +  (∇ (t)L)
h  ∂h(t)  h  ∂h(t)  o
(5)
    2
= W⊤(∇  L)diag 1 − h(t+1)  + V ⊤(∇  L)
h(t+1)  o(t)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  20/47

--- PAGE 24 ---
Computing the Gradient in a Recurrent Neural Network
• How about ∇W f?
• Introduce dummy variables W(t) that are defined to be copies of W but with each W(t)
used only at time step t
• Use ∇  (t) to denote the contribution of the weights at time step t to the gradient
W
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  21/47

--- PAGE 25 ---
Computing the Gradient in a Recurrent Neural Network
The gradient on the remaining parameters
∂o(t)⊤
∇ L = X  ∇  L = X∇  L
c  ∂c  o(t)  o(t)
t  t
∂h(t)⊤    2
∇ L = X  ∇  L = Xdiag 1 − h(t)  ∇  L  (6)
b  ∂b(t)  h(t)  h(t)
t  t
∂L !
∇  L = XX  ∇  o(t) = X(∇  L)h(t)⊤
V  (t)  V i  o(t)
t  ∂o  t
i  i
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  22/47

--- PAGE 26 ---
Computing the Gradient in a Recurrent Neural Network
∂L !
∇  L = XX  ∇  h(t)
W  (t)  W (t)
t  ∂h
i  i
    2  ⊤
= Xdiag 1 − h(t)  (∇  L)h(t−1)
h(t)
t  (7)
∂L !
∇ L = XX  ∇  h(t)
U  (t)  U(t)
t  ∂h
i  i
    2  ⊤
= Xdiag 1 − h(t)  (∇  L)x(t)
h(t)
t
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  23/47

--- PAGE 27 ---
Recurrent Networks as Directed Graphical Models
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  24/47

--- PAGE 28 ---
Recurrent Networks as Directed Graphical Models
• Difficult to predict missing values in the middle of the sequence
• The price for the reduced number of parameters: optimizing the parameters may be
difficult
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  25/47

--- PAGE 29 ---
Modeling Sequences Conditioned on Context with RNNs
Some common ways of providing an extra input to an RNN:
• As an extra input at each time step
• As the initial state h(0)
• Both
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  26/47

--- PAGE 30 ---
Modeling Sequences Conditioned on Context with RNNs
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  27/47

--- PAGE 31 ---
Modeling Sequences Conditioned on Context with RNNs
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  28/47

--- PAGE 32 ---
Bidirectional RNNs

--- PAGE 33 ---
Bidirectional RNNs
• So far: “causual” structure
• What if a prediction of y(t) depend on the whole input sequence?
• Bidirectional RNNs
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  29/47

--- PAGE 34 ---
Bidirectional RNNs
• Let remember the past
• And think about the future
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  30/47

--- PAGE 35 ---
Bidirectional RNNs
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  31/47

--- PAGE 36 ---
Encoder-Decoder Architectures

--- PAGE 37 ---
Encoder-Decoder Sequence-to-Sequence Architectures
• Can we map one sequence to another?
• The input and the output are not necessary to have the same length
• Examples?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  32/47

--- PAGE 38 ---
Encoder-Decoder Sequence-to-Sequence Architectures
Examples
• Speech recognition
• Machine translation
• Question answering
• Etc.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  33/47

--- PAGE 39 ---
Encoder-Decoder Sequence-to-Sequence Architectures
• Input to RNN: context
• Produce a representation of context C
• Context C: a vector or sequence of vectors that summarize the input sequence
X = (x(1), ..., x(nx))
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  34/47

--- PAGE 40 ---
Encoder-Decoder Sequence-to-Sequence Architectures
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  35/47

--- PAGE 41 ---
Encoder-Decoder Sequence-to-Sequence Architectures
• Encoder and decoder do not need to have the same size
• Limitation: the output of encoder has a dimension that is too small to properly
summarize a long sequence
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  36/47

--- PAGE 42 ---
Other RNNs

--- PAGE 43 ---
Deep Recurrent Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  37/47

--- PAGE 44 ---
Recursive Neural Networks
• A generalization of recurrent networks
• A different kind of computational graph: a deep tree, rather than the chain-like structure
of RNNs
• E.g.: processing data structures as input to neural nets (both in NLP as well as in CV)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  38/47

--- PAGE 45 ---
Recursive Neural Networks
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  39/47

--- PAGE 46 ---
Recursive Neural Networks
• Advantage: for a sequence of the same length τ, the depth can be drastically reduced from
τ to O(log τ)
• Might help deal with long-term dependencies
• How to best structure the tree?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  40/47

--- PAGE 47 ---
The Challenge of Long-term Dependencies
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  41/47

--- PAGE 48 ---
The Long Short-Term Memory

--- PAGE 49 ---
The Long Short-Term Memory
LSTM (Hochreiter and Schmidhuber, 1997)
• LSTM: introduce self-loops to produce paths where gradient can flow for a long durations.
• Make the weight on this self-loop conditioned on the context, rather than fixed
• Gates
• Time scale of integration can be changed dynamically
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  42/47

--- PAGE 50 ---
The Long Short-Term Memory
• The time scale of integration can change based on the input sequence
• The time constants are output by the model itself.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  43/47

--- PAGE 51 ---
The Long Short-Term Memory
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  44/47

--- PAGE 52 ---
The Long Short-Term Memory
• Forget gate
  
f(t) = σ bf + XUf x(t) + XWf h(t−1)  (8)
i   i  i,j j  i,j j  
j  j
• Internal state
  
s(t) = f(t)s(t−1) + g(t)σ b  + XU x(t) + XW h(t−1)  (9)
i  i  i  i   i  i,j j  i,j j  
j  j
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  45/47

--- PAGE 53 ---
The Long Short-Term Memory
• External input gate
  
g(t) = σ bg + XUg x(t) + XWg h(t−1)  (10)
i   i  i,j j  i,j j  
j  j
• Output gate q(t)
i
h(t) = tanhs(t)q(t)  (11)
i  i  i
  
q(t) = σ bo + XUo x(t) + XWo h(t−1)  (12)
i   i  i,j j  i,j j  
j  j
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  46/47

--- PAGE 54 ---
The Long Short-Term Memory
• LSTM networks learns long-term dependencies better
• Optimization
• Clipping gradient
• Regularizing: encourage information flow
• Case studies:
• Memory networks (Westion et al., 2014)
• Neural Turing machine (Graves et al., 2014)
• Multiple object recognition with attention (Ba et al.)
• Image captioning
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  47/47

