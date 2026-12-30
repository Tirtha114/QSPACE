---
title: "Formalism"
key: "Formalism"
part: "foundations"
order: 9
summary: "The four rules of quantum theory (states, measurements, evolution, composite systems), worked through slowly, with the Stern–Gerlach experiment, the linear algebra behind them, and particles on a line."
plain: "Quantum theory is a short list of rules. A system's state is a unit vector. A measurement is a set of projectors, one per possible answer, and the chance of each answer is the squared length of the state's shadow on that projector. Left alone, the state turns smoothly by a unitary operator. Two systems together live in the tensor product of their spaces. Everything else on this site, from atoms to quantum computers, is built from these four rules. This chapter states them carefully, shows them at work, and points out the one place where they do not quite fit together."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 2 (§2.1–2.2)", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 1 and 4", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["stern_gerlach_lab"]
minutes: 20
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=formalism"
---
## The four rules at a glance

Here are the rules of quantum theory for a system with finitely many perfectly distinguishable outcomes (dimension $d$). Each is explained in its own section below, and each uses only the maths from the opening chapters of this part.

1. **States.** The state of the system is a unit vector $|\psi\rangle$ in a complex Hilbert space $\mathcal H = \mathbb C^d$. Multiplying it by a phase $e^{i\theta}$ gives the same physical state.
2. **Measurements.** A measurement with outcomes $i = 1,2,\dots$ is a list of projectors $P_i$ that are mutually orthogonal and add up to the identity. Outcome $i$ happens with probability $p(i) = \langle\psi|P_i|\psi\rangle$ (the **Born rule**), and afterwards the state is $P_i|\psi\rangle$ rescaled to unit length.
3. **Evolution.** Between measurements, the state changes by a unitary operator, $|\psi(t)\rangle = U(t)|\psi(0)\rangle$, which comes from the Schrödinger equation.
4. **Composite systems.** Two systems $A$ and $B$ together are described in the tensor product space $\mathcal H_A\otimes\mathcal H_B$.

That really is all of it. Quantum field theory and every serious attempt at quantum gravity keep these four rules and only change which Hilbert space and which energy operator they use. That is why questions about the rules themselves, the subject of this whole part, matter far beyond philosophy.

## Rule 1: the state is a unit vector

Everything that can be predicted about a system is contained in one unit vector $|\psi\rangle$. For a qubit, a general state is

$$
|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\qquad |\alpha|^2 + |\beta|^2 = 1 .
$$

The numbers $\alpha$ and $\beta$ are called **amplitudes**. Two facts from the Hilbert-space chapter matter here:

- **Unit length** is needed so that probabilities add up to 1 (we check this in a moment).
- **Global phase is not physical.** $|\psi\rangle$ and $e^{i\theta}|\psi\rangle$ give identical predictions for every measurement, so they are the same state. *Relative* phases, such as the sign in $|0\rangle\pm|1\rangle$, are physical: $|+\rangle$ and $|-\rangle$ are different, even perfectly distinguishable, states.

This rule describes states we know **completely**, called **pure states**. When we are unsure which state a system is in, we need a density matrix, which the next chapter introduces.

## Rule 2: measurement and the Born rule

**What a measurement is.** A measurement is described by projectors $P_1, P_2, \dots$ (one for each possible outcome) such that

$$
P_iP_j = 0\ \text{ for } i\ne j\qquad\text{and}\qquad \sum_iP_i = \mathbb 1 .
$$

The first condition says different outcomes are mutually exclusive (their subspaces are orthogonal). The second says that *some* outcome always happens.

The most common case: pick an orthonormal basis $\{|i\rangle\}$ and use $P_i = |i\rangle\langle i|$. We call this "measuring in the basis $\{|i\rangle\}$".

**The Born rule.** Outcome $i$ occurs with probability

$$
p(i) = \langle\psi|P_i|\psi\rangle .
$$

For $P_i = |i\rangle\langle i|$ this is $\langle\psi|i\rangle\langle i|\psi\rangle = |\langle i|\psi\rangle|^2$: the squared length of the state's coordinate along $|i\rangle$.

**Why these are sensible probabilities.**

- *Never negative:* since $P_i = P_i^\dagger$ and $P_i = P_i^2$, we have $\langle\psi|P_i|\psi\rangle = \langle\psi|P_i^\dagger P_i|\psi\rangle = \|P_i|\psi\rangle\|^2\ge0$. The probability is the squared length of the state's shadow on the subspace of $P_i$.
- *Add up to 1:* $\sum_ip(i) = \langle\psi|\big(\sum_iP_i\big)|\psi\rangle = \langle\psi|\mathbb 1|\psi\rangle = 1$, because $|\psi\rangle$ is a unit vector.

**What happens afterwards (collapse).** If outcome $i$ occurred, the state becomes

$$
|\psi\rangle\ \longrightarrow\ \frac{P_i|\psi\rangle}{\sqrt{p(i)}} .
$$

Keep the shadow, then stretch it back to unit length. Repeating the same measurement immediately gives the same outcome again, with certainty: the new state's shadow on $P_i$ is itself, because $P_i^2 = P_i$.

The Born rule is also often written with a trace: $\langle\psi|P_i|\psi\rangle = \mathrm{tr}\big(P_i\,|\psi\rangle\langle\psi|\big)$. This form generalises directly to density matrices.

**Worked example.** $|\psi\rangle = \frac{\sqrt3}2|0\rangle + \frac i2|1\rangle$, measured in the basis $\{|0\rangle,|1\rangle\}$:

- $p(0) = |\langle0|\psi\rangle|^2 = \big|\tfrac{\sqrt3}2\big|^2 = \tfrac34$; afterwards the state is $|0\rangle$.
- $p(1) = \big|\tfrac i2\big|^2 = \tfrac14$; afterwards the state is $\frac{(i/2)|1\rangle}{1/2} = i|1\rangle$, which is the same physical state as $|1\rangle$ (they differ by the global phase $i$).

## Observables: measurements with numbers attached

Often we attach a number $a_i$ to each outcome: a spin of $+\frac\hbar2$ or $-\frac\hbar2$, an energy, a position. Packaging the numbers with the projectors gives a single Hermitian operator, the **observable**

$$
A = \sum_ia_i\,P_i .
$$

This is just a spectral decomposition read backwards: the $a_i$ are the eigenvalues and the $P_i$ project onto the eigenspaces. Its average value (expectation value) is

$$
\langle A\rangle = \sum_ia_i\,p(i) = \sum_ia_i\langle\psi|P_i|\psi\rangle = \langle\psi|A|\psi\rangle .
$$

The **numbers are labels**; the physics is in the projectors. Measuring $Z$ (with labels $\pm1$) and measuring "$5Z + 7$" (labels 12 and 2) are the same experiment with differently painted dials.

**Degeneracy and coarse-graining.** For a spin-1 particle the spin along $z$ has three outcomes, with eigenvectors $|{+1}\rangle, |0\rangle, |{-1}\rangle$, so measuring $S_z$ uses three projectors. Now measure $S_z^2$ instead. Its eigenvalues are $1, 0, 1$, so the value 1 is repeated, and the measurement has only **two** projectors:

$$
P_{S_z^2=0} = |0\rangle\langle0|,\qquad P_{S_z^2=1} = |{+1}\rangle\langle{+1}| + |{-1}\rangle\langle{-1}| .
$$

It asks only "is the spin component zero or not?" and, if the answer is "not", it leaves a superposition of $+1$ and $-1$ untouched. Merging outcomes of a finer measurement like this is called **coarse-graining**.

Notice that the projector $|0\rangle\langle0|$ belongs to both the $S_z$ measurement and the $S_z^2$ measurement. The same projector can sit in several different measurements. This innocent-looking fact is the starting point of the Kochen–Specker theorem in the chapter on contextuality.

## Rule 3: evolution and the Schrödinger equation

Between measurements a state changes smoothly in time according to the **Schrödinger equation**:

$$
i\hbar\,\frac{d}{dt}|\psi(t)\rangle = H\,|\psi(t)\rangle .
$$

Reading it symbol by symbol: $\frac{d}{dt}|\psi\rangle$ is how fast the state vector is changing; $\hbar\approx1.05\times10^{-34}$ J·s is the reduced Planck constant; $H$ is the **Hamiltonian**, the Hermitian operator for the system's energy. So: *the rate of change of the state is set by its energy.*

**The solution.** If $H$ does not change in time, the solution is

$$
|\psi(t)\rangle = U(t)\,|\psi(0)\rangle,\qquad U(t) = e^{-iHt/\hbar} .
$$

(Differentiate $e^{-iHt/\hbar}$ and you get $-\frac{iH}\hbar e^{-iHt/\hbar}$, which is exactly what the equation asks for.) Since $H$ is Hermitian, $U(t)$ is unitary (see the chapter on eigenvalues and special operators), so lengths are preserved and probabilities keep adding up to 1 at all times.

**The easy way to compute it.** Use the eigenvectors of $H$, the states of definite energy: if $H|E_k\rangle = E_k|E_k\rangle$, then $U(t)|E_k\rangle = e^{-iE_kt/\hbar}|E_k\rangle$. A state of definite energy just picks up a rotating phase, and nothing observable about it changes. That is why such states are called **stationary**. Interesting dynamics comes from superpositions of different energies, whose phases rotate at different speeds.

**Worked example: a spin turning in a magnetic field.** Take $H = \frac{\hbar\omega}2Z$ (a spin in a field along $z$; $\omega$ is a frequency). Its eigenstates are $|0\rangle$ with energy $+\frac{\hbar\omega}2$ and $|1\rangle$ with energy $-\frac{\hbar\omega}2$. Start in $|+\rangle = \frac1{\sqrt2}(|0\rangle + |1\rangle)$. Each part picks up its own phase:

$$
|\psi(t)\rangle = \frac1{\sqrt2}\Big(e^{-i\omega t/2}|0\rangle + e^{i\omega t/2}|1\rangle\Big) .
$$

Measure in the $\pm$ basis: $\langle+|\psi(t)\rangle = \frac12\big(e^{-i\omega t/2} + e^{i\omega t/2}\big) = \cos\frac{\omega t}2$, so

$$
p(+) = \cos^2\frac{\omega t}{2} .
$$

The spin swings from $|+\rangle$ to $|-\rangle$ and back, turning round the $z$-axis of the Bloch sphere at angular speed $\omega$. This is the precession used in every MRI scanner.

## Rule 4: putting systems together

Two systems together are described in $\mathcal H_A\otimes\mathcal H_B$, as explained in the chapter on tensor products. Two consequences are worth stating again because the rest of this part leans on them:

- **Entangled states exist.** Most vectors in $\mathcal H_A\otimes\mathcal H_B$ are not of the product form $|\psi\rangle\otimes|\phi\rangle$. Example: $\frac1{\sqrt2}(|00\rangle + |11\rangle)$.
- **The other rules apply unchanged to the pair.** A joint measurement uses projectors on the big space. Measuring only $A$ uses projectors $P_i\otimes\mathbb 1$. Letting both evolve independently uses $U_A\otimes U_B$.

The dimension of the joint space is the product $d_Ad_B$, so $n$ qubits need $2^n$ amplitudes, which is both the power of quantum computers and the reason quantum systems are hard to simulate.

## Two kinds of change

Compare rules 2 and 3.

| | Evolution (rule 3) | Measurement (rule 2) |
|---|---|---|
| Smooth or sudden? | smooth, continuous | sudden jump |
| Predictable? | yes, deterministic | no, random |
| Reversible? | yes ($U^\dagger$ undoes it) | no |
| Linear? | yes | no (the rescaling depends on the state) |

Which rule applies depends on whether we call an interaction a "measurement". But that word appears in the rules **without a definition**. Measuring devices are made of atoms, and atoms obey rule 3, so why should a device ever trigger rule 2? This tension is the **measurement problem**, which has its own chapter. Every interpretation of quantum theory is a different answer to it.

## The Stern–Gerlach experiment in the language of the rules

**The experiment.** In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms from a hot oven between the poles of a specially shaped magnet. Because the magnetic field is stronger near one pole than the other, each atom feels a sideways push proportional to its magnetic moment along the field direction (its **spin component** along that axis). A classical spinning magnet could point any way, so the beam should have smeared into a continuous stripe on the screen. Instead it split into **exactly two spots**: "up" and "down". The spin of the atom (of its outer electron, really) is a qubit.

**The measurement, as rule 2 describes it.** Tilt the magnet in the $x$–$z$ plane by an angle $\theta$ from the $z$-axis. It measures the spin along the unit vector $\hat n = (\sin\theta, 0, \cos\theta)$, i.e. the observable

$$
\hat n\cdot\vec\sigma = \cos\theta\,Z + \sin\theta\,X = \begin{pmatrix}\cos\theta & \sin\theta\\ \sin\theta & -\cos\theta\end{pmatrix},
$$

with outcomes $\pm1$ and projectors $P_\pm = \frac12\big(\mathbb 1\pm\hat n\cdot\vec\sigma\big)$. Its eigenvectors are

$$
|{+}_{\hat n}\rangle = \cos\tfrac\theta2\,|0\rangle + \sin\tfrac\theta2\,|1\rangle,\qquad |{-}_{\hat n}\rangle = -\sin\tfrac\theta2\,|0\rangle + \cos\tfrac\theta2\,|1\rangle .
$$

(Check the first: multiplying out, the top entry is $\cos\theta\cos\frac\theta2 + \sin\theta\sin\frac\theta2 = \cos(\theta - \frac\theta2) = \cos\frac\theta2$, and the bottom entry is $\sin\theta\cos\frac\theta2 - \cos\theta\sin\frac\theta2 = \sin\frac\theta2$, using the angle-difference formulas. So the vector comes back unchanged: eigenvalue $+1$.) For $\theta = 0$ this is the $Z$ measurement, $|0\rangle$ and $|1\rangle$; for $\theta = 90^\circ$ it is the $X$ measurement, $|+\rangle$ and $|-\rangle$.

**The key formula.** An atom that is spin-up along $z$, state $|0\rangle$, enters a magnet tilted by $\theta$. By the Born rule it comes out $+$ with probability

$$
p(+) = |\langle{+}_{\hat n}|0\rangle|^2 = \cos^2\frac\theta2 .
$$

- $\theta = 0$ (the same magnet again): $p(+) = 1$. A repeated measurement repeats its answer.
- $\theta = 90^\circ$ (an $X$ magnet after a $Z$ magnet): $p(+) = \frac12$. A fair coin.
- $\theta = 180^\circ$ (the same magnet turned upside down): $p(+) = 0$. The upside-down magnet's "+" is the old "−", the orthogonal state.
- $\theta = 60^\circ$: $p(+) = \cos^230^\circ = \frac34$.

**Three magnets in a row: measurement erases.** Atoms leave the oven **unpolarised**: every direction is equally likely, which (as the next chapter explains) is the density matrix $\frac12\mathbb 1$, so the first magnet always splits the beam 50:50.

1. A $Z$ magnet. Keep only the $+$ beam: half the atoms, all now in $|0\rangle$.
2. An $X$ magnet. Each atom comes out $+$ with probability $|\langle+|0\rangle|^2 = \frac12$. Keep the $+$ beam: a quarter of the original atoms, all now in $|+\rangle$.
3. A $Z$ magnet again. Now $p(+) = |\langle0|+\rangle|^2 = \frac12$ and $p(-) = |\langle1|+\rangle|^2 = \frac12$.

So **one eighth of the original atoms come out "spin down along $z$"**, although every one of them was certified "spin up along $z$" two magnets earlier. Remove the middle magnet and that number drops to zero. The $X$ measurement did not just read off a value; it **erased** the $z$ information. This is rule 2's collapse at work: after magnet 2 the state is $|+\rangle$, and the earlier $|0\rangle$ is gone.

**Relative phase, seen by one magnet and not another.** The states $|+\rangle$ and $|-\rangle$ give identical statistics in a $Z$ magnet ($\frac12$ each), yet an $X$ magnet separates them perfectly. The minus sign, a relative phase, is invisible to one measurement and decisive for another.

The *Stern–Gerlach sequencer* at the end of this chapter lets you chain up to three magnets at any angles and count the atoms.

## The linear algebra behind the rules

The rules quietly use several facts about operators. Most were proved in the opening chapters; here they are in one place, with the remaining proofs.

**Fact 1: trace of an outer product.** $\mathrm{tr}\,|\psi\rangle\langle\phi| = \langle\phi|\psi\rangle$. *Proof:* in any orthonormal basis, $\mathrm{tr}A = \sum_i\langle i|A|i\rangle = \sum_i\langle i|\psi\rangle\langle\phi|i\rangle = \langle\phi|\big(\sum_i|i\rangle\langle i|\big)|\psi\rangle = \langle\phi|\psi\rangle$, using completeness in the last step.

**Fact 2: completeness.** For any orthonormal basis, $\sum_i|i\rangle\langle i| = \mathbb 1$. *Proof:* both sides give the same answer on every basis vector, and an operator is fixed by what it does to a basis.

**Fact 3: the spectral theorem.** An operator $N$ can be written as $\sum_i\lambda_i|\psi_i\rangle\langle\psi_i|$ with $\{|\psi_i\rangle\}$ orthonormal exactly when it is **normal**, $NN^\dagger = N^\dagger N$. *Proof sketch:* every operator on a complex space has at least one eigenvector $|\psi_1\rangle$ (the characteristic equation always has a complex root). Normality implies $N^\dagger|\psi_1\rangle = \lambda_1^*|\psi_1\rangle$, and from this one shows that $N$ maps vectors orthogonal to $|\psi_1\rangle$ to vectors orthogonal to $|\psi_1\rangle$. So we can repeat the argument in the smaller space orthogonal to $|\psi_1\rangle$, and so on until the space is used up. (The converse, that such a sum is normal, is a short check.)

From it follow the four families used everywhere, each characterised by its eigenvalues:

| Family | Definition | Eigenvalues |
|---|---|---|
| Hermitian (observables) | $H = H^\dagger$ | real |
| Positive | $\langle\psi\lvert A\rvert\psi\rangle\ge0$ for all $\psi$ | real and $\ge0$ |
| Projector | $P = P^\dagger = P^2$ | 0 or 1 |
| Unitary | $U^\dagger U = \mathbb 1$ | phases $e^{i\theta}$ |

And every unitary is an exponential of a Hermitian operator: if $U = \sum_k e^{i\theta_k}|v_k\rangle\langle v_k|$, then $U = e^{iH}$ with $H = \sum_k\theta_k|v_k\rangle\langle v_k|$.

**Fact 4: unitaries are changes of basis.** A unitary maps any orthonormal basis $\{|\psi_i\rangle\}$ to another one, and for any two orthonormal bases there is exactly one unitary taking one to the other:

$$
U = \sum_i|\phi_i\rangle\langle\psi_i|\qquad\text{sends } |\psi_j\rangle \text{ to } |\phi_j\rangle .
$$

(Check: $U|\psi_j\rangle = \sum_i|\phi_i\rangle\langle\psi_i|\psi_j\rangle = |\phi_j\rangle$.) In particular, to **prepare** any qubit state $|\phi\rangle$ starting from $|0\rangle$, use $V = |\phi\rangle\langle0| + |\phi^\perp\rangle\langle1|$, where $|\phi^\perp\rangle$ is the unit vector orthogonal to $|\phi\rangle$.

**Fact 5: square roots are not unique.** Every positive operator $M$ can be written $M = F^\dagger F$. One choice is $F = \sqrt M$ (take square roots of the eigenvalues). But $WF$ works equally well for any unitary $W$, since $(WF)^\dagger(WF) = F^\dagger W^\dagger WF = F^\dagger F$. This freedom reappears in the next chapters as the non-uniqueness of the ways to carry out a measurement.

## Infinite dimensions: a particle on a line

For a particle moving along a line, the Hilbert space is the space of wavefunctions $\psi(x)$ with $\int|\psi|^2dx = 1$ (see the Hilbert-space chapter). The rules carry over with sums replaced by integrals.

**Position kets.** Imagine a ket $|x\rangle$ for "the particle is exactly at $x$". The wavefunction is the coordinate of $|\psi\rangle$ along it, $\psi(x) = \langle x|\psi\rangle$, and completeness becomes an integral:

$$
\int|x\rangle\langle x|\,dx = \mathbb 1,\qquad \langle x|x'\rangle = \delta(x - x') .
$$

Here $\delta(x - x')$, the **Dirac delta**, is an infinitely tall, infinitely thin spike at $x = x'$ with total area 1. It plays the role the Kronecker delta $\delta_{jk}$ played for discrete bases. The kets $|x\rangle$ are not unit vectors (their "length" is infinite); they are idealisations, like perfectly sharp points.

**The momentum operator.** Let $D$ be "take the derivative", $D\psi = \frac{d\psi}{dx}$. Is it Hermitian? Integrate by parts:

$$
\langle g|Df\rangle = \int g^*\,\frac{df}{dx}\,dx = \Big[g^*f\Big]_{\text{ends}} - \int\frac{dg^*}{dx}\,f\,dx = -\langle Dg|f\rangle,
$$

assuming the boundary term vanishes (true for wavefunctions that die off at infinity, or vanish at the walls of a box). So $D^\dagger = -D$: $D$ is **anti**-Hermitian. Multiplying by $-i$ fixes this: a number comes out of a dagger conjugated, so $(-iD)^\dagger = (-i)^*D^\dagger = (i)(-D) = -iD$. So $K = -iD$ is Hermitian, and the **momentum operator** is

$$
\hat p = \hbar K = -i\hbar\frac{d}{dx} .
$$

Its eigenfunctions are waves: $-i\hbar\frac{d}{dx}e^{ikx} = \hbar k\,e^{ikx}$, momentum $\hbar k$. Like $|x\rangle$, these waves are not normalisable; real particles are wave packets made by adding many of them.

**A particle in a box** from $0$ to $L$ is a convenient example: the functions $\sqrt{2/L}\,\sin(n\pi x/L)$, $n = 1,2,\dots$ form an orthonormal basis and are the stationary states. The chapters of Part II do this in detail.

## Worked problems

**1. The Pauli matrices.** $X$, $Y$, $Z$ each have eigenvalues $\pm1$, with eigenvectors $|\pm\rangle$, $|{\pm i}\rangle$ and $|0\rangle,|1\rangle$ respectively. Multiplying out gives the single formula

$$
\sigma_j\sigma_k = \delta_{jk}\mathbb 1 + i\,\epsilon_{jkl}\,\sigma_l,
$$

where $\epsilon_{jkl}$ is $+1$ for $(j,k,l) = (x,y,z)$ and its cyclic shifts, $-1$ for the reversed orders, and 0 if two labels repeat. It contains both the anticommutator $\sigma_j\sigma_k + \sigma_k\sigma_j = 2\delta_{jk}\mathbb 1$ and the commutator $[\sigma_x,\sigma_y] = 2i\sigma_z$.

**2. Exponentials of spin operators.** For a unit vector $\hat n$, the operator $\hat n\cdot\vec\sigma$ squares to $\mathbb 1$ (the cross terms cancel by anticommutation), so

$$
e^{i\gamma\,\hat n\cdot\vec\sigma} = \cos\gamma\,\mathbb 1 + i\sin\gamma\,\hat n\cdot\vec\sigma .
$$

This rotates the Bloch sphere by the angle $2\gamma$ about $\hat n$ (the factor 2 is the "half-angle" of the Bloch sphere).

**3. Two operators that commute although their pieces do not.** Compute $[Z\otimes Z,\ X\otimes X]$.

Use $(A\otimes B)(C\otimes D) = AC\otimes BD$, and from the Pauli products $ZX = iY$ and $XZ = -iY$:

$$
(Z\otimes Z)(X\otimes X) = ZX\otimes ZX = (iY)\otimes(iY) = -\,Y\otimes Y,
$$

$$
(X\otimes X)(Z\otimes Z) = XZ\otimes XZ = (-iY)\otimes(-iY) = -\,Y\otimes Y .
$$

They are equal, so the commutator is **zero**, even though $Z$ and $X$ themselves anticommute. The two minus signs cancel. Their common eigenvectors are the four Bell states (for example $|\Phi^+\rangle$ has $Z\otimes Z = +1$ and $X\otimes X = +1$). This trick powers the Peres–Mermin square in the contextuality chapter.

**4. A tilted magnet.** Atoms leave a $Z$ magnet in the $+$ beam and enter a magnet tilted by $60^\circ$. What fraction come out $+$, and what fraction of the oven's atoms is that? By the key formula, $p(+) = \cos^230^\circ = \frac34$. Half the oven's atoms reached the second magnet, so $\frac12\cdot\frac34 = \frac38$ of them end in its $+$ beam.

<div class="takeaways">
<h6>Key takeaways</h6>

1. States are unit vectors (up to a global phase); measurements are projectors adding up to the identity; evolution is unitary; composite systems use the tensor product.
2. Born rule: $p(i)=\langle\psi|P_i|\psi\rangle=\mathrm{tr}(P_i|\psi\rangle\langle\psi|)$; afterwards the state is $P_i|\psi\rangle/\sqrt{p(i)}$.
3. Observables $A=\sum_ia_iP_i$ package a measurement with labels; $\langle A\rangle=\langle\psi|A|\psi\rangle$. The same projector can sit in several measurements.
4. Schrödinger: $i\hbar\,\frac{d}{dt}|\psi\rangle=H|\psi\rangle$, solved by $U(t)=e^{-iHt/\hbar}$; energy eigenstates only gain a phase.
5. Stern–Gerlach: a magnet tilted by θ passes a spin-up atom as + with probability cos²(θ/2); measuring along another axis erases earlier information.
6. Two kinds of change (smooth unitary vs sudden collapse) with an undefined switch between them: the seed of the measurement problem.

</div>
