---
title: "Distinguishability and No-Cloning"
key: "Distinguishability and No-Cloning"
part: "information"
order: 4
summary: "Why non-orthogonal states cannot be told apart, the no-cloning theorem with proof and its limits, optimal (Helstrom) discrimination, and the trace distance and fidelity."
plain: "If someone hands you a qubit that is either in state A or state B, you can identify it reliably only if A and B are perfectly opposite. Otherwise every test sometimes fails. A related rule: there is no machine that copies an unknown quantum state. Both facts are the basis of quantum cryptography, because an eavesdropper can't copy what flies past and can't read it without leaving traces."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), Box 12.1, §2.2.4 and ch. 9", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 5", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["cloning_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=distinguishability-and-no-cloning"
---
## Telling states apart

**Easy case.** $|0\rangle$ or $|1\rangle$? Measure $Z$: you are always right.

**Hard case.** $|0\rangle$ or $|+\rangle$? Measure $X$. Outcome $-1$ proves it was $|0\rangle$ (because $|+\rangle$ never gives $-1$), but outcome $+1$ is possible for both, so sometimes you can't decide.

**Theorem.** Two states can be told apart with certainty, by some measurement, **if and only if they are orthogonal**.

*Proof.* Suppose a measurement with outcomes "$\chi$" and "$\chi^\perp$" gives "$\chi$" for sure on $|\psi\rangle$ and "$\chi^\perp$" for sure on $|\phi\rangle$. Certainty means $|\langle\chi|\psi\rangle| = 1$, so $|\psi\rangle = e^{i\theta}|\chi\rangle$; likewise $|\phi\rangle = e^{i\theta'}|\chi^\perp\rangle$. Then $\langle\phi|\psi\rangle = e^{i(\theta-\theta')}\langle\chi^\perp|\chi\rangle = 0$. ∎ (The same argument works for generalised measurements, [*Generalised Measurements*](/foundations/generalised-measurements/).)

## No-cloning

**Theorem (Wootters–Zurek and Dieks, 1982).** No machine can copy two different, non-orthogonal states. That is, there is no unitary $U$ and blank state $|a\rangle$ with $U|\psi\rangle|a\rangle = |\psi\rangle|\psi\rangle$ for two such states.

*Proof.* Suppose $U|\psi\rangle|a\rangle = |\psi\rangle|\psi\rangle$ and $U|\phi\rangle|a\rangle = |\phi\rangle|\phi\rangle$. Take the inner product of the two left sides and of the two right sides. Unitaries preserve inner products, so the left gives $\langle\phi|\psi\rangle\langle a|a\rangle = \langle\phi|\psi\rangle$. The right gives $\langle\phi|\psi\rangle^2$. So

$$
\langle\phi|\psi\rangle = \langle\phi|\psi\rangle^2,
$$

whose only solutions are $0$ (orthogonal) and $1$ (identical). ∎

**Adding a helper doesn't help.** With an environment, $U|\psi\rangle|a\rangle|e\rangle = |\psi\rangle|\psi\rangle|e_\psi\rangle$, the same argument gives $\langle\phi|\psi\rangle = \langle\phi|\psi\rangle^2\langle e_\phi|e_\psi\rangle$, and since $|\langle e_\phi|e_\psi\rangle|\le1$ the conclusion stands.

**Linearity alone kills a universal copier.** A machine copying $|0\rangle\to|00\rangle$ and $|1\rangle\to|11\rangle$ must, by linearity, send $|+\rangle = \frac1{\sqrt2}(|0\rangle + |1\rangle)$ to $\frac1{\sqrt2}(|00\rangle + |11\rangle)$, which is entangled and not the copy $|{+}{+}\rangle$.

**Orthogonal states can be copied.** For the pair $\{|\psi\rangle, |\psi^\perp\rangle\}$: rotate them to $|0\rangle, |1\rangle$ with $U = |0\rangle\langle\psi| + |1\rangle\langle\psi^\perp|$, copy with a CNOT onto a blank $|0\rangle$ (XOR into zero is a classical copy), and rotate both back with $U^\dagger$. So **classical information is exactly the information that can be copied**.

**Approximate cloning** is allowed: the best universal one-to-two qubit cloner (Bužek and Hillery) makes two copies each with fidelity $\frac56$. And no-cloning protects relativity: if Bob could clone his half of a Bell pair many times, he could detect which basis Alice measured in and receive a faster-than-light signal.

## The best possible guess: Helstrom's bound

Suppose the state is $\rho_0$ or $\rho_1$, each with probability $\frac12$, and you must guess. The smallest possible error probability, over every measurement, is the **Helstrom bound**:

$$
p_{\rm err} = \frac12\Big(1 - \frac12\|\rho_0 - \rho_1\|_1\Big),\qquad \text{for pure states: } p_{\rm err} = \frac12\Big(1 - \sqrt{1 - |\langle\psi|\phi\rangle|^2}\Big) .
$$

Here $\|M\|_1$ is the **trace norm**, the sum of the absolute values of the eigenvalues of $M$. The best measurement projects onto the eigenvectors of $\rho_0 - \rho_1$ with positive eigenvalues (guess 0) and negative ones (guess 1).

*Example.* $|0\rangle$ versus $|+\rangle$: the overlap is $\frac1{\sqrt2}$, so $p_{\rm err} = \frac12(1 - \frac1{\sqrt2})\approx0.146$. The optimal measurement axis lies halfway between $z$ and $x$ on the Bloch sphere: the same angle as in the CHSH game, which is no coincidence.

The alternative is **unambiguous discrimination**: never be wrong, but sometimes answer "don't know" ([*Generalised Measurements*](/foundations/generalised-measurements/) and the [*Unambiguous discrimination*](/foundations/generalised-measurements/#lab-usd_lab) lab).

## How far apart are two states?

**Trace distance:**

$$
D(\rho,\sigma) = \tfrac12\|\rho - \sigma\|_1 = \tfrac12\sum_i|\lambda_i(\rho - \sigma)| .
$$

It has three good properties:
- it is the **largest difference in probability** any measurement outcome can show between the two states;
- for qubits it is **half the straight-line distance** between their Bloch vectors;
- it **never increases** under any physical process (it is "contractive"): processing can't make states easier to tell apart.

**Fidelity:**

$$
F(\rho,\sigma) = \Big(\mathrm{tr}\sqrt{\sqrt\rho\,\sigma\sqrt\rho}\Big)^2,
$$

which reduces to $|\langle\psi|\phi\rangle|^2$ for two pure states and to $\langle\psi|\sigma|\psi\rangle$ when one is pure. Uhlmann's theorem: it is the largest overlap between purifications of the two states.

The two measures bound each other:

$$
1 - \sqrt F\ \le\ D\ \le\ \sqrt{1 - F} .
$$

*Check with pure orthogonal states:* $F = 0$ gives $1\le D\le1$, so $D = 1$: perfectly distinguishable. ✓

<div class="takeaways">
<h6>Key takeaways</h6>

1. Perfect discrimination is possible iff the states are orthogonal.
2. No-cloning: $\langle\phi|\psi\rangle=\langle\phi|\psi\rangle^2$ forces orthogonal or identical states.
3. Orthogonal states (classical information) can be copied: rotate, CNOT, rotate back.
4. Helstrom: $p_{\rm err}=\frac12(1-\frac12\|\rho_0-\rho_1\|_1)$; 0.146 for $|0\rangle$ vs $|+\rangle$.
5. Trace distance never grows under channels; $1-\sqrt F\le D\le\sqrt{1-F}$.

</div>
