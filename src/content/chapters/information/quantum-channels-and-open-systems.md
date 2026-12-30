---
title: "Quantum Channels and Open Systems"
key: "Quantum Channels and Open Systems"
part: "information"
order: 12
summary: "What a quantum channel is, the Stinespring, Kraus and Choi descriptions, the standard noise channels on the Bloch ball, T1 and T2, the Lindblad equation, and a worked example."
plain: "No real qubit is perfectly isolated. The environment leaks in, and the qubit's state drifts and blurs. Every such process, however complicated, can be described as the qubit briefly interacting with an invisible helper that is then thrown away. On the Bloch sphere this looks simple: noise shrinks and shifts the ball of states toward its centre or toward one pole."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 8", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 4", "H.-P. Breuer and F. Petruccione, *The Theory of Open Quantum Systems* (Oxford, 2002)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["decoherence_lab", "zeno_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-channels-and-open-systems"
---
## What counts as a physical process

A **quantum channel** $\mathcal E$ maps density matrices to density matrices ([*Density Matrices and the Bloch Ball*](/foundations/density-matrices-and-the-bloch-ball/)). It must be

- **linear** (mixtures go to mixtures);
- **trace preserving**: $\mathrm{tr}\,\mathcal E(\rho) = \mathrm{tr}\,\rho$, so probabilities still add up to 1;
- **completely positive**: $(\mathcal E\otimes\mathrm{id}_k)(\sigma)\ge0$ for every valid state $\sigma$ of the system together with **any** untouched extra system of any size $k$.

**Why "completely".** It isn't enough to send states to states: the map must also behave when the system is entangled with something else. The **transpose** $\rho\mapsto\rho^T$ sends every single-qubit state to a valid state, but applied to one half of $|\Phi^+\rangle$ it produces a matrix with a negative eigenvalue (that is the PPT test, [*Quantum Entanglement*](/information/quantum-entanglement/)). So transposition is not physical.

## Three equivalent descriptions

**1. Stinespring: a hidden helper.** Every channel is "couple to an environment, interact, then ignore the environment":

$$
\mathcal E(\rho) = \mathrm{tr}_E\big[U(\rho\otimes|e\rangle\langle e|)U^\dagger\big] .
$$

**2. Kraus: a sum of sandwiches.** Every channel can be written as

$$
\mathcal E(\rho) = \sum_kE_k\rho E_k^\dagger,\qquad \sum_kE_k^\dagger E_k = \mathbb 1 .
$$

The two are connected by $E_k = \langle e_k|U|e\rangle$ (sandwich the big unitary between the environment's start state and its final basis states). The completeness condition follows: $\sum_kE_k^\dagger E_k = \langle e|U^\dagger U|e\rangle = \mathbb 1$. Different Kraus sets describe the same channel exactly when they are mixed by a unitary matrix, $F_j = \sum_ku_{jk}E_k$.

**3. Choi: a test matrix.** Apply $\mathcal E$ to half of the unnormalised entangled state $|\Omega\rangle = \sum_i|ii\rangle$:

$$
J = (\mathcal E\otimes\mathrm{id})(|\Omega\rangle\langle\Omega|) .
$$

$\mathcal E$ is completely positive iff $J\ge0$, and trace preserving iff $\mathrm{tr}_1J = \mathbb 1$. The smallest number of Kraus operators needed is the rank of $J$, at most $d^2$ for a $d$-level system.

## Qubit noise on the Bloch ball

For a qubit, every channel acts on the Bloch vector $\vec n$ as $\vec n\mapsto M\vec n + \vec c$: squash, rotate and shift the ball.

- **Bit flip**, Kraus operators $\{\sqrt{1-p}\,\mathbb 1,\ \sqrt p\,X\}$: with probability $p$ apply $X$. Shrinks $y$ and $z$ by $1 - 2p$, leaves $x$.
- **Phase flip (dephasing)**, $\{\sqrt{1-p}\,\mathbb 1,\ \sqrt p\,Z\}$: shrinks $x$ and $y$ by $1 - 2p$. At $p = \frac12$ the ball collapses onto the $z$ axis: superpositions become plain mixtures.
- **Depolarising**, $\rho\mapsto(1-p)\rho + p\,\mathbb 1/2$: shrinks the whole ball evenly by $1 - p$.
- **Amplitude damping** (an excited atom decaying, energy leaking out):

$$
E_0 = \begin{pmatrix}1 & 0\\ 0 & \sqrt{1-\gamma}\end{pmatrix},\qquad E_1 = \begin{pmatrix}0 & \sqrt\gamma\\ 0 & 0\end{pmatrix}.
$$

$E_1$ is "the excitation jumped down", $E_0$ "it didn't, but we're now less sure it was there". On the Bloch vector:

$$
(x, y, z)\mapsto\big(\sqrt{1-\gamma}\,x,\ \sqrt{1-\gamma}\,y,\ \gamma + (1-\gamma)z\big) .
$$

The ball shrinks **and slides up** towards the ground state $|0\rangle$ at the north pole, which is left fixed. Unlike the others it is not "unital": it doesn't keep the maximally mixed state where it is.

## T1, T2 and the Lindblad equation

For noise acting continuously in time with no memory, the density matrix obeys the **Lindblad** (GKSL) master equation:

$$
\frac{d\rho}{dt} = -\frac i\hbar[H,\rho] + \sum_k\gamma_k\Big(L_k\rho L_k^\dagger - \tfrac12\{L_k^\dagger L_k,\rho\}\Big) .
$$

The first term is ordinary Schrödinger evolution; each **jump operator** $L_k$ with rate $\gamma_k$ describes one kind of noise; $\{A, B\} = AB + BA$. It is the most general equation that always produces valid channels.

For a qubit with decay $L_1 = \sigma_-$ (rate $\Gamma_1$) and dephasing $L_2 = Z$ (rate $\Gamma_\phi/2$), the solution is

$$
\rho_{11}(t) = \rho_{11}(0)\,e^{-t/T_1},\qquad \rho_{01}(t) = \rho_{01}(0)\,e^{-i\omega t}e^{-t/T_2},\qquad \frac1{T_2} = \frac1{2T_1} + \frac1{T_\phi} .
$$

- $T_1$: **energy relaxation**, how long the excited population survives.
- $T_2$: **coherence time**, how long superpositions survive. Since decay also destroys coherence, always $T_2\le2T_1$.

**Typical values:** superconducting transmons $T_1, T_2\sim100$–$300\ \mu$s; trapped ions $T_2$ from seconds to minutes; NV centres milliseconds at room temperature. The ratio of $T_2$ to the gate time (about $10^3$–$10^5$) sets how many operations fit before error correction must step in. The [*Decoherence*](/foundations/measurement-problem/#lab-decoherence_lab) lab shows interference fading under such noise.

## Worked example: a controlled rotation as noise

A qubit $\rho$ controls a rotation $R_y(\theta)$ on a helper qubit that starts in $|0\rangle$; then the helper is thrown away. With $R_y(\theta)|0\rangle = \cos\frac\theta2|0\rangle + \sin\frac\theta2|1\rangle$, the Kraus operators $E_k = \langle k|_{\rm helper}\,U\,|0\rangle_{\rm helper}$ are

$$
E_0 = |0\rangle\langle0| + \cos\tfrac\theta2\,|1\rangle\langle1|,\qquad E_1 = \sin\tfrac\theta2\,|1\rangle\langle1| .
$$

*Check completeness:* $E_0^\dagger E_0 + E_1^\dagger E_1 = |0\rangle\langle0| + (\cos^2\frac\theta2 + \sin^2\frac\theta2)|1\rangle\langle1| = \mathbb 1$. ✓

**Effect:** populations are unchanged, and coherences $\rho_{01}$ are multiplied by $\cos\frac\theta2$. That is partial dephasing, from nothing ($\theta = 0$) to complete ($\theta = \pi$, when the helper becomes a perfect copy of the bit, a CNOT). The helper has learned something about whether the qubit is $|1\rangle$, and **coherence is lost to exactly that extent**: decoherence is information leaking into the environment.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Channels are completely positive, trace-preserving maps: a unitary on system + environment, then a trace (Stinespring).
2. Kraus form $\sum E_k\rho E_k^\dagger$ with $\sum E_k^\dagger E_k=\mathbb 1$; Choi matrix ≥ 0 ⇔ completely positive.
3. Bit flip, phase flip and depolarising shrink the Bloch ball; amplitude damping also slides it to |0⟩.
4. Lindblad dynamics gives $T_1$ and $T_2$, with $T_2\le2T_1$.
5. Coherence is lost exactly to the extent that information leaks to the environment.

</div>
