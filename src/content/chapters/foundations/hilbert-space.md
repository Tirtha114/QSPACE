---
title: "Hilbert Space"
key: "Hilbert Space"
part: "foundations"
order: 3
summary: "What a vector space is, the three rules of an inner product, what makes a space a Hilbert space, dimensions of real systems, functions as vectors, and why a state is a ray."
plain: "A Hilbert space is the stage on which quantum theory is played. It is the collection of all the state vectors a system could have, together with a way of measuring lengths and overlaps between them. For simple systems like a spin or a polarised photon it is just the set of columns of two complex numbers. For a particle moving along a line it is the set of all well-behaved wavefunctions, which you can think of as columns with infinitely many entries. The name sounds grand, but the idea is the one from the previous chapter, written down carefully."
refs: ["R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 1 (mathematical introduction)", "S. Axler, *Linear Algebra Done Right*, 4th ed. (Springer, open access, 2024), ch. 1 and 6", "L. Susskind and A. Friedman, *Quantum Mechanics: The Theoretical Minimum* (Basic Books, 2014), lectures 1–3"]
labs: ["functions_as_vectors_lab"]
minutes: 15
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=hilbert-space"
---
## What a vector space is

In the previous chapter vectors were columns of numbers. Mathematicians noticed that many other things behave exactly like columns: you can add them and scale them, and the same rules hold. So they defined a **vector space** by its rules rather than by what its members look like.

A **complex vector space** is a collection of objects (called vectors) where:

1. You can **add** any two vectors and get another vector in the collection.
2. You can **multiply** any vector by any complex number and get another vector in the collection.
3. Adding is **order-free and bracket-free**: $u+v = v+u$ and $(u+v)+w = u+(v+w)$.
4. There is a **zero vector** $0$ with $v + 0 = v$ for every $v$.
5. Every vector $v$ has a **negative** $-v$ with $v + (-v) = 0$.
6. Scaling behaves sensibly: $a(u+v) = au + av$, $(a+b)v = av + bv$, $a(bv) = (ab)v$ and $1\,v = v$.

That's all. Columns of $d$ complex numbers obey these rules; that space is called $\mathbb C^d$ (the $\mathbb C$ stands for complex numbers). So do many less obvious things. For example, **functions**: add two functions by adding their values at each point, $(f+g)(x) = f(x) + g(x)$, and scale them by scaling each value. Every rule above is satisfied.

**Why physics cares.** Rule 1 and rule 2 together say that any linear combination of possible states is again a possible state. This is the **superposition principle**: if a system can be in state $|\psi\rangle$ and in state $|\phi\rangle$, it can also be in $a|\psi\rangle + b|\phi\rangle$ (after rescaling to unit length). Putting states in a vector space builds this principle in from the start.

One warning: the zero vector $0$ is not the same as the ket $|0\rangle$ from the previous chapter. $|0\rangle$ is a perfectly good unit vector that happens to be named "0". The zero vector has length zero and is never a physical state.

## The three rules of an inner product

To talk about lengths, angles and probabilities we also need an **inner product**: a rule that takes two vectors $|u\rangle, |v\rangle$ and returns a complex number $\langle u|v\rangle$. Any rule obeying the following three properties counts:

1. **Swapping conjugates:** $\langle u|v\rangle = \langle v|u\rangle^*$.
2. **Linear in the second slot:** if $|x\rangle = a|v\rangle + b|w\rangle$, then $\langle u|x\rangle = a\langle u|v\rangle + b\langle u|w\rangle$.
3. **Positive:** $\langle v|v\rangle \ge 0$, and $\langle v|v\rangle = 0$ only for the zero vector.

Each rule has a job.

- Rule 1 with $u = v$ says $\langle v|v\rangle$ equals its own conjugate, so it is a **real** number. That is needed if it is going to be a length squared.
- Rule 2 says brackets respect superpositions. Combined with rule 1 it also tells us that a number comes out of the *first* slot conjugated: if $|x\rangle = a|v\rangle$ then $\langle x|u\rangle = a^*\langle v|u\rangle$. In bra language, the bra of $a|v\rangle$ is $a^*\langle v|$.
- Rule 3 says lengths are positive, which is what lets probabilities be positive.

The rule $\sum_k u_k^*v_k$ for columns satisfies all three, as you can check. For functions the rule will be an integral, as we will see shortly.

The **length** (or **norm**) of a vector is $\|v\| = \sqrt{\langle v|v\rangle}$. Two vectors are **orthogonal** if $\langle u|v\rangle = 0$.

## The most useful inequality: Cauchy–Schwarz

For any two vectors,

$$
|\langle u|v\rangle|^2 \ \le\ \langle u|u\rangle\,\langle v|v\rangle .
$$

In words: **the overlap of two vectors can never be bigger than the product of their lengths.** For unit vectors this says $|\langle u|v\rangle|^2\le1$. That is exactly what we need if $|\langle u|v\rangle|^2$ is to be a probability.

**Proof, step by step.** If $v = 0$ both sides are zero, so assume $v\neq0$. The idea is to split $u$ into a part along $v$ and a part orthogonal to $v$ (like splitting a slanted arrow into its "shadow" along a line plus the rest).

*Step 1.* Define the number $c = \dfrac{\langle v|u\rangle}{\langle v|v\rangle}$ and the leftover vector $|w\rangle = |u\rangle - c|v\rangle$.

*Step 2.* The leftover is orthogonal to $v$: $\langle v|w\rangle = \langle v|u\rangle - c\langle v|v\rangle = \langle v|u\rangle - \langle v|u\rangle = 0$.

*Step 3.* So $|u\rangle = |w\rangle + c|v\rangle$ with the two pieces orthogonal. Pythagoras holds for orthogonal pieces (the cross terms are $c\langle w|v\rangle$ and its conjugate, both zero):

$$
\langle u|u\rangle = \langle w|w\rangle + |c|^2\langle v|v\rangle .
$$

*Step 4.* $\langle w|w\rangle\ge0$ by rule 3, so $\langle u|u\rangle \ge |c|^2\langle v|v\rangle = \dfrac{|\langle v|u\rangle|^2}{\langle v|v\rangle}$. Multiply both sides by $\langle v|v\rangle$. Done.

Equality holds exactly when $w = 0$, which means $u$ is a multiple of $v$: the two arrows point along the same line.

## What makes it a Hilbert space

A **Hilbert space** (named after David Hilbert) is a complex vector space with an inner product that has one more property: it has **no holes**.

What does "no holes" mean? Think of the fractions. The sequence $1,\ 1.4,\ 1.41,\ 1.414,\ 1.4142,\ \dots$ consists of fractions whose members get ever closer to each other. They are homing in on something. But what they home in on is $\sqrt2$, which is not a fraction. So the fractions have a hole where $\sqrt2$ should be. The real numbers fill all such holes.

A space is **complete** if every sequence of vectors that homes in (whose members get ever closer to each other, as measured by the length $\|u-v\|$) homes in on a vector *that is in the space*. A Hilbert space is a complete inner-product space.

Two reassuring facts:

- **Every finite-dimensional inner-product space is automatically complete.** For qubits, spins, polarisations and quantum computers you never need to think about completeness at all. $\mathbb C^d$ with $\langle u|v\rangle = \sum u_k^*v_k$ is a Hilbert space, full stop.
- In infinite dimensions completeness is what makes infinite sums like $\sum_{n=1}^\infty c_n|n\rangle$ meaningful. Calculations with wavefunctions rely on it constantly, usually without saying so.

So when you read "Let $\mathcal H$ be a Hilbert space", you can almost always translate it as: "Let $\mathcal H$ be the set of all state vectors of the system, with the usual inner product."

## How big is the space? Dimensions of real systems

The dimension of a system's Hilbert space is **the largest number of outcomes that can be told apart perfectly in a single measurement**, which equals the number of vectors in an orthonormal basis. Some examples:

| System | Perfectly distinguishable outcomes | Dimension |
|---|---|---|
| Polarisation of a photon | horizontal, vertical | 2 |
| Spin of an electron | up, down (along any one axis) | 2 |
| An atom's two lowest energy levels | ground, excited | 2 |
| Spin of a spin-1 particle | $+1$, $0$, $-1$ | 3 |
| Two qubits | 00, 01, 10, 11 | 4 |
| $n$ qubits | all strings of $n$ bits | $2^n$ |
| A particle on a line | every position | infinite |

Any system with dimension 2 is called a **qubit**, whatever it is physically made of. The mathematics is identical for all of them. This is why one chapter of maths serves photons, electrons, atoms and superconducting circuits alike.

Notice how fast $2^n$ grows. Fifty qubits need $2^{50}\approx10^{15}$ complex numbers to write down their state. Three hundred qubits need more numbers than there are atoms in the visible universe. This growth is explained in the chapter on tensor products.

## Orthonormal bases and the completeness relation

In a $d$-dimensional Hilbert space any orthonormal set of $d$ vectors $\{|1\rangle,\dots,|d\rangle\}$ is a basis, and every vector expands as

$$
|\psi\rangle = \sum_{k=1}^d |k\rangle\langle k|\psi\rangle .
$$

(This is the "coordinates are brackets" result, $c_k = \langle k|\psi\rangle$, with the number $c_k$ written after the ket instead of before it. Numbers can sit on either side.)

Look at the right-hand side as "something acting on $|\psi\rangle$". The something is $\sum_k|k\rangle\langle k|$, and the equation says it gives back $|\psi\rangle$ unchanged for every $|\psi\rangle$. So

$$
\sum_{k=1}^d |k\rangle\langle k| = \mathbb 1,
$$

where $\mathbb 1$ means "do nothing" (the identity). This is called the **completeness relation** or **resolution of the identity**. The objects $|k\rangle\langle k|$ are column-times-row products, which the chapter on operators and matrices explains. For now, read the completeness relation as a compact way of saying "this basis is big enough to build everything".

It is the single most used trick in quantum calculations: you can slip $\sum_k|k\rangle\langle k|$ into any expression without changing it, and that often makes the expression easy to evaluate.

## Functions as vectors: infinite dimensions

A particle that can be anywhere along a line needs infinitely many components: one amplitude for each position. Here is how to see that a function is "just a very long vector".

**Sampling.** Take a function $f(x)$ and record its value at many equally spaced points $x_1, x_2, \dots, x_N$, a distance $\delta x$ apart. You get a column of $N$ numbers:

$$
f \ \approx\ \begin{pmatrix}f(x_1)\\ f(x_2)\\ \vdots\\ f(x_N)\end{pmatrix} .
$$

Adding functions is adding these columns, and scaling them is scaling the columns. So far, nothing new.

**The inner product.** For columns we would compute $\sum_k f(x_k)^*g(x_k)$. As the spacing shrinks, there are more and more terms, and the sum grows without limit. The fix is to multiply by the spacing, $\sum_k f(x_k)^*g(x_k)\,\delta x$, which becomes an integral as $\delta x\to0$ (that is what an integral *is*: the limit of such sums):

$$
\langle f|g\rangle = \int f(x)^*\,g(x)\,dx .
$$

This rule obeys all three inner-product rules. With it, the set of functions that have finite length, $\int|f(x)|^2dx < \infty$, is a Hilbert space called $L^2$ ("square-integrable functions").

**The wavefunction.** The state of a particle on a line is a function $\psi(x)$, its **wavefunction**. Being a unit vector means

$$
\langle\psi|\psi\rangle = \int|\psi(x)|^2\,dx = 1,
$$

and the Born rule says $|\psi(x)|^2\,dx$ is the probability of finding the particle between $x$ and $x+dx$. So $|\psi(x)|^2$ is a probability *density*, and the chance of finding the particle between $a$ and $b$ is $\int_a^b|\psi(x)|^2dx$.

**Example.** A particle trapped in a box between $x=0$ and $x=L$ can have $\psi(x) = \sqrt{2/L}\,\sin(\pi x/L)$. Check that it is a unit vector, using $\sin^2u = \tfrac12(1-\cos2u)$:

$$
\int_0^L\frac2L\sin^2\frac{\pi x}{L}\,dx = \frac2L\int_0^L\frac12\Big(1 - \cos\frac{2\pi x}{L}\Big)dx = \frac2L\cdot\frac L2 = 1 .
$$

(The cosine integrates to zero over a whole number of cycles.) ✓

**A basis of functions.** In the box the functions $\phi_n(x) = \sqrt{2/L}\,\sin(n\pi x/L)$ for $n = 1,2,3,\dots$ form an orthonormal basis: $\langle\phi_m|\phi_n\rangle = \delta_{mn}$. Any allowed wavefunction can be expanded as $\psi = \sum_n c_n\phi_n$ with $c_n = \langle\phi_n|\psi\rangle$. This is a Fourier series, and it is exactly the "coordinates are brackets" rule with infinitely many coordinates. It is here that completeness earns its keep.

**A caution.** Some functions that physicists like, such as the wave $e^{ikx}$ that goes on forever, have infinite length: $\int|e^{ikx}|^2dx = \int1\,dx = \infty$. They are *not* in the Hilbert space. They are idealisations, useful as stepping stones, like a perfectly sharp point in geometry. Real particles are always described by normalisable wave packets.

## A state is a ray, not a vector

We saw that multiplying every amplitude by the same phase $e^{i\alpha}$ changes nothing observable. In vector language: $|\psi\rangle$ and $e^{i\alpha}|\psi\rangle$ describe **the same physical state**.

More generally, any non-zero multiple $c|\psi\rangle$ points along the same line; once you rescale it to unit length it can only differ from $|\psi\rangle$ by a phase. The set of all multiples of a vector is called a **ray**, and strictly speaking a physical state is a ray, not a single vector. In practice we always pick a unit vector from the ray and remember that its overall phase is a free choice.

**Counting the parameters of a qubit.** A general qubit state is $a|0\rangle + b|1\rangle$ with complex $a,b$. That is four real numbers. Being a unit vector, $|a|^2+|b|^2 = 1$, removes one. The free global phase removes another. **Two** real numbers remain. Use the phase freedom to make $a$ real and non-negative, and the unit-length condition to write $a = \cos\frac\theta2$, $|b| = \sin\frac\theta2$. Then

$$
|\psi\rangle = \cos\tfrac\theta2\,|0\rangle + e^{i\varphi}\sin\tfrac\theta2\,|1\rangle,\qquad 0\le\theta\le\pi,\quad 0\le\varphi<2\pi .
$$

Two angles describe a point on the surface of a sphere: $\theta$ is the latitude measured down from the north pole, $\varphi$ the longitude. So **every pure state of a qubit is a point on a sphere**, the **Bloch sphere**. $|0\rangle$ is the north pole, $|1\rangle$ the south pole, and $|\pm\rangle$, $|{\pm i}\rangle$ sit on the equator. (The halves, $\theta/2$, are explained in the chapter on density matrices and the Bloch ball.)

## Worked problems

**1. Is it a vector space?** Is the set of unit vectors in $\mathbb C^2$ a vector space?

No. Adding $|0\rangle$ and $|1\rangle$ gives a vector of length $\sqrt2$, which is outside the set, and the zero vector is missing. That is why we work in the whole space $\mathbb C^2$ and *pick* unit vectors to represent states.

**2. Cauchy–Schwarz with numbers.** Check the inequality for $u = (1, i)$ and $v = (1, 1)$.

$\langle u|v\rangle = 1\cdot1 + (-i)\cdot1 = 1 - i$, so $|\langle u|v\rangle|^2 = 2$. Lengths squared: $\langle u|u\rangle = 2$, $\langle v|v\rangle = 2$. Indeed $2\le4$.

**3. Normalise a wavefunction.** Find $N$ so that $\psi(x) = N e^{-|x|}$ is a unit vector on the whole line.

$\int_{-\infty}^\infty N^2e^{-2|x|}dx = 2N^2\int_0^\infty e^{-2x}dx = 2N^2\cdot\tfrac12 = N^2$. So $N = 1$.

**4. Probability in a region.** For the box state $\psi = \sqrt{2/L}\sin(\pi x/L)$, what is the probability of finding the particle in the left half?

By symmetry about the middle of the box, exactly $\tfrac12$. (Doing the integral $\int_0^{L/2}\frac2L\sin^2\frac{\pi x}L\,dx$ gives the same.)

**5. Bloch angles.** Find $\theta$ and $\varphi$ for $|{+i}\rangle = \frac1{\sqrt2}(|0\rangle + i|1\rangle)$.

$\cos\frac\theta2 = \frac1{\sqrt2}$ gives $\theta = \frac\pi2$ (the equator). $e^{i\varphi} = i$ gives $\varphi = \frac\pi2$. So $|{+i}\rangle$ sits on the equator a quarter-turn round from $|+\rangle$ (which has $\varphi = 0$).

<div class="takeaways">
<h6>Key takeaways</h6>

1. A vector space is any collection you can add and scale with the usual rules; it builds in the superposition principle.
2. An inner product obeys three rules: $\langle u|v\rangle=\langle v|u\rangle^*$, linear in the second slot, and $\langle v|v\rangle>0$ for $v\ne0$.
3. Cauchy–Schwarz: $|\langle u|v\rangle|^2\le\langle u|u\rangle\langle v|v\rangle$, so overlaps of unit vectors are at most 1.
4. A Hilbert space is a complete inner-product space. In finite dimensions completeness is automatic.
5. Completeness relation $\sum_k|k\rangle\langle k|=\mathbb 1$ for any orthonormal basis.
6. Wavefunctions are vectors with inner product $\int f^*g\,dx$; $|\psi(x)|^2$ is a probability density.
7. A physical state is a ray: the overall phase is not physical. Pure qubit states form the Bloch sphere.

</div>
