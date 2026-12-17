---
title: "Hidden Subgroups and Quantum Search"
key: "Hidden Subgroups and Quantum Search"
part: "information"
order: 10
summary: "Period finding and discrete logarithms, the hidden subgroup problem, quantum counting and amplitude estimation, search in continuous time, proofs of what quantum computers cannot do, and quantum walks."
plain: "Shor's factoring and Grover's search are two members of larger families. Many problems hide a repeating pattern that a quantum Fourier transform can reveal, including the discrete logarithms that protect elliptic-curve cryptography. Search ideas extend to counting solutions and estimating averages quadratically faster. Equally important are proofs of what quantum computers cannot do: for unstructured problems the square-root speed-up is the best possible."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §5.4 and ch. 6", "A. M. Childs and W. van Dam, 'Quantum algorithms for algebraic problems', Rev. Mod. Phys. 82, 1 (2010)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["grover_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=hidden-subgroups-and-quantum-search"
---
## Period finding and discrete logarithms

**Period finding.** A function $f$ on the integers repeats with an unknown period $r$. Query it on a uniform superposition, measure the output (leaving the input in $\sum_j|x_0 + jr\rangle$, a comb with spacing $r$), apply the QFT and measure. Because the Fourier transform of a comb with spacing $r$ is a comb with spacing $2^t/r$, the result is close to a multiple of $2^t/r$, and continued fractions recover $r$. Order finding (Shor) is the case $f(x) = a^x \bmod N$.

**Discrete logarithms.** In a group where $b = g^s$, find the exponent $s$ ("the logarithm of $b$ to base $g$"). Define

$$
f(x_1, x_2) = g^{x_1}b^{-x_2} = g^{x_1 - sx_2} .
$$

It is constant along lines $x_1 - sx_2 = $ const: a two-dimensional period in the direction $(s, 1)$. A two-register QFT produces pairs proportional to $(\ell s/r,\ \ell/r)$, from which $s$ follows. This breaks **Diffie–Hellman** key exchange and **elliptic-curve cryptography** in polynomial time; 256-bit elliptic curves actually need fewer qubits than RSA-2048.

## The hidden subgroup problem

**One problem behind many.** A function $f$ on a group $G$ is constant on the cosets of an unknown subgroup $H$ (shifted copies of it) and different on different cosets. Find $H$.

**Abelian groups (where order of operations doesn't matter): solved.** Superpose, query, Fourier transform over $G$, measure; each run gives a random element "orthogonal" to $H$, and about $\log|G|$ runs pin it down. This single recipe covers Deutsch–Jozsa-type problems, Simon's problem (the group of $n$-bit strings under XOR), period finding, order finding, discrete logarithms and more.

**Non-abelian groups: mostly open.**
- The **dihedral** group (symmetries of a polygon), linked to lattice problems, has only Kuperberg's sub-exponential algorithm, time $2^{O(\sqrt{\log N})}$.
- The **symmetric** group (permutations), linked to graph isomorphism, has no efficient quantum algorithm, and the standard Fourier approach provably fails.

Post-quantum lattice cryptography rests partly on this hardness.

## Quantum counting and amplitude estimation

**Counting.** Grover's iterate is a rotation by $2\theta$, with eigenvalues $e^{\pm2i\theta}$ and $\sin^2\theta = M/N$. Run **phase estimation** on it to estimate $\theta$, and hence the number of solutions $M$, with about $\sqrt N$ queries. Knowing $M$ also tells you how many Grover steps to run.

**Amplitude estimation.** More generally, take any procedure that succeeds with unknown probability $a$. Classically, estimating $a$ to precision $\epsilon$ needs about $1/\epsilon^2$ samples (the usual statistical error $\sqrt{a(1-a)/n}$). Amplitude estimation needs only about $1/\epsilon$ uses: a **quadratic speed-up for Monte Carlo** integration, risk analysis and expectation values.

## Search as continuous-time evolution

**Analog search** (Farhi and Gutmann, 1998). Evolve under the Hamiltonian $H = |x\rangle\langle x| + |\psi\rangle\langle\psi|$, where $|x\rangle$ is the marked item and $|\psi\rangle$ the uniform superposition. Only a two-dimensional subspace matters, and the start state rotates into $|x\rangle$ in time $\frac\pi2\sqrt N$: Grover's speed-up again, without gates.

**Adiabatic search** (Roland and Cerf). Slowly change the Hamiltonian from one whose ground state is $|\psi\rangle$ to one whose ground state is $|x\rangle$:

$$
H(s) = (1 - s)(\mathbb 1 - |\psi\rangle\langle\psi|) + s(\mathbb 1 - |x\rangle\langle x|),\qquad s: 0\to1 .
$$

The adiabatic theorem keeps the system in the ground state if the change is slow compared with the energy gap ([*Adiabatic Theorem and Berry Phase*](/mechanics/adiabatic-theorem-and-berry-phase/)). The smallest gap here is $1/\sqrt N$. Changing $s$ at a constant rate takes time $\sim N$, no better than classical; but **slowing down only near the gap** recovers $\sqrt N$. This links search to adiabatic quantum computing and quantum annealing.

**What it means for NP problems.** Grover over $2^n$ candidate solutions takes about $2^{n/2}$ steps instead of $2^n$: a real but quadratic gain, still exponential. And searching a classical **database** needs the data loaded into quantum-accessible memory, which usually costs as much as the search saves.

## What quantum computers cannot do

**Search needs $\sqrt N$ queries: the hybrid argument** (Bennett, Bernstein, Brassard and Vazirani, 1997). Compare the algorithm's state after $T$ queries with and without a marked item at position $x$. Each query can change the state only by an amount proportional to the amplitude sitting on $x$. Averaged over all $N$ positions, the total change after $T$ queries is at most about $T/\sqrt N$. To succeed the change must be of order 1, so $T\gtrsim\sqrt N$.

**The polynomial method** (Beals, Buhrman, Cleve, Mosca and de Wolf, 1998). After $T$ queries, every amplitude is a polynomial of degree at most $T$ in the input bits, so every probability has degree at most $2T$. Any algorithm computing a Boolean function $f$ therefore needs at least half the (approximate) polynomial degree of $f$. Consequences:
- **Parity** of $N$ bits needs $N/2$ queries: only a factor 2 better than classical.
- **OR** (is any bit 1?) needs about $\sqrt N$: Grover is optimal.
- For **total** functions (no promise), quantum and classical query counts are polynomially related: $D(f) = O(Q(f)^4)$, using Huang's 2019 proof of the sensitivity conjecture.

**Lesson:** exponential speed-ups need a **promise** or hidden structure, as in Simon's and Shor's problems.

## Quantum walks

A **quantum walk** is the quantum version of a random walk on a graph. A random walker spreads diffusively, a distance $\sim\sqrt t$ after time $t$; a quantum walker spreads **ballistically**, $\sim t$, because its paths interfere.

Highlights:
- Childs and colleagues (2003): an **exponential** speed-up for traversing a pair of "glued trees" from one root to the other.
- Ambainis (2004): **element distinctness** (are all $N$ items different?) in $N^{2/3}$ queries, provably optimal.
- Szegedy's framework speeds up any search based on a Markov chain quadratically, and quantum walks are themselves a universal model of computation.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Period finding with the QFT covers order finding and discrete logarithms, breaking Diffie–Hellman and ECC.
2. Abelian hidden subgroup problems are efficiently solvable; dihedral and symmetric-group versions remain hard.
3. Quantum counting via phase estimation on Grover's iterate; amplitude estimation needs $1/\epsilon$ not $1/\epsilon^2$.
4. Hybrid argument: search needs $\sim\sqrt N$; polynomial method: parity needs $N/2$; total functions allow only polynomial gains.
5. Quantum walks: element distinctness in $N^{2/3}$, exponential speed-up on glued trees.

</div>
