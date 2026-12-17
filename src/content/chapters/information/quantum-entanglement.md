---
title: "Quantum Entanglement"
key: "Quantum Entanglement"
part: "information"
order: 3
summary: "Product and entangled states, the statistics they produce, the Schmidt decomposition with proof, purification, separability of mixed states and the PPT test, Werner states, and how to measure entanglement."
plain: "Two particles are entangled when the pair has a definite state but neither particle on its own does. Measuring one then tells you about the other, in a way stronger than any shared list of answers could. For pure states there is a simple test: write the state in its most compact form and see whether more than one term is needed. For mixtures, deciding entanglement turns out to be genuinely hard."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.5 and §12.5", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 8", "R. Horodecki, P. Horodecki, M. Horodecki and K. Horodecki, 'Quantum entanglement', Rev. Mod. Phys. 81, 865 (2009)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["entanglement_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-entanglement"
---
## Product and entangled states

Two qubits live in the four-dimensional space spanned by $|00\rangle, |01\rangle, |10\rangle, |11\rangle$ (the **tensor product**, see [*Tensor Products*](/foundations/tensor-products/)). A pure state is a **product** if it can be written as one state for each qubit,

$$
|\psi\rangle = |a\rangle\otimes|b\rangle,
$$

and **entangled** if it cannot.

**Proof that $|\Phi^+\rangle = \frac1{\sqrt2}(|00\rangle + |11\rangle)$ is entangled.** Suppose $|\Phi^+\rangle = (a|0\rangle + b|1\rangle)(c|0\rangle + d|1\rangle) = ac|00\rangle + ad|01\rangle + bc|10\rangle + bd|11\rangle$. Matching coefficients: $ac = bd = \frac1{\sqrt2}$ but $ad = bc = 0$. From $ad = 0$, either $a = 0$ (contradicting $ac\neq0$) or $d = 0$ (contradicting $bd\neq0$). Impossible. ∎

**A quick test.** $\alpha|00\rangle + \beta|01\rangle + \gamma|10\rangle + \delta|11\rangle$ is a product **if and only if** $\alpha\delta - \beta\gamma = 0$ (the determinant of the $2\times2$ coefficient matrix vanishes). For $|\Phi^+\rangle$: $\frac1{\sqrt2}\cdot\frac1{\sqrt2} - 0 = \frac12\neq0$: entangled.

## What entanglement looks like in the data

**Product states give independent results**: $p(a, b) = p_A(a)\,p_B(b)$. For $|0\rangle|+\rangle$, Alice's result tells Bob nothing.

**Bell states give perfect correlations in more than one basis.** For $|\Phi^+\rangle$, measuring $Z$ on both gives $(+,+)$ or $(-,-)$, each with probability $\frac12$: random but always equal. And because $|\Phi^+\rangle$ can also be written as $\frac1{\sqrt2}(|{+}{+}\rangle + |{-}{-}\rangle)$, measuring $X$ on both is **also** perfectly correlated. No shared list of pre-agreed answers can reproduce correlations like this in every basis (that is Bell's theorem, [*EPR and Bell's Theorem*](/foundations/epr-and-bell-s-theorem/)).

The four **Bell states**

$$
|\Phi^\pm\rangle = \tfrac1{\sqrt2}(|00\rangle\pm|11\rangle),\qquad |\Psi^\pm\rangle = \tfrac1{\sqrt2}(|01\rangle\pm|10\rangle)
$$

form an orthonormal basis of maximally entangled states.

**Measuring one half.** Measuring "is Alice's qubit 0?" (the projector $|0\rangle\langle0|\otimes\mathbb 1$) on a state $|\phi\rangle$ succeeds with probability $p = \langle\phi|(|0\rangle\langle0|\otimes\mathbb 1)|\phi\rangle$ and leaves $(|0\rangle\langle0|\otimes\mathbb 1)|\phi\rangle/\sqrt p$. On $|\Phi^+\rangle$ that is $|00\rangle$ with probability $\frac12$: Bob's qubit is instantly fixed too, though he can't tell until Alice phones.

## The Schmidt decomposition

**Theorem.** Every pure two-party state can be written as

$$
|\psi\rangle_{AB} = \sum_i\lambda_i\,|\chi_i\rangle|\phi_i\rangle,
$$

with orthonormal states $|\chi_i\rangle$ for $A$, orthonormal states $|\phi_i\rangle$ for $B$, and non-negative numbers $\lambda_i$ with $\sum\lambda_i^2 = 1$ (the **Schmidt coefficients**).

The number of non-zero $\lambda_i$ is the **Schmidt rank**. A state is **entangled exactly when its Schmidt rank is more than 1**. And the $\lambda_i^2$ are the eigenvalues of both reduced density matrices $\rho_A$ and $\rho_B$ ([*Density Matrices and the Bloch Ball*](/foundations/density-matrices-and-the-bloch-ball/)), so **the two halves always have the same spectrum**.

*Proof for two qubits.* Diagonalise Alice's reduced state, $\rho_A = p|\chi\rangle\langle\chi| + (1 - p)|\chi^\perp\rangle\langle\chi^\perp|$. Expand $|\psi\rangle$ in the basis $|\chi\rangle|0\rangle, |\chi\rangle|1\rangle, |\chi^\perp\rangle|0\rangle, |\chi^\perp\rangle|1\rangle$ and group the terms by Alice's part:

$$
|\psi\rangle = \sqrt p\,|\chi\rangle|\phi\rangle + \sqrt{1 - p}\,|\chi^\perp\rangle|\tilde\phi\rangle,
$$

with normalised $|\phi\rangle, |\tilde\phi\rangle$. Their overlap $\langle\phi|\tilde\phi\rangle$ is proportional to the off-diagonal element $\langle\chi^\perp|\rho_A|\chi\rangle$, which is zero because $\rho_A$ is diagonal in this basis. So $|\phi\rangle\perp|\tilde\phi\rangle$, and we have the Schmidt form. ∎ (In general the theorem is the **singular value decomposition** of the coefficient matrix $c_{jk}$ in $|\psi\rangle = \sum c_{jk}|j\rangle|k\rangle$.)

**Uniqueness.** The decomposition is unique when the non-zero $\lambda_i$ are all different. For a maximally entangled state it is wildly non-unique: $|\Phi^+\rangle = \frac1{\sqrt2}(|\psi\rangle|\psi\rangle + |\psi^\perp\rangle|\psi^\perp\rangle)$ for **every** real state $|\psi\rangle = \cos\theta|0\rangle + \sin\theta|1\rangle$.

**Spot the Schmidt form.**
- $\frac1{\sqrt3}|00\rangle + \sqrt{\frac23}|11\rangle$: yes.
- $\frac1{\sqrt3}|00\rangle - \sqrt{\frac23}|11\rangle$: not as written (a negative coefficient), but yes after absorbing the sign into Bob's state: $\sqrt{\frac23}|1\rangle(-|1\rangle)$.
- $\frac1{\sqrt2}(|0\rangle|+\rangle + |1\rangle|-\rangle)$: yes.
- $\frac1{\sqrt2}(|0\rangle|0\rangle + |1\rangle|-\rangle)$: no, $|0\rangle$ and $|-\rangle$ aren't orthogonal.
- $\frac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle) = |{+}{+}\rangle$: a product, Schmidt rank 1.

**Many parties** have no Schmidt decomposition in general, but any split into two groups (say qubits $12\,|\,345$) can be treated as two parties. A state can be a product across one cut and entangled across another.

## Purification

**Every mixed state is half of a pure state.** If $\rho_1 = \sum_ip_i|i\rangle\langle i|$, then

$$
|\Psi\rangle_{12} = \sum_i\sqrt{p_i}\,|i\rangle_1|e_i\rangle_2
$$

(for any orthonormal states $|e_i\rangle$ of a second system) satisfies $\mathrm{tr}_2|\Psi\rangle\langle\Psi| = \rho_1$: tracing out system 2 gives back $\rho_1$. Purifications aren't unique, but any two are related by a unitary on the purifying system alone.

**Why it matters.** Mixedness can always be viewed as entanglement with something we don't hold: the "church of the larger Hilbert space". It is the starting point for channels ([*Quantum Channels and Open Systems*](/information/quantum-channels-and-open-systems/)) and for security proofs, where the eavesdropper holds the purification.

*Example.* $\rho = \frac12\begin{pmatrix}1 & 2p-1\\ 2p-1 & 1\end{pmatrix} = p|+\rangle\langle+| + (1-p)|-\rangle\langle-|$ is purified by $\sqrt p\,|+\rangle|0\rangle + \sqrt{1-p}\,|-\rangle|1\rangle$, and equally by $\sqrt p\,|+\rangle|+\rangle + \sqrt{1-p}\,|-\rangle|-\rangle$.

## Entanglement in mixed states

**Definition.** A mixed state is **separable** if it is a mixture of product states,

$$
\rho_{AB} = \sum_kp_k\,\rho_A^k\otimes\rho_B^k,\qquad p_k\ge0,\ \sum_kp_k = 1,
$$

and **entangled** otherwise. Examples of separable states: $|00\rangle\langle00|$, $\frac12(|00\rangle\langle00| + |11\rangle\langle11|)$ (classically correlated), $\mathbb 1/4$.

**Why it's hard.** You have to search over every way of writing $\rho$ as a mixture. The state $\frac12|\Phi^+\rangle\langle\Phi^+| + \frac12|\Phi^-\rangle\langle\Phi^-|$ looks entangled, but it equals $\frac12(|00\rangle\langle00| + |11\rangle\langle11|)$, which isn't. In general deciding separability is NP-hard (Gurvits).

**The PPT test (Peres–Horodecki).** Take the **partial transpose** $\rho^{T_B}$: transpose only Bob's indices. If $\rho$ is separable, $\rho^{T_B}$ is still a valid state, so it has **no negative eigenvalues**. A negative eigenvalue therefore proves entanglement. For two qubits (and qubit–qutrit) the converse also holds: PPT ⇔ separable.

**The Werner (isotropic) state.** Mix a Bell state with white noise:

$$
\rho_p = p\,|\Phi^+\rangle\langle\Phi^+| + (1-p)\,\frac{\mathbb 1}{4} .
$$

Its partial transpose has smallest eigenvalue $\frac{1 - 3p}{4}$, negative exactly when $p > \frac13$. So $\rho_p$ is **entangled iff $p > \frac13$**. (It violates the CHSH inequality only for $p > 1/\sqrt2$: entanglement and nonlocality are not the same thing.) In larger systems some entangled states pass the PPT test; they are **bound entangled**, and no pure entanglement can be distilled from them.

**Entanglement witnesses.** $\rho$ is entangled iff some Hermitian operator $W$ has $\mathrm{tr}(W\sigma)\ge0$ for every separable $\sigma$ but $\mathrm{tr}(W\rho) < 0$. Example: $W = \frac12\mathbb 1 - |\Phi^+\rangle\langle\Phi^+|$ flags any state whose fidelity with $|\Phi^+\rangle$ exceeds $\frac12$. Witnesses are how experiments certify entanglement with a few measurements.

## Measuring entanglement

**Pure states.** The one good measure is the **entanglement entropy**, the von Neumann entropy of either half ([*Quantum Information Theory*](/information/quantum-information-theory/)):

$$
E(|\psi\rangle) = S(\rho_A) = -\sum_i\lambda_i^2\log_2\lambda_i^2 .
$$

Operationally, from many copies of $|\psi\rangle$ one can extract $E$ Bell pairs per copy using local operations and classical communication (**LOCC**), and it takes $E$ Bell pairs per copy to make them. Units: **ebits**. $|\Phi^+\rangle$ has $E = 1$ ebit; $\sqrt{\frac23}|00\rangle + \sqrt{\frac13}|11\rangle$ has $E = h(\frac13)\approx0.918$, where $h$ is the binary entropy. Under LOCC entanglement can't increase on average, and **Nielsen's majorisation theorem** decides exactly which pure-state conversions are possible.

**Mixed two-qubit states.** Wootters' **concurrence** gives a closed formula:

$$
C(\rho) = \max(0,\ \mu_1 - \mu_2 - \mu_3 - \mu_4),
$$

where $\mu_1\ge\mu_2\ge\mu_3\ge\mu_4$ are the square roots of the eigenvalues of $\rho\,(Y\otimes Y)\,\rho^*\,(Y\otimes Y)$. From $C$ one gets the entanglement of formation. For the Werner state, $C = \max(0, \frac{3p - 1}{2})$: zero up to $p = \frac13$, then rising to 1. The **logarithmic negativity** $\log_2\|\rho^{T_B}\|_1$ is another computable measure.

The [*Measuring entanglement*](/information/quantum-entanglement/#lab-entanglement_lab) lab computes all of these.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Two qubits are in a product state iff $\alpha\delta-\beta\gamma=0$; Bell states are maximally entangled.
2. Schmidt: $|\psi\rangle=\sum\lambda_i|\chi_i\rangle|\phi_i\rangle$; $\rho_A,\rho_B$ share their spectrum; rank > 1 ⇔ entangled.
3. Every mixed state has a purification, unique up to a unitary on the purifier.
4. Separable = mixture of products; PPT is necessary, and sufficient for 2×2 and 2×3.
5. The Werner state is entangled iff $p>1/3$; pure-state entanglement is $S(\rho_A)$ ebits.

</div>
