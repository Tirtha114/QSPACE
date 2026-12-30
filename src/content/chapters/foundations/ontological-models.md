---
title: "Ontological Models"
key: "Ontological Models"
part: "foundations"
order: 14
summary: "Recipes versus reality: what an ontological (hidden-variable) model is, worked examples, the Kochen–Specker model of a qubit checked step by step, Spekkens' toy theory, and the four things no such model can explain."
plain: "Quantum theory, as used in the lab, is a recipe book: prepare something, maybe change it, measure it, and predict the odds. An ontological model asks what is really there underneath: some physical state that the preparation produces and the measurement responds to, like the hidden contents of a sealed envelope. Building such models for small pieces of quantum theory turns out to be easy, and many quantum puzzles then get a down-to-earth explanation. The interesting part is the short list of things no such model can ever do, each proved by a famous theorem."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "N. Harrigan and R. W. Spekkens, 'Einstein, incompleteness, and the epistemic view of quantum states', Found. Phys. 40, 125 (2010)", "R. W. Spekkens, 'Evidence for the epistemic view of quantum states: a toy theory', Phys. Rev. A 75, 032110 (2007)", "S. Kochen and E. P. Specker, J. Math. Mech. 17, 59 (1967)", "M. S. Leifer, 'Is the quantum state real?', Quanta 3, 67 (2014)"]
labs: ["hidden_arrow_lab"]
minutes: 10
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=ontological-models"
---
## The recipe view: operational theories

Any experiment can be drawn as three boxes in a row:

1. a **preparation** $P$ (a source of particles with its knobs set somehow),
2. possibly a **transformation** $T$ (a magnet, a laser pulse, a wait),
3. a **measurement** $M$, which lights up one outcome $k$.

An **operational theory** predicts the probabilities $p(k\,|\,P,T,M)$, "the chance of outcome $k$ given these three boxes", and nothing more. It doesn't say what is going on inside the boxes or travelling between them.

Quantum theory as a recipe book: the preparation gives a density matrix $\rho_P$, the transformation a channel $\mathcal E_T$, the measurement a POVM $\{M_k\}$, and

$$
p(k\,|\,P,T,M) = \mathrm{tr}\Big(M_k\ \mathcal E_T(\rho_P)\Big) .
$$


## Asking what is really there

A realist wants more. Suppose that at each moment the system has some complete physical state, which we label $\lambda$ (Greek "lambda") and call the **ontic state** (from the Greek for "being"). We don't need to know what $\lambda$ is made of; we only ask how it relates to the boxes. An **ontological model** consists of three ingredients:

- **Preparations make ontic states, perhaps at random.** Preparation $P$ produces $\lambda$ with probability (density) $\mu(\lambda\,|\,P)\ge0$, with $\int\mu(\lambda|P)\,d\lambda = 1$. This distribution is called the **epistemic state**: what we know about $\lambda$ when we know the preparation.
- **Measurements respond to the ontic state.** Given $\lambda$, measurement $M$ gives outcome $k$ with probability $\xi(k\,|\,M,\lambda)\ge0$ (Greek "xi"), with $\sum_k\xi(k|M,\lambda) = 1$. These are the **response functions**.
- **Transformations move ontic states around**, perhaps at random: $\lambda$ becomes $\lambda'$ with probability $\gamma(\lambda'\,|\,\lambda,T)$.

To count as a model *of quantum theory*, it must reproduce every quantum prediction. By the law of total probability, average over everything hidden:

$$
p(k\,|\,P,T,M) = \int\!\!\int\mu(\lambda|P)\ \gamma(\lambda'|\lambda,T)\ \xi(k|M,\lambda')\ d\lambda\,d\lambda' .
$$

**The sealed-envelope picture.** A preparation is someone filling an envelope at random according to $\mu$; the measurement opens it and reports what it finds (perhaps with some randomness, $\xi$). All correlations between the preparation and the outcome must pass through the envelope's contents $\lambda$.

**Quiet assumptions.** The model assumes the preparation doesn't know in advance which measurement will be done (**measurement independence**: $\lambda$'s distribution depends on $P$ only), and that $\lambda$ carries everything that links preparation and outcome. A model is **outcome-deterministic** if every response function is 0 or 1: the ontic state fixes the answer to every question.

## Three examples

**A classical die.** $\lambda\in\{1,\dots,6\}$ is the face on top. "Roll fairly" gives $\mu(\lambda) = \frac16$ each. "Is it even?" has the deterministic response $\xi(\text{yes}|\lambda) = 1$ for $\lambda = 2,4,6$ and 0 otherwise. Probability: $\sum_\lambda\mu(\lambda)\xi(\text{yes}|\lambda) = \frac36 = \frac12$. ✓

**Classical mechanics.** $\lambda = (x,p)$, a point in phase space, and every measurement is deterministic: just compute the quantity from $x$ and $p$.

**Quantum theory read literally.** Take $\lambda$ to be the quantum state itself. Preparing $|\psi\rangle$ gives $\lambda = |\psi\rangle$ with certainty; measurement responds with $\xi(k|M,\psi) = \langle\psi|M_k|\psi\rangle$; a unitary moves $\lambda$ to $U\lambda$. This is a perfectly good ontological model, called **ψ-complete** (the wavefunction is everything). Note that it is **not** deterministic: $\xi$ is a probability, not 0 or 1.

## Why look for alternatives?

If quantum theory already provides a model, why look for another? Four reasons:

- **Wigner's friend:** the two descriptions of the same lab cannot both be *the* physical state. Perhaps neither is.
- **Non-orthogonal states can't be told apart.** If $|\psi\rangle$ itself is the physical state, it is strange that $|0\rangle$ and $|+\rangle$, which would be two different physical states, can never be reliably distinguished. If instead two preparations sometimes produce **the same** $\lambda$ (their distributions $\mu(\lambda|0)$ and $\mu(\lambda|+)$ overlap), indistinguishability is natural: sometimes there is literally nothing to distinguish.
- **Randomness as ignorance.** Perhaps quantum randomness is like the randomness of a shuffled deck: real, but due to our not knowing $\lambda$, as in statistical mechanics.
- **EPR.** If the wavefunction is real, measuring one of two entangled particles instantly changes the physical state of the other, far away. If it is only knowledge, that "change" is just an update of information, like learning the colour of one envelope tells you the other.

Models where the quantum state is not the whole physical reality, but represents knowledge about it, are called **ψ-epistemic**. The next two sections show how far such models can go.

## The Kochen–Specker model of a qubit

In 1967 Kochen and Specker built a simple deterministic model that reproduces **all** projective measurements on a qubit.

**The ontic state** is a unit vector $\hat\lambda$, a point on a sphere (think of it as a hidden arrow).

**Preparing** the pure state with Bloch vector $\hat n$ picks $\hat\lambda$ at random from the hemisphere centred on $\hat n$, favouring points near $\hat n$: the probability density is

$$
\mu(\hat\lambda\,|\,\hat n) = \tfrac1\pi\ \hat n\cdot\hat\lambda\quad\text{if } \hat n\cdot\hat\lambda > 0,\qquad\text{and } 0 \text{ otherwise} .
$$

**Measuring** spin along a direction $\hat m$ gives $+1$ if the hidden arrow points into $\hat m$'s half of the sphere ($\hat m\cdot\hat\lambda > 0$) and $-1$ otherwise. Deterministic.

**Checking it reproduces quantum theory.** We need $p(+1) = \frac12(1 + \hat n\cdot\hat m)$, the quantum answer from the Bloch-ball overlap formula. Put $\hat n$ at the north pole and let $\hat m$ make an angle $\gamma$ with it.

*Step 1: a shadow trick.* The weight $\hat n\cdot\hat\lambda = \cos\theta$ (where $\theta$ is the angle from the pole) has a neat meaning: a small patch of the upper hemisphere, multiplied by $\cos\theta$, has the same area as its **shadow** on the flat equatorial disk below it (patches near the pole lie flat and cast full shadows; patches near the equator are tilted and cast thin ones). So "probability" here is just "shadow area divided by $\pi$", and the whole hemisphere casts the whole unit disk, area $\pi$: total probability 1. ✓

*Step 2: the region giving +1.* We need the part of the upper hemisphere where $\hat m\cdot\hat\lambda > 0$. Its edge is half of the great circle perpendicular to $\hat m$. That half-circle, tilted by $\gamma$, casts a shadow on the disk shaped like half an **ellipse** with semi-axes $1$ and $\cos\gamma$. So the shadow of the "+1" region is half the disk plus half that ellipse.

*Step 3: add the areas.* Half the unit disk has area $\frac\pi2$. A full ellipse with semi-axes $1$ and $\cos\gamma$ has area $\pi\cos\gamma$, so half of it is $\frac\pi2\cos\gamma$. Total $\frac\pi2(1 + \cos\gamma)$. Dividing by $\pi$:

$$
p(+1\,|\,\hat n,\hat m) = \tfrac12\big(1 + \cos\gamma\big) = \tfrac12\big(1 + \hat n\cdot\hat m\big) = |\langle\psi_{\hat m}|\psi_{\hat n}\rangle|^2 .
$$

Exactly the quantum prediction. ✓

**What this shows.** Every pure-state prediction for a qubit is reproduced; every outcome is fixed in advance by $\hat\lambda$; and the hemispheres for different preparations overlap, which neatly explains why non-orthogonal states can't be told apart. **A single qubit hides no mystery.** The trouble starts with three dimensions (contextuality) and with two separated systems (nonlocality).

## Spekkens' toy theory

In 2004 Robert Spekkens built a whole toy theory from one rule, the **knowledge-balance principle**: *you may know at most half of what there is to know about the ontic state.*

**A toy bit.** It has four possible ontic states, drawn as a $2\times2$ grid of cells numbered 1 to 4. Knowing exactly which cell takes two yes/no questions ("left or right column?", "top or bottom row?"). The principle allows you the answer to only one. So the allowed states of knowledge are "it's in one of these two cells", uniformly. There are six ways to pick a pair, and they behave like the six special qubit states:

$$
\{1,2\},\ \{3,4\},\ \{1,3\},\ \{2,4\},\ \{1,4\},\ \{2,3\}\quad\longleftrightarrow\quad |0\rangle,\ |1\rangle,\ |+\rangle,\ |-\rangle,\ |{+i}\rangle,\ |{-i}\rangle .
$$

**Measurements** are the three ways of splitting the grid into two pairs (rows, columns, diagonals), the analogues of $Z$, $X$ and $Y$. After a measurement you know which pair the system is in. To keep knowledge balanced, the measurement must **randomly scramble** the ontic state within that pair, so that your old knowledge from another measurement is destroyed. That reproduces measurement disturbance, as in the Stern–Gerlach sequence.

**What it reproduces, with nothing quantum inside:** two "orthogonal" states per measurement (disjoint pairs), non-orthogonal states that overlap and so can't be perfectly distinguished, no-cloning, interference-like disturbance, toy entanglement and steering, teleportation, dense coding, and even a key-distribution protocol. It matches exactly the part of quantum theory known as the **stabiliser** fragment (exactly in odd dimensions; for qubits up to some sign conventions).

## What a knowledge view explains, and what it cannot

Phenomena that local, noncontextual models with epistemic states **can** reproduce: interference and superposition (in toy form), entanglement as correlated knowledge, teleportation, no-cloning, the indistinguishability of non-orthogonal states, secure key distribution.

Phenomena that **no** such model can reproduce, each established by a theorem:

- **Bell nonlocality** (Bell's theorem): no model in which $\lambda$ is local can reproduce entangled correlations.
- **Contextuality** (Kochen–Specker; Spekkens): no model can treat measurements or preparations independently of their context.
- **ψ-ontology** (the PBR theorem and overlap bounds): the overlap of epistemic states is too small to explain why quantum states can't be told apart.
- **Computational speed-up:** stabiliser circuits are efficiently simulable on a classical computer (the Gottesman–Knill theorem); universal quantum computing needs extra resources such as magic states, which are contextual.

The remaining chapters of this part are about these four lines.

<div class="takeaways">
<h6>Key takeaways</h6>

1. An ontological model: preparations give $\mu(\lambda|P)$, measurements respond with $\xi(k|M,\lambda)$, transformations move $\lambda$; together they must reproduce all statistics.
2. Quantum theory read literally is itself an ontological model (ψ-complete and indeterministic).
3. The Kochen–Specker qubit model reproduces $\tfrac12(1+\hat n\cdot\hat m)$ deterministically, via a shadow-area argument.
4. Spekkens' knowledge-balance toy theory reproduces much of 'quantum weirdness' with ordinary hidden states.
5. Nonlocality, contextuality, ψ-ontology and computational speed-up are what no such model can reproduce.

</div>
