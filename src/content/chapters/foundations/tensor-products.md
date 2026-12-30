---
title: "Tensor Products"
key: "Tensor Products"
part: "foundations"
order: 7
summary: "How to describe two or more systems together: the tensor (Kronecker) product of vectors and of matrices, product versus entangled states, measuring one part, and why the space grows exponentially."
plain: "Two coins have four joint possibilities, not two plus two. Quantum systems combine the same way: the dimensions multiply. The tool that does this is the tensor product. A state of two systems built by simply pairing a state of each is a product state. But most states of the pair cannot be split up like that. Those are entangled states, in which the whole has a definite state while the parts on their own do not. Entanglement is the resource behind Bell's theorem, teleportation and quantum computing."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.1.7 (tensor products) and §2.6 (EPR and Bell)", "L. Susskind and A. Friedman, *Quantum Mechanics: The Theoretical Minimum* (Basic Books, 2014), lectures 6–7 (combining systems, entanglement)", "E. Schrödinger, Discussion of probability relations between separated systems, *Proc. Cambridge Phil. Soc.* **31**, 555 (1935)"]
labs: ["entanglement_builder_lab"]
minutes: 9
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=tensor-products"
---
## Two systems, many possibilities

Toss two coins. The joint result is one of four: HH, HT, TH, TT. Two possibilities for the first coin **times** two for the second gives four.

Quantum systems combine the same way. If system $A$ has the orthonormal basis $|0\rangle,|1\rangle$ and so does system $B$, then the pair has the orthonormal basis

$$
|00\rangle,\quad |01\rangle,\quad |10\rangle,\quad |11\rangle,
$$

where $|01\rangle$ means "$A$ in $|0\rangle$ and $B$ in $|1\rangle$". The joint Hilbert space has dimension $2\times2 = 4$. In general **dimensions multiply**: a $d_A$-dimensional system together with a $d_B$-dimensional one lives in a $d_A d_B$-dimensional space, written $\mathcal H_A\otimes\mathcal H_B$ (read "H A tensor H B").

The big difference from coins: a state of the pair is **any superposition** of the four basis states,

$$
|\Psi\rangle = a\,|00\rangle + b\,|01\rangle + c\,|10\rangle + d\,|11\rangle,\qquad |a|^2+|b|^2+|c|^2+|d|^2 = 1 .
$$

Many of these superpositions cannot be described as "$A$ is in this state and $B$ is in that state". That is entanglement, and it is the subject of half of this course.

## The tensor product of vectors

If $A$ is in state $|\psi\rangle$ and $B$ is in state $|\phi\rangle$, the pair is in the state $|\psi\rangle\otimes|\phi\rangle$, often shortened to $|\psi\rangle|\phi\rangle$ or $|\psi\phi\rangle$.

In components it is the **Kronecker product**: each entry of the first column multiplies the **whole** second column, and the results are stacked:

$$
\begin{pmatrix}a\\b\end{pmatrix}\otimes\begin{pmatrix}c\\d\end{pmatrix} = \begin{pmatrix}a\begin{pmatrix}c\\d\end{pmatrix}\\[2pt] b\begin{pmatrix}c\\d\end{pmatrix}\end{pmatrix} = \begin{pmatrix}a\,c\\ a\,d\\ b\,c\\ b\,d\end{pmatrix} .
$$

The four entries are the amplitudes of $|00\rangle,|01\rangle,|10\rangle,|11\rangle$, in that order (count in binary: 00, 01, 10, 11).

**Examples.**

$$
|0\rangle\otimes|1\rangle = \begin{pmatrix}1\\0\end{pmatrix}\otimes\begin{pmatrix}0\\1\end{pmatrix} = \begin{pmatrix}0\\1\\0\\0\end{pmatrix} = |01\rangle,\qquad |+\rangle\otimes|0\rangle = \frac1{\sqrt2}\begin{pmatrix}1\\0\\1\\0\end{pmatrix} = \frac{|00\rangle + |10\rangle}{\sqrt2} .
$$

For three qubits the columns have $2\times2\times2 = 8$ entries, labelled $000$ to $111$. For example $|101\rangle$ is the entry in position 5, counting from 0, because $101$ is the binary for 5.

## The rules

The tensor product behaves like multiplication.

**It distributes over sums:**

$$
\big(a|u\rangle + b|v\rangle\big)\otimes|w\rangle = a\,|u\rangle|w\rangle + b\,|v\rangle|w\rangle,
$$

and likewise in the second slot.

**Numbers float freely:** $(c|u\rangle)\otimes|w\rangle = |u\rangle\otimes(c|w\rangle) = c\,|u\rangle|w\rangle$.

**Brackets of product states multiply:**

$$
\big(\langle u|\langle w|\big)\big(|v\rangle|x\rangle\big) = \langle u|v\rangle\,\langle w|x\rangle .
$$

In particular a product of two unit vectors is a unit vector ($1\times1 = 1$), and two product states are orthogonal if *either* pair of factors is orthogonal.

**Example.** Expand $|+\rangle|+\rangle$ using the distributive rule:

$$
|+\rangle|+\rangle = \frac{|0\rangle+|1\rangle}{\sqrt2}\otimes\frac{|0\rangle+|1\rangle}{\sqrt2} = \frac12\big(|00\rangle + |01\rangle + |10\rangle + |11\rangle\big) .
$$


## Product states and entangled states

A state of two systems is a **product state** if it can be written as $|\psi\rangle\otimes|\phi\rangle$. Otherwise it is **entangled**.

**A quick test for two qubits.** The state $a|00\rangle + b|01\rangle + c|10\rangle + d|11\rangle$ is a product state exactly when

$$
a\,d = b\,c .
$$

*Why:* a product $(p|0\rangle + q|1\rangle)\otimes(r|0\rangle + s|1\rangle)$ has $a = pr$, $b = ps$, $c = qr$, $d = qs$, and then $ad = pqrs = bc$. Conversely, if $ad = bc$ the two rows $(a,b)$ and $(c,d)$ are proportional, and the state can be factorised.

**Examples.**

- $\frac12(|00\rangle+|01\rangle+|10\rangle+|11\rangle)$: $ad = \frac14 = bc$. Product: it is $|+\rangle|+\rangle$.
- $\frac1{\sqrt2}(|00\rangle + |11\rangle)$: $ad = \frac12$ but $bc = 0$. **Entangled.**

The four most famous entangled states are the **Bell states**, an orthonormal basis of the two-qubit space:

$$
|\Phi^\pm\rangle = \frac{|00\rangle \pm |11\rangle}{\sqrt2},\qquad |\Psi^\pm\rangle = \frac{|01\rangle \pm |10\rangle}{\sqrt2} .
$$

**What entanglement means.** In $|\Phi^+\rangle$ the pair as a whole is in a perfectly definite (pure) state. Yet neither qubit on its own is in any state $|\psi\rangle$: there is no way to write $|\Phi^+\rangle$ as "this for $A$ and that for $B$". Complete knowledge of the whole, together with incomplete knowledge of the parts, has no counterpart in classical physics. Schrödinger, who coined the word, called it "*the* characteristic trait of quantum mechanics".

## Operators on two systems

If operator $A$ acts on the first system and $B$ on the second, the combined operation is $A\otimes B$:

$$
(A\otimes B)\big(|\psi\rangle\otimes|\phi\rangle\big) = A|\psi\rangle\otimes B|\phi\rangle,
$$

extended to all states by linearity. "Do $A$ to the first and $B$ to the second." To act on only one system, use the identity on the other: $X\otimes\mathbb 1$ flips the first qubit and leaves the second alone, so $(X\otimes\mathbb 1)|00\rangle = |10\rangle$.

**The matrix** is again a Kronecker product: each entry of $A$ multiplies the **whole** matrix $B$,

$$
A\otimes B = \begin{pmatrix}a_{11}B & a_{12}B\\ a_{21}B & a_{22}B\end{pmatrix} .
$$

Example:

$$
Z\otimes X = \begin{pmatrix}1\cdot X & 0\cdot X\\ 0\cdot X & -1\cdot X\end{pmatrix} = \begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&-1\\0&0&-1&0\end{pmatrix} .
$$

**Products combine factor by factor:** $(A\otimes B)(C\otimes D) = AC\otimes BD$.

**Not every operator on two systems is a product.** The most important example is the controlled-NOT gate, which flips the second qubit only if the first is $|1\rangle$:

$$
\mathrm{CNOT} = |0\rangle\langle0|\otimes\mathbb 1 + |1\rangle\langle1|\otimes X .
$$

Apply it to the product state $|+\rangle|0\rangle = \frac1{\sqrt2}(|00\rangle + |10\rangle)$: the first term is unchanged and the second becomes $|11\rangle$, giving $\frac1{\sqrt2}(|00\rangle + |11\rangle) = |\Phi^+\rangle$. **A non-product operation turned a product state into an entangled one.** Local operations, $A\otimes B$, can never do that.

## Measuring only one part

Two qubits are in $|\Psi\rangle = a|00\rangle + b|01\rangle + c|10\rangle + d|11\rangle$. We measure **only the first qubit**, in the $0/1$ basis.

**Probabilities.** Outcome 0 collects every term where the first label is 0:

$$
p(0) = |a|^2 + |b|^2,\qquad p(1) = |c|^2 + |d|^2 .
$$

(In operator language, the projector for "first qubit is 0" is $|0\rangle\langle0|\otimes\mathbb 1$, and $p(0) = \langle\Psi|\big(|0\rangle\langle0|\otimes\mathbb 1\big)|\Psi\rangle$.)

**State afterwards.** Keep only the terms that agree with the outcome, and rescale to unit length. After outcome 0:

$$
|\Psi\rangle\ \longrightarrow\ \frac{a|00\rangle + b|01\rangle}{\sqrt{|a|^2+|b|^2}} = |0\rangle\otimes\frac{a|0\rangle + b|1\rangle}{\sqrt{|a|^2+|b|^2}} .
$$

**On a Bell state.** For $|\Phi^+\rangle = \frac1{\sqrt2}(|00\rangle+|11\rangle)$: $p(0) = p(1) = \frac12$. After outcome 0 the state is $|00\rangle$, so the second qubit will now certainly give 0; after outcome 1 it is $|11\rangle$. The two results are **perfectly correlated**, though each on its own is a fair coin.

**The surprising part.** Rewrite the same state in the $\pm$ basis. Using $|0\rangle = \frac{|+\rangle+|-\rangle}{\sqrt2}$ and $|1\rangle = \frac{|+\rangle-|-\rangle}{\sqrt2}$ and multiplying out,

$$
|\Phi^+\rangle = \frac{|{+}{+}\rangle + |{-}{-}\rangle}{\sqrt2} .
$$

So the two qubits are perfectly correlated in the $\pm$ basis too, and in fact in infinitely many bases. Two coins that agree whichever way you look at them are hard to explain with any hidden instruction sheet. Making that precise is Bell's theorem.

## Many systems and exponential growth

For $n$ qubits the dimension is $2\times2\times\cdots\times2 = 2^n$. A general state needs $2^n$ complex amplitudes:

| Qubits | Amplitudes |
|---|---|
| 1 | 2 |
| 10 | 1,024 |
| 50 | about $10^{15}$ |
| 300 | about $10^{90}$, more than the number of atoms in the visible universe |

A product state $|\psi_1\rangle|\psi_2\rangle\cdots|\psi_n\rangle$ needs only $2n$ numbers. It is the entangled states that fill the huge space, which is why classical computers struggle to simulate quantum systems and why quantum computers might do some tasks far faster.

## Looking ahead: the state of a part

If two systems are entangled, what state should we give to just one of them? Not a vector: as we saw, there is none. The answer is a **density matrix**, obtained from the joint state by an operation called the **partial trace**. For each of the Bell states it gives the same answer for either qubit,

$$
\rho_A = \tfrac12\,\mathbb 1,
$$

which means "completely random": every measurement on one qubit alone gives a fair coin. All the correlations live in the pair, none in the parts. The chapter on density matrices does this properly.

## Worked problems

**1. A product.** Compute $|-\rangle\otimes|1\rangle$.

$\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}\otimes\begin{pmatrix}0\\1\end{pmatrix} = \frac1{\sqrt2}\begin{pmatrix}0\\1\\0\\-1\end{pmatrix} = \frac{|01\rangle - |11\rangle}{\sqrt2}$.

**2. Entangled or not?** Is $\frac12(|00\rangle + |01\rangle + |10\rangle - |11\rangle)$ entangled?

$ad = \frac12\cdot\big(-\frac12\big) = -\frac14$, $bc = \frac14$. Not equal, so entangled. (It can be made from $|+\rangle|+\rangle$ by a controlled-$Z$ gate.)

**3. A local gate.** Compute $(H\otimes\mathbb 1)|00\rangle$.

$H|0\rangle\otimes|0\rangle = |+\rangle|0\rangle = \frac1{\sqrt2}(|00\rangle + |10\rangle)$.

**4. A correlation check.** Show $(Z\otimes Z)|\Phi^+\rangle = |\Phi^+\rangle$.

$Z\otimes Z$ gives $|00\rangle$ the sign $(+1)(+1) = +1$ and $|11\rangle$ the sign $(-1)(-1) = +1$. Both terms unchanged. ✓ So $|\Phi^+\rangle$ is an eigenvector of $Z\otimes Z$ with eigenvalue $+1$: "the two $Z$ results are equal". Similarly $(X\otimes X)|\Phi^+\rangle = |\Phi^+\rangle$.

**5. Measuring one of two.** For $|\Psi\rangle = \frac1{\sqrt3}|00\rangle + \sqrt{\tfrac23}|11\rangle$, what is the probability the first qubit gives 1, and what is the state afterwards?

$p(1) = \frac23$, and the state becomes $|11\rangle$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Joint systems live in $\mathcal H_A\otimes\mathcal H_B$; dimensions multiply.
2. Kronecker product: $(a,b)\otimes(c,d)=(ac,ad,bc,bd)$; the tensor product distributes like multiplication and brackets of products multiply.
3. Two qubits $a|00\rangle+b|01\rangle+c|10\rangle+d|11\rangle$ form a product state iff $ad=bc$; otherwise they are entangled.
4. Bell states $|\Phi^\pm\rangle,|\Psi^\pm\rangle$: perfectly correlated in many bases at once.
5. $A\otimes B$ acts factor by factor; CNOT is not a product and can create entanglement.
6. $n$ qubits need $2^n$ amplitudes; entangled states fill that space.

</div>
