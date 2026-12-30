---
title: "Quantum Information Theory"
key: "Quantum Information Theory"
part: "information"
order: 13
summary: "Shannon entropy from three simple requirements, joint and conditional entropy and mutual information, von Neumann entropy and its properties, negative conditional entropy, the Holevo bound, random access codes and Schumacher compression."
plain: "Information can be measured: a surprising event carries more of it than an expected one, and the average surprise is the entropy. Quantum states have an entropy too, and some of its properties are strange: a pair of entangled particles can be in a perfectly known state while each particle alone is maximally uncertain. Despite the infinite variety of qubit states, one qubit can never carry more than one bit of retrievable information, though in some games it beats a bit."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 11–12", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 3 and 5", "M. M. Wilde, *Quantum Information Theory*, 2nd ed. (Cambridge, 2017)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["porac_game", "compression_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-information-theory"
---
## How much information is in an event?

How much do you learn when an event $A$ happens? Ask for three reasonable things:

1. It depends only on the probability $p(A)$.
2. It changes smoothly with $p(A)$.
3. For **independent** events, information adds: $I(A\text{ and }B) = I(A) + I(B)$ when $p(AB) = p(A)p(B)$.

Rule 3 says $I$ turns products into sums: that is a logarithm. The only solution is

$$
I(A) = -\log_2p(A)\ \text{bits} .
$$

A certain event ($p = 1$) carries 0 bits; a fair coin flip carries 1 bit; a one-in-a-million event carries about 20 bits. **Rare events are informative**: "India beat the Netherlands" tells you little about cricket but a lot about football.

**Shannon entropy** is the average information of a random variable $X$:

$$
H(X) = -\sum_xp(x)\log_2p(x)\qquad(\text{with } 0\log0 = 0) .
$$

It lies between 0 (one outcome certain) and $\log_2d$ (all $d$ outcomes equally likely). For a coin with bias $p$ it is the **binary entropy**

$$
h(p) = -p\log_2p - (1-p)\log_2(1-p),
$$

maximal, 1 bit, at $p = \frac12$.

**What it means (Shannon's coding theorem).** $H(X)$ is the number of bits per symbol needed to compress a long sequence of independent samples of $X$. English text has about 1–1.5 bits per letter, far below the 4.7 bits of 26 equally likely letters, which is why it compresses so well.

## Two variables

For two random variables $X$ and $Y$:

$$
H(X,Y) = -\sum_{x,y}p(x,y)\log_2p(x,y),\qquad H(X|Y) = H(X,Y) - H(Y),\qquad H(X{:}Y) = H(X) + H(Y) - H(X,Y) .
$$

- $H(X,Y)$, the **joint entropy**: the uncertainty about the pair.
- $H(X|Y)$, the **conditional entropy**: the uncertainty about $X$ left once $Y$ is known. Classically it is never negative.
- $H(X{:}Y)$, the **mutual information**: the overlap of the two circles in a Venn diagram. It is zero exactly when $X$ and $Y$ are independent, and at most $H(X)$, reached when $Y$ determines $X$.

*Example.* Alice encodes a random bit $x = \pm1$ as $|+\rangle$ or $|-\rangle$.
- If Bob measures $X$: his result always equals Alice's bit, $p(x,y) = \frac12\delta_{xy}$, so $H(X{:}Y) = 1 + 1 - 1 = 1$ bit. He learns everything.
- If Bob measures $Z$: every pair has probability $\frac14$, $H(X,Y) = 2$, so $H(X{:}Y) = 1 + 1 - 2 = 0$. He learns nothing.

## Von Neumann entropy

The quantum version replaces probabilities by the eigenvalues $\lambda_x$ of the density matrix:

$$
S(\rho) = -\mathrm{tr}\,\rho\log_2\rho = -\sum_x\lambda_x\log_2\lambda_x .
$$

(The logarithm of a matrix is taken eigenvalue by eigenvalue.) Examples:
- a pure state has eigenvalues $1, 0, \dots$: $S = 0$;
- $\frac12|0\rangle\langle0| + \frac12|1\rangle\langle1|$: $S = 1$ bit;
- $p|\psi\rangle\langle\psi| + (1-p)|\psi^\perp\rangle\langle\psi^\perp|$: $S = h(p)$.

$S(\rho)$ equals the Shannon entropy of measuring in $\rho$'s eigenbasis, and it is the **smallest** Shannon entropy of any projective measurement on $\rho$.

**Properties.**
1. $S\ge0$, with equality iff $\rho$ is pure.
2. For $n$ qubits $S\le n$, with equality iff $\rho = \mathbb 1/2^n$.
3. **Additivity:** $S(\rho_A\otimes\rho_B) = S(\rho_A) + S(\rho_B)$ (eigenvalues multiply, so logs add).
4. **Concavity:** mixing raises entropy, $S(\sum p_i\rho_i)\ge\sum p_iS(\rho_i)$.
5. **Subadditivity:** $S(A,B)\le S(A) + S(B)$; and **Araki–Lieb:** $S(A,B)\ge|S(A) - S(B)|$.
6. **Strong subadditivity** (Lieb and Ruskai, 1973): $S(A,B,C) + S(B)\le S(A,B) + S(B,C)$, the deepest inequality of the subject.
7. **For a pure state of $AB$:** $S(A) = S(B)$ (from the Schmidt decomposition, [*Quantum Entanglement*](/information/quantum-entanglement/)).

## Negative conditional entropy

Define $S(A|B) = S(A,B) - S(B)$, as classically. For a **pure entangled** state the whole is perfectly known, $S(A,B) = 0$, but each half is uncertain, $S(B) > 0$. So

$$
S(A|B) = -S(B) < 0 .
$$

**Knowing the whole better than its parts** has no classical counterpart: classically $H(X|Y)\ge0$ always. For $|\Phi^+\rangle$, $S(A|B) = -1$; for $\sqrt{\frac23}|00\rangle + \sqrt{\frac13}|11\rangle$, $S(A|B) = -h(\frac13)\approx-0.918$.

**It has a meaning.** $-S(A|B)$ (the **coherent information**) is a lower bound on how many Bell pairs can be distilled. In **state merging** (Horodecki, Oppenheim and Winter, 2005), negative conditional entropy means Bob ends up with spare entanglement for future use while receiving Alice's share of a state.

## The Holevo bound

Alice encodes a message $x$ (chosen with probability $p(x)$) into a state $\rho_x$; Bob measures and gets $y$. The most Bob can learn, $\max H(X{:}Y)$ over all measurements, is the **accessible information**. **Holevo's theorem (1973):**

$$
H(X{:}Y)\ \le\ \chi\equiv S(\rho) - \sum_xp(x)S(\rho_x),\qquad \rho = \sum_xp(x)\rho_x .
$$

For $n$ qubits, $\chi\le S(\rho)\le n$. So **$n$ qubits can carry at most $n$ bits of retrievable classical information**, even though describing an $n$-qubit pure state takes $2^{n+1} - 2$ real numbers. The bound is reached by sending orthogonal pure states. Over many uses with clever coding it is achievable (Holevo, Schumacher and Westmoreland), so $\chi$ is the classical capacity ([*Quantum Shannon Theory*](/information/quantum-shannon-theory/)).

*Example: the tetrahedron.* Send one of four qubit states pointing to the corners of a regular tetrahedron on the Bloch sphere, each with probability $\frac14$: $|0\rangle$ and $\sqrt{\frac13}|0\rangle + \sqrt{\frac23}e^{2\pi ik/3}|1\rangle$ for $k = 0, 1, 2$. Their average is $\mathbb 1/2$, so $\chi = 1$ bit. Yet no single measurement extracts a full bit; the best gets about 0.415 bits. Holevo's bound need not be reachable in one shot.

## Random access codes: one qubit beats one bit

**The game.** Alice gets two random bits $x_0x_1$ and may send Bob **one** bit or qubit. Bob is then asked for one of them, $x_y$, chosen at random. Score: the average success probability.

**Classically**, the best is to send $x_0$. Bob is right whenever he's asked for $x_0$, and half the time when asked for $x_1$: success $\frac34$.

**Quantumly**, Alice sends one of four states in the $x$–$z$ plane of the Bloch sphere, each $45°$ from both axes:

$$
|\psi_{00}\rangle = \cos\tfrac\pi8|0\rangle + \sin\tfrac\pi8|1\rangle,\quad |\psi_{01}\rangle = \cos\tfrac\pi8|0\rangle - \sin\tfrac\pi8|1\rangle,\quad |\psi_{11}\rangle = |\psi_{00}^\perp\rangle,\quad |\psi_{10}\rangle = |\psi_{01}^\perp\rangle .
$$

Bob measures $Z$ to get $x_0$ and $X$ to get $x_1$ (outcome $+1$ means 0). Every state makes $45°$ with the axis Bob measures, so he is right with probability

$$
\cos^2\tfrac\pi8 = \tfrac12 + \tfrac1{2\sqrt2}\approx0.854 > \tfrac34 .
$$

One qubit can't carry two bits (Holevo), but it can hold both "in superposition" well enough to beat any single classical bit at this game. The number $\cos^2\frac\pi8$ is the same as the best CHSH winning probability: the [*Parity-oblivious coding*](/foundations/generalised-contextuality/#lab-porac_game) lab explores a close relative.

## Schumacher compression

A source emits pure states $|\psi_x\rangle$ with probabilities $p(x)$; its average state is $\rho$. **Schumacher (1995):** a long run of $n$ emissions can be squeezed into about $nS(\rho)$ qubits and unpacked again with fidelity approaching 1, and no fewer qubits will do.

So the von Neumann entropy is the quantum counterpart of Shannon's compression limit. The proof keeps only the **typical subspace**: the strings of eigenvectors whose frequencies match $\rho$'s eigenvalues. There are about $2^{nS(\rho)}$ of them, and together they carry almost all the probability.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Information in an event is $-\log_2p$; Shannon entropy is its average, at most $\log_2d$.
2. $H(X{:}Y)=H(X)+H(Y)-H(X,Y)$ measures what one variable tells about the other.
3. $S(\rho)=-\sum\lambda\log\lambda$: 0 for pure, $\log d$ for maximally mixed; strong subadditivity holds.
4. Entangled pure states have $S(A|B)=-S(B)<0$: the whole is known better than its parts.
5. Holevo: $n$ qubits carry at most $n$ retrievable bits; the quantum random access code wins with $\cos^2\frac\pi8$ vs ¾.

</div>
