---
title: "Vectors and Inner Products"
key: "Vectors and Inner Products"
part: "foundations"
order: 2
summary: "Vectors as arrows and as lists of numbers, bases and coordinates, lengths and angles, complex vectors, and Dirac's kets and bras."
plain: "A vector is an arrow, and you can describe an arrow by a list of numbers: how far it goes in each direction. Quantum states are vectors. The only twist is that their numbers are complex. The inner product is a way of combining two vectors into a single number that measures how much they overlap. For quantum states that overlap, squared, is a probability. Physicists write vectors as kets, like |ψ⟩, and the inner product of two of them as a bracket, ⟨φ|ψ⟩."
refs: ["L. Susskind and A. Friedman, *Quantum Mechanics: The Theoretical Minimum* (Basic Books, 2014), lectures 1–2", "G. Strang, *Introduction to Linear Algebra*, 5th ed. (Wellesley-Cambridge, 2016), ch. 1", "M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §2.1.1–2.1.4"]
labs: ["basis_switcher_lab"]
minutes: 12
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=vectors-and-inner-products"
---
## Arrows and lists of numbers

On a flat map, "walk 3 steps east and 4 steps north" describes a **vector**: something with a size and a direction. Draw it as an arrow from where you start to where you end up.

Choose two reference directions, east and north. Then the arrow is completely described by two numbers, its **components**, which we stack in a column:

$$
\vec v = \begin{pmatrix}3\\4\end{pmatrix} .
$$

The top number is the east component, the bottom number the north component. The order matters: $\begin{pmatrix}4\\3\end{pmatrix}$ is a different arrow.

Nothing stops us using more than two numbers. Positions in a room need three: $\begin{pmatrix}x\\y\\z\end{pmatrix}$. And mathematics is happy with columns of any length $d$, even if we can no longer draw them. The number of components is the **dimension**. Quantum theory uses columns of length 2 for the simplest systems, and columns of length $2^{50}$ (about a million billion) for a modest quantum computer. All the rules below work the same in any dimension.

## Adding and stretching

There are two basic things you can do with vectors.

**Add them**, component by component:

$$
\begin{pmatrix}3\\4\end{pmatrix} + \begin{pmatrix}1\\-2\end{pmatrix} = \begin{pmatrix}3+1\\4-2\end{pmatrix} = \begin{pmatrix}4\\2\end{pmatrix} .
$$

In the picture, you walk along the first arrow and then along the second; the sum is the arrow from start to finish.

**Multiply them by a number** (called a **scalar**), which multiplies every component:

$$
2\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}6\\8\end{pmatrix},\qquad -1\cdot\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}-3\\-4\end{pmatrix} .
$$

A positive number stretches or shrinks the arrow; a negative number also flips it round.

Combining the two operations gives a **linear combination**, $a\vec u + b\vec v$ for numbers $a,b$. This idea is the mathematical heart of quantum theory. When physicists say a system is in a **superposition** of two states, they mean exactly this: its state vector is a linear combination of two other state vectors.

## Bases and coordinates

The two arrows

$$
\vec e_1 = \begin{pmatrix}1\\0\end{pmatrix},\qquad \vec e_2 = \begin{pmatrix}0\\1\end{pmatrix}
$$

("one step east" and "one step north") let us build every vector in the plane:

$$
\begin{pmatrix}x\\y\end{pmatrix} = x\,\vec e_1 + y\,\vec e_2 .
$$

A set of vectors with this property, such that every vector can be built from them **in exactly one way**, is called a **basis**. The numbers used in the recipe ($x$ and $y$ here) are the vector's **coordinates** in that basis. The number of vectors in any basis is always the same, and equals the dimension.

**A space has many bases.** Turn the reference directions by $45^\circ$:

$$
\vec f_1 = \frac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\qquad \vec f_2 = \frac{1}{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix} .
$$

(The $\frac1{\sqrt2}$ makes each of them one step long; see the next section.) The same arrow $\begin{pmatrix}3\\4\end{pmatrix}$ can be written in this new basis as

$$
\begin{pmatrix}3\\4\end{pmatrix} = \frac{7}{\sqrt2}\,\vec f_1 - \frac{1}{\sqrt2}\,\vec f_2 .
$$

Check: $\frac7{\sqrt2}\cdot\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = \begin{pmatrix}3.5\\3.5\end{pmatrix}$ and $-\frac1{\sqrt2}\cdot\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix} = \begin{pmatrix}-0.5\\0.5\end{pmatrix}$, which add up to $\begin{pmatrix}3\\4\end{pmatrix}$. ✓ (How to find the numbers $\frac7{\sqrt2}$ and $-\frac1{\sqrt2}$ without guessing is shown two sections below.)

**The lesson:** the arrow is the real thing; its list of numbers depends on which basis you chose. In quantum theory, choosing a basis will turn out to mean choosing *which measurement* you are talking about. The same state looks different when described from the point of view of different measurements.

## Length, angle and the dot product

For real vectors the **dot product** multiplies matching components and adds the results:

$$
\vec u\cdot\vec v = u_1v_1 + u_2v_2 + \cdots + u_dv_d .
$$

Example: $\begin{pmatrix}3\\4\end{pmatrix}\cdot\begin{pmatrix}1\\-2\end{pmatrix} = 3 - 8 = -5$.

The dot product of a vector with itself is its length squared (this is Pythagoras again):

$$
|\vec v| = \sqrt{\vec v\cdot\vec v},\qquad \text{e.g. } \left|\begin{pmatrix}3\\4\end{pmatrix}\right| = \sqrt{9+16} = 5 .
$$

Geometrically, $\vec u\cdot\vec v = |\vec u|\,|\vec v|\cos\theta$, where $\theta$ is the angle between the arrows. So the dot product measures **how much two arrows point the same way**:

- same direction: $\cos\theta = 1$, the dot product is as big as it can be;
- at right angles: $\cos\theta = 0$, the dot product is **zero**;
- opposite: $\cos\theta = -1$.

Two vectors with zero dot product are called **orthogonal** (perpendicular). Example: $\begin{pmatrix}1\\1\end{pmatrix}\cdot\begin{pmatrix}1\\-1\end{pmatrix} = 1 - 1 = 0$.

A vector of length 1 is a **unit vector**. Any non-zero vector can be made into one by dividing by its length, which is called **normalising** it: $\frac15\begin{pmatrix}3\\4\end{pmatrix}$ has length 1.

A basis whose vectors are all unit vectors and all orthogonal to each other is called **orthonormal**. Both bases in the previous section are orthonormal.

## Complex vectors and the inner product

Quantum states are vectors whose components are **complex** numbers, for example $\frac{1}{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$.

The dot product needs a small repair before it works for these. Try the naive rule on $\begin{pmatrix}1\\i\end{pmatrix}$:

$$
1\cdot1 + i\cdot i = 1 + i^2 = 0 .
$$

A vector that is clearly not zero would have length zero. That is nonsense. The cure is to take the **complex conjugate of the first vector's components** before multiplying. This is the **inner product**:

$$
\langle u, v\rangle = u_1^*v_1 + u_2^*v_2 + \cdots + u_d^*v_d .
$$

Now the inner product of a vector with itself is a sum of squared lengths, $u_k^*u_k = |u_k|^2$, which can never be negative:

$$
\langle v,v\rangle = |v_1|^2 + |v_2|^2 + \cdots + |v_d|^2 \ \ge\ 0 .
$$

For $\begin{pmatrix}1\\i\end{pmatrix}$: $|1|^2 + |i|^2 = 1+1 = 2$, so its length is $\sqrt2$, and $\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$ is a unit vector.

**Two rules to remember.** Because of the conjugate, the order now matters:

$$
\langle u,v\rangle^* = \langle v,u\rangle .
$$

And numbers come out of the two slots differently: out of the second slot unchanged, out of the first slot conjugated,

$$
\langle u, c\,v\rangle = c\,\langle u,v\rangle,\qquad \langle c\,u, v\rangle = c^*\langle u,v\rangle .
$$

Check the first rule with numbers: $u = \begin{pmatrix}1\\i\end{pmatrix}$, $v = \begin{pmatrix}2\\1\end{pmatrix}$. Then $\langle u,v\rangle = 1\cdot2 + (-i)\cdot1 = 2 - i$, and $\langle v,u\rangle = 2\cdot1 + 1\cdot i = 2 + i$. These are indeed conjugates. ✓

## Dirac notation: kets and bras

Physicists use a compact notation invented by Paul Dirac. It looks odd at first and quickly becomes indispensable.

**Kets.** A column vector is written $|\psi\rangle$ and called a **ket**. The symbol inside is just a name. For a two-component system (a **qubit**) six kets have standard names:

$$
|0\rangle = \begin{pmatrix}1\\0\end{pmatrix},\quad |1\rangle = \begin{pmatrix}0\\1\end{pmatrix},\quad |+\rangle = \frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\quad |-\rangle = \frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix},\quad |{+i}\rangle = \frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix},\quad |{-i}\rangle = \frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix} .
$$

**Bras.** For each ket there is a **bra** $\langle\psi|$: the same numbers, conjugated, and laid out as a **row**. (Turning a column into a conjugated row is called taking the **conjugate transpose**.)

$$
|\psi\rangle = \begin{pmatrix}a\\b\end{pmatrix}\quad\Longrightarrow\quad \langle\psi| = \begin{pmatrix}a^* & b^*\end{pmatrix} .
$$

**Brackets.** A row times a column (multiply matching entries and add) is a single number, and this is exactly the inner product. A bra next to a ket makes a "bra-ket", a bracket:

$$
\langle\phi|\psi\rangle = \begin{pmatrix}c^* & d^*\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix} = c^*a + d^*b \qquad\text{for } |\phi\rangle = \begin{pmatrix}c\\d\end{pmatrix} .
$$

The pun is Dirac's own.

**Practice with the named kets:**

- $\langle0|1\rangle = 1\cdot0 + 0\cdot1 = 0$: orthogonal.
- $\langle+|-\rangle = \frac12(1\cdot1 + 1\cdot(-1)) = 0$: orthogonal.
- $\langle0|+\rangle = 1\cdot\frac1{\sqrt2} + 0 = \frac1{\sqrt2}$: they overlap partly.
- $\langle{+i}|{-i}\rangle$: the bra of $|{+i}\rangle$ is $\frac1{\sqrt2}(1,\ -i)$, so $\langle{+i}|{-i}\rangle = \frac12\big(1\cdot1 + (-i)(-i)\big) = \frac12(1 + i^2) = 0$: orthogonal.

So $\{|0\rangle,|1\rangle\}$, $\{|+\rangle,|-\rangle\}$ and $\{|{+i}\rangle,|{-i}\rangle\}$ are three different orthonormal bases of the same two-dimensional space. They correspond to measuring a spin along three different directions, as later chapters explain.

## Finding coordinates with brackets

Here is the promised method for finding coordinates without guessing.

Let $\{|1\rangle, |2\rangle,\dots,|d\rangle\}$ be an orthonormal basis. That means

$$
\langle j|k\rangle = \delta_{jk},\qquad\text{where } \delta_{jk} = \begin{cases}1 & j = k\\ 0 & j\ne k\end{cases}
$$

(the symbol $\delta_{jk}$, the **Kronecker delta**, is just shorthand for "1 if the labels match, 0 if not").

Write a vector in this basis with unknown coordinates: $|\psi\rangle = c_1|1\rangle + c_2|2\rangle + \cdots + c_d|d\rangle$. Now take the bracket with $\langle j|$ on both sides. Every term with $k\ne j$ gives zero, and the term with $k = j$ gives $c_j$:

$$
\langle j|\psi\rangle = c_1\langle j|1\rangle + \cdots + c_d\langle j|d\rangle = c_j .
$$

**The coordinate along a basis vector is the bracket with that basis vector.**

**Example.** Write $|0\rangle$ in the basis $\{|+\rangle,|-\rangle\}$. The coordinates are $\langle+|0\rangle = \frac1{\sqrt2}$ and $\langle-|0\rangle = \frac1{\sqrt2}$, so

$$
|0\rangle = \frac1{\sqrt2}|+\rangle + \frac1{\sqrt2}|-\rangle .
$$

Check: $\frac1{\sqrt2}\cdot\frac1{\sqrt2}\big[(1,1) + (1,-1)\big] = \frac12(2,0) = (1,0)$. ✓ Likewise $|1\rangle = \frac1{\sqrt2}|+\rangle - \frac1{\sqrt2}|-\rangle$.

The same works for the arrow $(3,4)$ in the $45^\circ$ basis from earlier: $\vec f_1\cdot(3,4) = \frac{3+4}{\sqrt2} = \frac7{\sqrt2}$ and $\vec f_2\cdot(3,4) = \frac{3-4}{\sqrt2} = -\frac1{\sqrt2}$.

## Unit vectors and a first look at the Born rule

In quantum theory, a state is a **unit vector**: $\langle\psi|\psi\rangle = 1$. If its coordinates in some orthonormal basis are $c_1,\dots,c_d$, then (using the result of the previous section)

$$
\langle\psi|\psi\rangle = |c_1|^2 + |c_2|^2 + \cdots + |c_d|^2 = 1 .
$$

The squared lengths of the coordinates are non-negative numbers adding up to 1. That is exactly what a list of probabilities looks like, and that is no coincidence. The central rule of quantum theory, the **Born rule**, says:

> If you measure a system in state $|\psi\rangle$ in a way that corresponds to the orthonormal basis $\{|k\rangle\}$, you get outcome $k$ with probability $|c_k|^2 = |\langle k|\psi\rangle|^2$.

**Example.** $|\psi\rangle = \frac{\sqrt3}{2}|0\rangle + \frac i2|1\rangle$. First check that it is a unit vector: $\frac34 + \frac14 = 1$. ✓

- Measured in the $\{|0\rangle,|1\rangle\}$ basis: $p(0) = \frac34$, $p(1) = \frac14$.
- Measured in the $\{|+\rangle,|-\rangle\}$ basis: $\langle+|\psi\rangle = \frac1{\sqrt2}\big(\frac{\sqrt3}2 + \frac i2\big)$. Its squared length is $\frac12\big(\frac34+\frac14\big) = \frac12$. Similarly $p(-) = \frac12$.

The same state gives a lopsided result for one measurement and a fair coin for another. The chapter on the formalism states this rule properly and explains what happens to the state afterwards.

## Worked problems

**1. Normalise.** Turn $\begin{pmatrix}1\\2i\end{pmatrix}$ into a unit vector.

Length squared: $|1|^2 + |2i|^2 = 1 + 4 = 5$. Divide by $\sqrt5$: $\frac1{\sqrt5}\begin{pmatrix}1\\2i\end{pmatrix}$.

**2. Orthogonal or not?** Are $|u\rangle = \frac1{\sqrt5}\begin{pmatrix}1\\2i\end{pmatrix}$ and $|v\rangle = \frac1{\sqrt5}\begin{pmatrix}2\\i\end{pmatrix}$ orthogonal?

$\langle u|v\rangle = \frac15\big(1\cdot2 + (2i)^*\cdot i\big) = \frac15\big(2 + (-2i)(i)\big) = \frac15(2 + 2) = \frac45$. Not orthogonal. (Forgetting the conjugate would give $\frac15(2 + 2i\cdot i) = 0$, the wrong answer, which shows why the conjugate matters.)

**3. A vector orthogonal to a given one.** Find a unit vector orthogonal to $|\psi\rangle = a|0\rangle + b|1\rangle$ (with $|a|^2+|b|^2=1$).

Try $|\psi^\perp\rangle = -b^*|0\rangle + a^*|1\rangle$. Then $\langle\psi|\psi^\perp\rangle = a^*(-b^*) + b^*a^* = 0$. ✓ And its length squared is $|b|^2 + |a|^2 = 1$. ✓ This formula is used often.

**4. A rotated basis.** For an angle $\theta$, write $|\psi\rangle = \cos\theta\,|0\rangle + \sin\theta\,|1\rangle$ in the $\pm$ basis.

$\langle+|\psi\rangle = \frac{\cos\theta+\sin\theta}{\sqrt2}$ and $\langle-|\psi\rangle = \frac{\cos\theta-\sin\theta}{\sqrt2}$. The probabilities of $\pm$ are $\frac12(1\pm2\sin\theta\cos\theta) = \frac12(1\pm\sin2\theta)$. At $\theta = 45^\circ$ the state is $|+\rangle$ and $p(+) = 1$. ✓

**5. Order matters.** Show that $\langle u|v\rangle$ is real when $u$ and $v$ have only real components, so that for real vectors the inner product is the ordinary dot product.

Conjugating a real number does nothing, so $\langle u|v\rangle = \sum u_kv_k = \vec u\cdot\vec v$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A vector is an arrow; in a chosen basis it becomes a column of numbers (its coordinates).
2. Vectors are added and scaled component by component. A linear combination is what physicists call a superposition.
3. The inner product $\langle u|v\rangle=\sum_k u_k^*v_k$ conjugates the first vector, so that $\langle v|v\rangle=\sum|v_k|^2\ge0$.
4. Ket $|\psi\rangle$ = column; bra $\langle\psi|$ = conjugated row; bracket $\langle\phi|\psi\rangle$ = a number.
5. In an orthonormal basis the coordinates are brackets: $c_k=\langle k|\psi\rangle$.
6. A state is a unit vector, and the Born rule gives outcome $k$ with probability $|\langle k|\psi\rangle|^2$.

</div>
