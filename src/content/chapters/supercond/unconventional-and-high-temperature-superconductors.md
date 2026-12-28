---
title: "Unconventional and High-Temperature Superconductors"
key: "Unconventional and High-Temperature Superconductors"
part: "supercond"
order: 7
summary: "Pairing symmetry beyond s-wave; cuprates, their phase diagram and the d-wave proof; iron-based, heavy-fermion, ruthenate and other families; MgB₂ and hydrides under pressure; topological superconductors and Majorana modes; applications."
plain: "Since 1986 superconductors have been found that BCS phonon theory cannot easily explain, working up to about 130 K at ambient pressure. In many of them the electron pairs have a more complicated shape, changing sign around the Fermi surface, and magnetism seems to provide the glue. Under huge pressures hydrogen-rich compounds superconduct near room temperature through ordinary phonons. Some superconductors may host exotic Majorana particles useful for fault-tolerant quantum computing."
refs: ["M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 9", "B. Keimer, S. A. Kivelson, M. R. Norman, S. Uchida and J. Zaanen, 'From quantum matter to high-temperature superconductivity in copper oxides', Nature 518, 179 (2015)", "C. C. Tsuei and J. R. Kirtley, 'Pairing symmetry in cuprate superconductors', Rev. Mod. Phys. 72, 969 (2000)", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 10"]
labs: ["pairing_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=unconventional-and-high-temperature-superconductors"
---
## The shape of a pair

**A gap that depends on direction.** In BCS theory the gap is the same everywhere on the Fermi surface. In general it can depend on direction: $\Delta(\mathbf k)$.

- **Spin-singlet** pairs (total spin 0) need $\Delta(\mathbf k)$ even in $\mathbf k$: s-wave, d-wave, …
- **Spin-triplet** pairs (total spin 1) need it odd: p-wave, f-wave, …

(The labels are those of atomic orbitals: [*Three Dimensional problems and Angular Momentum*](/mechanics/three-dimensional-problems-and-angular-momentum/).)

**Unconventional** pairing means $\Delta(\mathbf k)$ **changes sign** around the Fermi surface, so its average vanishes. Why would nature choose that? A strong on-site repulsion forbids two electrons sitting at the same place; a sign-changing pair wavefunction automatically has little weight there. So unconventional pairing is often driven by **repulsive** interactions.

**Fingerprints.** Where $\Delta(\mathbf k) = 0$ (**nodes**), quasiparticles cost no energy, so low-temperature properties follow power laws instead of $e^{-\Delta/k_BT}$. And ordinary disorder, harmless to s-wave superconductors (Anderson's theorem), averages a sign-changing gap towards zero and lowers $T_c$.

## Cuprates

**Discovery.** Bednorz and Müller (1986) found superconductivity near 35 K in La$_{2-x}$Ba$_x$CuO$_4$ (Nobel 1987). YBa$_2$Cu$_3$O$_7$ followed at 92 K, above the boiling point of liquid nitrogen (77 K). HgBa$_2$Ca$_2$Cu$_3$O$_8$ holds the ambient-pressure record of 133 K (about 164 K under pressure).

**Structure and phase diagram.** All share **CuO$_2$ planes**. The undoped parents are **Mott insulators** and antiferromagnets ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)). Removing electrons ("hole doping", fraction $p$) produces a dome of superconductivity peaking near $p\approx0.16$, flanked by a mysterious **pseudogap** at low doping, a **strange metal** with resistivity linear in $T$ above optimal doping, and charge-density-wave order.

**The gap is d-wave**:

$$
\Delta(\mathbf k)\propto\cos k_xa - \cos k_ya,
$$

positive along the $k_x$ axis, negative along $k_y$, with **nodes** along the diagonals. Evidence: ARPES maps of the gap, a penetration depth that grows linearly in $T$, and decisively phase-sensitive experiments (corner SQUIDs; the half-flux-quantum tricrystal ring, [*Josephson Effects*](/supercond/josephson-effects/)).

**The mechanism** is believed to be electronic, with antiferromagnetic spin fluctuations a leading candidate, but after nearly four decades there's no consensus. Short coherence lengths, strong anisotropy and enormous $H_{c2}$ make cuprates both scientifically rich and technologically valuable.

## Other families

- **Iron pnictides and chalcogenides** (Hosono, 2008): LaFeAsO$_{1-x}$F$_x$ at 26 K, up to 55 K in SmFeAsO; single FeSe layers on SrTiO$_3$ possibly above 60 K. Several Fermi-surface pockets; the leading proposal is **s±** pairing, where the gap has opposite signs on the electron and hole pockets, glued by spin fluctuations.
- **Heavy fermions** (CeCu$_2$Si$_2$, 1979; UPt$_3$; CeCoIn$_5$): pairing among quasiparticles hundreds of times heavier than electrons, often near magnetic quantum critical points. UTe$_2$ is a spin-triplet candidate with enormous critical fields.
- **Sr$_2$RuO$_4$**: long thought a chiral p-wave triplet superconductor; NMR revisions in 2019 point to even-parity pairing, a lesson in how hard pairing symmetry is to pin down.
- **Organic** salts, **fullerides** (Cs$_3$C$_{60}$, 38 K under pressure), **kagome** metals and **magic-angle twisted bilayer graphene** (2018), whose flat moiré bands superconduct next to correlated insulators ([*Graphene and Two-Dimensional Materials*](/materials/graphene-and-two-dimensional-materials/)).
- **Nickelates**: infinite-layer Nd$_{0.8}$Sr$_{0.2}$NiO$_2$ films (2019), and La$_3$Ni$_2$O$_7$ near 80 K under pressure (2023).

## Phonons at their best: MgB₂ and hydrides

**MgB$_2$** (2001, 39 K) is conventional but has **two gaps**: strongly coupled boron σ bands and weakly coupled π bands, with gaps of about 7 and 2 meV.

**Hydrides.** Ashcroft argued that metallic hydrogen, light (high phonon frequencies) and stiffly bonded (strong coupling), should superconduct at high temperature. Hydrogen-rich compounds under pressure realise the idea: H$_3$S at 203 K and 155 GPa (Drozdov and Eremets, 2015) and LaH$_{10}$ near 250 K at 170 GPa. Both were **predicted** by first-principles Eliashberg theory ([*BCS Theory*](/supercond/bcs-theory/)). Some later room-temperature claims were retracted: extraordinary claims need independent replication.

## Topological superconductors and Majoranas

**The Kitaev chain.** A one-dimensional "spinless" p-wave superconductor has an unpaired **Majorana zero mode** at each end: a quasiparticle that is its own antiparticle, $\gamma = \gamma^\dagger$.

**Why they matter.** Two Majoranas, far apart, together make one ordinary fermion mode. Whether that mode is filled is stored **non-locally**, half at each end, so no local disturbance can read or spoil it. Exchanging ("braiding") Majoranas performs quantum gates that depend only on the topology of the exchange: the basis of **topological quantum computing**.

**Where to find them.** Semiconductor nanowires with strong spin–orbit coupling, proximity-induced s-wave pairing ([*Andreev Reflection and Tunnelling*](/supercond/andreev-reflection-and-tunnelling/)) and a magnetic field; vortex cores at topological-insulator/superconductor interfaces; iron-based superconductor surfaces; chains of magnetic atoms. Zero-bias conductance peaks have been reported, but ordinary Andreev states can mimic them, and a clear demonstration of non-abelian braiding remains a frontier. The [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab shows the simplest example of protected end states.

## Applications

- **Magnets.** NbTi wire (9.5 K) serves essentially every MRI scanner and the LHC's 8.3 T dipoles; Nb$_3$Sn reaches higher fields for fusion and accelerator upgrades. REBCO coated-conductor tapes enable compact fusion magnets above 20 T and an all-superconducting 32 T magnet; a 45.5 T test magnet combined them with a resistive outer coil.
- **Accelerator cavities** of niobium reach quality factors above $10^{10}$.
- **Sensors**: SQUIDs, transition-edge sensors and superconducting single-photon detectors read out astronomy and quantum-optics experiments.
- **Power**: cables and fault-current limiters are in grid trials.
- **Computing**: superconducting circuits are a leading quantum-computing platform ([*Superconducting Qubits*](/supercond/superconducting-qubits/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Unconventional pairing: a sign-changing Δ(k); nodes give power laws, and disorder lowers T_c.
2. Cuprates: CuO₂ planes, doped Mott insulators, $d_{x^2-y^2}$ gap proven by phase-sensitive SQUIDs, record 133 K.
3. Iron-based: s± pairing across Fermi pockets; heavy-fermion and UTe₂ triplet candidates.
4. Hydrides under pressure reach about 250 K by phonons, as Eliashberg theory predicted.
5. Majorana zero modes in topological superconductors could store qubits non-locally; the evidence is still debated.

</div>
