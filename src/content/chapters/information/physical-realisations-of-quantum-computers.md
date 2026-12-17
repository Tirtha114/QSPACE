---
title: "Physical Realisations of Quantum Computers"
key: "Physical Realisations of Quantum Computers"
part: "information"
order: 17
summary: "DiVincenzo's checklist, the textbook platforms (oscillators, photons, cavity QED, NMR) and today's leaders (trapped ions, superconducting circuits, neutral atoms, photonics, spins in semiconductors), with their gates, numbers and milestones."
plain: "A quantum computer can be built from many things: charged atoms held by electric fields, neutral atoms held by lasers, tiny superconducting circuits, single photons, or electron spins in silicon. Each must store qubits for a long time, let them interact on demand, and be read out reliably, while shielding them from the noisy world. No platform has won; each trades speed, fidelity, connectivity and scalability differently."
refs: ["M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 10th anniversary ed., 2010), ch. 7", "D. P. DiVincenzo, 'The physical implementation of quantum computation', Fortschr. Phys. 48, 771 (2000)", "Lecture notes, *Quantum Information Theory* (course notes and assignments used for this site)"]
labs: ["bloch_sphere"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=physical-realisations-of-quantum-computers"
---
## What a quantum computer needs

DiVincenzo (2000) listed five requirements:

1. **Scalable**, well-characterised qubits.
2. **Initialisation** to a simple starting state such as $|00\cdots0\rangle$.
3. **Long coherence**: coherence times much longer than gate times.
4. A **universal set of gates** ([*Quantum Circuits and Universality*](/information/quantum-circuits-and-universality/)).
5. **Measurement** of individual qubits.

For quantum networks, two more: converting stored qubits into travelling ones (usually photons), and sending them faithfully.

A useful single number is the ratio of coherence time to gate time: it estimates how many operations fit before errors take over.

## Textbook platforms

**Harmonic oscillators.** Why not use the levels of one oscillator? Because they are **equally spaced**: a pulse that drives $0\to1$ also drives $1\to2$, so levels can't be addressed one at a time, and $n$ qubits would need $2^n$ levels of a single mode. (Modern "bosonic codes" bring oscillators back as protected memories.)

**Photons.** A qubit can be one photon shared between two paths or two polarisations. Beam splitters and phase shifters make any single-qubit gate, but photons **don't interact** with each other, and optical nonlinearities are tiny. Knill, Laflamme and Milburn (2001) showed that linear optics plus **measurement and feed-forward** is nevertheless universal. Today's photonic machines use fusion-based measurement-based computing and Gaussian boson sampling (Jiuzhang, 2020).

**Cavity QED.** An atom inside a mirror cavity, described by the Jaynes–Cummings Hamiltonian

$$
H = \hbar\omega\,a^\dagger a + \tfrac12\hbar\omega_0\,\sigma_z + \hbar g\big(a^\dagger\sigma_- + a\sigma_+\big),
$$

where $a^\dagger, a$ create and destroy cavity photons, $\sigma_\pm$ raise and lower the atom, and $g$ is their coupling. In the **strong-coupling** regime ($g$ larger than all loss rates), a single photon visibly shifts the atom and vice versa, splitting the levels by $2g$ (vacuum Rabi splitting). Haroche and Wineland shared the 2012 Nobel Prize for such control.

**NMR.** Nuclear spins in molecules, steered by radio-frequency pulses, with the molecule's own spin–spin couplings for two-qubit gates. Room-temperature liquids only allow "pseudo-pure" states whose signal shrinks like $n/2^n$, so NMR can't scale; but it ran Shor's algorithm on 15 in 2001 and invented control tricks (composite pulses, refocusing) now used everywhere.

## Trapped ions

**The setup.** Ions held in a **Paul trap** (oscillating electric fields) line up in a crystal. Qubits are two internal levels of each ion (hyperfine or optical); coherence times reach seconds to minutes. The ions share vibrational modes, which act as a **bus** connecting any ion to any other.

**Gates.** Cirac and Zoller (1995) proposed moving a qubit onto a vibration with a laser pulse; the **Mølmer–Sørensen** gate, now standard, uses two-colour light to couple spins through virtual vibrations, and is insensitive to how hot the motion is.

**Numbers.** Single-qubit errors below $10^{-6}$, two-qubit gate fidelities of 99.9% and above, readout above 99.9%, and **all-to-all** connectivity within a chain. The weakness is speed: gates take tens of microseconds. Scaling uses ion shuttling between zones of a chip ("QCCD") or photonic links between modules.

## Superconducting circuits

**Transmon** qubits ([*Superconducting Qubits*](/supercond/superconducting-qubits/)) are tiny superconducting circuits with a Josephson junction, operated at 4–8 GHz inside dilution refrigerators at about 10 mK.

- **Control:** microwave pulses; two-qubit gates via tunable couplers or "cross-resonance", taking tens of nanoseconds with 99.5–99.9% fidelity.
- **Readout:** through a coupled resonator whose frequency depends on the qubit state, with quantum-limited amplifiers.
- **Scaling:** made by lithography like ordinary chips, now hundreds to over a thousand qubits, mostly with nearest-neighbour connections.

**Milestones:** Google's 53-qubit Sycamore sampled random circuits beyond classical simulation in 2019 (a claim debated and refined since), and in 2024 its successor showed surface-code logical errors falling with code distance. **Challenges:** wiring thousands of lines into a refrigerator, defects in materials ("two-level systems"), leakage out of the qubit levels, and cosmic-ray bursts.

## Neutral atoms, spins and others

**Neutral atoms** are held by focused laser beams ("optical tweezers") that can be rearranged into any pattern. Qubits are hyperfine or nuclear-spin states. Entangling gates use the **Rydberg blockade**: an atom excited to a huge, high-lying Rydberg state shifts its neighbour's Rydberg level by $C_6/r^6$ (a strong van der Waals interaction), so the two can't both be excited. Arrays now hold hundreds to thousands of atoms, and in 2023–24 ran circuits on dozens of error-corrected logical qubits with transversal gates.

**Spins in semiconductors**: single electron spins in silicon or germanium quantum dots (Loss and DiVincenzo's proposal) or in donor atoms (Kane's), with two-qubit fidelities above 99%, tiny size and compatibility with chip fabrication.

**Colour centres** such as nitrogen–vacancy centres in diamond serve as network nodes and sensors. **Topological qubits** based on Majorana modes promise built-in protection but are still at an early experimental stage.

**Comparing platforms:** coherence time ÷ gate time, two-qubit error rate, connectivity, readout speed and fidelity, and the overhead to reach the logical error rates of $10^{-10}$–$10^{-15}$ that algorithms like Shor's need.

<div class="takeaways">
<h6>Key takeaways</h6>

1. DiVincenzo: scalable qubits, initialisation, long coherence, universal gates, measurement (plus flying qubits).
2. Photons need measurement-induced nonlinearity (KLM); cavity QED needs strong coupling g.
3. NMR proved concepts but cannot scale; trapped ions lead in fidelity and connectivity but are slow.
4. Superconducting transmons scale lithographically; neutral atoms use the Rydberg blockade and reconfigurable arrays.
5. Silicon spins, colour centres and Majorana qubits complete the landscape.

</div>
