# Ch06-Convolutional Networks (1).pdf

- Pages: 59
- Type: slide

## Table of Contents
- Convolutional Networks (p.3)
- Pooling (p.29)
- Variants of the Basic Convolution Function (p.35)
- Problems of Convolutional Networks (p.43)
- Random or Unsupervised Features (p.46)
- Case Study (p.49)

--- PAGE 1 ---
Deep Learning
Convolutional Networks
Lecturer: Duc Dung Nguyen, PhD.
Contact: nddung@hcmut.edu.vn
Faculty of Computer Science and Engineering
Hochiminh city University of Technology

--- PAGE 2 ---
Contents
1. Convolutional Networks
2. Pooling
3. Variants of the Basic Convolution Function
4. Problems of Convolutional Networks
5. Random or Unsupervised Features
6. Case Study
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  1/52

--- PAGE 3 ---
Convolutional Networks

--- PAGE 4 ---
Convolutional Networks
• Convolutional networks (Convolutional Neural Networks, or CNNs: a specialized
kind of neural network for processing data that has a known, grid-like topology
• Convolution: a specialized kind of linear operation
• CNNs: are simply NNs that use convolution in place of general matrix multiplication in
at least one of their layers
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  2/52

--- PAGE 5 ---
The Convolution Operation
• Signal processing
Z
s(t) =  x(τ)w(t − τ)dτ
(1)
Z
=  x(t − τ)w(τ)dτ
• The convolution operation is typically denoted with an asterisk:
s(t) = (x ∗ w)(t)  (2)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  3/52

--- PAGE 6 ---
The Convolution Operation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  4/52

--- PAGE 7 ---
The Convolution Operation
• The continuous signal is unrealistic
• Discrete convolution
∞
s(t) = (x ∗ w)(t) = X x(τ)w(t − τ)  (3)
τ=−∞
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  5/52

--- PAGE 8 ---
The Convolution Operation
• In ML applications
• The input is usually a multidimensional array of data
• The kernel is usually a multidimensional array of parameters: are adapted by the learning
algorithm
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  6/52

--- PAGE 9 ---
The Convolution Operation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  7/52

--- PAGE 10 ---
The Convolution Operation
• We often use convolutions over more than one axis at a time
• If we have a 2D image I, we also need a 2D kernel K
S(i, j) = (I ∗ K)(i, j) = XXI(m, n)K(i − m, j − n).  (4)
m n
• Convolution is commutative:
S(i, j) = (K ∗ I)(i, j) = XXI(i − m, j − n)K(m, n).  (5)
m n
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  8/52

--- PAGE 11 ---
The Convolution Operation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  9/52

--- PAGE 12 ---
The Convolution Operation
• Many ML frameworks implemented convolution as cross-correlation
• Misleading
• ML algorithm: learn the appropriate values of the kernel in the appropriate place
• An algorithm based on convolution will learn a kernel that is ﬂipped relative to the kernel
learned by an algorithm without ﬂipping.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  10/52

--- PAGE 13 ---
The Motivation
• Spare interactions
• Parameter sharing
• Equivariant representations
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  11/52

--- PAGE 14 ---
The Motivation
Spare interactions
• Traditional networks: every output unit interacts with every input unit
• Large kernels → Small kernels
• Memory eﬃciency
• Computation requires fewer operations
• Units in deeper layers may indirectly interact with larger portion of the input
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  12/52

--- PAGE 15 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  13/52

--- PAGE 16 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  14/52

--- PAGE 17 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  15/52

--- PAGE 18 ---
The Motivation
Parameter Sharing
• Using the same parameter for more than one function
• Learn a set of parameters for every location
• Does not reduce the runtime of forward propagation but the storage requirement
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  16/52

--- PAGE 19 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  17/52

--- PAGE 20 ---
The Motivation
Equivariance
• A function is equivariant means that if the input change, the output changes in the same
way
• Function f is equivariant to function g if f(g(x)) = g(f(x))
• Convolution is not naturally equivariant to transformations (except translation)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  18/52

--- PAGE 21 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  19/52

--- PAGE 22 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  20/52

--- PAGE 23 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  21/52

--- PAGE 24 ---
The Motivation
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  22/52

--- PAGE 25 ---
Examples
• Input volume: 32x32x3
• 10 5x5 ﬁlters with stride 1, pad 2
• Output volume size: ?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  23/52

--- PAGE 26 ---
Examples
• Input volume: 32x32x3
• 10 5x5 ﬁlters with stride 1, pad 2
• Number of parameters in this layer?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  24/52

--- PAGE 27 ---
Convolution Layer
• Accepts a volume of size W1 × H1 × D1
• Requires four hyperparameters:
• Number of ﬁlters K
• Their spatial extent F
• The stride S
• The amount of zero padding P
• Produces a volume of size W2 × H2 × D2
• W2 = (W1 − F + 2P)/S + 1
• H2 = (H1 − F + 2P)/S + 1(i.e. width and height are computed equally by symmetry)
• D2 = K
• With parameter sharing, it introduces F · F · D1 weights per ﬁlter, for a total of
(F · F · D1) · K weights and K biases.
• In the output volume, the d-th depth slice (of size W2 × H2) is the result of performing a
valid convolution of the d-th ﬁlter over the input volume with a stride of S, and then
oﬀset by d-th bias.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  25/52

--- PAGE 28 ---
Examples
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  26/52

--- PAGE 29 ---
Pooling

--- PAGE 30 ---
Pooling
• Pooling function: replaces the output of the net at a certain location with a summary
statistic of the nearby outputs
• The representation becomes approximately invariant to small translations of the input
• We care whether some feature is present rather than where it is
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  27/52

--- PAGE 31 ---
Pooling
• Adding an inﬁnitely strong prior: the function the layer learns must be invariant to
small translations
• What if we pool over the outputs of separately parameterized convolutions?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  28/52

--- PAGE 32 ---
Pooling
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  29/52

--- PAGE 33 ---
Pooling
• Pooling is essential for handling inputs of varying size
• Complicate some kinds of neural network architectures that use top-down information
(Boltzmann machines and autoencoders)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  30/52

--- PAGE 34 ---
Pooling
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  31/52

--- PAGE 35 ---
Variants of the Basic
Convolution Function

--- PAGE 36 ---
Variants of the Basic Convolution Function
• The functions used in practice diﬀer slightly
• An operation that consists of many applications of convolution in parallel
• At each layer: extract many kinds of features, at many locations
• The input is usually not just a grid of real values
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  32/52

--- PAGE 37 ---
Variants of the Basic Convolution Function
• Stride
• Padding or no padding?
• Valid convolution
• Same convolution
• Full convolution
• Unshared convolutions
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  33/52

--- PAGE 38 ---
Variants of the Basic Convolution Function
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  34/52

--- PAGE 39 ---
Variants of the Basic Convolution Function
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  35/52

--- PAGE 40 ---
Variants of the Basic Convolution Function
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  36/52

--- PAGE 41 ---
Variants of the Basic Convolution Function
• Multiplication matrix is spare
• Duplication in the matrix
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  37/52

--- PAGE 42 ---
Types of convolutions
• Kernel size: deﬁnes the ﬁeld of view of the convolution.
• Stride: deﬁnes the step size of the kernel when traversing the image.
• Padding: deﬁnes how the border of a sample is handled.
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  38/52

--- PAGE 43 ---
Problems of Convolutional
Networks

--- PAGE 44 ---
Structured Outputs
• CNN can be used to output high-dimentional structured object
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  39/52

--- PAGE 45 ---
Data Types
• 1D: audio waveform, skeleton animation data
• 2D: audio data (FFT), color image data
• 3D: Medical imaging data (CT scans), color video data
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  40/52

--- PAGE 46 ---
Random or Unsupervised
Features

--- PAGE 47 ---
Random or Unsupervised Features
Training CNN
• Learning the features
• Unsupervised training
• Used features that are not trained in a supervised fashion
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  41/52

--- PAGE 48 ---
Random or Unsupervised Features
Basic strategies for obtaining convolution kernels
• Initialize them randomly
• Design by hand
• Learn the kernels with an unsupervised criterion
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  42/52

--- PAGE 49 ---
Case Study

--- PAGE 50 ---
Full (simpliﬁed) AlexNet architecture
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  43/52

--- PAGE 51 ---
Full (simpliﬁed) AlexNet architecture
227x227x3 INPUT
55x55x96 CONV1: 96 11x11 ﬁlters at stride 4, pad 0
27x27x96 MAX POOL1: 3x3 ﬁlters at stride 2
27x27x96 NORM1: Normalization layer
27x27x256 CONV2: 256 5x5 ﬁlters at stride 1, pad 2
13x13x256 MAX POOL2: 3x3 ﬁlters at stride 2
13x13x256 NORM2: Normalization layer
13x13x384 CONV3: 384 3x3 ﬁlters at stride 1, pad 1
13x13x384 CONV4: 384 3x3 ﬁlters at stride 1, pad 1
13x13x256 CONV5: 256 3x3 ﬁlters at stride 1, pad 1
6x6x256 MAX POOL3: 3x3 ﬁlters at stride 2
4096 FC6: 4096 neurons
4096 FC7: 4096 neurons
1000 FC8: 1000 neurons (class scores)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  44/52

--- PAGE 52 ---
Full (simpliﬁed) AlexNet architecture
• First use of ReLU
• Used Norm layers (not common anymore) - heavy data augmentation
• Dropout 0.5
• Batch size 128
• SGD Momentum 0.9
• Learning rate 1e-2, reduced by 10 manually when val accuracy plateaus
• L2 weight decay 5e-4
• 7 CNN ensemble: 18.2% -¿ 15.4%
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  45/52

--- PAGE 53 ---
ZFNet
Modiﬁed version of AlexNet
• CONV1: change from (11x11 stride 4) to (7x7 stride 2)
• CONV3,4,5: instead of 384, 384, 256 ﬁlters use 512, 1024, 512
• ImageNet top 5 error: 15.4% -¿ 14.8%
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  46/52

--- PAGE 54 ---
VGGNet
[Simonyan and Zisserman, 2014]
• Only 3x3 CONV stride 1, pad 1 and 2x2 MAX POOL stride 2
• 11.2% top 5 error in ILSVRC 2013 → 7.3% top 5 error
• Number of parameters?
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  47/52

--- PAGE 55 ---
VGGNet
• INPUT:[224x224x3]memory: 224*224*3=150Kparams: 0
• CONV3-64: [224x224x64]memory: 224*224*64=3.2Mparams: (3*3*3)*64=1,728
• CONV3-64: [224x224x64]memory: 224*224*64=3.2Mparams: (3*3*64)*64=36,864
• POOL2: [112x112x64]memory: 112*112*64=800Kparams: 0
• CONV3-128: [112x112x128]memory: 112*112*128=1.6Mparams: (3*3*64)*128=73,728
• CONV3-128: [112x112x128]memory: 112*112*128=1.6Mparams: (3*3*128)*128=147,456
• POOL2: [56x56x128]memory: 56*56*128=400Kparams: 0
• CONV3-256: [56x56x256]memory: 56*56*256=800Kparams: (3*3*128)*256=294,912
• CONV3-256: [56x56x256]memory: 56*56*256=800Kparams: (3*3*256)*256=589,824
• CONV3-256: [56x56x256]memory: 56*56*256=800Kparams: (3*3*256)*256=589,824
• POOL2: [28x28x256]memory: 28*28*256=200Kparams: 0
• CONV3-512: [28x28x512]memory: 28*28*512=400Kparams: (3*3*256)*512=1,179,648
• CONV3-512: [28x28x512]memory: 28*28*512=400Kparams: (3*3*512)*512=2,359,296
• CONV3-512: [28x28x512]memory: 28*28*512=400Kparams: (3*3*512)*512=2,359,296
• POOL2: [14x14x512]memory: 14*14*512=100Kparams: 0(notcountingbiases)
• CONV3-512: [14x14x512]memory: 14*14*512=100K
• CONV3-512: [14x14x512]memory: 14*14*512=100K
• CONV3-512: [14x14x512]memory: 14*14*512=100K
• POOL2: [7x7x512]memory: 7*7*512=25Kparams: 0
• FC:[1x1x4096]memory: 4096params: 7*7*512*4096=102,760,448
• FC:[1x1x4096]memory: 4096params: 4096*4096=16,777,216
• FC:[1x1x1000]memory: 1000params: 4096*1000=4,096,000
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  48/52

--- PAGE 56 ---
VGGNet
• TOTAL memory: 24M * 4 bytes = 93MB / image (only forward! *2 for bwd)
• TOTAL params: 138M parameters
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  49/52

--- PAGE 57 ---
GoogLeNet
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  50/52

--- PAGE 58 ---
GoogLeNet
ILSVRC 2014 winner (6.7% top 5 error)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  51/52

--- PAGE 59 ---
GoogLeNet
• Fun features
• Only 5 million params! (Removes FC layers completely)
• Compared to AlexNet
• 12X less params
• 2x more compute - 6.67% (vs. 16.4%)
Lecturer: DucDungNguyen,PhD.Contact: nddung@hcmut.edu.vn  DeepLearning  52/52

