---
title: "Generalised Contextuality"
key: "Generalised Contextuality"
part: "foundations"
order: 15
summary: "Spekkens' version of contextuality for real, noisy experiments: operational equivalence, preparation and measurement noncontextuality, and two inequalities proved step by step, including the parity-oblivious coding game."
plain: "Kochen and Specker's contextuality needs measurements with sharp, predetermined answers, which real experiments never quite have. Spekkens asked a cleaner question: if two procedures can never be told apart by any experiment, shouldn't a good model treat them as the same thing underneath? Quantum theory says no. Two different ways of making the same mixed state still leave different traces in any underlying model. This shows up as a broken inequality and as an advantage in a simple communication game, already for a single qubit."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "R. W. Spekkens, 'Contextuality for preparations, transformations, and unsharp measurements', Phys. Rev. A 71, 052108 (2005)", "R. W. Spekkens et al., 'Preparation contextuality powers parity-oblivious multiplexing', Phys. Rev. Lett. 102, 010401 (2009)", "M. D. Mazurek et al., 'An experimental test of noncontextuality without unphysical idealizations', Nat. Commun. 7, 11780 (2016)"]
labs: ["porac_game"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=generalised-contextuality"
---
## When two procedures look identical

Two preparations $P$ and $P'$ are **operationally equivalent**, written $P\simeq P'$, if **no measurement whatsoever** can tell them apart: $p(k|P,M) = p(k|P',M)$ for every measurement $M$ and every outcome $k$.

In quantum theory, this happens exactly when they give the same density matrix. The standard example (see *Density Matrices*):

$$
\big(\tfrac12|0\rangle\ \text{or}\ \tfrac12|1\rangle\big)\ \simeq\ \big(\tfrac12|+\rangle\ \text{or}\ \tfrac12|-\rangle\big)\qquad\text{(both give } \tfrac12\mathbb 1\text{)} .
$$

Likewise, two measurement outcomes are operationally equivalent if they have the same probability for every preparation, which in quantum theory means they have the same POVM element.

## Noncontextuality, generalised

Spekkens' idea is a principle that goes back to Leibniz, the **identity of indiscernibles**: if nothing can tell two things apart, treat them as the same. Einstein used the same move on the moving-magnet/moving-coil puzzle, and it led him to relativity. Applied to ontological models:

**Preparation noncontextuality (PNC).** Operationally equivalent preparations have the same epistemic state:

$$
P\simeq P'\ \Longrightarrow\ \mu(\lambda\,|\,P) = \mu(\lambda\,|\,P') .
$$

A mixture is represented by mixing the distributions, so for the example above PNC demands

$$
\tfrac12\mu(\lambda|0) + \tfrac12\mu(\lambda|1) = \tfrac12\mu(\lambda|+) + \tfrac12\mu(\lambda|-) .
$$

**Measurement noncontextuality (MNC).** Operationally equivalent outcomes have the same response function: $[k|M]\simeq[k'|M']\Rightarrow\xi(k|M,\lambda) = \xi(k'|M',\lambda)$.

Unlike Kochen–Specker, nothing here assumes determinism, and nothing needs sharp, ideal measurements. That makes it testable with real, imperfect equipment.

**A quick example of its power.** Choose at random one of three spin measurements $M_0,M_1,M_2$ along directions $120^\circ$ apart (a trine), and report only "+" or "−". The combined POVM element for "+" is

$$
\tfrac13\sum_k\tfrac12\big(\mathbb 1 + \hat n_k\cdot\vec\sigma\big) = \tfrac12\mathbb 1,
$$

because the three directions add to zero. That is exactly a fair coin toss. MNC then forces, for **every** $\lambda$, $\frac13\sum_k\xi(+|M_k,\lambda) = \frac12$. So the three trine measurements cannot all have deterministic (0 or 1) responses: three numbers from $\{0,1\}$ can't average to $\frac12$. (Kochen–Specker noncontextuality is the special case "MNC plus determinism, for projective measurements".)

## Inequality 1: the parity-oblivious coding game

**The game.** Alice gets two random bits, $x_0$ and $x_1$. She sends Bob a system prepared according to her bits, preparation $P_{x_0x_1}$. Bob is asked for one of the two bits, $y\in\{0,1\}$, chosen at random, and tries to output $x_y$ using measurement $M_y$.

**The catch (parity-obliviousness).** Alice's system must carry **no information about the parity** $x_0\oplus x_1$ (whether the bits are equal). Operationally:

$$
\tfrac12P_{00} + \tfrac12P_{11}\ \simeq\ \tfrac12P_{01} + \tfrac12P_{10} .
$$

**The score** adds up Bob's success probabilities over all four bit pairs and both questions (8 terms):

$$
I = \sum_{x_0x_1}\ \sum_{y}\ p\big(\text{Bob says }x_y\,\big|\,P_{x_0x_1},M_y\big) .
$$

Perfect play would give 8. Average success is $I/8$.

**The PNC bound: $I\le6$** (success at most $\frac34$). *Proof, step by step.*

*Step 1.* Fix an ontic state $\lambda$. Write $a,b,c,d$ for $\mu(\lambda|P_{00})$, $\mu(\lambda|P_{11})$, $\mu(\lambda|P_{01})$, $\mu(\lambda|P_{10})$. PNC, applied to the parity condition, says $a + b = c + d$; call this common value $s(\lambda)$.

*Step 2.* Let $u = \xi(0|M_0,\lambda)$ and $v = \xi(0|M_1,\lambda)$, numbers between 0 and 1 (the chance Bob says "0" for each question). Bob's successes at this $\lambda$, weighted by how likely each preparation is to give $\lambda$:

- $P_{00}$: right answers are "0, 0": $u + v$.
- $P_{11}$: right answers are "1, 1": $(1-u) + (1-v)$.
- $P_{01}$: right answers are "0, 1": $u + (1-v)$.
- $P_{10}$: right answers are "1, 0": $(1-u) + v$.

So the contribution at this $\lambda$ is $a(u+v) + b(2-u-v) + c(1+u-v) + d(1-u+v)$.

*Step 3.* This expression is a straight-line (linear) function of $u$ and of $v$, so its largest value on the square $0\le u,v\le1$ is at a corner. At the four corners it equals $s + 2a$, $s + 2b$, $s + 2c$, $s + 2d$ (try $(u,v) = (1,1)$: $2a + 0 + c + d = 2a + s$). So it is at most $s + 2\max(a,b,c,d)$.

*Step 4.* Each of $a,b,c,d$ is at most $s$ (since $a\le a+b = s$, and so on). So the contribution is at most $3s(\lambda)$.

*Step 5.* Integrate over $\lambda$: $\int s\,d\lambda = \int\big(\mu(\lambda|P_{00}) + \mu(\lambda|P_{11})\big)d\lambda = 1 + 1 = 2$. So $I\le3\times2 = 6$.

**The quantum strategy: $I = 4 + 2\sqrt2\approx6.83$.** Alice encodes her bits in a qubit whose Bloch vector is

$$
\vec n_{x_0x_1} = \tfrac{1}{\sqrt2}\Big((-1)^{x_1},\ 0,\ (-1)^{x_0}\Big) .
$$

These four states sit at the corners of a square in the $x$–$z$ plane of the Bloch sphere. $P_{00}$ and $P_{11}$ are opposite points, so their equal mixture is $\frac12\mathbb 1$; so is the mixture of $P_{01}$ and $P_{10}$. **Parity-obliviousness holds.** Bob measures $Z$ for $y = 0$ and $X$ for $y = 1$. The $z$-component of the Bloch vector is $\pm\frac1{\sqrt2}$ with the sign set by $x_0$, so he is right with probability

$$
\tfrac12\Big(1 + \tfrac1{\sqrt2}\Big) = \cos^2\tfrac\pi8\approx0.854,
$$

and the same for $y = 1$ using the $x$-component. So $I = 8\cos^2\frac\pi8 = 4 + 2\sqrt2 > 6$. **Quantum theory is preparation contextual, even for a single qubit.** The [*Parity-oblivious coding*](/foundations/generalised-contextuality/#lab-porac_game) lab lets you play this game.

## Inequality 2: the trine test

**The set-up.** Six preparations $P_{k,\pm}$: pure states pointing along $\pm\hat n_k$ for three directions $\hat n_0,\hat n_1,\hat n_2$ at $120^\circ$ in a plane. Three measurements $M_k$: spin along $\hat n_k$. Two operational equivalences hold:

- every antipodal pair mixes to the same state, $\frac12P_{k,+} + \frac12P_{k,-}\simeq\frac12\mathbb 1$ for each $k$;
- the random choice of $M_k$ is equivalent to a fair coin (shown above).

**Score:** $I = \sum_k\big[p(+|P_{k,+},M_k) + p(-|P_{k,-},M_k)\big]$, six terms. Perfect play gives 6.

**The PNC + MNC bound: $I\le5$.** *Proof.* PNC says $\mu(\lambda|P_{k,+}) + \mu(\lambda|P_{k,-}) = 2\nu(\lambda)$ for one and the same function $\nu$, whatever $k$ (with $\int\nu = 1$). MNC says $\xi_0 + \xi_1 + \xi_2 = \frac32$, writing $\xi_k = \xi(+|M_k,\lambda)$. At a given $\lambda$, the pair $k$ contributes $\mu(\lambda|P_{k,+})\xi_k + \mu(\lambda|P_{k,-})(1-\xi_k)$, which is at most $2\nu\,\max(\xi_k,1-\xi_k)$. Now we need the largest possible value of $\sum_k\max(\xi_k,1-\xi_k)$ when each $\xi_k$ is between 0 and 1 and they add to $\frac32$. This function is "bowl-shaped" (convex), so its maximum is at a corner of the allowed region; the corners are the arrangements of $(1,\frac12,0)$, giving $1 + \frac12 + 1 = \frac52$. So $I\le\int2\nu\cdot\frac52\,d\lambda = 5$.

**Quantum value: 6.** Measuring spin along $\hat n_k$ on a state pointing along $\pm\hat n_k$ gives the right answer every time.

Mazurek, Pusey, Kunjwal, Resch and Spekkens (2016) tested this with photons, taking care of the fact that real preparations are only approximately equivalent, and found a clear violation of the noncontextual bound.

## Why it matters

- **It applies to real experiments.** Generalised contextuality works for noisy, unsharp procedures, where the Kochen–Specker notion is hard even to define.
- **It is the precise meaning of 'non-classical'.** A theory is generalised-noncontextual exactly when it has a representation with ordinary, non-negative probabilities. Negativity of the Wigner function, often used as a sign of quantumness, is the same thing in disguise (Spekkens, 2008).
- **It powers advantages.** Parity-oblivious coding, state discrimination and quantum cloning all gain from contextuality.
- **It constrains ψ-epistemic models.** The trine example shows that models where quantum states overlap as much as possible must be contextual.

Combined with Kochen–Specker: measurement noncontextuality plus determinism contradicts quantum theory, and preparation noncontextuality alone already does.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Operationally equivalent procedures (indistinguishable by any experiment) should be represented identically: Leibniz's principle, as PNC and MNC.
2. Unlike Kochen–Specker, generalised contextuality needs no determinism and works for noisy experiments.
3. Parity-oblivious coding: PNC bound 6 (success 3/4); quantum $4+2\sqrt2$ (success $\cos^2\frac\pi8\approx0.854$).
4. Trine test: PNC + MNC bound 5; quantum 6.
5. Quantum theory is preparation contextual even for a single qubit; noncontextuality is equivalent to a non-negative probability representation.

</div>
