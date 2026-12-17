---
title: "Teleportation and Superdense Coding"
key: "Teleportation and Superdense Coding"
part: "information"
order: 5
summary: "Teleportation worked line by line, superdense coding, why two classical bits are necessary, entanglement swapping, and entanglement as a resource that can be spent."
plain: "With a shared pair of entangled particles, Alice can send Bob an unknown quantum state by telling him just two ordinary bits; the original is destroyed in the process, so nothing is copied and nothing travels faster than light. Run the trick backwards and she can send two ordinary bits by mailing him a single particle. Entanglement is a resource that can be spent."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), §1.3.7 and §2.3", "V. Vedral, *Introduction to Quantum Information Science* (Oxford, 2006), ch. 6", "C. H. Bennett et al., Phys. Rev. Lett. 70, 1895 (1993)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["teleport_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=teleportation-and-superdense-coding"
---
## The setting

Alice holds qubit 1 in an **unknown** state $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$. She also holds qubit 2, which is entangled with Bob's qubit 3 in the Bell state $|\Phi^+\rangle_{23}$.

She wants Bob to end up with $|\psi\rangle$, but:
- she can't send qubit 1 itself (no quantum channel);
- she doesn't know $\alpha$ and $\beta$, and measuring would destroy them;
- she can't copy it (no-cloning).

She **can** phone Bob and send classical bits.

## Teleportation, step by step

**Step 1: the starting state.** Multiply out $|\psi\rangle_1|\Phi^+\rangle_{23}$ (qubit order 1, 2, 3):

$$
\tfrac1{\sqrt2}\big(\alpha|000\rangle + \alpha|011\rangle + \beta|100\rangle + \beta|111\rangle\big) .
$$

**Step 2: Alice applies CNOT from qubit 1 to qubit 2.** Whenever qubit 1 is 1, qubit 2 flips:

$$
\tfrac1{\sqrt2}\big(\alpha|000\rangle + \alpha|011\rangle + \beta|110\rangle + \beta|101\rangle\big) .
$$

**Step 3: Alice applies $H$ to qubit 1.** Using $H|0\rangle = \frac1{\sqrt2}(|0\rangle + |1\rangle)$ and $H|1\rangle = \frac1{\sqrt2}(|0\rangle - |1\rangle)$, then collecting terms by Alice's two qubits:

$$
\tfrac12\Big[|00\rangle(\alpha|0\rangle + \beta|1\rangle) + |01\rangle(\alpha|1\rangle + \beta|0\rangle) + |10\rangle(\alpha|0\rangle - \beta|1\rangle) + |11\rangle(\alpha|1\rangle - \beta|0\rangle)\Big] .
$$

**Step 4: Alice measures her two qubits**, getting two bits $m_1m_2$. Each of the four outcomes has probability $\frac14$, **whatever $\alpha$ and $\beta$ are**: the results carry no information about $|\psi\rangle$. Bob's qubit is left in one of four states, each a known Pauli away from $|\psi\rangle$:

- $00$: $\alpha|0\rangle + \beta|1\rangle$: already $|\psi\rangle$;
- $01$: $\alpha|1\rangle + \beta|0\rangle$: apply $X$;
- $10$: $\alpha|0\rangle - \beta|1\rangle$: apply $Z$;
- $11$: $\alpha|1\rangle - \beta|0\rangle$: apply $X$, then $Z$.

**Step 5: Alice phones Bob with $m_1m_2$**, and he applies $Z^{m_1}X^{m_2}$. Now he holds $|\psi\rangle$.

**No paradoxes.**
- Steps 2–4 together are a Bell measurement on qubits 1 and 2.
- Before the phone call, Bob's qubit is an equal mixture of the four possibilities, which is $\mathbb 1/2$: he has nothing usable. So **nothing travels faster than light**.
- Alice's original was destroyed by her measurement, so **nothing was copied**.

*A variation.* If the shared pair had secretly been $|\Psi^-\rangle$ instead, note $|\Psi^-\rangle = (\mathbb 1\otimes XZ)|\Phi^+\rangle$: an extra fixed Pauli on Bob's side. He first undoes it with $ZX$, then applies the usual correction. (Paulis commute up to a sign, so the order only affects a global phase.)

The [*Teleportation*](/information/teleportation-and-superdense-coding/#lab-teleport_lab) lab runs this protocol with an adjustable, imperfect Bell pair.

## Superdense coding

**Can one qubit carry two bits?** On its own, no: that needs four perfectly distinguishable, hence orthogonal, states, but a qubit's space has only two dimensions. **With a shared Bell pair, yes:**

1. Alice and Bob share $|\Phi^+\rangle_{12}$.
2. To send the two bits $ab$, Alice applies $\mathbb 1$, $X$, $Z$ or $ZX$ to her qubit (for $00, 01, 10, 11$). This turns the pair into $|\Phi^+\rangle$, $|\Psi^+\rangle$, $|\Phi^-\rangle$ or $|\Psi^-\rangle$: four **orthogonal** states.
3. She sends her single qubit to Bob.
4. Bob applies CNOT$_{12}$ then $H_1$, which maps the four Bell states to $|00\rangle, |01\rangle, |10\rangle, |11\rangle$, and measures: he reads $ab$.

**The resource accounts:**

$$
\text{superdense coding: } 1\ \text{ebit} + 1\ \text{qubit}\ \ge\ 2\ \text{cbits},\qquad \text{teleportation: } 1\ \text{ebit} + 2\ \text{cbits}\ \ge\ 1\ \text{qubit} .
$$

(ebit = shared Bell pair, qubit = quantum channel use, cbit = classical bit sent.)

## Two bits are necessary

Could teleportation work with fewer than two classical bits, say $c < 2$?

**Suppose so, and derive a contradiction.** Alice wants to send 2 bits to Bob by superdense coding, which needs her to send him a qubit. Instead of sending it, she **teleports** it, using another shared Bell pair and only $c$ bits of phone call. Bob decodes 2 bits, having received only $c < 2$ classical bits and no quantum system.

But shared entanglement alone can't increase how much a classical phone line carries: before the call, Bob's half is unaffected by anything Alice does (no-signalling), and a $c$-bit message can distinguish at most $2^c$ alternatives. Two bits from fewer than two is impossible. So **teleportation needs exactly two bits**: the protocol is tight.

## Entanglement swapping and beyond

**Teleport half of an entangled pair.** Suppose Alice shares $|\Phi^+\rangle_{12}$ with Bob and Bob shares $|\Phi^+\rangle_{34}$ with Charlie. Bob performs a Bell measurement on his qubits 2 and 3. Then qubits 1 and 4, which **never interacted**, end up in a Bell state (up to a Pauli that Bob's result reveals).

This **entanglement swapping** is the engine of **quantum repeaters** (chaining short entangled links into long ones) and of the 2015 Delft loophole-free Bell test, which entangled two electron spins 1.3 km apart ([*Bell Experiments and Loopholes*](/foundations/bell-experiments-and-loopholes/)).

Teleportation also underlies measurement-based quantum computing and **gate teleportation**, the standard way to perform $T$ gates in fault-tolerant machines by consuming prepared "magic states" ([*Fault-Tolerant Quantum Computation*](/information/fault-tolerant-quantum-computation/)).

**Experiments:** photons (Bouwmeester et al.; Boschi et al., 1997); 143 km between two Canary Islands (Ma et al., 2012); from the ground to the Micius satellite, 1400 km (Ren et al., 2017).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Teleportation: CNOT, H, measure two bits; Bob applies $Z^{m_1}X^{m_2}$.
2. Alice's results are uniformly random; nothing usable reaches Bob until the bits arrive.
3. Superdense coding: a Pauli on half of Φ⁺, send it, Bell-measure: 2 bits per qubit.
4. 1 ebit + 2 cbits ≥ 1 qubit and 1 ebit + 1 qubit ≥ 2 cbits; both costs are tight.
5. Entanglement swapping links particles that never met; it powers repeaters and heralded Bell tests.

</div>
