---
title: "Quantum Circuits and Universality"
key: "Quantum Circuits and Universality"
part: "information"
order: 2
summary: "Classical logic and complexity classes (P, NP, BQP), the circuit model, CNOT and controlled gates, measuring in any basis, deferred measurement, universal gate sets, and the limits of quantum parallelism."
plain: "Computers are built from a few kinds of simple logic gates wired together. Quantum computers are too: single-qubit rotations plus one two-qubit gate (CNOT) are enough to build any quantum operation. The interesting question is how many gates a task needs, because that decides whether a problem is practical. Some problems believed to be hopeless for ordinary computers, like factoring, need only a modest number of quantum gates."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 3–4", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 7", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["circuit_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-circuits-and-universality"
---
## Classical computation in one page

A **logic gate** takes some input bits and produces output bits: NOT, AND, OR, XOR (written $a\oplus b$, "1 if exactly one is 1", i.e. addition mod 2), NAND (NOT-AND), and FANOUT (copy a bit). A **half adder**, which adds two bits, is XOR for the sum digit plus AND for the carry.

**NAND is universal.** With copying and spare bits, NAND gates alone build every possible Boolean function: NOT $a$ = NAND$(a,a)$, and AND = NOT of NAND. Everything a laptop does reduces to NANDs.

**How hard is a problem?** Count the steps $T(n)$ an algorithm needs as a function of the input size $n$ (the number of bits). Adding two $n$-bit numbers takes a number of steps proportional to $n$. If $T(n)$ grows like a polynomial, $n^k$, the problem is called **feasible**; if it grows like $2^n$, it is hopeless for large $n$.

The main **complexity classes**:
- **P**: solvable in polynomial time.
- **NP**: solutions can be **checked** in polynomial time. Every P problem is in NP. Whether P = NP is a million-dollar Millennium Prize problem; almost everyone believes not.
- **PSPACE**: solvable with polynomial memory, however long it takes.
- **BQP**: solvable by a **quantum** computer in polynomial time, with error probability at most $\frac13$ (repeat to make it tiny).

They nest: $P\subseteq BQP\subseteq PSPACE$.

**Factoring** a number $N$ into primes is in NP (multiply the factors to check) and in BQP (Shor's algorithm, [*Quantum Fourier Transform and Shor's Algorithm*](/information/quantum-fourier-transform-and-shor-s-algorithm/)), but no classical polynomial-time algorithm is known. BQP is **not** believed to contain the hardest NP problems (the "NP-complete" ones).

## The circuit model

**Reading a circuit.** Horizontal wires are qubits, time runs left to right, and boxes are gates. A circuit applying $A$, then $B$, then $C$ performs the matrix product $CBA$ (the first gate acts first, so it sits on the right). A meter symbol is a measurement, and a double wire carries the classical bit it produced.

**CNOT (controlled-NOT)** is the basic two-qubit gate. It flips the second qubit (the target) if and only if the first (the control) is 1:

$$
|c, t\rangle\mapsto|c,\ t\oplus c\rangle,\qquad \mathrm{CNOT} = |0\rangle\langle0|\otimes\mathbb 1 + |1\rangle\langle1|\otimes X .
$$

Read the second form as "if the control is 0, do nothing; if it is 1, apply $X$ to the target".

**Controlled-$U$** generalises this: $|0\rangle\langle0|\otimes\mathbb 1 + |1\rangle\langle1|\otimes U$.

**SWAP** exchanges two qubits and equals three CNOTs, $\mathrm{SWAP} = \mathrm{CNOT}_{12}\,\mathrm{CNOT}_{21}\,\mathrm{CNOT}_{12}$. It is the quantum version of the classical trick for swapping two variables without a spare: $a\leftarrow a\oplus b$, $b\leftarrow a\oplus b$, $a\leftarrow a\oplus b$.

**Making entanglement.** A Hadamard on qubit 1 followed by a CNOT:

$$
|00\rangle\ \xrightarrow{H_1}\ \tfrac1{\sqrt2}(|0\rangle + |1\rangle)|0\rangle = \tfrac1{\sqrt2}(|00\rangle + |10\rangle)\ \xrightarrow{\mathrm{CNOT}}\ \tfrac1{\sqrt2}(|00\rangle + |11\rangle) = |\Phi^+\rangle .
$$

The other inputs $|01\rangle, |10\rangle, |11\rangle$ give the other three Bell states $|\Psi^+\rangle, |\Phi^-\rangle, |\Psi^-\rangle$. Run backwards (CNOT then $H$, then measure), the same circuit tells the four Bell states apart: a **Bell measurement**. The [*Entanglement builder*](/foundations/tensor-products/#lab-entanglement_builder_lab) lab does this step by step.

## Measuring in any basis; deferring measurements

**Any basis, via a rotation.** Hardware usually measures only in the computational basis. To measure in another orthonormal basis $\{|\psi\rangle, |\psi^\perp\rangle\}$, first apply

$$
U = |0\rangle\langle\psi| + |1\rangle\langle\psi^\perp|,
$$

which rotates $|\psi\rangle$ onto $|0\rangle$, and then measure. Outcome 0 occurs with probability $|\langle0|U|\phi\rangle|^2 = |\langle\psi|\phi\rangle|^2$, exactly what a direct measurement in the new basis would give. Example: measuring $X$ means applying $H$ and then measuring $Z$.

To **prepare** any state $|\phi\rangle$, run the idea backwards: apply $V = |\phi\rangle\langle0| + |\phi^\perp\rangle\langle1|$ to $|0\rangle$.

**The principle of deferred measurement.** "Measure a qubit, then use the result to decide whether to apply $U$" gives the same statistics as "apply a quantum controlled-$U$, then measure".

*Check.* Start with $(\alpha|0\rangle + \beta|1\rangle)|\phi\rangle$. The controlled-$U$ gives $\alpha|0\rangle|\phi\rangle + \beta|1\rangle U|\phi\rangle$. Measuring the control now yields $0$ (leaving $|\phi\rangle$) with probability $|\alpha|^2$, or $1$ (leaving $U|\phi\rangle$) with probability $|\beta|^2$: exactly what measuring first would have done. ✓

Also, qubits never used again might as well be considered measured ("implicit measurement"). Together these mean **all measurements can be moved to the end of a circuit**, which simplifies analysis.

## Universality

**Theorem.** Single-qubit gates plus CNOT are **universal**: any unitary on $n$ qubits can be built exactly as a product of them.

*Idea of the proof.* First break any $2^n\times2^n$ unitary into **two-level unitaries**, each mixing just two basis states (like Gaussian elimination, using at most $2^{n-1}(2^n - 1)$ of them). Then build each two-level unitary from CNOT ladders (ordered so neighbouring basis states differ by one bit, a "Gray code") and controlled single-qubit rotations.

**The catch.** A generic unitary needs **exponentially** many gates. Useful quantum algorithms are the rare ones whose circuits stay polynomial in size.

**A finite gate set is enough.** The set $\{H, T, \mathrm{CNOT}\}$ (with $S = T^2$) approximates any unitary to any accuracy $\epsilon$. The **Solovay–Kitaev theorem** says the cost of this approximation is small: only about $\log^c(1/\epsilon)$ gates with $c\approx2$. ($T$ is also called the "π/8 gate", because $T = e^{i\pi/8}\,\mathrm{diag}(e^{-i\pi/8}, e^{i\pi/8})$.)

**Toffoli** (controlled-controlled-NOT: $|a,b,c\rangle\mapsto|a,b,c\oplus ab\rangle$) is universal for **reversible** classical computing, so a quantum computer can run any classical algorithm. It can be built from 6 CNOTs and $H$, $T$, $T^\dagger$, $S$ gates.

**Clifford gates are not enough.** The gates $\{H, S, \mathrm{CNOT}\}$ ("Clifford gates") can make lots of entanglement, but by the **Gottesman–Knill theorem** circuits made only of them (starting from simple inputs) can be simulated efficiently on an ordinary computer. The non-Clifford $T$ gate is the ingredient that unlocks quantum advantage, and in fault-tolerant machines it is the expensive one ([*Fault-Tolerant Quantum Computation*](/information/fault-tolerant-quantum-computation/)).

## Quantum parallelism and its limits

Take a function $f$ from $n$ bits to one bit, given as an **oracle** (a black-box gate)

$$
U_f|x\rangle|y\rangle = |x\rangle|y\oplus f(x)\rangle .
$$

Feed it the uniform superposition of all inputs, made by Hadamards on $n$ qubits: $H^{\otimes n}|0\cdots0\rangle = 2^{-n/2}\sum_x|x\rangle$. One call produces

$$
\frac1{\sqrt{2^n}}\sum_x|x\rangle|f(x)\rangle,
$$

a state containing **all $2^n$ values** of $f$ at once. This is "quantum parallelism".

**But you cannot read them all.** Measuring returns just one random pair $(x, f(x))$, no better than one classical evaluation. Quantum algorithms win only by making the branches **interfere**, so that some **global** property of $f$ (a parity, a period, a marked item) shows up with high probability in the measurement. That is why quantum speed-ups are special to particular problems, not a general "try everything at once" ([*Quantum Algorithms*](/information/quantum-algorithms/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. NAND is classically universal; single-qubit gates + CNOT are quantum universal.
2. $\{H,T,\mathrm{CNOT}\}$ approximates anything; Solovay–Kitaev overhead is only polylog$(1/\epsilon)$.
3. Measure in any basis by rotating first; all measurements can be deferred to the end.
4. SWAP = three CNOTs; H + CNOT makes Bell states, and run backwards it measures them.
5. P ⊆ BQP ⊆ PSPACE; factoring is in BQP but not known to be in P; parallelism helps only through interference.

</div>
