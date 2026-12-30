---
title: "Eigenvalues and Special Operators"
key: "Eigenvalues and Special Operators"
part: "foundations"
order: 6
summary: "Eigenvectors and eigenvalues and how to find them, Hermitian operators (observables), the spectral decomposition, projectors, unitary operators, functions of operators and the Pauli matrices."
plain: "Most operators twist every vector into a new direction, but a few special directions only get stretched. These are the eigenvectors, and the stretch factors are the eigenvalues. They are the most important numbers in quantum theory: the eigenvalues of an observable are the only results a measurement can give, and its eigenvectors are the states that give a result for certain. This chapter also introduces the three families of operators that do all the work: Hermitian ones for quantities, projectors for yes-or-no questions, and unitary ones for change."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.1.5–2.1.9", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 1.8–1.9", "S. Axler, *Linear Algebra Done Right*, 4th ed. (Springer, open access, 2024), ch. 5 and 7"]
labs: ["eigen_explorer_lab"]
minutes: 15
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=eigenvalues-and-special-operators"
---
## Directions that only get stretched

Apply an operator to a vector and usually the output points in a new direction. But for most operators there are a few special vectors that come out pointing the **same way**, only stretched (or shrunk, or flipped):

$$
A|v\rangle = \lambda\,|v\rangle,\qquad |v\rangle\neq0 .
$$

Such a $|v\rangle$ is an **eigenvector** of $A$ and the number $\lambda$ (Greek "lambda") is its **eigenvalue**. ("Eigen" is German for "own": the operator's own directions.)

Examples from the previous chapter:

- $Z|0\rangle = |0\rangle$ and $Z|1\rangle = -|1\rangle$: eigenvectors $|0\rangle$, $|1\rangle$ with eigenvalues $+1$, $-1$.
- $X|+\rangle = |+\rangle$ and $X|-\rangle = -|-\rangle$: eigenvectors $|\pm\rangle$ with eigenvalues $\pm1$.
- The identity: every vector is an eigenvector with eigenvalue 1.

Any multiple of an eigenvector is again an eigenvector with the same eigenvalue ($A(c|v\rangle) = cA|v\rangle = \lambda\,c|v\rangle$), so really an eigenvector is a **direction**. We usually pick the unit vector along it.

**Why physics cares.** For an operator representing a measurable quantity, the eigenvalues are the **only possible results** of measuring it, and the eigenvectors are the states in which that result comes out **with certainty**. A spin in state $|0\rangle$ gives "$+1$" every time you measure $Z$ on it; that is what it means to be an eigenvector with eigenvalue $+1$.

## Finding eigenvalues of a 2×2 matrix

Rewrite $A|v\rangle = \lambda|v\rangle$ as

$$
(A - \lambda\mathbb 1)|v\rangle = 0 .
$$

We want a **non-zero** $|v\rangle$ that the matrix $A - \lambda\mathbb 1$ squashes to zero. A matrix can squash a non-zero vector to zero exactly when it flattens space onto something smaller, and the test for that is its **determinant**.

**The determinant of a 2×2 matrix** is

$$
\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc .
$$

Geometrically it is the factor by which the matrix scales areas. If it is zero, the matrix flattens the whole plane onto a line (or a point), so some non-zero vector gets sent to zero.

**The recipe.** Set $\det(A - \lambda\mathbb 1) = 0$:

$$
\det\begin{pmatrix}a-\lambda & b\\ c & d-\lambda\end{pmatrix} = (a-\lambda)(d-\lambda) - bc = 0 .
$$

Multiplying out gives a quadratic equation, the **characteristic equation**:

$$
\lambda^2 - (a+d)\,\lambda + (ad - bc) = 0,\qquad\text{that is}\qquad \lambda^2 - (\mathrm{tr}A)\,\lambda + \det A = 0 .
$$

Solve it with the quadratic formula to get the two eigenvalues. Then, for each eigenvalue, solve $(A-\lambda\mathbb 1)|v\rangle = 0$ to find the eigenvector.

**Example 1: the flip $X$.** Trace $0$, determinant $0\cdot0 - 1\cdot1 = -1$. The equation is $\lambda^2 - 1 = 0$, so $\lambda = \pm1$. For $\lambda = +1$:

$$
(X - \mathbb 1)\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}-1&1\\1&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}-x+y\\ x-y\end{pmatrix} = 0\quad\Rightarrow\quad y = x .
$$

The unit vector with $y = x$ is $\frac1{\sqrt2}(1,1) = |+\rangle$. For $\lambda = -1$ the same steps give $y = -x$, i.e. $|-\rangle$.

**Example 2:** $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. Trace $4$, determinant $4-1 = 3$. The equation $\lambda^2 - 4\lambda + 3 = 0$ factorises as $(\lambda-1)(\lambda-3) = 0$, so $\lambda = 1$ or $3$. For $\lambda = 3$: $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = 0$ gives $y = x$, eigenvector $\frac1{\sqrt2}(1,1)$. For $\lambda = 1$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = 0$ gives $y = -x$, eigenvector $\frac1{\sqrt2}(1,-1)$. Check: $A\begin{pmatrix}1\\1\end{pmatrix} = \begin{pmatrix}3\\3\end{pmatrix}$. ✓

**Two shortcuts** that follow from the characteristic equation: the eigenvalues **add up to the trace** and **multiply to the determinant**. (Example 2: $1+3 = 4$, $1\times3 = 3$.)

For bigger matrices the idea is the same, with a bigger determinant and a higher-degree equation; in practice computers do it.

## Hermitian operators: the observables

An operator is **Hermitian** (after Charles Hermite) if it equals its own dagger:

$$
A^\dagger = A .
$$

For a $2\times2$ matrix this means the diagonal entries are real and the two off-diagonal entries are conjugates of each other: $\begin{pmatrix}a & b\\ b^* & d\end{pmatrix}$ with $a,d$ real. $X$, $Z$, $H$ and $Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}$ are all Hermitian.

Hermitian operators have two properties that make them perfect for describing measurable quantities.

**Theorem 1. Their eigenvalues are real.** *Proof.* Let $A|v\rangle = \lambda|v\rangle$ with $|v\rangle$ a unit vector. Take the bracket with $\langle v|$: $\langle v|A|v\rangle = \lambda\langle v|v\rangle = \lambda$. Now conjugate the number $\langle v|A|v\rangle$. Swapping the bracket's sides introduces a dagger: $\langle v|A|v\rangle^* = \langle v|A^\dagger|v\rangle = \langle v|A|v\rangle$. So $\lambda^* = \lambda$, which means $\lambda$ is real.

**Theorem 2. Eigenvectors with different eigenvalues are orthogonal.** *Proof.* Let $A|u\rangle = \lambda|u\rangle$ and $A|v\rangle = \mu|v\rangle$ with $\lambda\neq\mu$ (both real by theorem 1). Compute $\langle u|A|v\rangle$ in two ways. Letting $A$ act to the right: $\mu\langle u|v\rangle$. Letting it act to the left (allowed, since $A^\dagger = A$, the bra of $A|u\rangle$ is $\langle u|A$, which equals $\lambda\langle u|$): $\lambda\langle u|v\rangle$. So $(\lambda-\mu)\langle u|v\rangle = 0$, and since $\lambda\neq\mu$, $\langle u|v\rangle = 0$.

**Why this is exactly what physics needs.** Results of measurements are real numbers, and theorem 1 guarantees real eigenvalues. Different results must be perfectly distinguishable states, and theorem 2 guarantees orthogonal eigenvectors (orthogonal states can be told apart with certainty, as the formalism chapter shows). That is why **every measurable quantity, or observable, is a Hermitian operator**: energy, position, momentum, spin along any axis.

## The spectral decomposition

A Hermitian operator on a $d$-dimensional space always has $d$ orthonormal eigenvectors $|v_1\rangle,\dots,|v_d\rangle$ (with real eigenvalues $\lambda_1,\dots,\lambda_d$, possibly repeated). They form a basis, and in that basis the operator is as simple as possible:

$$
A = \sum_{k=1}^d \lambda_k\,|v_k\rangle\langle v_k| .
$$

This is the **spectral decomposition**. It says: to apply $A$, split the vector into its eigen-directions, stretch each by its eigenvalue, and put the pieces back together. Check it on an eigenvector: $\sum_k\lambda_k|v_k\rangle\langle v_k|v_j\rangle = \lambda_j|v_j\rangle$ because $\langle v_k|v_j\rangle = \delta_{kj}$. ✓

**Examples.**

$$
Z = (+1)\,|0\rangle\langle0| + (-1)\,|1\rangle\langle1|,\qquad X = (+1)\,|+\rangle\langle+| + (-1)\,|-\rangle\langle-| .
$$

Check the second as matrices: $\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix} - \frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix} = \begin{pmatrix}0&1\\1&0\end{pmatrix} = X$. ✓

**Repeated eigenvalues.** If several eigenvectors share an eigenvalue $a$ (this is called **degeneracy**), group them: $P_a = \sum_{k:\lambda_k = a}|v_k\rangle\langle v_k|$. Then

$$
A = \sum_a a\,P_a,
$$

a sum over the **distinct** eigenvalues. The operators $P_a$ are projectors (next section), they add up to $\mathbb 1$, and $P_aP_b = 0$ when $a\neq b$.

**The general spectral theorem.** Hermitian operators are not the only ones with an orthonormal basis of eigenvectors. Exactly the operators that commute with their own dagger, $NN^\dagger = N^\dagger N$ (called **normal** operators), have one. Hermitian and unitary operators are both normal.

## Projectors: yes-or-no questions

A **projector** is an operator with

$$
P^\dagger = P\qquad\text{and}\qquad P^2 = P .
$$

Think of the shadow of an arrow on the floor. $P|\psi\rangle$ is the "shadow" of $|\psi\rangle$ on some subspace (a line, a plane, ...). Projecting a shadow again changes nothing, hence $P^2 = P$.

**Eigenvalues are only 0 or 1.** If $P|v\rangle = \lambda|v\rangle$, then $P^2|v\rangle = \lambda^2|v\rangle$, but also $P^2|v\rangle = P|v\rangle = \lambda|v\rangle$. So $\lambda^2 = \lambda$, which means $\lambda = 0$ or $\lambda = 1$. Vectors in the subspace are kept (eigenvalue 1); vectors orthogonal to it are killed (eigenvalue 0).

**Examples.** $|0\rangle\langle0|$, $|+\rangle\langle+|$, the identity (projects onto everything) and the zero operator (onto nothing). For any unit vector $|\psi\rangle$, the outer product $|\psi\rangle\langle\psi|$ is a projector onto the line through $|\psi\rangle$:

$$
\big(|\psi\rangle\langle\psi|\big)^2 = |\psi\rangle\underbrace{\langle\psi|\psi\rangle}_{=1}\langle\psi| = |\psi\rangle\langle\psi| .
$$

If $P$ is a projector, so is $\mathbb 1 - P$ (the projector onto everything orthogonal), and the two add up to $\mathbb 1$.

**Why physics cares.** A projector is a **yes-or-no question**: "is the system in this subspace?" Eigenvalue 1 means "yes", 0 means "no". A measurement is a list of projectors that add up to the identity, one for each possible answer. The formalism chapter builds on this.

## Unitary operators: change without loss

An operator is **unitary** if its dagger undoes it:

$$
U^\dagger U = \mathbb 1\qquad(\text{so } U^{-1} = U^\dagger) .
$$

**Unitaries preserve brackets.** For any two vectors,

$$
\langle U\phi\,|\,U\psi\rangle = \langle\phi|U^\dagger U|\psi\rangle = \langle\phi|\psi\rangle .
$$

So they keep lengths (unit vectors stay unit vectors, and probabilities keep adding up to 1) and they keep overlaps (orthogonal states stay orthogonal). They are the "rigid rotations" of Hilbert space. A unitary takes any orthonormal basis to another orthonormal basis; equivalently, **the columns of a unitary matrix are orthonormal**.

**Their eigenvalues are pure phases.** If $U|v\rangle = \lambda|v\rangle$, then $\langle v|v\rangle = \langle Uv|Uv\rangle = |\lambda|^2\langle v|v\rangle$, so $|\lambda| = 1$, i.e. $\lambda = e^{i\theta}$ for some angle $\theta$.

**Examples.** $X$, $Y$, $Z$ and $H$ are all unitary (each is its own dagger and squares to $\mathbb 1$). The phase gate $\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix}$ is unitary. The matrix $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ is not: its first column $(1,0)$ and second column $(1,1)$ are not orthogonal.

**Why physics cares.** Left alone, a quantum system changes in time by a unitary operator: $|\psi(t)\rangle = U(t)|\psi(0)\rangle$. Every gate in a quantum computer is a unitary. Unitary change can always be undone (apply $U^\dagger$), so it loses no information. Measurement is the one process in the textbook rules that is *not* unitary.

## Functions of operators

How do you take the square root, or the exponential, of an operator? Use the spectral decomposition. If $A = \sum_k\lambda_k|v_k\rangle\langle v_k|$, define

$$
f(A) = \sum_k f(\lambda_k)\,|v_k\rangle\langle v_k| .
$$

Apply the function to each eigenvalue and keep the eigenvectors. This agrees with what you would get by multiplying: for example $A^2 = \sum_{j,k}\lambda_j\lambda_k|v_j\rangle\langle v_j|v_k\rangle\langle v_k| = \sum_k\lambda_k^2|v_k\rangle\langle v_k|$, because $\langle v_j|v_k\rangle = \delta_{jk}$.

**Example: the exponential of Z.** With $Z = |0\rangle\langle0| - |1\rangle\langle1|$,

$$
e^{-i\theta Z/2} = e^{-i\theta/2}|0\rangle\langle0| + e^{i\theta/2}|1\rangle\langle1| = \begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix} .
$$

This rotates a qubit's Bloch vector by the angle $\theta$ about the vertical axis.

**A formula used everywhere.** If $A^2 = \mathbb 1$ (true for $X$, $Y$, $Z$, and for any spin direction, see below), then

$$
e^{i\gamma A} = \cos\gamma\,\mathbb 1 + i\sin\gamma\,A .
$$

*Proof.* The exponential's endless sum is $e^{i\gamma A} = \mathbb 1 + i\gamma A + \frac{(i\gamma)^2}{2!}A^2 + \frac{(i\gamma)^3}{3!}A^3 + \cdots$. Since $A^2 = \mathbb 1$, every even power of $A$ is $\mathbb 1$ and every odd power is $A$. Collecting the terms, the even ones form the series of $\cos\gamma$ and the odd ones $i\sin\gamma$, exactly as in the proof of Euler's formula.

**Exponentials of Hermitian operators are unitary.** If $H$ is Hermitian with real eigenvalues $E_k$, then $e^{-iHt}$ has eigenvalues $e^{-iE_kt}$, which are pure phases, so it is unitary. This is how time evolution is built from the energy operator (the Hamiltonian): $U(t) = e^{-iHt/\hbar}$, where $\hbar$ is the reduced Planck constant.

## The Pauli matrices

Three $2\times2$ matrices appear so often that they have their own names. Physicists write them as $\sigma_x,\sigma_y,\sigma_z$ (sigma), quantum-information people as $X$, $Y$, $Z$:

$$
\sigma_x = X = \begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad \sigma_y = Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad \sigma_z = Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix} .
$$

**Each one** is Hermitian, unitary, squares to the identity and has trace 0. Its eigenvalues are $\pm1$, with eigenvectors:

| Matrix | Eigenvalue $+1$ | Eigenvalue $-1$ |
|---|---|---|
| $Z$ | $\lvert0\rangle$ | $\lvert1\rangle$ |
| $X$ | $\lvert+\rangle$ | $\lvert-\rangle$ |
| $Y$ | $\lvert{+i}\rangle$ | $\lvert{-i}\rangle$ |

Check one: $Y|{+i}\rangle = \frac1{\sqrt2}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}1\\i\end{pmatrix} = \frac1{\sqrt2}\begin{pmatrix}-i\cdot i\\ i\cdot1\end{pmatrix} = \frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$. ✓

**Their products** go round in a cycle:

$$
XY = iZ,\qquad YZ = iX,\qquad ZX = iY,
$$

and reversing the order flips the sign ($YX = -iZ$, and so on). So different Pauli matrices **anticommute** ($XY + YX = 0$), and their commutators are $[X,Y] = 2iZ$, $[Y,Z] = 2iX$, $[Z,X] = 2iY$.

**Why they matter.** The spin of an electron along the $x$, $y$ and $z$ axes is $\frac\hbar2X$, $\frac\hbar2Y$, $\frac\hbar2Z$. Spin along any direction given by a unit vector $\hat n = (n_x,n_y,n_z)$ is $\frac\hbar2\,\hat n\cdot\vec\sigma$ with

$$
\hat n\cdot\vec\sigma = n_x X + n_y Y + n_z Z .
$$

Using the anticommutation rules, $(\hat n\cdot\vec\sigma)^2 = (n_x^2+n_y^2+n_z^2)\mathbb 1 = \mathbb 1$, so its eigenvalues are also $\pm1$: whichever direction you measure spin along, the answer is always "up" or "down", never anything in between.

Finally, **every** $2\times2$ Hermitian matrix can be written as $a_0\mathbb 1 + a_xX + a_yY + a_zZ$ with four real numbers. This fact is the key to the Bloch ball.

## Positive operators

A Hermitian operator $A$ is **positive** (written $A\ge0$) if

$$
\langle\psi|A|\psi\rangle\ \ge\ 0\qquad\text{for every vector } |\psi\rangle .
$$

**This is the same as having no negative eigenvalues.** If $A\ge0$, put an eigenvector in: $\langle v|A|v\rangle = \lambda\ge0$. Conversely, if every $\lambda_k\ge0$, then using the spectral decomposition

$$
\langle\psi|A|\psi\rangle = \sum_k\lambda_k\,|\langle v_k|\psi\rangle|^2\ \ge\ 0,
$$

a sum of non-negative terms.

**Examples.** Every projector is positive (eigenvalues 0 and 1). For any operator $B$, the product $B^\dagger B$ is positive, because $\langle\psi|B^\dagger B|\psi\rangle = \|B\psi\|^2\ge0$. The matrix $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ is **not** positive: its eigenvalues are $3$ and $-1$ (trace 2, determinant $-3$).

Positive operators are needed for two central objects later on: **density matrices**, which describe states we are unsure about, and **POVMs**, which describe realistic measurements. In both cases positivity is what guarantees that probabilities never come out negative.

## Worked problems

**1. Eigenvalues of Y.** The trace is 0. The determinant is $0\cdot0 - (-i)(i)$, and since $(-i)(i) = -i^2 = 1$, $\det Y = -1$. The equation $\lambda^2 - 1 = 0$ gives $\lambda = \pm1$, as expected.

**2. Eigenvalues of H.** $H = \frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ has trace 0 and determinant $\frac12(-1-1) = -1$, so its eigenvalues are $\pm1$. (Its eigenvectors point halfway between the $Z$ and $X$ eigenvectors on the Bloch sphere.)

**3. Is it a projector?** Is $P = \frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$ a projector?

It is Hermitian (real diagonal, off-diagonals $-i$ and $i$ are conjugates). Square it: $P^2 = \frac14\begin{pmatrix}1 + (-i)(i) & -i - i\\ i + i & (i)(-i) + 1\end{pmatrix} = \frac14\begin{pmatrix}2 & -2i\\ 2i & 2\end{pmatrix} = P$. Yes. In fact $P = |{+i}\rangle\langle{+i}|$.

**4. An exponential.** Compute $e^{-i\pi X/2}$.

With $\gamma = -\pi/2$: $\cos(-\frac\pi2)\mathbb 1 + i\sin(-\frac\pi2)X = -iX$. Up to the global phase $-i$, this is the flip $X$: a half-turn of the Bloch sphere about the $x$-axis.

**5. Unitary or not?** Is $\frac1{\sqrt2}\begin{pmatrix}1 & i\\ i & 1\end{pmatrix}$ unitary?

Columns: $\frac1{\sqrt2}(1,i)$ and $\frac1{\sqrt2}(i,1)$. Each has length 1. Their inner product is $\frac12\big(1^*\cdot i + i^*\cdot1\big) = \frac12(i - i) = 0$. Orthonormal columns, so yes. (This is a balanced beam splitter.)

**6. Conjugating by H.** Show $HXH = Z$.

$HX = \frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, and multiplying by $H$ again: $\frac12\begin{pmatrix}1+1 & 1-1\\ -1+1 & -1-1\end{pmatrix} = \begin{pmatrix}1&0\\0&-1\end{pmatrix} = Z$. ✓

<div class="takeaways">
<h6>Key takeaways</h6>

1. Eigenvectors are only stretched: $A|v\rangle=\lambda|v\rangle$. For $2\times2$, solve $\lambda^2-(\mathrm{tr}A)\lambda+\det A=0$.
2. Hermitian ($A^\dagger=A$): real eigenvalues and orthogonal eigenvectors. Every observable is Hermitian.
3. Spectral decomposition $A=\sum_k\lambda_k|v_k\rangle\langle v_k|$; functions act on eigenvalues, $f(A)=\sum_k f(\lambda_k)|v_k\rangle\langle v_k|$.
4. Projectors ($P=P^\dagger=P^2$) have eigenvalues 0 or 1: yes-or-no questions.
5. Unitaries ($U^\dagger U=\mathbb 1$) preserve all brackets and have phase eigenvalues: they describe change in time and quantum gates.
6. Pauli matrices: Hermitian, unitary, square to $\mathbb 1$, eigenvalues $\pm1$, $XY=iZ$ (cyclic); $e^{i\gamma A}=\cos\gamma\,\mathbb 1+i\sin\gamma A$ when $A^2=\mathbb 1$.
7. Positive operators have $\langle\psi|A|\psi\rangle\ge0$, equivalently no negative eigenvalues.

</div>
