---
title: "Qubits and Gates"
key: "Qubits and Gates"
part: "information"
order: 1
summary: "Why information is physical, the qubit as an arrow on the Bloch sphere, Stern–Gerlach magnets as qubit experiments, the standard single-qubit gates, every gate as a rotation, and how a magnetic field performs it."
plain: "A bit is 0 or 1; a qubit can be any arrow pointing somewhere on a sphere. Every operation on a single qubit is just a rotation of that arrow, and in a real device the rotation is produced by a magnetic field or a laser pulse applied for the right amount of time. Reading the qubit out gives 0 or 1 at random, with odds set by where the arrow points."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §1.2–1.3 and §4.2", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 1–2", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["bloch_sphere"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=qubits-and-gates"
---
## Information is physical

Rolf Landauer's slogan: **information is physical**. A bit only exists when something physical stores it: a voltage, a magnetised grain on a disk, a hole in a punched card. So the rules for processing information are the laws of physics.

Bits stored in everyday objects obey classical physics. Bits stored in single atoms, photons or spins obey **quantum** rules, and those rules:

- **allow new tasks**: key distribution whose security is guaranteed by physics, factoring large numbers exponentially faster, teleporting a state;
- **forbid familiar ones**: copying an unknown state (the no-cloning theorem, [*Distinguishability and No-Cloning*](/information/distinguishability-and-no-cloning/)).

Quantum information science, started around 1980 by Benioff, Feynman, Deutsch and Wiesner, studies both sides.

## The qubit

A **qubit** is any two-level quantum system: an electron's spin (up or down), an atom's ground and excited state, a photon's polarisation. Call the two basis states $|0\rangle$ and $|1\rangle$ (the "computational basis"; see [*Vectors and Inner Products*](/foundations/vectors-and-inner-products/) for kets). A general state is a superposition

$$
|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\qquad |\alpha|^2 + |\beta|^2 = 1,
$$

with complex **amplitudes** $\alpha$ and $\beta$. Because an overall phase changes nothing measurable, every state can be written with two angles:

$$
|\psi\rangle = \cos\tfrac\theta2\,|0\rangle + e^{i\varphi}\sin\tfrac\theta2\,|1\rangle .
$$

**The Bloch sphere.** Read $\theta$ (from $0$ to $\pi$) as a latitude measured down from the north pole and $\varphi$ (from $0$ to $2\pi$) as a longitude. Every qubit state is then a point on a sphere: $|0\rangle$ at the north pole, $|1\rangle$ at the south pole, and the equal superpositions $|\pm\rangle = \frac{1}{\sqrt2}(|0\rangle\pm|1\rangle)$ on the equator.

**Reading it out.** Measuring in the computational basis gives $0$ with probability $|\alpha|^2 = \cos^2\frac\theta2$ and $1$ with probability $|\beta|^2$ (the **Born rule**). A qubit holds a continuum of possible states, yet each measurement yields only **one bit**, and (by Holevo's theorem, [*Quantum Information Theory*](/information/quantum-information-theory/)) one qubit cannot carry more than one classical bit of retrievable information.

## Stern–Gerlach magnets are qubit experiments

In 1922 Stern and Gerlach sent silver atoms through a magnet whose field gets stronger towards one pole. A magnetic moment in such a field feels a force

$$
F_z = \gamma L_z\,\frac{\partial B_z}{\partial z},
$$

where $\gamma$ (the gyromagnetic ratio) converts angular momentum into magnetic moment and $L_z$ is the spin along the field. Classically the moments point every which way, so the beam should smear into a line. Instead it split into **two spots**: the spin along $z$ takes only two values. That is a qubit: "up" is $|0\rangle$, "down" is $|1\rangle$.

**Sequences of magnets show the quantum structure** (the [*Stern–Gerlach magnets*](/foundations/formalism/#lab-stern_gerlach_lab) lab lets you chain them):

1. Keep only the atoms that went up in a $z$ magnet. They are all in $|0\rangle$.
2. Send them through an $x$ magnet (turned by 90°): they split **50/50**, because $|0\rangle = \frac{1}{\sqrt2}(|+\rangle + |-\rangle)$.
3. Keep the "+x" atoms and measure $z$ again: **50/50 again**, not "all up". The $x$ measurement erased the earlier $z$ information.

Classically you would expect the second $z$ measurement to confirm the first. Quantum mechanically, measuring along one axis disturbs the value along another. And along any axis, even a diagonal one, the answer is always one of two values, never something in between.

## The standard single-qubit gates

A **gate** is a unitary matrix $U$ (one with $U^\dagger U = \mathbb 1$, so it preserves lengths and probabilities; see [*Eigenvalues and Special Operators*](/foundations/eigenvalues-and-special-operators/)). In the basis $|0\rangle = \binom10$, $|1\rangle = \binom01$:

$$
X = \begin{pmatrix}0&1\\1&0\end{pmatrix},\ \ Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix},\ \ Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix},\ \ H = \tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\ \ S = \begin{pmatrix}1&0\\0&i\end{pmatrix},\ \ T = \begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix}.
$$

What each does:
- $X$ is the quantum **NOT**: $|0\rangle\leftrightarrow|1\rangle$. In bra-ket form, $X = |0\rangle\langle1| + |1\rangle\langle0|$.
- $Z$ is a **phase flip**: it leaves $|0\rangle$ alone and multiplies $|1\rangle$ by $-1$. $Z = |0\rangle\langle0| - |1\rangle\langle1|$.
- $Y = -i|0\rangle\langle1| + i|1\rangle\langle0|$ does both (up to a phase, $Y = iXZ$).
- The **Hadamard** $H$ makes superpositions: $|0\rangle\mapsto|+\rangle$, $|1\rangle\mapsto|-\rangle$. It swaps the $X$ and $Z$ axes: $HXH = Z$.
- $S$ and $T$ add phases $i$ and $e^{i\pi/4}$ to $|1\rangle$; $S = T^2$.

*Check one:* $H|0\rangle = \frac1{\sqrt2}\binom{1\cdot1 + 1\cdot0}{1\cdot1 - 1\cdot0} = \frac1{\sqrt2}\binom11 = |+\rangle$. ✓

## Every single-qubit gate is a rotation

**The key identity.** For any unit vector $\hat n = (n_x, n_y, n_z)$, write $\hat n\cdot\vec\sigma = n_xX + n_yY + n_zZ$. Multiplying it out shows $(\hat n\cdot\vec\sigma)^2 = \mathbb 1$. So the exponential series splits into even and odd powers, just as $e^{i\theta} = \cos\theta + i\sin\theta$:

$$
R_{\hat n}(\alpha)\equiv e^{-i\alpha\,\hat n\cdot\vec\sigma/2} = \cos\tfrac\alpha2\,\mathbb 1 - i\sin\tfrac\alpha2\,\hat n\cdot\vec\sigma .
$$

**Meaning:** $R_{\hat n}(\alpha)$ turns the Bloch arrow by angle $\alpha$ about the axis $\hat n$. For example $R_z(\alpha)$ just adds $\alpha$ to the longitude: $\varphi\mapsto\varphi + \alpha$.

**Every** single-qubit unitary is a rotation times an irrelevant overall phase:

$$
U = e^{i\beta}R_{\hat n}(\alpha) .
$$

Examples (all up to the phase $e^{i\pi/2} = i$): $X = iR_x(\pi)$, $Z = iR_z(\pi)$, and $H = iR_{\hat n}(\pi)$ with $\hat n = (\hat x + \hat z)/\sqrt2$: the Hadamard is a half-turn about the axis halfway between $x$ and $z$, which is why it swaps them.

*Check the Hadamard.* $H = (X + Z)/\sqrt2 = \hat n\cdot\vec\sigma$ with $\hat n = (1, 0, 1)/\sqrt2$. From the formula, $R_{\hat n}(\pi) = \cos\frac\pi2\,\mathbb 1 - i\sin\frac\pi2\,\hat n\cdot\vec\sigma = -iH$, so $H = iR_{\hat n}(\pi)$. ✓

**A curiosity:** $R_{\hat n}(2\pi) = \cos\pi\,\mathbb 1 = -\mathbb 1$. Turning a spin all the way round multiplies its state by $-1$; it takes two full turns to get back exactly. (This sign is invisible for one qubit but has been seen in neutron interferometry.)

**Euler angles.** Any $U$ can also be written as $e^{i\beta}R_z(\gamma)R_y(\delta)R_z(\epsilon)$, three rotations about two fixed axes, which is how hardware usually builds gates.

## Gates from physics: a spin in a magnetic field

A spin with gyromagnetic ratio $\gamma$ in a field $\mathbf B = B\hat n$ has energy (Hamiltonian)

$$
H = -\boldsymbol\mu\cdot\mathbf B = -\frac{\hbar\gamma B}{2}\,\hat n\cdot\vec\sigma .
$$

Left alone for a time $t$, the state evolves by $e^{-iHt/\hbar}$ ([*Quantum States and Schrodinger Equation*](/mechanics/quantum-states-and-schrodinger-equation/)). Substituting:

$$
e^{-iHt/\hbar} = e^{\,i\gamma Bt\,\hat n\cdot\vec\sigma/2} = R_{\hat n}(-\gamma Bt) .
$$

The spin **precesses** about the field (Larmor precession) through an angle $\gamma Bt$. So to perform an $X$ gate (up to phase), point the field along $x$ and leave it on until $|\gamma B|t = \pi$: a **π-pulse**.

This is literally how gates are done in NMR, trapped ions and superconducting qubits: timed pulses of field or light, usually described in a frame rotating with the qubit's own frequency (see [*Time-Dependent Perturbation Theory*](/mechanics/time-dependent-perturbation-theory/) and the [*Rabi oscillations*](/mechanics/time-dependent-perturbation-theory/#lab-rabi_lab) lab).

## Worked problems

**1. A rotation about a slanted axis.** Take $\hat n = (1, 1, -1)/\sqrt3$ and $\alpha = \pi/4$. Plug into the formula:

$$
R = \cos\tfrac\pi8\,\mathbb 1 - \tfrac{i}{\sqrt3}\sin\tfrac\pi8\,(X + Y - Z) = \begin{pmatrix}\cos\frac\pi8 + \frac{i}{\sqrt3}\sin\frac\pi8 & -\frac{(1+i)}{\sqrt3}\sin\frac\pi8\\ \frac{(1-i)}{\sqrt3}\sin\frac\pi8 & \cos\frac\pi8 - \frac{i}{\sqrt3}\sin\frac\pi8\end{pmatrix}.
$$

(Top-right entry: from $X$ comes $1$, from $Y$ comes $-i$; times $-\frac{i}{\sqrt3}\sin\frac\pi8$ gives $-\frac{i(1 - i)}{\sqrt3}\sin\frac\pi8 = -\frac{(1 + i)}{\sqrt3}\sin\frac\pi8$.)

**2. Mapping one basis to another.** Given any state $|\psi\rangle$ and the state $|\psi^\perp\rangle$ orthogonal to it, the matrix

$$
U = |\psi\rangle\langle0| + |\psi^\perp\rangle\langle1|
$$

sends $|0\rangle\mapsto|\psi\rangle$ and $|1\rangle\mapsto|\psi^\perp\rangle$, and it is unitary. In general **unitaries are exactly the maps that take orthonormal bases to orthonormal bases**, because they preserve inner products. This is how any measurement basis or input state is set up in a circuit ([*Quantum Circuits and Universality*](/information/quantum-circuits-and-universality/)).

The [*Bloch sphere*](/foundations/density-matrices-and-the-bloch-ball/#lab-bloch_sphere) lab lets you apply these gates and watch the arrow move.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Information is physical; quantum carriers allow new tasks and forbid copying.
2. A qubit is $\cos\frac\theta2|0\rangle+e^{i\varphi}\sin\frac\theta2|1\rangle$: a point on the Bloch sphere; measurement gives one bit.
3. Every gate is $e^{i\beta}R_{\hat n}(\alpha)$ with $R_{\hat n}(\alpha)=\cos\frac\alpha2\mathbb 1-i\sin\frac\alpha2\,\hat n\cdot\vec\sigma$: a rotation.
4. $X=iR_x(\pi)$, $Z=iR_z(\pi)$, $H=iR_{(x+z)/\sqrt2}(\pi)$; a full turn gives $-\mathbb 1$.
5. A field $B\hat n$ for time $t$ rotates the spin by $\gamma Bt$ about $\hat n$: gates are timed pulses.

</div>
