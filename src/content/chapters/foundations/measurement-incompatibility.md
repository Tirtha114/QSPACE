---
title: "Measurement Incompatibility"
key: "Measurement Incompatibility"
part: "foundations"
order: 12
summary: "Why some measurements cannot be done together: the uncertainty relation derived step by step, joint measurability, the 1/√2 noise threshold for spin along x and z, and its link to Bell nonlocality."
plain: "Some pairs of quantum measurements cannot be done at the same time. This is not because our instruments are clumsy: no device, however clever, could give both answers with the right statistics. There are two separate ideas here. One is uncertainty: no state has sharp values for both. The other is joint measurability: no single device can produce both outcomes at once. Make the measurements noisy enough and they become compatible again, and the exact noise level where that happens for spin along x and z is the same level where Bell nonlocality switches off."
refs: ["Lecture notes, *Quantum Foundations* (course notes used for this site)", "P. Busch, P. Lahti, J.-P. Pellonpää and K. Ylinen, *Quantum Measurement* (Springer, 2016)", "O. Gühne et al., 'Incompatible measurements in quantum information science', Rev. Mod. Phys. 95, 011003 (2023)", "V. Scarani, *Bell Nonlocality* (Oxford University Press, 2019), ch. 3 (quantum behaviours) and Appendix C.3 (POVMs)"]
labs: ["incompatibility_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=measurement-incompatibility"
---
## Two different questions

Take two measurements $A$ and $B$, say spin along $z$ and spin along $x$. There are two different ways in which they can clash.

1. **Uncertainty (about states).** Is there a state for which *both* outcomes are certain? For spin along $z$ and $x$, no: $|0\rangle$ is certain for $z$ but a coin toss for $x$, and $|+\rangle$ the other way round.
2. **Joint measurability (about devices).** Is there a single device that, in one go, outputs a result for $A$ *and* a result for $B$, each with exactly the right statistics, for every state? This question is about measurements, not states.

Classical physics never clashes in either way: a particle has a position and a momentum at once, and one look at it gives both. Quantum theory clashes in both ways, and the two are related but not the same.

## Uncertainty, derived step by step

**No common sharp state.** A state gives outcome $i$ of $A = \{P_i\}$ with certainty exactly when it lies in the subspace of $P_i$. So a state sharp for both $A$ and $B$ must lie in the overlap of a subspace of $A$ and one of $B$. For $X$ and $Z$ on a qubit these subspaces are four different lines that never overlap, so no state is sharp for both.

**How unsharp? The Robertson relation.** For two observables $A$ and $B$ and any state $|\psi\rangle$, the spreads (standard deviations, see Probability Basics) obey

$$
\Delta A\;\Delta B\ \ge\ \tfrac12\,\big|\langle\psi|[A,B]|\psi\rangle\big| .
$$

*Derivation.* Shift each observable by its average: $A' = A - \langle A\rangle$, $B' = B - \langle B\rangle$, and define the vectors $|a\rangle = A'|\psi\rangle$, $|b\rangle = B'|\psi\rangle$.

*Step 1.* Their squared lengths are the variances: $\langle a|a\rangle = \langle\psi|A'^2|\psi\rangle = (\Delta A)^2$ (since $A'$ is Hermitian), and likewise $\langle b|b\rangle = (\Delta B)^2$.

*Step 2.* Cauchy–Schwarz (Hilbert-space chapter) gives $(\Delta A)^2(\Delta B)^2\ge|\langle a|b\rangle|^2$.

*Step 3.* A complex number's squared length is at least the square of its imaginary part: $|\langle a|b\rangle|^2\ge\big(\mathrm{Im}\langle a|b\rangle\big)^2$.

*Step 4.* The imaginary part is $\mathrm{Im}\,z = \frac{z - z^*}{2i}$, and $\langle a|b\rangle^* = \langle b|a\rangle$, so $\mathrm{Im}\langle a|b\rangle = \frac{1}{2i}\langle\psi|(A'B' - B'A')|\psi\rangle = \frac1{2i}\langle\psi|[A,B]|\psi\rangle$. (Shifting by numbers doesn't change the commutator.)

Putting the steps together and taking square roots gives the relation. **Non-commuting observables cannot both be sharp**, and the commutator measures by how much.

**Position and momentum.** For $\hat x$ and $\hat p = -i\hbar\frac d{dx}$ one finds $[\hat x,\hat p] = i\hbar$ (apply both orders to a test function $f$: $x(-i\hbar f') - (-i\hbar)(xf)' = i\hbar f$). So $\Delta x\,\Delta p\ge\frac\hbar2$ for every state: Heisenberg's uncertainty principle.

**A weakness, and a fix.** For $X$ and $Z$, $[X,Z] = -2iY$, so the bound is $\Delta X\,\Delta Z\ge|\langle Y\rangle|$. On the state $|0\rangle$, $\langle Y\rangle = 0$ and the bound says nothing, although $X$ is completely random there. On $|{+i}\rangle$ it is tight: $\langle Y\rangle = 1$ and $\Delta X = \Delta Z = 1$.

A bound that never goes blank uses **Shannon entropy**, $H = -\sum_ip_i\log_2p_i$, which measures the unpredictability of a list of probabilities in bits (0 for a certain outcome, 1 for a fair coin). The **Maassen–Uffink relation** says

$$
H(Z) + H(X)\ \ge\ -2\log_2\max_{j,k}|\langle z_j|x_k\rangle| = -2\log_2\tfrac1{\sqrt2} = 1\ \text{bit}
$$

for every qubit state: at least one full bit of unpredictability is always shared between the two measurements.

## Joint measurability: one device for two measurements

Two POVMs $\{M_i\}$ and $\{N_j\}$ are **jointly measurable** (compatible) if there is a single POVM $\{G_{ij}\}$, with a pair of outcomes $(i,j)$, whose "marginals" are the two measurements:

$$
\sum_jG_{ij} = M_i,\qquad \sum_iG_{ij} = N_j .
$$

$G$ is called a **parent** POVM. If a parent exists, you can run it once and read off both an $M$-result and an $N$-result, each with the correct statistics for every state. If none exists, the measurements are **incompatible**.

In classical physics every pair of measurements is compatible: measure the system's complete state and compute any quantity you like from it.

## Sharp measurements: compatible means commuting

For projective measurements the answer is simple: **they are jointly measurable exactly when all their projectors commute.**

*If they commute,* $G_{ij} = P_iQ_j$ is a parent. It is positive (a product of commuting projectors is a projector) and summing over $j$ or $i$ gives back $P_i$ or $Q_j$.

*If a parent exists,* each $G_{ij}$ sits "inside" $P_i$ (because $G_{ij}\le\sum_jG_{ij} = P_i$), and for a projector this forces $G_{ij} = P_iG_{ij}P_i$. Summing over $i$ shows $Q_j = \sum_iP_iG_{ij}P_i$, which commutes with every $P_k$.

So for sharp measurements, incompatibility is nothing but non-commutation. Things get more interesting for noisy ones: **non-commuting POVMs can be compatible** if they are noisy enough.

## The noisy spin pair and the magic number 1/√2

Take noisy versions of $Z$ and $X$ with the same sharpness $\mu$ (from the previous chapter):

$$
M_\pm = \tfrac12\big(\mathbb 1\pm\mu Z\big),\qquad N_\pm = \tfrac12\big(\mathbb 1\pm\mu X\big) .
$$

Try the symmetric parent, with $a,b = \pm1$:

$$
G_{ab} = \tfrac14\Big[\mathbb 1 + \mu\big(a\,Z + b\,X\big)\Big] .
$$

*Marginals.* Summing over $b$ cancels the $X$ term and gives $\frac12(\mathbb 1 + a\mu Z) = M_a$. Summing over $a$ gives $N_b$. ✓

*Positivity.* The operator $aZ + bX$ squares to $a^2\mathbb 1 + b^2\mathbb 1 + ab(ZX + XZ) = 2\,\mathbb 1$ (the cross terms cancel because $Z$ and $X$ anticommute), so its eigenvalues are $\pm\sqrt2$. Therefore the eigenvalues of $G_{ab}$ are $\frac14\big(1\pm\sqrt2\,\mu\big)$, which are non-negative exactly when $\mu\le\frac1{\sqrt2}$. Hence

$$
\text{noisy } Z \text{ and noisy } X \text{ are jointly measurable}\iff \mu\le\frac{1}{\sqrt2}\approx0.707 .
$$

(That *no other* parent works above $1/\sqrt2$ takes one more argument: average any parent over the symmetries of the problem, and you get one of the symmetric form above.) For all three spin directions $X$, $Y$, $Z$ with equal noise, the threshold is $\mu\le\frac1{\sqrt3}$.

## Incompatibility powers nonlocality

Here is why this matters for the rest of this part. In a Bell experiment Alice chooses between two measurements. If her two measurements are jointly measurable, she could secretly run the parent once and have **both** answers in hand. Then a single list of answers "for both settings" exists, and (by a theorem of Arthur Fine, see the nonlocality chapters) the statistics can always be explained by a local hidden-variable model. **No Bell inequality can be violated, whatever Bob does and whatever state they share.** Incompatibility is necessary for nonlocality.

The noisy spins show the threshold is exact for the most famous Bell test, CHSH. With the entangled state $|\Phi^+\rangle$, Bob's best sharp measurements, and Alice's noisy $Z$ and $X$ of sharpness $\mu$, every correlation is scaled by $\mu$, so the CHSH value is

$$
S = 2\sqrt2\,\mu\ >\ 2\iff\mu>\frac1{\sqrt2} .
$$

The violation disappears **exactly** where Alice's measurements become compatible. More generally, a set of measurements is incompatible if and only if it can be used to demonstrate EPR steering (Quintino, Vértesi and Brunner; Uola, Moroder and Gühne, 2014).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Uncertainty (no state sharp for both) and joint measurability (one device for both) are different notions.
2. Robertson: $\Delta A\,\Delta B\ge\tfrac12|\langle[A,B]\rangle|$, from Cauchy–Schwarz; for position and momentum $\Delta x\Delta p\ge\hbar/2$.
3. Sharp measurements are compatible exactly when they commute.
4. Noisy $Z$ and $X$ of sharpness $\mu$ are compatible iff $\mu\le1/\sqrt2$ ($1/\sqrt3$ for all three spin directions).
5. Compatible measurements can never violate a Bell inequality; for CHSH the two thresholds coincide.

</div>
