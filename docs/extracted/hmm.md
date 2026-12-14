# HMM.pdf

- Pages: 32
- Type: slide

## Table of Contents
- Introduction (p.3)
- Computing the Observation Sequence Probability (p.8)
- Determining the State Sequence (p.19)
- Learning Model Parameters (p.26)

--- PAGE 1 ---
HMM
Introduction
Computingthe
Observation  Hidden Markov Models
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Faculty of Computer Science & Engineering
Ho Chi Minh City University of Technology (HCMUT), VNU-HCM
August 11, 2026
(HCMUT)  HMM  August11,2026  1 / 32

--- PAGE 2 ---
Table of Contents
HMM
Introduction
Computingthe  1 Introduction
Observation
Sequence
Probability
Determiningthe  2 Computing the Observation Sequence Probability
StateSequence
LearningModel
Parameters
3 Determining the State Sequence
4 Learning Model Parameters
(HCMUT)  HMM  August11,2026  2 / 32

--- PAGE 3 ---
Introduction
Urns and Balls: Introduction
HMM
In the room:
Introduction  There are 3 urns, each containing red, green, and yellow balls. The color proportions
Computingthe
Observation  (balls) in each urn are given in Table 1.2.
Sequence
Probability  The game master performs the following steps sequentially:
Determiningthe  Select the first urn according to the probability distribution (PD) in Table 1.1 (first
StateSequence  1
LearningModel  row), called the current urn.
Parameters  Select a ball from the current urn according to the PD in Table 1.2. Read the color of
2
the selected ball to the player outside the room. Put the ball back into the current urn.
3 Select the next urn as the current urn, following the PD in Table 1.1 (last three rows).
4 Repeat steps (2) and (3) to generate a sequence of colors (called the observation
sequence).
* Later, these distributions will be learned from the observation sequences.
(HCMUT)  HMM  August11,2026  3 / 32

--- PAGE 4 ---
Introduction
Urns and Balls: Introduction
HMM
Introduction  Outside the room: The person sitting outside cannot see how the master selects the balls
Computingthe  ⇒ the meaning of ”hidden”.
Observation
Sequence  Receives the colors; for example: red, red, yellow, green, and yellow.
Probability
Determiningthe  Needs to answer:
StateSequence
LearningModel  1 What is the probability of generating this observation sequence?
Parameters  What is the sequence of urns corresponding to the sequence of ball colors (i.e., which
2
urn was each ball drawn from)?
3 If given a dataset containing multiple observation sequences, estimate the probability
values in Tables 1.1 and 1.2.
Information about the game is summarized as the model in Figure 1.1.
(HCMUT)  HMM  August11,2026  4 / 32

--- PAGE 5 ---
Introduction
Urn Model Diagram
HMM  Initial urn distribution
3
π = [p , p , p ],  Xp = 1.
Introduction  1 2 3  i
Computingthe  i=1
Observation
Sequence  Transition probabilities
Probability
Determiningthe  p11 p12 p13  3
StateSequence  P = p  p  p  ,  Xp = 1.
LearningModel   21  22  23  ij
Parameters  p31 p32 p33  j=1
Observation distributions
For each urn i ∈{1, 2, 3},
Figure 1.1: Three urns  Bi = [bi(v1), bi(v2), . . . , bi(vM)],
(N = 3), each containing red,  M
with P  bi(vk) = 1.
green, and yellow balls  k=1
Hyperparameters
(M = 3).  N = 3 (number of states/urns), M = number of possible observations.
(HCMUT)  HMM  August11,2026  5 / 32

--- PAGE 6 ---
State Transition Table
HMM
Introduction  From / To Urn 1 Urn 2 Urn 3
Computingthe
Observation  Start (S)  0.3  0.3  0.4
Sequence
Probability  Urn 1  0.1  0.5  0.4
Determiningthe  Urn 2  0.3  0.3  0.4
StateSequence
LearningModel  Urn 3  0.4  0.4  0.2
Parameters
Table 1.1: Probability distribution table for selecting the initial urn and selecting the next urn from
the current urn. For example, the probability of selecting Urn 1 or Urn 2 as the initial urn is 30%,
while for Urn 3 it is 40%. If the current urn is Urn 1, the probability of selecting Urn 1 again is
10%, and selecting Urn 2 or Urn 3 next is 50% and 40%, respectively.
(HCMUT)  HMM  August11,2026  6 / 32

--- PAGE 7 ---
Ball Generation Distribution
HMM
Introduction
Computingthe  Ball  Urn 1 Urn 2 Urn 3
Observation
Sequence
Probability  Red  0.20  0.45  0.20
Determiningthe  Green  0.25  0.20  0.10
StateSequence
Yellow  0.55  0.35  0.70
LearningModel
Parameters
Table 1.2: Probability distribution table of ball colors in each urn. For example, in Urn 1, 20% of
balls are red, 25% are green, and 55% are yellow. Note that the sum of values in each column is
always 1, as it represents a probability distribution.
(HCMUT)  HMM  August11,2026  7 / 32

--- PAGE 8 ---
Computing the Observation Sequence Probability
HMM
Introduction  Input:
Computingthe  HMM Model: λ = (π, A, B); where:
Observation  1
Sequence
Probability  π: N × 1 vector, the probability distribution indicating the likelihood of a state being
Determiningthe  chosen as the initial state;
StateSequence  A = [a ]  , matrix indicating transition probabilities from state s at time t to s at
LearningModel  ij N×N  i  j
Parameters  time (t + 1); each row of A is a probability distribution.
B = [bnm]N×M, indicating likelihood of generating value vm at state sn; each row of B is
a probability distribution.
2 Observation sequence: O = O1O2 · · · OT; where
Assume observations Ot are discrete and belong to {v1, v2, · · · , vM}.
(HCMUT)  HMM  August11,2026  8 / 32

--- PAGE 9 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence  Goal:
Probability
Determiningthe  Determine the probability (likelihood) of occurrence of the observation sequence
StateSequence
LearningModel  O = O1O2 · · · OT;
Parameters
Specifically, compute: P(O|λ) = P(O1O2 · · · OT|λ)
(HCMUT)  HMM  August11,2026  9 / 32

--- PAGE 10 ---
Computing the Observation Sequence Probability
HMM
Remarks:
Introduction
Computingthe  1 How many ways are there to generate observation sequence O = O1O2 · · · OT?
Observation  T
Sequence  Each observation can be generated from 1 of N states ⇒ there are N paths to
Probability  generate the sequence.
Determiningthe  The state sequence in path is: path = [q , q , . . . , q ]; for i = 1, 2, . . . , NT.
StateSequence  i  i  i1 i2  iT
LearningModel  P(O|λ) can be computed via Equation (2.1)*:
Parameters
NT
P(O|λ) = XP(O|path , λ)P(path |λ)  (2.1)
i  i
i=1
* In practice, this is intractable because NT is extremely large.
(HCMUT)  HMM  August11,2026  10 / 32

--- PAGE 11 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation  Forward Algorithm: Core Idea
Sequence
Probability  Assume the probability of subsequence O O  · · · O over Nt−1 paths ending at state i
1 2  t
Determiningthe  at time t is already known. Let this probability be α (i).
StateSequence  t
LearningModel  Use induction to compute α  (i), the probability of subsequence O O  · · · O  over
Parameters  t+1  1 2  t+1
Nt paths ending at state i at time (t + 1).
Start with α1(i) = πibi(O1), for i = 1 . . . N.
(HCMUT)  HMM  August11,2026  11 / 32

--- PAGE 12 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Forward Algorithm: Data Structure
Data structure for storing αt(i): an N × T matrix/table.
If learning is not required, αt(i) can be stored as a vector and overwritten over time.
(HCMUT)  HMM  August11,2026  12 / 32

--- PAGE 13 ---
Computing the Observation Sequence Probability
HMM  Forward Algorithm Steps:
1 Initialization: compute α1(i) using Eq. (2.2), for i = 1, 2, . . . , N:
Introduction
Computingthe  α (i) = π b (O )  (2.2)
Observation  1  i i  1
Sequence
Probability
2 Induction: compute αt(i) using Eq. (2.3), for t = 2, 3, . . . , T and i = 1, 2, . . . , N:
Determiningthe
StateSequence
LearningModel  " N  #
Parameters  α (i) = Xα  (k)a  b (O )  (2.3)
t  t−1  ki  i  t
k=1
3 Termination: compute P(O|λ) using Eq. (2.4):
N
P(O|λ) = Xα (i)  (2.4)
T
i=1
(HCMUT)  HMM  August11,2026  13 / 32

--- PAGE 14 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 2.1: Forward Algorithm: Computing αt(i).
(HCMUT)  HMM  August11,2026  14 / 32

--- PAGE 15 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 2.2: Forward Algorithm: Representation as Computational Layers.
(HCMUT)  HMM  August11,2026  15 / 32

--- PAGE 16 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 2.3: Forward Algorithm: Computation Matrices.
(HCMUT)  HMM  August11,2026  16 / 32

--- PAGE 17 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 2.4: Forward Algorithm: Example for Sequence of 1 Observation
(HCMUT)  HMM  August11,2026  17 / 32

--- PAGE 18 ---
Computing the Observation Sequence Probability
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 2.5: Forward Algorithm: Example for Sequence of 2 Observations
(HCMUT)  HMM  August11,2026  18 / 32

--- PAGE 19 ---
Determining the State Sequence
HMM
Introduction
Computingthe  Input:
Observation  HMM Model: λ = (π, A, B)
Sequence  1
Probability
Determiningthe  2 Observation sequence: O = O1O2 · · · OT
StateSequence
LearningModel  Goal:
Parameters
Determine the state sequence used to generate observations O1O2 · · · OT.
Specifically, find q1q2 · · · qT such that the generation probability of O1O2 · · · OT is
maximized.
(HCMUT)  HMM  August11,2026  19 / 32

--- PAGE 20 ---
Determining the State Sequence
HMM
Introduction
Computingthe
Observation  Viterbi Algorithm: Core Idea
Sequence
Probability  Assume the optimal state sequence q∗q∗ · · · q∗  generating sequence O O  · · · O
1 2  t−1  1 2  t−1
Determiningthe  is known, ending at state i (q∗ = s ). Denote optimal path probability as δ  (i).
StateSequence  t−1  i  t−1
LearningModel  At time t = 1: δ (i) = π b (O ), for i = 1, 2, . . . , N.
Parameters  1  i i  1
Use induction to find δt(i) for i = 1, 2, . . . , N, and reconstruct the optimal path via
backtracking.
(HCMUT)  HMM  August11,2026  20 / 32

--- PAGE 21 ---
Determining the State Sequence
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 3.1: Problem Description
(HCMUT)  HMM  August11,2026  21 / 32

--- PAGE 22 ---
Determining the State Sequence
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Figure 3.2: Viterbi Algorithm Idea
(HCMUT)  HMM  August11,2026  22 / 32

--- PAGE 23 ---
Determining the State Sequence
HMM
Introduction
Computingthe
Observation
Sequence
Probability
Determiningthe
StateSequence
LearningModel
Parameters
Viterbi Algorithm: Data Structure
Consists of two tables of size N × T:
Table δt(i): stores probability values δt(i).
Table ϕt(i): stores indices (∈ [1, N]) of the optimal state at time (t − 1).
(HCMUT)  HMM  August11,2026  23 / 32

--- PAGE 24 ---
Determining the State Sequence
HMM
Viterbi Algorithm Steps:
Introduction  Initialization: calculate δ (i) and ϕ (i) for i = 1, 2, . . . , N:
Computingthe  1  1  1
Observation
Sequence  δ (i) = π b (O )  (3.1)
Probability  1  i i  1
Determiningthe
StateSequence  ϕ (i) = 0  (3.2)
LearningModel  1
Parameters  Recursion: for t = 2 . . . T and i = 1 . . . N, update δ (i) and ϕ (i):
2  t  t
δt(i) = max [δt−1(k)aki] bi(Ot)  (3.3)
1≤k≤N
ϕt(i) = arg max [δt−1(k)aki]  (3.4)
1≤k≤N
(HCMUT)  HMM  August11,2026  24 / 32

--- PAGE 25 ---
Determining the State Sequence
HMM
Introduction  Viterbi Algorithm Steps (Cont.):
Computingthe  3 Termination: determine optimal state at time T and highest probability:
Observation
Sequence
Probability  ∗
P = max δT(k)  (3.5)
Determiningthe  1≤k≤N
StateSequence
LearningModel  ∗
Parameters  q = arg max δT(k)  (3.6)
T  1≤k≤N
4 Backtracking: determine optimal state sequence using table ϕt(i) for
t = T − 1, T − 2, . . . , 1:
q∗ = ϕ  (q∗ )  (3.7)
t  t+1 t+1
(HCMUT)  HMM  August11,2026  25 / 32

--- PAGE 26 ---
Learning Model Parameters
HMM
Introduction
Computingthe  Backward Algorithm
Observation
Sequence  1 Initialization: compute βT(i) = 1, ∀i = 1, . . . , N
Probability
Determiningthe  2 Induction: compute βt(i) via Eq. (4.1), for:
StateSequence
t = T − 1, T − 2, . . . , 1
LearningModel
Parameters  i = 1, 2, . . . , N
N
β (i) = X[a b (O  )β  (k)]  (4.1)
t  ik k  t+1 t+1
k=1
(HCMUT)  HMM  August11,2026  26 / 32

--- PAGE 27 ---
Learning Model Parameters
HMM
Introduction
Computingthe  Formulas: State Probability γt(i)
Observation
Sequence
Probability  γ (i) = P(q = s |O, λ)
t  t  i
Determiningthe
StateSequence  αt(i)βt(i)
LearningModel  =
Parameters  P(O|λ)
αt(i)βt(i)
=  (4.2)
PN α (i)β (i)
i=1 t  t
(HCMUT)  HMM  August11,2026  27 / 32

--- PAGE 28 ---
Learning Model Parameters
HMM
Introduction
Computingthe  Formulas: Transition Probability ξt(i, j)
Observation
Sequence
Probability  ξ (i, j) = P(q = s , q  = s |O, λ)
t  t  i t+1  j
Determiningthe
StateSequence  αt(i)aijbj(Ot+1)βt+1(j)
=
LearningModel  P(O|λ)
Parameters
αt(i)aijbj(Ot+1)βt+1(j)
=  (4.3)
PN PN α (i)a b (O  )β  (j)
i=1  j=1 t  ij j  t+1 t+1
(HCMUT)  HMM  August11,2026  28 / 32

--- PAGE 29 ---
Learning Model Parameters
HMM
Introduction
Computingthe  Formulas: Relationship between γt(i) and ξt(i, j)
Observation
Sequence
Probability  N
Determiningthe  γ (i) = Xξ (i, j)  (4.4)
StateSequence  t  t
LearningModel  j=1
Parameters
N
Xγ (i) = 1
t
i=1
(HCMUT)  HMM  August11,2026  29 / 32

--- PAGE 30 ---
Learning Model Parameters
HMM
Introduction  Baum-Welch / EM Algorithm Steps:
Computingthe
Observation  1 Initialization: assign random values to parameters to be learned: π, A, B. Note: each
Sequence
Probability  row of A, B and vector π must be probability distributions.
Determiningthe  Repeat E-step and M-step until convergence:
StateSequence
LearningModel  2 Expectation step (E-step):
Parameters
Compute αt(i) and βt(i) using the Forward and Backward algorithms.
Compute ξt(i, j) and γt(i) using Equations (4.3) and (4.2).
3 Maximization step (M-step): re-estimate π, A, B using Equations (4.5), (4.6), and
(4.7).
(HCMUT)  HMM  August11,2026  30 / 32

--- PAGE 31 ---
Learning Model Parameters
HMM
Parameter Re-estimation Formulas:
Introduction
Computingthe
Observation  πi = expected frequency in state si at time t = 1
Sequence
Probability  = γ (i)  (4.5)
Determiningthe  1
StateSequence
LearningModel
Parameters  expected number of transitions from s to s
a =  i  j
ij  expected number of transitions from s
i
PT−1 ξ (i, j)
=  t=1 t  (4.6)
PT−1 γ (i)
t=1 t
(HCMUT)  HMM  August11,2026  31 / 32

--- PAGE 32 ---
Learning Model Parameters
HMM
Introduction
Computingthe  Parameter Re-estimation Formulas (Cont.):
Observation
Sequence
Probability
expected number of times observing vk in state sj
Determiningthe  b (k) =
StateSequence  j  expected number of times in state s
j
LearningModel
Parameters  PT  γ (j)
=  t=1,Ot=vk t  (4.7)
PT γ (j)
t=1 t
(HCMUT)  HMM  August11,2026  32 / 32

