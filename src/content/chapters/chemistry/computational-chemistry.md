---
title: "Computational Chemistry"
key: "Computational Chemistry"
part: "chemistry"
order: 12
summary: "Computational chemistry in practice: potential energy surfaces, optimisation and transition states, vibrational frequencies and thermochemistry, reaction rates and transition-state theory, Marcus electron-transfer theory, solvation and QM/MM, semiempirical methods, accuracy versus cost, and machine learning."
plain: "Computers now predict molecular shapes, reaction rates, colours and spectra routinely, and guide the design of drugs, catalysts and batteries. A working chemist chooses a method by balancing accuracy against cost, finds the lowest-energy structures and the mountain passes between them, adds vibrational and thermal corrections, and accounts for the surrounding solvent. This chapter is the practical toolkit built on the theory of the previous chapters."
refs: ["F. Jensen, *Introduction to Computational Chemistry*, 3rd ed. (Wiley, 2017)", "C. J. Cramer, *Essentials of Computational Chemistry*, 2nd ed. (Wiley, 2004)", "R. A. Marcus, 'Electron transfer reactions in chemistry: theory and experiment', Rev. Mod. Phys. 65, 599 (1993)"]
labs: ["reaction_lab", "rovib_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=computational-chemistry"
---
## Potential energy surfaces

Within Born–Oppenheimer ([*The Many-Electron Problem*](/chemistry/the-many-electron-problem/)), chemistry happens on the landscape $E(\mathbf R)$. Its important points have zero slope (**stationary points**); the matrix of second derivatives, the **Hessian**, tells them apart:
- **minima** (all curvatures positive): stable molecules, the valleys;
- **first-order saddle points** (exactly one negative curvature): **transition states**, the mountain passes between valleys.

**Finding them.** Optimisers walk downhill. Transition states are found by following the softest uphill mode (eigenvector following) or by relaxing a chain of images strung between reactant and product (the **nudged elastic band**). Following the steepest-descent path downhill from a transition state both ways (the **intrinsic reaction coordinate**) confirms which valleys it connects. Floppy molecules need conformer searches over many minima.

## Vibrations and thermochemistry

**Frequencies.** At a minimum, the mass-weighted Hessian gives the harmonic vibrational frequencies and normal modes ([*The Harmonic Oscillator*](/mechanics/the-harmonic-oscillator/)). Infrared intensities come from how the dipole changes along each mode, Raman intensities from how the polarisability changes. Computed harmonic frequencies are usually scaled down slightly (by about 0.96 for hybrid DFT) to allow for anharmonicity and method error.

**From structures to thermodynamics.** Statistical mechanics turns structures and frequencies into enthalpy $H$, entropy $S$ and free energy $G$ at temperature $T$: zero-point energy $\frac12\sum\hbar\omega_i$, plus translational, rotational and vibrational partition functions. Then equilibrium constants follow:

$$
K = e^{-\Delta G^\circ/RT} .
$$

*Example:* at 298 K, $RT = 2.48$ kJ/mol, so a reaction with $\Delta G^\circ = -5.7$ kJ/mol has $K = e^{2.3} = 10$.

**Composite schemes** (Gaussian-n, CBS, Weizmann-n, HEAT) combine several levels of theory with basis-set extrapolation ([*Electron Correlation Methods*](/chemistry/electron-correlation-methods/)) to reach sub-kJ/mol accuracy for small molecules.

## Reaction rates

**Transition-state theory** (Eyring, Evans and Polanyi, 1935) assumes reactants are in quasi-equilibrium with molecules sitting at the pass (the "activated complex"), which cross at a universal rate $k_BT/h$:

$$
k = \kappa\,\frac{k_BT}{h}\,e^{-\Delta G^\ddagger/RT} .
$$

$\Delta G^\ddagger$ is the free-energy barrier and $\kappa\le1$ a transmission coefficient. At room temperature $k_BT/h = 6.2\times10^{12}$ s⁻¹.

*How sensitive?* Lowering the barrier by 6 kJ/mol multiplies the rate by $e^{6/2.48} = e^{2.4}\approx11$: about tenfold. That's why catalysts, which lower barriers, are so powerful.

**Refinements:** optimising the dividing surface (variational TST); **tunnelling** corrections, large for hydrogen transfer at low temperature ([*One Dimensional Problems*](/mechanics/one-dimensional-problems/), the [*Tunnelling*](/mechanics/the-wkb-approximation/#lab-tunnelling_lab) lab); RRKM theory for molecules falling apart on their own; full quantum dynamics on accurate surfaces for small systems.

## Electron transfer: Marcus theory

**The setting.** An electron hops from a donor to an acceptor, but first the surrounding solvent and the molecules' shapes must rearrange. Marcus (1956) pictured the free energies of the "before" and "after" states as two **parabolas** along a collective solvent coordinate. Their offset is the driving force $\Delta G^\circ$; the energy to distort "before" into the "after" geometry without moving the electron is the **reorganisation energy** $\lambda$.

**The barrier.** The parabolas cross at a height $(\Delta G^\circ + \lambda)^2/4\lambda$ above the reactant minimum. Using Fermi's golden rule ([*Time-Dependent Perturbation Theory*](/mechanics/time-dependent-perturbation-theory/)) with electronic coupling $H_{DA}$:

$$
k_{ET} = \frac{2\pi}{\hbar}|H_{DA}|^2\,\frac{1}{\sqrt{4\pi\lambda k_BT}}\exp\Big[-\frac{(\Delta G^\circ + \lambda)^2}{4\lambda k_BT}\Big] .
$$

**The surprise.** The rate is fastest when $-\Delta G^\circ = \lambda$ (barrier zero). Make the reaction **even more** downhill and the rate **falls** again: the **inverted region**, predicted in 1956 and confirmed in 1984 (Nobel 1992). Marcus theory governs photosynthetic charge separation, corrosion, batteries and molecular electronics.

## The environment: solvation and QM/MM

- **Implicit solvation** (PCM, COSMO, SMD): place the molecule in a cavity inside a continuum with the solvent's dielectric constant. Solvation free energies within a few kJ/mol for neutral molecules.
- **Explicit solvent** with molecular dynamics captures hydrogen bonding and specific structure.
- **QM/MM** (Warshel, Levitt and Karplus; Nobel 2013): treat the chemically active region quantum mechanically and the rest (protein, solvent) with a classical force field. The standard method for enzyme mechanisms.

## Choosing a method: cost versus accuracy

**Cheaper methods.** **Semiempirical** methods skip most integrals and fit parameters to experiment: CNDO/INDO, MNDO, AM1, PM6/PM7, and density-functional tight binding (DFTB, GFN-xTB): thousands of atoms in seconds. **Force fields** (AMBER, CHARMM, OPLS) treat bonds as springs and other atoms with Lennard-Jones forces and point charges: millions of atoms.

**A rough ladder** (cost scaling with size $N$; typical error in reaction energies):
- Force fields ($N$ to $N^2$; can't break bonds)
- Semiempirical / DFTB ($N^2$–$N^3$; 20–40 kJ/mol)
- Hartree–Fock ($N^4$; 40–100 kJ/mol, no dispersion)
- DFT, GGA or hybrid ($N^3$–$N^4$; 10–20 kJ/mol)
- MP2 ($N^5$; about 10 kJ/mol)
- CCSD(T) at the basis-set limit ($N^7$; 2–4 kJ/mol, "chemical accuracy")
- Full CI / DMRG / QMC (exponential or large prefactor; benchmarks)

**Machine learning** now fits energies and forces (neural-network potentials), predicts properties straight from structures, and speeds up screening of molecules and materials. **Quantum computers** are a long-term route to exact correlation ([*Quantum Simulation*](/information/quantum-simulation/)). The [*H₂ from scratch*](/chemistry/hartree-fock-theory/#lab-h2_lab) lab walks one molecule through two rungs of this ladder.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Minima and first-order saddle points on E(R); NEB and IRC connect reactants, transition states and products.
2. Hessians give frequencies; partition functions give ΔG; $K=e^{-\Delta G^\circ/RT}$ (−5.7 kJ/mol ⇒ K = 10 at 298 K).
3. Eyring: $k=\kappa\frac{k_BT}he^{-\Delta G^\ddagger/RT}$; 6 kJ/mol lower barrier ⇒ about 10× faster; tunnelling corrections.
4. Marcus: the rate peaks at $-\Delta G^\circ=\lambda$, with an inverted region beyond.
5. Implicit/explicit solvation and QM/MM; choose methods along the cost–accuracy ladder.

</div>
