---
title: "Density Matrices and the Bloch Ball"
key: "Density Matrices and the Bloch Ball"
part: "foundations"
order: 10
summary: "How to describe a system when we are not sure which state it is in: density matrices, which matrices qualify, one matrix with many recipes, the Bloch ball, and the state of one part of a pair."
plain: "Often we do not know exactly which state a system is in: a machine might prepare one state or another depending on a coin toss. The density matrix packages that uncertainty into a single matrix that still gives every measurement probability. Surprisingly, very different recipes can give the same density matrix, and then no experiment can ever tell them apart. For one qubit, all density matrices fill a solid ball: the pure states sit on its surface and the completely random state at its centre."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.4 (density operator) and §2.4.3 (reduced density operator)", "V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), Appendix C (states, entanglement, POVMs)", "Lecture notes, *Quantum Foundations* (course notes used for this site)"]
labs: ["bloch_sphere", "recipe_mixer_lab"]
minutes: 11
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=density-matrices-and-the-bloch-ball"
---
## When we are not sure which state

A machine flips a biased coin. With probability $p$ it prepares $|\psi\rangle$, and with probability $1-p$ it prepares $|\phi\rangle$. It doesn't tell us which. What is the probability of outcome $i$ of a measurement $\{P_i\}$?

By the law of total probability (see Probability Basics), average the two Born-rule answers:

$$
p(i) = p\,\langle\psi|P_i|\psi\rangle + (1-p)\,\langle\phi|P_i|\phi\rangle .
$$

Now use the trace trick, $\langle\psi|P|\psi\rangle = \mathrm{tr}\big(P\,|\psi\rangle\langle\psi|\big)$, and the fact that the trace adds up:

$$
p(i) = \mathrm{tr}\Big(P_i\,\big[p\,|\psi\rangle\langle\psi| + (1-p)\,|\phi\rangle\langle\phi|\big]\Big) = \mathrm{tr}(P_i\,\rho) .
$$

All the information about the preparation that any measurement can ever reveal is in the single matrix

$$
\rho = p\,|\psi\rangle\langle\psi| + (1-p)\,|\phi\rangle\langle\phi| .
$$

This is the **density matrix** (or density operator, or just "the state"). In general, if $|\psi_k\rangle$ is prepared with probability $p_k$,

$$
\rho = \sum_kp_k\,|\psi_k\rangle\langle\psi_k| .
$$

A state known exactly, $\rho = |\psi\rangle\langle\psi|$, is called **pure**; anything else is **mixed**.

**A mixture is not a superposition.** Compare two preparations on a qubit:

$$
\rho_{\rm mix} = \tfrac12|0\rangle\langle0| + \tfrac12|1\rangle\langle1| = \begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix},\qquad \rho_{+} = |+\rangle\langle+| = \begin{pmatrix}\tfrac12&\tfrac12\\ \tfrac12&\tfrac12\end{pmatrix} .
$$

Both give 50/50 in the $0/1$ basis (look at the diagonals). But measure in the $\pm$ basis: $\mathrm{tr}\big(|+\rangle\langle+|\,\rho_+\big) = 1$, while $\mathrm{tr}\big(|+\rangle\langle+|\,\rho_{\rm mix}\big) = \frac12$. The superposition $|+\rangle$ gives "$+$" every time; the coin-toss mixture gives a coin toss. The difference sits in the **off-diagonal entries**, called **coherences**. They record the relative phase that makes interference possible.

## The four rules in density-matrix language

Every rule of the formalism has a density-matrix version. Each follows by applying the pure-state rule to each $|\psi_k\rangle$ and averaging:

- **Probabilities:** $p(i) = \mathrm{tr}(P_i\,\rho)$.
- **After outcome $i$:** $\rho\ \to\ \dfrac{P_i\,\rho\,P_i}{\mathrm{tr}(P_i\rho)}$. (For a pure state, $P_i|\psi\rangle\langle\psi|P_i$ is the projector onto the collapsed vector, times $p(i)$.)
- **Evolution:** $\rho\ \to\ U\rho\,U^\dagger$, because $\sum_kp_k\,U|\psi_k\rangle\langle\psi_k|U^\dagger = U\big(\sum_kp_k|\psi_k\rangle\langle\psi_k|\big)U^\dagger$. (Recall that the bra of $U|\psi\rangle$ is $\langle\psi|U^\dagger$.)
- **Composite systems:** $\rho_{AB}$ is a matrix on $\mathcal H_A\otimes\mathcal H_B$.

**Averages:** $\langle A\rangle = \mathrm{tr}(A\,\rho)$.

## Which matrices are density matrices?

**Theorem.** A matrix $\rho$ is a density matrix (that is, it can be written as a mixture $\sum_kp_k|\psi_k\rangle\langle\psi_k|$) **if and only if**

$$
\rho = \rho^\dagger,\qquad \rho\ge0,\qquad \mathrm{tr}\,\rho = 1 .
$$

In words: Hermitian, positive (no negative eigenvalues), trace one.

*Proof, "only if" direction.* Each $|\psi_k\rangle\langle\psi_k|$ is Hermitian, positive ($\langle\phi|\psi_k\rangle\langle\psi_k|\phi\rangle = |\langle\psi_k|\phi\rangle|^2\ge0$) and has trace $\langle\psi_k|\psi_k\rangle = 1$. A weighted average with non-negative weights adding to 1 keeps all three properties.

*Proof, "if" direction.* A Hermitian matrix has a spectral decomposition $\rho = \sum_k\lambda_k|k\rangle\langle k|$. Positivity means every $\lambda_k\ge0$, and the trace condition means $\sum_k\lambda_k = 1$. So the eigenvalues are probabilities, and this formula already *is* a mixture: prepare eigenvector $|k\rangle$ with probability $\lambda_k$.

Each condition has a job: Hermitian makes probabilities real, positive makes them non-negative, trace one makes them add up to 1.

**Pure states are the extreme points.** You can mix density matrices and get density matrices, so the set of them is **convex**. The pure states are its "corners": they cannot be written as a mixture of two different states. *Proof:* suppose $|\psi\rangle\langle\psi| = p\,\rho_1 + (1-p)\,\rho_2$ with $0<p<1$. Sandwich both sides with $|\psi\rangle$: $1 = p\,\langle\psi|\rho_1|\psi\rangle + (1-p)\,\langle\psi|\rho_2|\psi\rangle$. Each sandwich is a probability, at most 1, and an average of numbers $\le1$ equals 1 only if both are 1. So $\langle\psi|\rho_j|\psi\rangle = 1$, which forces $\rho_1 = \rho_2 = |\psi\rangle\langle\psi|$.

**Purity: how mixed is a state?** The number $\mathrm{tr}\,\rho^2 = \sum_k\lambda_k^2$ is at most 1, and equals 1 exactly for pure states. For a qubit it ranges from 1 (pure) down to $\frac12$ (completely random, $\rho = \frac12\mathbb 1$). For the two-state mixture above, multiplying out $\rho^2$ and taking the trace gives

$$
\mathrm{tr}\,\rho^2 = p^2 + (1-p)^2 + 2p(1-p)\,|\langle\psi|\phi\rangle|^2,
$$

which is less than 1 unless the two states are the same or $p$ is 0 or 1.

## One matrix, many recipes

The completely random qubit $\frac12\mathbb 1$ can be prepared in many different ways:

$$
\tfrac12|0\rangle\langle0| + \tfrac12|1\rangle\langle1|\ =\ \tfrac12|+\rangle\langle+| + \tfrac12|-\rangle\langle-|\ =\ \tfrac13\sum_{k=0}^{2}|\tau_k\rangle\langle\tau_k| .
$$

Check the middle one: $\frac12\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix} + \frac12\cdot\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix} = \begin{pmatrix}\frac12&0\\0&\frac12\end{pmatrix}$. ✓ The last one uses three "trine" states $|\tau_k\rangle$, spaced at $120^\circ$ around a great circle of the Bloch sphere (we check it in the next section).

Since every probability is $\mathrm{tr}(P\rho)$, **no measurement whatsoever can tell these recipes apart**. Contrast classical probability: a mixture of definite outcomes can be broken down into its definite ingredients in exactly one way. Quantum mixtures can be broken down in endlessly many ways. This fact drives Spekkens' preparation contextuality and is the reason entanglement cannot be used to send signals faster than light.

The precise statement (Schrödinger 1936; Hughston, Jozsa and Wootters 1993): $\sum_ip_i|\psi_i\rangle\langle\psi_i| = \sum_jq_j|\phi_j\rangle\langle\phi_j|$ exactly when $\sqrt{p_i}|\psi_i\rangle = \sum_ju_{ij}\sqrt{q_j}|\phi_j\rangle$ for some unitary matrix $u$ (padding the shorter list with zeros).

## The Bloch ball

**Every qubit density matrix in one formula.** A $2\times2$ density matrix is Hermitian with trace 1, so it looks like $\begin{pmatrix}a & b\\ b^* & 1-a\end{pmatrix}$ with $a$ real. Every such matrix can be written as

$$
\rho = \tfrac12\big(\mathbb 1 + n_xX + n_yY + n_zZ\big) = \tfrac12\big(\mathbb 1 + \vec n\cdot\vec\sigma\big) = \frac12\begin{pmatrix}1 + n_z & n_x - i\,n_y\\ n_x + i\,n_y & 1 - n_z\end{pmatrix},
$$

with three real numbers $\vec n = (n_x,n_y,n_z)$, the **Bloch vector**. (Match the entries: $n_z = 2a-1$, $n_x = 2\,\mathrm{Re}\,b$, $n_y = -2\,\mathrm{Im}\,b$.) Because $\mathrm{tr}(\sigma_j\sigma_k) = 2\delta_{jk}$, the components can be read off as averages:

$$
n_x = \mathrm{tr}(\rho X) = \langle X\rangle,\qquad n_y = \langle Y\rangle,\qquad n_z = \langle Z\rangle .
$$

**Which Bloch vectors are allowed?** The trace of $\rho$ is 1 and its determinant is $\frac14\big[(1+n_z)(1-n_z) - (n_x^2+n_y^2)\big] = \frac14(1 - |\vec n|^2)$. The characteristic equation $\lambda^2 - \lambda + \frac14(1-|\vec n|^2) = 0$ gives the eigenvalues

$$
\lambda_\pm = \tfrac12\big(1\pm|\vec n|\big) .
$$

These are non-negative exactly when $|\vec n|\le1$. So

$$
\rho\ge0\iff|\vec n|\le1,\qquad\text{and}\qquad \mathrm{tr}\,\rho^2 = \lambda_+^2 + \lambda_-^2 = \tfrac12\big(1 + |\vec n|^2\big) .
$$

**The picture.** Qubit states fill a solid ball of radius 1, the **Bloch ball**. Pure states ($\mathrm{tr}\rho^2 = 1$, $|\vec n| = 1$) are on its surface, the Bloch sphere. The completely random state $\frac12\mathbb 1$ ($\vec n = 0$) is at the centre. Everything in between is partly mixed, and the length $|\vec n|$ says how pure.

**Pure states on the sphere.** The pure state

$$
|\psi\rangle = \cos\tfrac\theta2|0\rangle + e^{i\varphi}\sin\tfrac\theta2|1\rangle\qquad\text{has}\qquad \vec n = (\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),
$$

the point at latitude angle $\theta$ (from the north pole) and longitude $\varphi$. So $|0\rangle$ is the north pole, $|1\rangle$ the south pole, $|\pm\rangle$ are at $\pm x$, $|{\pm i}\rangle$ at $\pm y$.

**Overlaps from Bloch vectors.** For two pure states with Bloch vectors $\vec n$ and $\vec m$,

$$
|\langle\psi|\phi\rangle|^2 = \mathrm{tr}\big(\rho_\psi\rho_\phi\big) = \tfrac14\mathrm{tr}\big[(\mathbb 1 + \vec n\cdot\vec\sigma)(\mathbb 1 + \vec m\cdot\vec\sigma)\big] = \tfrac12\big(1 + \vec n\cdot\vec m\big),
$$

using again $\mathrm{tr}(\sigma_j\sigma_k) = 2\delta_{jk}$ and $\mathrm{tr}\sigma_j = 0$. Two consequences:

- **Orthogonal states are opposite points** on the sphere ($\vec n\cdot\vec m = -1$ gives overlap 0).
- **Angles double.** $|0\rangle$ and $|+\rangle$ make an angle of $45^\circ$ as vectors in $\mathbb C^2$ (overlap $\cos^245^\circ = \frac12$), but they sit $90^\circ$ apart on the sphere. That is where the half-angles $\theta/2$ come from.

The trine states, finally: three pure states whose Bloch vectors $\vec n_0,\vec n_1,\vec n_2$ are $120^\circ$ apart in a plane add up to $\vec 0$, so $\frac13\sum_k\frac12(\mathbb 1 + \vec n_k\cdot\vec\sigma) = \frac12\mathbb 1$. ✓

**In higher dimensions** the picture is richer and stranger. A $d\times d$ density matrix needs $d^2 - 1$ real numbers (8 for a qutrit), and the set of states is a convex body that is **not** a ball; its boundary contains mixed states too.

## The state of one part: the partial trace

Two systems share the state $\rho_{AB}$. Alice can only reach system $A$. What density matrix describes $A$ alone?

**Definition.** The **reduced state** of $A$ is obtained by the **partial trace** over $B$:

$$
\rho_A = \mathrm{tr}_B\,\rho_{AB} = \sum_m\big(\mathbb 1\otimes\langle m|\big)\,\rho_{AB}\,\big(\mathbb 1\otimes|m\rangle\big),
$$

for any orthonormal basis $\{|m\rangle\}$ of $B$. On simple pieces it acts like this: $\mathrm{tr}_B\big(|a\rangle\langle a'|\otimes|b\rangle\langle b'|\big) = |a\rangle\langle a'|\cdot\langle b'|b\rangle$. Take the trace of the $B$ part, keep the $A$ part.

**Why this definition.** It is the *only* matrix that gives Alice the right statistics for every measurement she can make on her own: $\mathrm{tr}\big[(M\otimes\mathbb 1)\rho_{AB}\big] = \mathrm{tr}\big[M\,\rho_A\big]$ for every $M$. All of Alice's local information is in $\rho_A$.

**Worked example.** $|\psi\rangle = \alpha|00\rangle + \beta|11\rangle$. Its density matrix has four pieces:

$$
|\psi\rangle\langle\psi| = |\alpha|^2|00\rangle\langle00| + \alpha\beta^*|00\rangle\langle11| + \alpha^*\beta|11\rangle\langle00| + |\beta|^2|11\rangle\langle11| .
$$

Trace out $B$ piece by piece. The first piece has $B$ part $|0\rangle\langle0|$, trace 1, leaving $|\alpha|^2|0\rangle\langle0|$. The second has $B$ part $|0\rangle\langle1|$, trace $\langle1|0\rangle = 0$: it vanishes. So does the third. The last leaves $|\beta|^2|1\rangle\langle1|$:

$$
\rho_A = |\alpha|^2\,|0\rangle\langle0| + |\beta|^2\,|1\rangle\langle1| .
$$

This is **mixed** whenever both $\alpha$ and $\beta$ are non-zero. A product state $|\chi\rangle|\phi\rangle$, by contrast, gives the pure $\rho_A = |\chi\rangle\langle\chi|$. So: **a pure state of the pair whose parts are mixed is entangled.** We know everything about the whole and not everything about the parts, which never happens classically.

**In components.** For two qubits, write $\rho_{AB}$ as a $4\times4$ matrix in the basis $|00\rangle,|01\rangle,|10\rangle,|11\rangle$ with rows $(a,b,c,d)$, $(e,f,g,h)$, $(i,j,k,l)$, $(m,n,o,p)$. Then

$$
\mathrm{tr}_B\,\rho_{AB} = \begin{pmatrix}a+f & c+h\\ i+n & k+p\end{pmatrix},\qquad \mathrm{tr}_A\,\rho_{AB} = \begin{pmatrix}a+k & b+l\\ e+o & f+p\end{pmatrix} .
$$

(For $\rho_A$, entry $(0,0)$ adds the entries labelled $00,00$ and $01,01$; entry $(0,1)$ adds $00,10$ and $01,11$; and so on: match the $A$ labels, sum over equal $B$ labels.)

## Worked problems

**1. A mixture of |+⟩ and |−⟩.** Find the Bloch vector of $\rho = \frac13|+\rangle\langle+| + \frac23|-\rangle\langle-|$.

Since $|\pm\rangle\langle\pm| = \frac12(\mathbb 1\pm X)$, we get $\rho = \frac13\cdot\frac12(\mathbb 1+X) + \frac23\cdot\frac12(\mathbb 1-X) = \frac12\big(\mathbb 1 - \frac13X\big)$. Bloch vector $(-\frac13,0,0)$, of length $\frac13$: well inside the ball.

**2. Pure or mixed?** $\rho = \frac12\begin{pmatrix}1 & e^{-i\pi/4}/\sqrt2\\ e^{i\pi/4}/\sqrt2 & 1\end{pmatrix}$.

Compare with the Bloch form: the top-right entry is $\frac12(n_x - in_y)$. Here it is $\frac12\cdot\frac{e^{-i\pi/4}}{\sqrt2} = \frac12\cdot\frac{1-i}{2}$, so $n_x = n_y = \frac12$, and $n_z = 0$ (equal diagonals). Then $|\vec n| = \frac1{\sqrt2}<1$: mixed, with purity $\frac12(1+\frac12) = \frac34$.

**3. Bell states up close.** Show that every Bell state has $\rho_A = \rho_B = \frac12\mathbb 1$.

Use the worked example above with $|\alpha|^2 = |\beta|^2 = \frac12$ for $|\Phi^\pm\rangle$; for $|\Psi^\pm\rangle$ the same steps apply with $|01\rangle,|10\rangle$. The four Bell states are orthogonal to each other, so the pair can tell them apart perfectly, yet locally they are identical and completely random.

**4. Evolution of a mixture.** Apply $X$ to $\rho = \frac34|0\rangle\langle0| + \frac14|1\rangle\langle1|$.

$X\rho X^\dagger = \frac34|1\rangle\langle1| + \frac14|0\rangle\langle0|$: the populations swap. Bloch vector goes from $(0,0,\frac12)$ to $(0,0,-\frac12)$, a half-turn about $x$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A density matrix $\rho=\sum_kp_k|\psi_k\rangle\langle\psi_k|$ describes uncertain preparations; all probabilities are $\mathrm{tr}(P\rho)$.
2. Density matrices are exactly the Hermitian, positive, trace-one matrices; pure states are the extreme points.
3. Off-diagonal entries (coherences) distinguish a superposition from a coin-toss mixture.
4. Different recipes with the same $\rho$ are indistinguishable by any experiment.
5. Qubit: $\rho=\tfrac12(\mathbb 1+\vec n\cdot\vec\sigma)$ with $|\vec n|\le1$; purity $\tfrac12(1+|\vec n|^2)$; orthogonal = opposite points.
6. The partial trace gives the local state; a pure whole with mixed parts is entangled.

</div>
