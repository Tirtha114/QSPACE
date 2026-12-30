---
title: "Operators and Matrices"
key: "Operators and Matrices"
part: "foundations"
order: 5
summary: "Operators as machines that turn vectors into vectors, how a matrix is built from an operator, multiplying matrices, outer products, the adjoint (dagger) and the trace."
plain: "An operator is a machine: feed it a state vector and it hands you back another one. In quantum theory operators describe everything that can be done to a system: letting time pass, rotating a spin, asking a question in a measurement. Because quantum operators respect superpositions, an operator is completely pinned down by what it does to the few basis vectors. Writing those answers down as columns gives a grid of numbers: the operator's matrix. Most of quantum theory is multiplying such grids."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.1.5–2.1.8", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 1.6–1.7", "L. Susskind and A. Friedman, *Quantum Mechanics: The Theoretical Minimum* (Basic Books, 2014), lecture 3"]
labs: ["matrix_machine_lab"]
minutes: 12
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=operators-and-matrices"
---
## Operators are machines

An **operator** takes a vector and produces a vector. If the operator is called $A$ and the input is $|\psi\rangle$, the output is written $A|\psi\rangle$.

Some simple operators on a qubit (the two-dimensional space with basis $|0\rangle$, $|1\rangle$):

- The **identity** $\mathbb 1$ does nothing: $\mathbb 1|\psi\rangle = |\psi\rangle$.
- **Doubling**: $2\cdot\mathbb 1$ turns $|\psi\rangle$ into $2|\psi\rangle$.
- The **flip** $X$ swaps the two basis vectors: $X|0\rangle = |1\rangle$ and $X|1\rangle = |0\rangle$. (In quantum computing it is called the NOT gate.)
- The **phase flip** $Z$ leaves $|0\rangle$ alone and puts a minus sign on $|1\rangle$: $Z|0\rangle = |0\rangle$, $Z|1\rangle = -|1\rangle$.

In quantum theory operators play three roles, which later chapters develop:

1. **Change**: the passage of time, or a laser pulse on an atom, is an operator $U$ acting on the state.
2. **Questions**: a measurement is described by operators called projectors.
3. **Quantities**: energy, position, spin and every other measurable quantity is an operator called an observable.

## Linearity: respecting superpositions

Every operator in quantum theory is **linear**: acting on a superposition gives the same superposition of the separate results,

$$
A\big(a|u\rangle + b|v\rangle\big) = a\,A|u\rangle + b\,A|v\rangle .
$$

Example with the flip: $X\big(\tfrac35|0\rangle + \tfrac45|1\rangle\big) = \tfrac35X|0\rangle + \tfrac45X|1\rangle = \tfrac35|1\rangle + \tfrac45|0\rangle$.

Not every rule you could invent is linear. "Divide the vector by its length" is not: doubling the input does not double the output. Quantum dynamics is linear, which is a strong and well-tested assumption. It is also the reason the measurement problem exists, as a later chapter explains.

**The big consequence.** A linear operator is completely known once you know what it does to each vector of a basis. Every other vector is a combination of basis vectors, so its output is the same combination of their outputs:

$$
A\big(x|0\rangle + y|1\rangle\big) = x\,A|0\rangle + y\,A|1\rangle .
$$

For a qubit, two answers ($A|0\rangle$ and $A|1\rangle$) tell you everything.

## From an operator to a matrix

Write each of those answers as a column, and put the columns side by side. The resulting grid of numbers is the operator's **matrix** (in that basis):

$$
A = \Big(\ \underbrace{A|0\rangle}_{\text{first column}}\ \ \Big|\ \ \underbrace{A|1\rangle}_{\text{second column}}\ \Big) .
$$

**The flip.** $X|0\rangle = |1\rangle = \begin{pmatrix}0\\1\end{pmatrix}$ is the first column, and $X|1\rangle = |0\rangle = \begin{pmatrix}1\\0\end{pmatrix}$ the second:

$$
X = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix} .
$$

**The phase flip.** $Z|0\rangle = \begin{pmatrix}1\\0\end{pmatrix}$ and $Z|1\rangle = \begin{pmatrix}0\\-1\end{pmatrix}$:

$$
Z = \begin{pmatrix}1 & 0\\ 0 & -1\end{pmatrix} .
$$

**The Hadamard operator** $H$ sends $|0\rangle$ to $|+\rangle$ and $|1\rangle$ to $|-\rangle$:

$$
H = \frac{1}{\sqrt2}\begin{pmatrix}1 & 1\\ 1 & -1\end{pmatrix} .
$$

**The identity** has the basis vectors themselves as columns: $\mathbb 1 = \begin{pmatrix}1&0\\0&1\end{pmatrix}$.

The same recipe works in any dimension: a $d$-dimensional operator becomes a $d\times d$ grid ("$d$ by $d$": $d$ rows and $d$ columns).

## Reading a matrix: matrix elements

The number in row $j$ and column $k$ is written $A_{jk}$ and called a **matrix element**. By construction, column $k$ is $A|k\rangle$, and the $j$-th entry of any vector is its bracket with $|j\rangle$. So

$$
A_{jk} = \langle j|A|k\rangle .
$$

Read this "sandwich" from right to left: start with basis vector $|k\rangle$, apply $A$, then ask how much of the result lies along $|j\rangle$.

Example: $\langle1|H|0\rangle = \langle1|+\rangle = \frac1{\sqrt2}$, the bottom-left entry of $H$. ✓

More generally, $\langle\phi|A|\psi\rangle$ (any bra, operator, any ket) is a single number. It will turn out to be the amplitude for "prepare $\psi$, do $A$, find $\phi$", and with $\phi = \psi$ it is the average value of a measurement.

## Multiplying a matrix by a vector

To apply a matrix to a column vector, each entry of the answer is **one row of the matrix times the column**: multiply the matching entries and add.

$$
\begin{pmatrix}a & b\\ c & d\end{pmatrix}\begin{pmatrix}x\\ y\end{pmatrix} = \begin{pmatrix}a\,x + b\,y\\ c\,x + d\,y\end{pmatrix} .
$$

This is just "$x$ times the first column plus $y$ times the second column", the linearity rule in disguise.

**Example with plain numbers:** $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix} = \begin{pmatrix}1\cdot5+2\cdot6\\ 3\cdot5+4\cdot6\end{pmatrix} = \begin{pmatrix}17\\39\end{pmatrix}$.

**Quantum examples:**

$$
H|0\rangle = \frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = |+\rangle,\qquad Z|+\rangle = \frac1{\sqrt2}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix} = \frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix} = |-\rangle .
$$

Complex entries work the same way. The matrix $Y = \begin{pmatrix}0&-i\\ i&0\end{pmatrix}$ gives

$$
Y|0\rangle = \begin{pmatrix}0\cdot1 + (-i)\cdot0\\ i\cdot1 + 0\cdot0\end{pmatrix} = \begin{pmatrix}0\\ i\end{pmatrix} = i|1\rangle .
$$

Note: no complex conjugates are taken here. Conjugates appear only in inner products (and in the dagger, below).

## One after another: multiplying matrices

Doing $B$ first and then $A$ is again a linear operator, written $AB$:

$$
(AB)|\psi\rangle = A\big(B|\psi\rangle\big) .
$$

**Warning about the order:** in $AB$, the operator on the **right acts first**, because it is nearest to the ket.

The matrix of $AB$ is found by the **row-times-column** rule: the entry in row $j$, column $k$ is row $j$ of $A$ times column $k$ of $B$,

$$
(AB)_{jk} = \sum_m A_{jm}B_{mk} .
$$

For $2\times2$ matrices:

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}e&f\\g&h\end{pmatrix} = \begin{pmatrix}ae+bg & af+bh\\ ce+dg & cf+dh\end{pmatrix} .
$$

**Example.** Flip after phase-flip, and phase-flip after flip:

$$
XZ = \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix} = \begin{pmatrix}0\cdot1+1\cdot0 & 0\cdot0+1\cdot(-1)\\ 1\cdot1+0\cdot0 & 1\cdot0+0\cdot(-1)\end{pmatrix} = \begin{pmatrix}0&-1\\1&0\end{pmatrix},
$$

$$
ZX = \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix} = \begin{pmatrix}0&1\\-1&0\end{pmatrix} .
$$

They are different: $XZ = -ZX$. **The order of operations matters.** With ordinary numbers $3\times5 = 5\times3$ always; with operators, usually not.

The difference is measured by the **commutator**

$$
[A,B] = AB - BA .
$$

If $[A,B] = 0$ the operators **commute** and the order does not matter. Here $[X,Z] = XZ - ZX = \begin{pmatrix}0&-2\\2&0\end{pmatrix}$, which is not zero.

This is not a technicality. In quantum theory, two quantities whose operators do not commute cannot both have sharp values at once. Position and momentum are the famous example. The uncertainty principle is, at bottom, a statement about commutators.

## Outer products: a column times a row

A bra times a ket, $\langle\phi|\psi\rangle$ (row times column), is a number. The other way round, a ket times a bra, $|\psi\rangle\langle\phi|$ (column times row), is a **matrix**, called an **outer product**:

$$
\begin{pmatrix}a\\b\end{pmatrix}\begin{pmatrix}c^* & d^*\end{pmatrix} = \begin{pmatrix}a\,c^* & a\,d^*\\ b\,c^* & b\,d^*\end{pmatrix} .
$$

What does it do to a vector? Just slide the brackets along:

$$
\big(|\psi\rangle\langle\phi|\big)|\chi\rangle = |\psi\rangle\,\langle\phi|\chi\rangle .
$$

It measures how much of $|\chi\rangle$ lies along $|\phi\rangle$ (the number $\langle\phi|\chi\rangle$) and outputs that much of $|\psi\rangle$.

**Examples on a qubit:**

$$
|0\rangle\langle0| = \begin{pmatrix}1&0\\0&0\end{pmatrix},\quad |1\rangle\langle1| = \begin{pmatrix}0&0\\0&1\end{pmatrix},\quad |0\rangle\langle1| = \begin{pmatrix}0&1\\0&0\end{pmatrix},\quad |+\rangle\langle+| = \frac12\begin{pmatrix}1&1\\1&1\end{pmatrix} .
$$

- $|0\rangle\langle0|$ keeps the $|0\rangle$ part of a vector and throws away the rest. It is a **projector**.
- $|0\rangle\langle0| + |1\rangle\langle1| = \mathbb 1$: this is the completeness relation from the Hilbert-space chapter, now visibly true.
- $|0\rangle\langle1|$ sends $|1\rangle$ to $|0\rangle$ and kills $|0\rangle$.

**Every operator is a sum of outer products.** Using completeness on both sides, $A = \mathbb 1A\mathbb 1 = \sum_{j,k}|j\rangle\langle j|A|k\rangle\langle k|$, so

$$
A = \sum_{j,k} A_{jk}\,|j\rangle\langle k| .
$$

For example $X = |0\rangle\langle1| + |1\rangle\langle0|$ and $Z = |0\rangle\langle0| - |1\rangle\langle1|$. Physicists switch freely between this way of writing and the grid of numbers.

## The adjoint, or dagger

The **adjoint** of a matrix, written $A^\dagger$ and read "A dagger", is its **conjugate transpose**: flip the grid over its main diagonal (rows become columns) and conjugate every entry.

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}^\dagger = \begin{pmatrix}a^*&c^*\\b^*&d^*\end{pmatrix},\qquad\text{e.g. }\ \begin{pmatrix}1 & 2i\\ 3 & 4\end{pmatrix}^\dagger = \begin{pmatrix}1 & 3\\ -2i & 4\end{pmatrix} .
$$

You have already met it: the bra $\langle\psi|$ is the dagger of the ket $|\psi\rangle$ (a column turned into a conjugated row).

**What it is for.** The dagger lets an operator jump from one side of a bracket to the other:

$$
\langle\phi|\big(A|\psi\rangle\big) = \big(A^\dagger|\phi\rangle\big)^\dagger|\psi\rangle .
$$

Equivalently: the bra that goes with the ket $A|\psi\rangle$ is $\langle\psi|A^\dagger$. (*Proof in components:* the left side is $\sum_{j,k}\phi_j^*A_{jk}\psi_k$. The $k$-th entry of $A^\dagger|\phi\rangle$ is $\sum_j A_{jk}^*\phi_j$; conjugating it and multiplying by $\psi_k$ gives the same double sum.)

**Rules**, each checkable by writing out entries:

- $(A^\dagger)^\dagger = A$, $\ (A+B)^\dagger = A^\dagger + B^\dagger$, $\ (cA)^\dagger = c^*A^\dagger$.
- $(AB)^\dagger = B^\dagger A^\dagger$. The order reverses, like putting on socks then shoes and taking off shoes then socks.
- $\big(|\psi\rangle\langle\phi|\big)^\dagger = |\phi\rangle\langle\psi|$.

The next chapter shows that two kinds of operator, those equal to their own dagger ($A^\dagger = A$, **Hermitian**) and those whose dagger undoes them ($U^\dagger U = \mathbb 1$, **unitary**), run the whole of quantum theory.

## The trace

The **trace** of a square matrix is the sum of its diagonal entries:

$$
\mathrm{tr}\begin{pmatrix}a&b\\c&d\end{pmatrix} = a + d .
$$

Examples: $\mathrm{tr}\,\mathbb 1 = 2$ for a qubit ($d$ in dimension $d$), $\mathrm{tr}\,X = 0$, $\mathrm{tr}\,Z = 1 - 1 = 0$, $\mathrm{tr}\,|+\rangle\langle+| = \tfrac12+\tfrac12 = 1$.

**Rules:**

- $\mathrm{tr}(A+B) = \mathrm{tr}A + \mathrm{tr}B$ and $\mathrm{tr}(cA) = c\,\mathrm{tr}A$.
- **Cyclic rule:** $\mathrm{tr}(AB) = \mathrm{tr}(BA)$, even though $AB\ne BA$ in general. *Proof:* $\mathrm{tr}(AB) = \sum_j(AB)_{jj} = \sum_j\sum_mA_{jm}B_{mj}$, and $\mathrm{tr}(BA) = \sum_m\sum_jB_{mj}A_{jm}$, which is the same list of products added in a different order.
- **Trace of an outer product:** $\mathrm{tr}\,|\psi\rangle\langle\phi| = \langle\phi|\psi\rangle$. (The diagonal entries are $\psi_j\phi_j^*$; their sum is $\langle\phi|\psi\rangle$.)

A consequence of the cyclic rule is that the trace does not depend on which basis the matrix is written in. And the last rule gives a handy way to write Born-rule probabilities, which we will use constantly:

$$
\langle\psi|P|\psi\rangle = \mathrm{tr}\big(P\,|\psi\rangle\langle\psi|\big) .
$$


## Same operator, different basis

A matrix depends on the basis, just as a vector's coordinates do. The operator is the real thing; the grid of numbers is its description from one point of view.

Example: write $Z$ in the basis $\{|+\rangle,|-\rangle\}$, using $A_{jk} = \langle j|A|k\rangle$. Since $Z|+\rangle = |-\rangle$ and $Z|-\rangle = |+\rangle$:

$$
\langle+|Z|+\rangle = \langle+|-\rangle = 0,\quad \langle+|Z|-\rangle = \langle+|+\rangle = 1,\quad \langle-|Z|+\rangle = 1,\quad \langle-|Z|-\rangle = 0 .
$$

So in the $\pm$ basis, $Z$ has the matrix $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, the same grid that $X$ has in the $0/1$ basis. "Phase flip in one basis is bit flip in the other." The Hadamard operator, which swaps the two bases, converts one into the other: $HZH = X$ and $HXH = Z$.

## Worked problems

**1. Hadamard twice.** Show that $HH = \mathbb 1$.

$$
HH = \frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix} = \frac12\begin{pmatrix}1+1 & 1-1\\ 1-1 & 1+1\end{pmatrix} = \begin{pmatrix}1&0\\0&1\end{pmatrix} .
$$

**2. Building Y.** Show that $Y = iXZ$.

From above, $XZ = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$, so $iXZ = \begin{pmatrix}0&-i\\ i&0\end{pmatrix} = Y$. ✓

**3. A commutator.** Compute $[X,Y]$.

$XY = \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix} = \begin{pmatrix}i&0\\0&-i\end{pmatrix} = iZ$, and $YX = \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix} = \begin{pmatrix}-i&0\\0&i\end{pmatrix} = -iZ$. So $[X,Y] = 2iZ$.

**4. An outer product at work.** Apply $|+\rangle\langle0|$ to $|\psi\rangle = \tfrac35|0\rangle + \tfrac45|1\rangle$.

$|+\rangle\langle0|\psi\rangle = \tfrac35|+\rangle$. It reads off the $|0\rangle$-coordinate and outputs that much of $|+\rangle$.

**5. Dagger of a product.** Check $(XZ)^\dagger = Z^\dagger X^\dagger$.

$(XZ)^\dagger = \begin{pmatrix}0&-1\\1&0\end{pmatrix}^\dagger = \begin{pmatrix}0&1\\-1&0\end{pmatrix}$. Both $X$ and $Z$ are their own daggers (real and symmetric), so $Z^\dagger X^\dagger = ZX = \begin{pmatrix}0&1\\-1&0\end{pmatrix}$. ✓

**6. Trace.** Compute $\mathrm{tr}(XZ)$ and $\mathrm{tr}(ZX)$. Both are $0$, as the cyclic rule demands.

<div class="takeaways">
<h6>Key takeaways</h6>

1. An operator turns vectors into vectors; quantum operators are linear, $A(a|u\rangle+b|v\rangle)=aA|u\rangle+bA|v\rangle$.
2. Its matrix has $A|k\rangle$ as column $k$, and entries $A_{jk}=\langle j|A|k\rangle$.
3. Matrix products follow row-times-column; in $AB$ the right-hand operator acts first. Usually $AB\neq BA$; the commutator $[A,B]=AB-BA$ measures the difference.
4. Outer products $|\psi\rangle\langle\phi|$ are matrices; every operator is $\sum_{jk}A_{jk}|j\rangle\langle k|$.
5. Dagger = conjugate transpose; $(AB)^\dagger=B^\dagger A^\dagger$; the bra of $A|\psi\rangle$ is $\langle\psi|A^\dagger$.
6. Trace = sum of the diagonal; $\mathrm{tr}(AB)=\mathrm{tr}(BA)$ and $\mathrm{tr}|\psi\rangle\langle\phi|=\langle\phi|\psi\rangle$.

</div>
