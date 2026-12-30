---
title: "Chemical Bonding"
key: "Chemical Bonding"
part: "chemistry"
order: 5
summary: "Valence-bond and molecular-orbital pictures of the H₂ bond and how they meet, resonance, hybridisation and VSEPR, electronegativity and polarity, dispersion and hydrogen bonds, multicentre bonding, and modern bond analysis."
plain: "A chemical bond is a lowering of energy when electrons are shared or transferred between atoms. Two traditions describe it: one pairs electrons between specific atoms, the other spreads them over the molecule; at their best they agree. Bonds range from the strong covalent links in diamond to the weak attractions that hold DNA's strands together and let geckos climb walls."
refs: ["P. Atkins and R. Friedman, *Molecular Quantum Mechanics*, 5th ed. (Oxford, 2011), ch. 8", "L. Pauling, *The Nature of the Chemical Bond*, 3rd ed. (Cornell, 1960)", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), Appendix H"]
labs: ["lcao_lab", "molecule_builder_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=chemical-bonding"
---
## Valence bond versus molecular orbital

**Heitler and London (1927)**, the first quantum explanation of a bond: for H$_2$ take the **covalent** spatial function

$$
\phi_A(1)\phi_B(2) + \phi_B(1)\phi_A(2),
$$

(electron 1 on A and 2 on B, or the reverse) with the two spins in a singlet. Its energy falls below two separate atoms because of an exchange integral, giving 3.1 eV binding at 1.64 bohr (exact: 4.75 eV at 1.40 bohr).

**MO theory** puts both electrons in $\sigma_g$, which (as shown in [*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)) is 50% covalent and 50% **ionic** at every distance.

**Where they meet.** The truth is in between. Add ionic terms with an adjustable weight to the valence-bond function, or mix $\sigma_u^2$ into the MO function: **both give the same improved wavefunction** (Coulson and Fischer). Valence bond emphasises localised electron pairs (the Lewis picture chemists draw); MO theory emphasises delocalisation and spectroscopy.

**Resonance.** When several Lewis structures are plausible (benzene's two Kekulé forms, carboxylate ions), the valence-bond wavefunction is a **superposition** of them, lower in energy than any one (the **resonance energy**) and with averaged bond lengths.

## Hybridisation and molecular shape

**Hybrids.** Mixing an atom's s and p orbitals gives orbitals pointing in definite directions:
- $sp$: two hybrids at 180° (linear);
- $sp^2$: three at 120° (trigonal);
- $sp^3$: four at 109.5° (tetrahedral).

Methane's four equal C–H bonds and diamond's tetrahedral network follow, as do the flat σ framework and perpendicular π orbitals of ethylene and graphene.

*Where does 109.5° come from?* The tetrahedral directions are $(1,1,1)$ and $(1,-1,-1)$ etc. The angle between two: $\cos\theta = \frac{1 - 1 - 1}{3} = -\frac13$, so $\theta = 109.47°$.

**A choice of basis, not an observable.** Photoelectron spectra show methane has two distinct valence energy levels ($a_1$ and $t_2$), not four equal ones. Delocalised MOs and localised hybrids describe the same total density: they're different bases for the same occupied space.

**VSEPR** (valence-shell electron-pair repulsion): electron pairs around a central atom spread out to minimise repulsion, with lone pairs taking more room. Hence CH$_4$ 109.5°, NH$_3$ 107°, H$_2$O 104.5° (lone pairs squeeze the bonds); SF$_6$ octahedral; ClF$_3$ T-shaped.

## Polarity and electronegativity

**Pauling's electronegativity** $\chi$: a bond between different atoms is stronger than the average of the two like-atom bonds, by an amount that grows with their electronegativity difference:

$$
D_{AB} - \tfrac12(D_{AA} + D_{BB})\propto(\chi_A - \chi_B)^2 .
$$

The scale runs from Cs (0.79) to F (3.98).

**Mulliken's version** averages the ionisation energy and electron affinity: $\chi = \frac12(I + A)$. DFT identifies it with minus the chemical potential of the electrons.

**What it predicts:** bond polarity, dipole moments (HF: 1.8 debye), and the continuum from covalent (H$_2$) through polar covalent (HCl) to ionic (NaCl), the same classification as for solids ([*Cohesion and Elasticity*](/solid/cohesion-and-elasticity/)).

## Weak bonds

**Dispersion (London forces).** The electron clouds of any two atoms fluctuate, and the fluctuations correlate: a momentary dipole on one induces a dipole on the other, and they attract. The result is an attraction $-C_6/R^6$ between **all** atoms and molecules (derived with coupled oscillators in [*Cohesion and Elasticity*](/solid/cohesion-and-elasticity/)). It's weak, about 0.01 eV per atom pair, but it adds up: it holds graphite's layers and molecular crystals together, helps fold proteins and lets geckos stick to walls. Hartree–Fock lacks it entirely, and standard DFT functionals miss it, so modern calculations add corrections (DFT-D, many-body dispersion, nonlocal van der Waals functionals).

**Hydrogen bonds**, X–H⋯Y with electronegative X and Y (O, N, F): 0.1–0.4 eV, partly electrostatic, partly charge transfer, with a quantum contribution from the light proton. They give water its high boiling point and density maximum, pair DNA bases and shape protein structure.

## Beyond two-centre, two-electron bonds

- **Three-centre two-electron bonds**: in diborane B$_2$H$_6$ two hydrogens bridge the borons, each B–H–B unit held by one pair (Lipscomb, Nobel 1976).
- **Hypervalent** molecules (SF$_6$, XeF$_2$) are described by three-centre four-electron bonds, not by d orbitals.
- **Metal–metal** bonds reach quadruple order (Re$_2$Cl$_8^{2-}$, with a δ bond) and even quintuple.
- **Aromaticity** extends to all-metal and σ-aromatic clusters.

## Analysing bonds from computed densities

- **QTAIM** (Bader's atoms in molecules): split space into atoms along surfaces where the density gradient has no flux; "bond critical points" between atoms distinguish shared from closed-shell interactions.
- The **electron localisation function** (ELF) maps where electron pairs sit, recovering cores, bonds and lone pairs.
- **Natural bond orbitals** and **localised orbitals** (Boys, Pipek–Mezey, and Wannier functions in solids, [*Wannier Functions and Polarization*](/chemistry/wannier-functions-and-polarization/)) turn delocalised MOs into Lewis-like pictures.
- **Energy decomposition analysis** splits an interaction into electrostatics, Pauli repulsion, polarisation, charge transfer and dispersion; **symmetry-adapted perturbation theory** does it rigorously.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Heitler–London (covalent) and MO (half ionic) bracket the truth; adding ionic terms or CI makes them identical.
2. Hybrids sp, sp², sp³ give 180°, 120°, 109.5° (cos θ = −1/3); VSEPR explains lone-pair shapes.
3. Electronegativity: Pauling from bond energies, Mulliken $\frac12(I+A)$; polarity spans covalent to ionic.
4. Dispersion (−C₆/R⁶) and hydrogen bonds are weak but decisive; HF and standard DFT need dispersion corrections.
5. Three-centre bonds, QTAIM, ELF and energy decomposition extend and analyse the Lewis picture.

</div>
