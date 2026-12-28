---
title: "Wannier Functions and Polarization"
key: "Wannier Functions and Polarization"
part: "chemistry"
order: 11
summary: "Wannier functions and their gauge freedom, maximally localised Wannier functions, disentanglement, Wannier interpolation and tight-binding models, the Berry-phase theory of polarisation, the quantum of polarisation, the localisation tensor and orbital magnetisation."
plain: "Electrons in a crystal are spread over the whole solid, which hides the chemistry of bonds. Wannier functions repackage them into localised orbitals sitting on bonds and atoms. Their centres answer a question that puzzled physicists for decades: how to define the electric polarisation of an infinite crystal. The answer is a Berry phase, the same geometry that underlies topological materials."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 23–24", "N. Marzari, A. A. Mostofi, J. R. Yates, I. Souza and D. Vanderbilt, 'Maximally localized Wannier functions: Theory and applications', Rev. Mod. Phys. 84, 1419 (2012)", "R. Resta, 'Macroscopic polarization in crystalline dielectrics: the geometric phase approach', Rev. Mod. Phys. 66, 899 (1994)"]
labs: ["wannier_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=wannier-functions-and-polarization"
---
## Wannier functions and gauge freedom

**From waves to orbitals.** Bloch states $\psi_{n\mathbf k}$ spread through the whole crystal. Add them up over the Brillouin zone with phases $e^{-i\mathbf k\cdot\mathbf R}$, a Fourier transform, and they combine into a function **localised** near the cell at $\mathbf R$. For a group of $J$ bands:

$$
|w_{n\mathbf R}\rangle = \frac{V}{(2\pi)^3}\int_{\rm BZ}e^{-i\mathbf k\cdot\mathbf R}\sum_mU_{mn}^{(\mathbf k)}|\psi_{m\mathbf k}\rangle\,d^3k .
$$

These **Wannier functions** are orthonormal, and those at different $\mathbf R$ are copies of each other shifted by lattice vectors.

**The freedom.** Each Bloch state's phase is arbitrary, and bands in a group can be mixed: any unitary matrix $U^{(\mathbf k)}$ at each $\mathbf k$ gives valid Wannier functions (the **gauge freedom**). Different choices give very different shapes and sizes.

**A link to topology.** Exponentially localised Wannier functions exist **if and only if** the total Chern number is zero ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)). A Chern band's electrons can't be packaged into compact orbitals: topology obstructs localisation.

## Maximally localised Wannier functions

**Picking the best gauge.** Marzari and Vanderbilt (1997) chose $U^{(\mathbf k)}$ to minimise the total **spread** (the variance of each function's position):

$$
\Omega = \sum_n\big[\langle r^2\rangle_n - \langle\mathbf r\rangle_n^2\big] = \Omega_I + \tilde\Omega .
$$

Part of it, $\Omega_I$, is the same in every gauge (it measures how fast the band's states change with $\mathbf k$, a "quantum metric"); the rest, $\tilde\Omega$, is minimised numerically.

**They match chemical intuition:** bond-centred $sp^3$ functions in silicon and diamond ([*Chemical Bonding*](/chemistry/chemical-bonding/)), σ and π functions in graphene, $d$-like functions in transition-metal oxides. For metals or tangled bands, **disentanglement** first extracts the smoothest possible subspace from a larger energy window.

**Uses.** First-principles **tight-binding models** in a Wannier basis (Wannier90), for model studies and DFT+DMFT; **Wannier interpolation** of bands, Fermi surfaces, Berry curvature and electron–phonon couplings on very fine $\mathbf k$ grids at low cost; bonding analysis; linear-scaling methods.

## The polarisation puzzle

**What's wrong with "dipole per volume"?** For a finite piece of material, polarisation is dipole moment per volume. But in an infinite periodic crystal, the dipole of a unit cell depends on where you draw the cell, and the position operator $\mathbf r$ isn't periodic, so $\langle\psi_{n\mathbf k}|\mathbf r|\psi_{n\mathbf k}\rangle$ is meaningless.

**What's measurable** is a **change** of polarisation: the current that flows while the crystal is slowly changed (strained, or a ferroelectric switched),

$$
\Delta\mathbf P = \int_0^1\frac{d\mathbf P}{d\lambda}\,d\lambda = \int\mathbf j\,dt .
$$

**The answer: a Berry phase.** King-Smith and Vanderbilt (1993) and Resta showed

$$
\mathbf P_{\rm el} = -\frac{2e}{(2\pi)^3}\sum_n^{\rm occ}\int_{\rm BZ}i\langle u_{n\mathbf k}|\nabla_{\mathbf k}u_{n\mathbf k}\rangle\,d^3k = -\frac{2e}{V}\sum_n\langle\mathbf r\rangle_n,
$$

(the 2 counts spin). The middle form is the Berry connection integrated over the zone (the Zak phase, [*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)); the right form is simply the **Wannier centres** times the electron charge, per cell volume $V$. Add the ions' contribution and you have the polarisation.

**The quantum of polarisation.** Wannier centres are only defined up to a lattice vector, so $\mathbf P$ is a set of values spaced by $e\mathbf R/V$. Only **differences**, followed continuously, are physical: exactly what experiments measure.

**Uses.** Spontaneous polarisations (BaTiO$_3$ about 0.26 C/m², PbTiO$_3$ about 0.8), Born effective charges and piezoelectric constants. The Thouless pump is its quantised moving-picture version, and the [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab shows how the Wannier centre jumps between the two phases.

## Localisation and orbital magnetisation

**What makes an insulator?** Resta and Sorella characterised insulators by the **localisation tensor**, essentially the gauge-invariant spread $\Omega_I$ per electron: finite in insulators, infinite in metals. It's a criterion from the ground state alone, valid even when band theory isn't ([*Defects, Disorder and Localization*](/solid/defects-disorder-and-localization/)).

**Orbital magnetisation.** The same geometric ideas solved a second long-standing problem: the orbital magnetisation of a periodic crystal, expressed through Berry curvature and orbital moments of Bloch states (Thonhauser, Ceresoli, Vanderbilt and Resta; Xiao and colleagues).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Wannier functions are Fourier transforms of Bloch states, unique only up to a gauge U(k).
2. Exponentially localised Wannier functions exist if and only if the Chern number vanishes.
3. MLWFs minimise $\Omega=\sum(\langle r^2\rangle-\langle\mathbf r\rangle^2)$; disentanglement handles metals.
4. Polarisation is a Berry phase = the sum of Wannier centres, defined modulo the quantum $e\mathbf R/V$.
5. The same geometry gives Born charges, piezoelectricity, the localisation tensor and orbital magnetisation.

</div>
