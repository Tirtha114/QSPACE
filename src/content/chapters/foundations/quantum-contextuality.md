---
title: "Quantum Contextuality"
key: "Quantum Contextuality"
part: "foundations"
order: 14
summary: "The Kochen–Specker theorem explained from scratch: contexts, the assumptions, an 18-vector counting proof you can check by hand, the Peres–Mermin square worked out, the KCBS inequality, and contextuality as a resource for quantum computing."
plain: "Suppose every measurement outcome were already written into the system before you looked, like answers on a hidden sheet, and the answer to one question did not depend on which other questions you asked alongside it. In three or more dimensions quantum mechanics rules this out. The proof is a simple counting argument: you would need to fill an odd number of boxes using items that each cover exactly two boxes. No hidden answer sheet can reproduce the quantum predictions."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "A. Cabello, J. M. Estebaranz and G. García-Alcaine, Phys. Lett. A 212, 183 (1996)", "N. D. Mermin, 'Hidden variables and the two theorems of John Bell', Rev. Mod. Phys. 65, 803 (1993)", "C. Budroni, A. Cabello, O. Gühne, M. Kleinmann and J.-Å. Larsson, 'Kochen–Specker contextuality', Rev. Mod. Phys. 94, 045007 (2022)", "V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), Appendix D (LV models for single systems; §D.3 contextuality)"]
labs: ["peres_mermin_game", "kcbs_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-contextuality"
---
## The same question in different company

In three dimensions, a single unit vector $|\psi_1\rangle$ can be completed to an orthonormal basis in many different ways. For example:

- $M = \{|\psi_1\rangle, |\psi_2\rangle, |\psi_3\rangle\}$, or
- $N = \{|\psi_1\rangle, |\phi_2\rangle, |\phi_3\rangle\}$, where $|\phi_2\rangle,|\phi_3\rangle$ are a different pair of vectors orthogonal to $|\psi_1\rangle$ (the pair $|\psi_2\rangle,|\psi_3\rangle$ rotated within their plane).

So the projector $P_1 = |\psi_1\rangle\langle\psi_1|$, the yes/no question "is the system along $\psi_1$?", belongs to two different measurements. Each measurement is called a **context** for $P_1$. Quantum theory gives the question the **same** probability in both contexts, $\langle\psi|P_1|\psi\rangle$, whatever else is measured alongside.

For a qubit this never comes up: in two dimensions a vector fixes its basis completely (its only orthogonal partner is determined up to phase). That is why the Kochen–Specker model of a qubit, in the previous chapter, could work.

## The Kochen–Specker theorem

Consider an ontological model of projective measurements that makes two assumptions:

1. **Outcome determinism:** the ontic state $\lambda$ fixes the outcome of every measurement. Every response function is 0 or 1.
2. **Noncontextuality:** the answer to a question doesn't depend on its context. If $P_1$ is in both $M$ and $N$, then $\xi(P_1|M,\lambda) = \xi(P_1|N,\lambda)$.

Then each $\lambda$ amounts to a **hidden answer sheet**: a rule $v$ that assigns every projector (every vector, for rank-one projectors) the value 1 ("yes") or 0 ("no"), the same in every context. Since exactly one outcome of every measurement occurs, **every orthonormal basis must contain exactly one vector with value 1.**

**The Kochen–Specker theorem (1967; Bell 1966).** In dimension 3 or more, no such answer sheet exists. So no deterministic, noncontextual model can reproduce quantum theory.

Gleason's theorem (1957) already implied this, using a continuum of vectors. Kochen and Specker's achievement was to find a **finite** set (117 vectors in three dimensions) for which the assignment is impossible. Smaller sets have been found since, and the next section gives one you can check by hand.

## An 18-vector proof you can check by hand

Cabello, Estebaranz and García-Alcaine (1996) found 18 vectors in four dimensions, with all components $0$, $1$ or $-1$ (we write $\bar1$ for $-1$ and leave out normalisation, which doesn't affect orthogonality). They form 9 orthonormal bases, listed below, and **each vector appears in exactly two of the bases**:

- $B_1$: 0001, 0010, 1100, 1$\bar1$00
- $B_2$: 0001, 0100, 1010, 10$\bar1$0
- $B_3$: 1$\bar1$1$\bar1$, 1$\bar1\bar1$1, 1100, 0011
- $B_4$: 1$\bar1$1$\bar1$, 1111, 10$\bar1$0, 010$\bar1$
- $B_5$: 0010, 0100, 1001, 100$\bar1$
- $B_6$: 1$\bar1\bar1$1, 1111, 100$\bar1$, 01$\bar1$0
- $B_7$: 11$\bar1$1, 111$\bar1$, 1$\bar1$00, 0011
- $B_8$: 11$\bar1$1, $\bar1$111, 1010, 010$\bar1$
- $B_9$: 111$\bar1$, $\bar1$111, 1001, 01$\bar1$0

**Check one basis yourself.** In $B_3$, take $(1,-1,1,-1)$ and $(1,-1,-1,1)$: their dot product is $1 + 1 - 1 - 1 = 0$. Take $(1,-1,1,-1)$ and $(1,1,0,0)$: $1 - 1 + 0 + 0 = 0$. And so on: all six pairs in each basis give 0.

**The counting argument.** Suppose a hidden answer sheet gives each of the 18 vectors a value 0 or 1, with exactly one 1 in every basis.

- *Count by bases.* Each of the 9 bases contains exactly one 1. Adding up all the values basis by basis gives $9\times1 = 9$.
- *Count by vectors.* Each vector appears in exactly 2 bases, so in that same total every vector's value is counted twice. The total is $2\times(\text{number of vectors with value }1)$, which is an **even** number.

But 9 is odd. **Contradiction.** No answer sheet exists.

Notice that the argument never mentions the quantum state. The proof is **state-independent**: it rules out answer sheets whatever state the system is in.

## The Peres–Mermin square

Here is an even more vivid version on two qubits (four dimensions), due to Asher Peres and David Mermin. Arrange nine observables, each with eigenvalues $\pm1$, in a $3\times3$ grid:

$$
\begin{matrix} Z\otimes\mathbb 1 & \mathbb 1\otimes Z & Z\otimes Z\\ \mathbb 1\otimes X & X\otimes\mathbb 1 & X\otimes X\\ Z\otimes X & X\otimes Z & Y\otimes Y \end{matrix}
$$

**Two facts, each checkable with the Pauli rules** ($XY = iZ$, $YZ = iX$, $ZX = iY$, reversed order gives a minus sign, and $(A\otimes B)(C\otimes D) = AC\otimes BD$):

**Fact 1.** The three observables in each row, and in each column, commute with each other. So each row and each column is a context: the three can be measured together. (For example, in row 3, $(Z\otimes X)(X\otimes Z) = ZX\otimes XZ = (iY)\otimes(-iY) = Y\otimes Y$, and in the other order $XZ\otimes ZX = (-iY)\otimes(iY) = Y\otimes Y$: the same.)

**Fact 2.** Multiply the three observables along each line:

- Row 1: $(Z\otimes\mathbb 1)(\mathbb 1\otimes Z)(Z\otimes Z) = Z^2\otimes Z^2 = +\mathbb 1$.
- Row 2: similarly $X^2\otimes X^2 = +\mathbb 1$.
- Row 3: $(ZXY)\otimes(XZY) = (iY\cdot Y)\otimes(-iY\cdot Y) = (i)(-i)\,\mathbb 1 = +\mathbb 1$.
- Column 1: $(Z\cdot\mathbb 1\cdot Z)\otimes(\mathbb 1\cdot X\cdot X) = +\mathbb 1$. Column 2: likewise $+\mathbb 1$.
- Column 3: $(ZXY)\otimes(ZXY) = (i\mathbb 1)\otimes(i\mathbb 1) = i^2\,\mathbb 1 = -\mathbb 1$.

When commuting observables are measured together, their results multiply like the operators do. So the results in rows 1–3 and columns 1–2 always multiply to $+1$, and in column 3 to $-1$.

**Why no answer sheet works.** Suppose each of the nine squares had a fixed value $\pm1$, the same whichever line it is measured in. Multiply all nine values together in two ways. Row by row: $(+1)(+1)(+1) = +1$. Column by column: $(+1)(+1)(-1) = -1$. But it's the same nine numbers! **Contradiction.**

The **magic-square game** turns this into a game for two players who can't communicate. Players with a shared answer sheet win at most $\frac89$ of the time; players sharing two entangled pairs win **every** time. Try it in the [*Magic square*](/foundations/quantum-contextuality/#lab-peres_mermin_game) lab.

## A test with a single qutrit: KCBS

The proofs above rule out answer sheets whatever the state. A different style of argument, closer to Bell inequalities, uses a particular state and an inequality that experiments can test.

Take a three-level system (a qutrit) and five projectors $P_1,\dots,P_5$ arranged in a cycle, where each is **orthogonal to its two neighbours**: $P_1P_2 = 0$, $P_2P_3 = 0$, ..., $P_5P_1 = 0$. (Geometrically, five vectors arranged like the points of a pentagram, each at right angles to the next.)

**The noncontextual bound.** Orthogonal projectors are mutually exclusive outcomes, so neighbours can't both be "yes". An answer sheet can therefore put 1 on at most **two** of the five (any three of five items in a cycle include two neighbours). Averaging over hidden states:

$$
\sum_{i=1}^5\langle P_i\rangle\ \le\ 2 .
$$

**The quantum value.** With the right state (the one along the pentagram's symmetry axis), quantum theory gives $\sqrt5\approx2.236$, and this is the maximum possible (Klyachko, Can, Binicioğlu and Shumovsky, 2008). The KCBS inequality is the simplest contextuality inequality, the contextuality counterpart of the CHSH Bell inequality, and it has been violated in experiments with trapped ions and with photons.

## Contextuality as a resource

Contextuality is not just a philosophical curiosity. Quantum circuits built only from "stabiliser" ingredients (Clifford gates, Pauli measurements and stabiliser states) can be simulated efficiently on an ordinary computer, and in odd dimensions they admit noncontextual descriptions. To reach full, universal quantum computing one has to add something extra, typically **magic states**.

Howard, Wallman, Veitch and Emerson (2014) showed that, for systems of odd prime dimension, magic states can only be useful if they exhibit contextuality with respect to stabiliser measurements. In this sense **contextuality is a necessary ingredient of the quantum speed-up**, much as entanglement is necessary for speed-ups with pure states.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A context is a measurement that a given projector is part of; in dimension 3 or more, projectors belong to many contexts.
2. Kochen–Specker: no hidden answer sheet (deterministic and context-independent) exists in dimension 3 or more.
3. 18-vector proof: 9 bases each needing one 1 gives an odd total, but each vector counted twice gives an even one.
4. Peres–Mermin: row products +1,+1,+1 and column products +1,+1,−1 are impossible for fixed ±1 values.
5. KCBS: noncontextual bound 2, quantum $\sqrt5$ for a single qutrit.
6. Contextuality is a necessary resource for magic-state quantum computing.

</div>
