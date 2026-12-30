---
title: "The Quantum Fourier Transform and Shor’s Algorithm"
key: "Quantum Fourier Transform and Shor's Algorithm"
part: "information"
order: 9
summary: "The quantum Fourier transform and its circuit, phase estimation, order finding with continued fractions, the reduction from factoring, a worked example, and what it takes to break RSA."
plain: "Factoring a large number is believed to be hopeless for ordinary computers, which is why it protects internet encryption. Shor showed that a quantum computer can factor efficiently by turning the problem into finding the period of a repeating sequence, and finding periods is exactly what a Fourier transform does well. The quantum Fourier transform is exponentially cheaper than its classical cousin, although its output must be read cleverly."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 5", "P. W. Shor, SIAM J. Comput. 26, 1484 (1997)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["shor_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-fourier-transform-and-shor-s-algorithm"
---
## The quantum Fourier transform

On $N = 2^n$ basis states, the **quantum Fourier transform** (QFT) is

$$
\mathrm{QFT}\,|j\rangle = \frac1{\sqrt N}\sum_{k=0}^{N-1}e^{2\pi ijk/N}|k\rangle .
$$

It is the ordinary discrete Fourier transform matrix, divided by $\sqrt N$ to make it unitary. It turns a state concentrated at one position into a wave with "frequency" $j$, and, as for any Fourier transform, a **periodic** pattern into peaks at multiples of $N/\text{period}$.

**Why it's cheap.** Write $j$ in binary, $j = j_1j_2\cdots j_n$, and use binary fractions $0.j_lj_{l+1}\cdots j_n = j_l/2 + j_{l+1}/4 + \cdots$. Then the output **factorises** into one-qubit states:

$$
\mathrm{QFT}|j_1\dots j_n\rangle = \frac{\big(|0\rangle + e^{2\pi i\,0.j_n}|1\rangle\big)\big(|0\rangle + e^{2\pi i\,0.j_{n-1}j_n}|1\rangle\big)\cdots\big(|0\rangle + e^{2\pi i\,0.j_1\dots j_n}|1\rangle\big)}{2^{n/2}} .
$$

Each factor is made by a Hadamard followed by controlled phase rotations $R_k = \mathrm{diag}(1, e^{2\pi i/2^k})$; at the end the qubit order is reversed. Total: $n(n+1)/2$ gates, about $n^2$. The classical fast Fourier transform on $2^n$ numbers needs about $n2^n$ operations: **exponentially more**.

**The catch.** You cannot read out the $2^n$ amplitudes. The QFT is useful only inside algorithms whose final measurement is concentrated on a few outcomes that answer the question.

## Phase estimation

**The problem.** A unitary $U$ has an eigenvector $|u\rangle$ with $U|u\rangle = e^{2\pi i\varphi}|u\rangle$. Estimate the number $\varphi$ (between 0 and 1).

**The method.**
1. Take $t$ extra "counting" qubits, each in $|+\rangle$.
2. From counting qubit $m$, apply controlled-$U^{2^m}$ to $|u\rangle$. Each one kicks back a phase $e^{2\pi i\varphi\,2^m}$ onto its control qubit.
3. The counting register is now

$$
\frac1{2^{t/2}}\sum_{k=0}^{2^t-1}e^{2\pi i\varphi k}|k\rangle\,|u\rangle,
$$

which is exactly $\mathrm{QFT}|\tilde\varphi\rangle$ if $\varphi = \tilde\varphi/2^t$ for a whole number $\tilde\varphi$.

4. Apply the inverse QFT and measure: you get the best $t$-bit approximation of $\varphi$.

With a few extra qubits, $t = n + \lceil\log_2(2 + 1/2\epsilon)\rceil$, the first $n$ bits are right with probability at least $1 - \epsilon$. Phase estimation is the workhorse behind Shor's algorithm, quantum chemistry (energy levels, [*Quantum Simulation*](/information/quantum-simulation/)) and quantum linear-algebra algorithms.

## Order finding

**The order.** For $x$ with no common factor with $N$, the **order** $r$ is the smallest positive number with $x^r\equiv1 \pmod N$. Example: powers of 2 mod 5 are $2, 4, 3, 1$, so the order is 4.

**Turn it into phase estimation.** Let $U|y\rangle = |xy \bmod N\rangle$ (multiply by $x$). Its eigenvectors are

$$
|u_s\rangle = \frac1{\sqrt r}\sum_{k=0}^{r-1}e^{-2\pi isk/r}|x^k \bmod N\rangle,\qquad U|u_s\rangle = e^{2\pi is/r}|u_s\rangle,\qquad s = 0, 1, \dots, r-1 .
$$

(Multiplying by $x$ shifts $k\to k+1$, which the phase factor turns into $e^{2\pi is/r}$.) We can't prepare $|u_s\rangle$ without knowing $r$, but conveniently their average is easy:

$$
\frac1{\sqrt r}\sum_s|u_s\rangle = |1\rangle .
$$

So phase estimation started from $|1\rangle$ returns $s/r$ for a **random** $s$, to about $2\log_2N$ bits.

**Continued fractions** turn the binary estimate into the fraction $s/r$ in lowest terms (like recognising $0.3333\dots$ as $1/3$). Repeating a few times and taking the least common multiple of the denominators gives $r$.

**The cost** is dominated by computing $x^{2^m} \bmod N$ inside the controlled gates, done by repeated squaring: about $(\log N)^3$ gates.

## From order finding to factoring

To factor an odd number $N$ (not a prime power):

1. Pick a random $x < N$. If $\gcd(x, N) > 1$ you've found a factor already.
2. Find the order $r$ of $x$ mod $N$ (the quantum step).
3. If $r$ is even and $x^{r/2}\not\equiv-1 \pmod N$, then

$$
(x^{r/2} - 1)(x^{r/2} + 1) = x^r - 1\equiv0 \pmod N,
$$

while neither bracket is a multiple of $N$. So each bracket shares a factor with $N$, and $\gcd(x^{r/2}\pm1, N)$ are factors.

4. Otherwise try another $x$. Each try succeeds with probability at least $\frac12$.

**Worked example, $N = 15$, $x = 7$.** Powers of 7 mod 15: $7, 49\equiv4, 28\equiv13, 91\equiv1$. So $r = 4$, which is even. $7^2 = 49\equiv4$, not $-1$. The factors are $\gcd(4 - 1, 15) = \gcd(3, 15) = 3$ and $\gcd(4 + 1, 15) = \gcd(5, 15) = 5$. ✓

**Speed.** Shor's algorithm needs about $(\log N)^3$ gates: polynomial in the number of digits. The best classical method (the general number field sieve) takes time growing like $\exp\big(c(\log N)^{1/3}(\log\log N)^{2/3}\big)$: faster than exponential, but far from polynomial. Discrete logarithms, which protect elliptic-curve cryptography, fall to the same technique ([*Hidden Subgroups and Quantum Search*](/information/hidden-subgroups-and-quantum-search/)).

## How big a machine?

Factoring a 2048-bit RSA number needs a few thousand **logical** (error-corrected) qubits performing billions of $T$ gates. With surface-code error correction at physical error rates near $10^{-3}$, published estimates have fallen from about 20 million physical qubits (Gidney and Ekerå, 2019) to under a million running for about a week (Gidney, 2025).

Today's machines have hundreds to a few thousand noisy physical qubits, so RSA is safe for now. But because encrypted data can be stored and decrypted later, governments have already started moving to post-quantum cryptography.

<div class="takeaways">
<h6>Key takeaways</h6>

1. The QFT on $n$ qubits needs about $n^2$ gates because its output is a product state.
2. Phase estimation reads $\varphi$ in $U|u\rangle=e^{2\pi i\varphi}|u\rangle$ via kickback and an inverse QFT.
3. Order finding: phase estimation on $|1\rangle$ gives $s/r$; continued fractions give $r$.
4. Factoring: an even order with $x^{r/2}\not\equiv-1$ gives factors $\gcd(x^{r/2}\pm1,N)$; 15 = 3 × 5 with $x=7$.
5. Polynomial quantum versus sub-exponential classical; RSA-2048 needs on the order of a million physical qubits.

</div>
