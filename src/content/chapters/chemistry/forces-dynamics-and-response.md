---
title: "Forces, Dynamics and Response"
key: "Forces, Dynamics and Response"
part: "chemistry"
order: 10
summary: "Hellmann–Feynman forces and Pulay corrections, the stress theorem, structure optimisation and prediction, Born–Oppenheimer and Car–Parrinello molecular dynamics, machine-learned potentials, phonons by frozen phonons and perturbation theory, Born charges, and free energies."
plain: "Once the electrons are solved, the forces on the atoms follow almost for free. That lets a computer relax a crystal into its true shape, watch liquid water flow, predict new materials at pressures no lab can easily reach, and compute how atoms vibrate. Machine learning now copies these quantum forces into fast models that simulate millions of atoms."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 19–20 and Appendices G, I", "R. Car and M. Parrinello, Phys. Rev. Lett. 55, 2471 (1985)", "S. Baroni, S. de Gironcoli, A. Dal Corso and P. Giannozzi, 'Phonons and related crystal properties from density-functional perturbation theory', Rev. Mod. Phys. 73, 515 (2001)"]
labs: ["molecular_dynamics_lab", "rovib_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=forces-dynamics-and-response"
---
## Forces and stress

**Forces for free.** By the **Hellmann–Feynman theorem** ([*The Many-Electron Problem*](/chemistry/the-many-electron-problem/)), the force on nucleus $I$ is

$$
\mathbf F_I = -\frac{\partial E}{\partial\mathbf R_I} = -\int n(\mathbf r)\,\frac{\partial v(\mathbf r)}{\partial\mathbf R_I}\,d^3r - \frac{\partial E_{II}}{\partial\mathbf R_I} :
$$

just the **classical electrostatic force** from the electron density and the other nuclei ($E_{II}$ is the nucleus–nucleus repulsion). No derivatives of the wavefunction are needed, provided it's fully converged.

**Pulay forces.** If the basis functions move with the atoms (Gaussians, LAPW), extra terms appear. Plane waves don't move, so they don't have them: a big practical advantage.

**Stress.** The **stress theorem** (Nielsen and Martin, 1983) gives the stress tensor from the same calculation, allowing the cell shape to relax and elastic constants to be computed ([*Cohesion and Elasticity*](/solid/cohesion-and-elasticity/)).

## Finding structures

**Optimisation.** Walk downhill on the potential energy surface using the forces (quasi-Newton methods such as BFGS build up an estimate of the curvature as they go).

**Prediction.** To find **unknown** stable structures, search widely: random structure searching (AIRSS), evolutionary algorithms (USPEX), particle swarms. These predicted the high-pressure hydrogen sulfide phase later found to superconduct at 203 K ([*Unconventional and High-Temperature Superconductors*](/supercond/unconventional-and-high-temperature-superconductors/)), and dense forms of nitrogen.

## Ab initio molecular dynamics

**Born–Oppenheimer MD.** At each time step, solve for the electronic ground state, compute forces, and move the nuclei by Newton's laws.

**Car–Parrinello MD (1985).** Re-solving the electrons from scratch every step is wasteful, since they barely change. Car and Parrinello made the orbitals **dynamical variables** too, with a fictitious mass $\mu$, in one Lagrangian ([*Classical Mechanics Toolkit*](/mechanics/classical-mechanics-toolkit/)):

$$
\mathcal L = \sum_i\mu\langle\dot\psi_i|\dot\psi_i\rangle + \frac12\sum_IM_I\dot{\mathbf R}_I^2 - E\big[\{\psi_i\},\{\mathbf R_I\}\big] + \text{constraints} .
$$

With small $\mu$, the orbitals follow the ground state adiabatically as the atoms move.

**What it simulates:** liquid water and proton transfer, chemical reactions, melting, planetary interiors, catalysis. Path-integral MD adds quantum effects of the nuclei themselves (important for hydrogen). Typical reach: hundreds of atoms for tens of picoseconds.

**Machine-learned potentials** (Behler–Parrinello neural networks, Gaussian approximation potentials, equivariant message-passing networks, pre-trained "foundation" models) are fitted to DFT energies and forces, then run millions of atoms for nanoseconds at near-DFT accuracy.

## Phonons from first principles

**Frozen phonons.** Displace atoms in a pattern that fits a supercell, compute the forces, and read off the spring constants ([*Lattice Vibrations and Phonons*](/solid/lattice-vibrations-and-phonons/)). Simple, but limited to wavevectors that fit the cell.

**Density-functional perturbation theory** (Baroni, Giannozzi and Testa, 1987; Gonze). Compute directly how the density responds to a displacement wave $\propto e^{i\mathbf q\cdot\mathbf R}$, at **any** $\mathbf q$, using only the primitive cell. The **$2n + 1$ theorem** says the $n$-th order change of the wavefunction gives energy derivatives up to order $2n + 1$: first-order responses give the spring constants (second order) and even the anharmonic third-order ones. Computed phonon dispersions match neutron data to a few per cent. The [*Phonons and heat*](/solid/lattice-vibrations-and-phonons/#lab-phonon_lab) lab draws such dispersions for model chains.

**More from the same machinery.**
- The electronic dielectric constant $\epsilon_\infty$ and **Born effective charges** $Z^* = \frac{\Omega}{e}\frac{\partial P}{\partial u}$: how much polarisation a displaced ion creates. They set infrared intensities and LO–TO splitting, and are anomalously large in ferroelectrics (about +7 for Ti in BaTiO$_3$, against a nominal +4).
- **Electron–phonon** couplings, hence $\alpha^2F(\omega)$, $\lambda$ and the superconducting $T_c$ ([*BCS Theory*](/supercond/bcs-theory/)), plus transport lifetimes.
- **Magnons** from frozen spin spirals.
- Thermal conductivities from anharmonic force constants and the phonon Boltzmann equation.

## Free energies and phase diagrams

**Adding temperature.** Each phonon mode of frequency $\omega$ is a quantum oscillator with free energy $k_BT\ln[2\sinh(\hbar\omega/2k_BT)]$ (zero-point energy included). Summing over modes, at each volume:

$$
F(V,T) = E(V) + k_BT\sum_{\mathbf q\nu}\ln\big[2\sinh(\hbar\omega_{\mathbf q\nu}/2k_BT)\big] .
$$

Minimising over $V$ at each $T$ gives **thermal expansion** and temperature-dependent phase boundaries: the **quasi-harmonic** approximation. Strongly anharmonic solids and liquids need thermodynamic integration from MD. Combined with chemical potentials of reservoirs, the same tools give defect formation energies ([*Defects, Disorder and Localization*](/solid/defects-disorder-and-localization/)), surface phase diagrams and battery voltages.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Hellmann–Feynman forces are electrostatic; moving bases add Pulay terms; the stress theorem gives stress.
2. Structure prediction (AIRSS, USPEX) foresaw superconducting H₃S.
3. Car–Parrinello treats orbitals as dynamical variables; ML potentials extend DFT-quality MD to millions of atoms.
4. DFPT computes phonons at any q, Born charges, ε∞ and electron–phonon coupling; the 2n+1 theorem.
5. Quasi-harmonic free energies give thermal expansion and phase diagrams.

</div>
