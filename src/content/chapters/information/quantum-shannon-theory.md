---
title: "Quantum Shannon Theory"
key: "Quantum Shannon Theory"
part: "information"
order: 14
summary: "The capacities of quantum channels for classical bits, assisted bits, private bits and qubits; superadditivity; data processing and Fano inequalities; entanglement concentration and distillation; key rates; and Landauer's principle."
plain: "Shannon worked out how many bits can be sent reliably through a noisy telephone line. Quantum channels, like optical fibres carrying photons, can carry classical bits, private bits or intact quantum states, and each has its own capacity. Entanglement shared in advance can boost some of them. Surprisingly, these quantum capacities are not always additive: two useless channels can sometimes be useful together."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 12", "M. M. Wilde, *Quantum Information Theory*, 2nd ed. (Cambridge, 2017)", "C. H. Bennett, 'The thermodynamics of computation: a review', Int. J. Theor. Phys. 21, 905 (1982)"]
labs: ["compression_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-shannon-theory"
---
## Classical bits through quantum channels

**Shannon's answer for classical channels.** The capacity, the most bits per use that can be sent with vanishing error, is

$$
C = \max_{p(x)}I(X{:}Y),
$$

the mutual information between input and output, maximised over input distributions.

**Quantum channel, classical message.** Encode message $x$ as a state $\rho_x$, send it through the channel $\mathcal N$. Using unentangled inputs (but possibly entangled measurements across many outputs), the capacity is the maximised **Holevo quantity** (Holevo, Schumacher and Westmoreland):

$$
C^{(1)}(\mathcal N) = \max_{\{p_x,\rho_x\}}\Big[S\Big(\mathcal N\big(\textstyle\sum_xp_x\rho_x\big)\Big) - \sum_xp_xS\big(\mathcal N(\rho_x)\big)\Big] .
$$

In words: output entropy of the average signal, minus the average output entropy of each signal.

**Entangled inputs can help.** Allowing them gives $C = \lim_{n\to\infty}\frac1nC^{(1)}(\mathcal N^{\otimes n})$. Hastings (2009) showed this limit can be strictly bigger, so the capacity is in general **not computable by a simple formula**.

**With free shared entanglement** (Bennett, Shor, Smolin and Thapliyal), the classical capacity becomes a simple, computable formula, $C_E = \max_\rho I(A{:}B)$ evaluated on the channel's output: the generalisation of superdense coding ([*Teleportation and Superdense Coding*](/information/teleportation-and-superdense-coding/)).

## Qubits through quantum channels

To send intact quantum states, the key quantity is the **coherent information** of an input $\rho$:

$$
I_c(\rho,\mathcal N) = S\big(\mathcal N(\rho)\big) - S\big((\mathcal N\otimes\mathrm{id})(|\psi_\rho\rangle\langle\psi_\rho|)\big) = S(B) - S(E),
$$

where $|\psi_\rho\rangle$ purifies $\rho$. It is the entropy that reaches the receiver $B$ minus the entropy lost to the environment $E$.

**Lloyd, Shor and Devetak:** the quantum capacity is

$$
Q(\mathcal N) = \lim_{n\to\infty}\frac1n\max_\rho I_c(\rho,\mathcal N^{\otimes n}) .
$$

**Surprises.**
- Coherent information can be negative, and it is **superadditive**: coding across several uses can beat the one-use formula (for depolarising noise, "degenerate" codes do).
- **Superactivation** (Smith and Yard, 2008): two channels that each have **zero** quantum capacity can have positive capacity when used together.
- For "degradable" channels (amplitude damping, dephasing) none of this happens and the one-use formula is exact.

**Useful inequalities.** *Quantum data processing:* passing through more channels never increases coherent information, $S(\rho)\ge I_c(\rho,\mathcal E_1)\ge I_c(\rho,\mathcal E_2\circ\mathcal E_1)$, with equality in the first step iff the noise can be perfectly corrected. *Quantum Fano:* the entropy exchanged with the environment is bounded by how faithfully entanglement survives, $S(\rho,\mathcal E)\le h(F_e) + (1 - F_e)\log(d^2 - 1)$. *Quantum Singleton bound:* a code with $n$ physical qubits, $k$ logical ones and distance $d$ needs $n - k\ge2(d-1)$.

## Entanglement as a resource

**Pure states.** *Nielsen's theorem:* $|\psi\rangle$ can be turned into $|\phi\rangle$ by local operations and classical communication (LOCC) iff the Schmidt coefficients of $\psi$ are **majorised** by those of $\phi$. Roughly: you can only move towards **less** entanglement, i.e. more concentrated coefficients.

Concretely: list the squared Schmidt coefficients from largest down; the conversion works iff every partial sum for $\psi$ is at most the corresponding partial sum for $\phi$.

With many copies everything becomes smooth: $n$ copies of $|\psi\rangle$ can be converted into $nE$ Bell pairs (**concentration**) and back again (**dilution**), with $E = S(\rho_A)$. Pure-state entanglement is **reversible**, and the entanglement entropy is its unique measure.

**Mixed states.** **Distillation** extracts Bell pairs from many noisy copies (recurrence protocols, hashing). The hashing protocol achieves at least the coherent information, $E_D\ge S(B) - S(AB) = -S(A|B)$. Distillation with one-way communication is equivalent to quantum error correction, and quantum repeaters rely on it.

For mixed states the cost of **making** a state (entanglement of formation) can exceed what can be **extracted** from it. **Bound entangled** states are the extreme: positive cost, zero yield. Mixed-state entanglement is irreversible.

## Privacy and thermodynamics

**Secret keys.** If an eavesdropper holds the environment, the rate of secret key that one-way processing can extract is (Devetak and Winter)

$$
K\ \ge\ I(A{:}B) - \chi(A{:}E),
$$

what Bob knows about Alice's data minus what Eve could know. **Error correction** costs about $h(Q)$ bits per bit at error rate $Q$, and **privacy amplification** (hashing) removes Eve's partial knowledge; for BB84 the result is the rate $1 - 2h(Q)$ ([*Quantum Key Distribution*](/information/quantum-key-distribution/)). Interestingly, a channel's private capacity can exceed its quantum capacity.

**Landauer's principle.** Erasing one bit of information in contact with surroundings at temperature $T$ releases at least

$$
k_BT\ln2
$$

of heat ($k_B$ is Boltzmann's constant; about $3\times10^{-21}$ J at room temperature). This settles **Maxwell's demon** (Bennett): the demon can measure reversibly, but resetting its memory costs exactly the work it extracted. Quantum error correction is a kind of refrigerator: it pumps entropy out of the data qubits into ancillas, which must then be reset at this cost.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Classical capacity of a quantum channel = maximised Holevo quantity (regularised; not additive, by Hastings).
2. With free entanglement the capacity becomes the simple formula $C_E=\max I(A{:}B)$.
3. Quantum capacity $Q=\lim\frac1n\max I_c$ with $I_c=S(B)-S(E)$; superadditive, even superactivation.
4. Pure-state entanglement converts reversibly at rate $S(\rho_A)$; mixed states can be bound entangled.
5. Key rate $K\ge I(A{:}B)-\chi(A{:}E)$; erasing a bit costs at least $k_BT\ln2$.

</div>
