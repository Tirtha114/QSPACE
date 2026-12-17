---
title: "Hartree–Fock Theory"
key: "Hartree–Fock Theory"
part: "chemistry"
order: 3
summary: "Slater determinants and the HF energy with Coulomb and exchange integrals, the Fock equations and self-consistency, Koopmans' and Brillouin's theorems, restricted and unrestricted HF, the Roothaan–Hall matrix equations, the correlation energy, and the dissociation failure of H₂."
plain: "Hartree–Fock theory says each electron moves in the average field of all the others, while still obeying the Pauli principle exactly. It gives about 99% of a molecule's total energy and good shapes for most molecules. The missing 1%, called correlation, is small in total but about the size of chemical bond energies, so chemistry usually needs to go further. Its famous failure is pulling a hydrogen molecule apart, which the lab below demonstrates."
refs: ["A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry* (Dover, 1996), ch. 3", "T. Helgaker, P. Jørgensen and J. Olsen, *Molecular Electronic-Structure Theory* (Wiley, 2000), ch. 10", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 3 and 5"]
labs: ["h2_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=hartree-fock-theory"
---
## Slater determinants

**Antisymmetry built in.** Electrons are fermions: swapping two must flip the wavefunction's sign ([*Identical Particles*](/mechanics/identical-particles/)). The simplest wavefunction that does this, for $N$ electrons in **spin-orbitals** $\chi_i(\mathbf x)$ ($\mathbf x$ = position and spin), is a **Slater determinant**:

$$
\Phi = \frac{1}{\sqrt{N!}}\det\big[\chi_i(\mathbf x_j)\big] .
$$

Swapping two electrons swaps two columns, which flips the determinant's sign ✓. Putting two electrons in the same spin-orbital makes two rows equal, so the determinant vanishes: **Pauli exclusion** ✓.

*Two electrons:* $\Phi = \frac{1}{\sqrt2}\big[\chi_1(\mathbf x_1)\chi_2(\mathbf x_2) - \chi_1(\mathbf x_2)\chi_2(\mathbf x_1)\big]$.

## The Hartree–Fock energy

The energy of a single determinant works out to

$$
E_{HF} = \sum_i\langle i|h|i\rangle + \frac12\sum_{ij}\big(J_{ij} - K_{ij}\big),\qquad J_{ij} = (ii|jj),\quad K_{ij} = (ij|ji) .
$$

- $h = -\frac12\nabla^2 - \sum_IZ_I/r_I$ is the one-electron part: kinetic energy and nuclear attraction.
- The two-electron integrals are $(ij|kl) = \iint\chi_i^*(1)\chi_j(1)\,\frac{1}{r_{12}}\,\chi_k^*(2)\chi_l(2)$.
- $J_{ij}$, the **Coulomb** integral: the classical repulsion between the charge clouds of orbitals $i$ and $j$.
- $K_{ij}$, the **exchange** integral: a purely quantum term from antisymmetry. It's **non-zero only between same-spin orbitals** and **lowers** the energy: parallel-spin electrons automatically avoid each other. This is the quantitative content of the Pauli principle.

**No self-repulsion.** For $i = j$, $J_{ii} = K_{ii}$, so an electron's repulsion with itself cancels exactly. (Many approximate density functionals lack this, [*Density Functional Theory*](/chemistry/density-functional-theory/).)

## The Fock equations and self-consistency

Minimising $E_{HF}$ while keeping the orbitals orthonormal gives one-electron equations:

$$
f\,\chi_i = \varepsilon_i\,\chi_i,\qquad f = h + \sum_j\big(\mathcal J_j - \mathcal K_j\big) .
$$

$\mathcal J_j$ multiplies by the electrostatic potential of orbital $j$'s charge; $\mathcal K_j$ is a non-local exchange operator. Each electron moves in the **average field** of all the others.

**The catch:** the Fock operator $f$ depends on the orbitals it's supposed to determine. So iterate (the **self-consistent field** method):
1. guess orbitals;
2. build $f$;
3. diagonalise to get new orbitals;
4. repeat until nothing changes (DIIS extrapolation speeds this up).

**Koopmans' theorem.** If the other orbitals don't relax, removing electron $i$ costs exactly $-\varepsilon_i$. So the highest occupied orbital energy approximates the **ionisation energy**, and photoelectron spectra map orbital energies. (Relaxation and correlation errors partly cancel.)

**Brillouin's theorem.** Determinants with one electron promoted don't mix directly with the HF ground state: $\langle\Phi_i^a|H|\Phi_0\rangle = 0$. That's precisely the condition that the orbitals are optimal.

## Restricted, unrestricted, and in a basis

**Spin choices.**
- **RHF** (restricted): paired electrons share the same spatial orbital. Fine for closed shells.
- **UHF** (unrestricted): spin-up and spin-down electrons get different spatial orbitals. Lower energy for open shells and stretched bonds, but the state is no longer a pure spin state ("spin contamination", $\langle S^2\rangle\ne S(S+1)$).
- **ROHF**: a compromise.

**In a basis: the Roothaan–Hall equations.** Expand each orbital in $K$ known basis functions, $\psi_i = \sum_\mu C_{\mu i}\phi_\mu$. The Fock equation becomes a matrix problem:

$$
\mathbf F\mathbf C = \mathbf S\mathbf C\boldsymbol\varepsilon,\qquad F_{\mu\nu} = H^{\rm core}_{\mu\nu} + \sum_{\lambda\sigma}P_{\lambda\sigma}\Big[(\mu\nu|\sigma\lambda) - \tfrac12(\mu\lambda|\sigma\nu)\Big],
$$

with the density matrix $P_{\lambda\sigma} = 2\sum_a^{\rm occ}C_{\lambda a}C^*_{\sigma a}$ and overlap matrix $S_{\mu\nu} = \langle\phi_\mu|\phi_\nu\rangle$ (non-orthogonal basis, hence the "generalised" eigenproblem). The $K^4$ two-electron integrals dominate the cost. **Gaussian** basis functions make every integral analytic (Boys, 1950), which is why quantum chemistry uses them ([*Pseudopotentials and Basis Sets*](/chemistry/pseudopotentials-and-basis-sets/)). As the basis grows, the energy converges to the **Hartree–Fock limit**.

## The correlation energy

**Definition** (Löwdin): what Hartree–Fock misses,

$$
E_{\rm corr} = E_{\rm exact} - E_{HF} .
$$

*For H$_2$ at 1.4 bohr:* HF limit $-1.1336$ hartree, exact $-1.1745$ hartree, so $E_{\rm corr} = -0.0409$ hartree $= -1.1$ eV. That's about **1%** of the total energy, but a **quarter of the bond energy** (4.75 eV).

So correlation is decisive for bond energies, reaction barriers, transition metals, and **dispersion**, which Hartree–Fock lacks entirely ([*Chemical Bonding*](/chemistry/chemical-bonding/)).

## The famous failure: pulling H₂ apart

**RHF's mistake.** RHF puts both electrons in the bonding orbital $\sigma_g = (1s_A + 1s_B)/\sqrt2$. Multiply out the spatial part of $\sigma_g(1)\sigma_g(2)$:

$$
\tfrac12\big[\underbrace{1s_A(1)1s_B(2) + 1s_B(1)1s_A(2)}_{\text{covalent: H}\cdot\ \cdot\text{H}} + \underbrace{1s_A(1)1s_A(2) + 1s_B(1)1s_B(2)}_{\text{ionic: H}^-\text{H}^+}\big] .
$$

Covalent and ionic parts carry **equal weight at every distance**. Pull the atoms apart and the right answer is two neutral atoms, but RHF still insists on 50% H$^-$ + H$^+$, which costs a lot. The RHF energy rises far above two hydrogen atoms (about 0.25 hartree too high in a minimal basis).

**Fixes.**
- Mix in the doubly excited configuration $\sigma_u^2$ (configuration interaction): with the right sign, it cancels the ionic part at large distance.
- Let spin symmetry break (UHF): spin-up on one atom, spin-down on the other.

This error is **static correlation** (a near-degeneracy that a single determinant can't describe), as opposed to the **dynamic** correlation of electrons dodging each other. The [*H₂ from scratch*](/chemistry/hartree-fock-theory/#lab-h2_lab) lab computes both curves from scratch in the STO-3G basis.

**Other limits.** HF band gaps of solids are far too large, and for the free-electron gas the HF Fermi velocity diverges logarithmically, because HF has no screening ([*Electron Interactions and Screening*](/solid/electron-interactions-and-screening/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. $E_{HF}=\sum h_{ii}+\frac12\sum(J_{ij}-K_{ij})$; exchange acts only between parallel spins and cancels self-repulsion.
2. Fock equations $f\chi=\varepsilon\chi$ solved self-consistently; Koopmans: $-\varepsilon_{\rm HOMO}\approx$ ionisation energy.
3. Roothaan–Hall $\mathbf F\mathbf C=\mathbf S\mathbf C\boldsymbol\varepsilon$ in Gaussian bases; $K^4$ integrals.
4. Correlation energy $E_{\rm exact}-E_{HF}$: ~1% of the total but bond-energy sized (−1.1 eV in H₂); HF has no dispersion.
5. RHF fails to dissociate H₂ (50% ionic at all distances); UHF or CI fix this static correlation.

</div>
