---
title: "Electron Correlation Methods"
key: "Electron Correlation Methods"
part: "chemistry"
order: 6
summary: "Dynamic and static correlation, configuration interaction and size consistency, Møller–Plesset perturbation theory, coupled-cluster theory and CCSD(T), basis-set convergence and extrapolation, multireference methods, DMRG, quantum Monte Carlo and chemical accuracy."
plain: "To get chemistry right one must capture how electrons avoid each other, beyond the average-field picture. Methods do this by mixing in excited arrangements of electrons, either all of them (exact but exponentially costly) or the most important ones in a clever way. Coupled-cluster theory hits the sweet spot and is called the gold standard of quantum chemistry; for stretched bonds and metal clusters, more elaborate multireference methods are needed."
refs: ["T. Helgaker, P. Jørgensen and J. Olsen, *Molecular Electronic-Structure Theory* (Wiley, 2000), ch. 11–15", "A. Szabo and N. S. Ostlund, *Modern Quantum Chemistry* (Dover, 1996), ch. 4 and 6", "R. J. Bartlett and M. Musiał, 'Coupled-cluster theory in quantum chemistry', Rev. Mod. Phys. 79, 291 (2007)"]
labs: ["h2_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=electron-correlation-methods"
---
## Two kinds of correlation

- **Dynamic correlation**: electrons dodging each other moment by moment. Described by many small admixtures of excited configurations. Dominant near equilibrium geometries, and responsible for dispersion.
- **Static correlation**: a few configurations are nearly degenerate and must be treated on an equal footing. Stretched bonds, diradicals, transition-metal complexes, and H$_2$ pulled apart ([*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)).

Good methods must handle both.

## Configuration interaction

**The idea.** Write the wavefunction as a mixture of the Hartree–Fock determinant $\Phi_0$ and determinants with electrons promoted from occupied orbitals ($i, j$) to empty ones ($a, b$):

$$
\Psi = c_0\Phi_0 + \sum_{ia}c_i^a\Phi_i^a + \sum_{i<j,\,a<b}c_{ij}^{ab}\Phi_{ij}^{ab} + \dots
$$

(singles, doubles, …) and find the coefficients by diagonalising $H$ in this space. It's variational.

**Full CI**, with every possible determinant, is **exact** within the basis but grows combinatorially. *Example:* 10 electrons (5 up, 5 down) in 50 orbitals: choose 5 of 50 for each spin, $\binom{50}{5}^2 = (2.1\times10^6)^2\approx4\times10^{12}$ determinants.

**Truncated CI is not size consistent.** Keep only singles and doubles (**CISD**). For two **non-interacting** molecules A and B far apart, the exact energy is $E_A + E_B$. But the true wavefunction of the pair contains "a double excitation on A **and** a double on B at once", a quadruple excitation that CISD throws away. So $E_{\rm CISD}(A + B)\ne E_{\rm CISD}(A) + E_{\rm CISD}(B)$, and the error grows with size. (The Davidson correction partly patches it.)

For H$_2$ in a minimal basis, CI with $\sigma_g^2$ and $\sigma_u^2$ **is** full CI, and dissociates correctly (the [*H₂ from scratch*](/chemistry/hartree-fock-theory/#lab-h2_lab) lab).

## Møller–Plesset perturbation theory

**Split the Hamiltonian** as $H = F + (H - F)$, where $F$ is the sum of Fock operators (whose ground state is the HF determinant), and treat $H - F$ as a perturbation ([*Time-Independent Perturbation Theory*](/mechanics/time-independent-perturbation-theory/)). First order gives back the HF energy. The first correction is second order:

$$
E^{(2)} = \frac14\sum_{ij}\sum_{ab}\frac{|\langle ij\Vert ab\rangle|^2}{\varepsilon_i + \varepsilon_j - \varepsilon_a - \varepsilon_b} .
$$

Read it like any second-order formula: a sum over double excitations $ij\to ab$ of (coupling)² over (energy difference). The numerator is the antisymmetrised two-electron integral; the denominator is negative (occupied minus virtual orbital energies), so $E^{(2)} < 0$.

**MP2** costs $N^5$, is size consistent, recovers 80–90% of the correlation energy for well-behaved molecules, and captures dispersion roughly. Higher orders (MP3, MP4) can oscillate or even diverge, especially for open shells and stretched bonds.

## Coupled cluster

**An exponential wavefunction.** Write

$$
|\Psi_{CC}\rangle = e^{T}|\Phi_0\rangle,\qquad T = T_1 + T_2 + T_3 + \dots,\qquad T_2 = \frac14\sum t_{ij}^{ab}\,a_a^\dagger a_b^\dagger a_ja_i,
$$

where $T_1$ creates single excitations, $T_2$ doubles, and so on, with amplitudes $t$.

**Why the exponential?** Expand: $e^{T_2} = 1 + T_2 + \frac12T_2^2 + \dots$ The term $\frac12T_2^2$ is two doubles at once: exactly the "double on A and double on B" quadruple that CISD missed. So even truncated coupled cluster (keeping only $T_1 + T_2$) is **size extensive**: two distant molecules get $E_A + E_B$.

**The equations.** The amplitudes come from projecting $e^{-T}He^{T}|\Phi_0\rangle$ onto excited determinants. This isn't variational, but it's well behaved, and the expansion stops after four nested commutators.

**The gold standard.** **CCSD** costs $N^6$. **CCSD(T)** adds triples by perturbation theory at $N^7$ and reaches **chemical accuracy**, 1 kcal/mol (43 meV), for the thermochemistry of ordinary molecules near equilibrium. Equation-of-motion CC gives excited states, ionisation energies and electron affinities; analytic gradients (1987) made CC geometries and vibrational spectra routine. Local variants (DLPNO-CCSD(T)) reach proteins of hundreds of atoms.

## The basis-set problem

**Slow convergence.** Correlation energies converge slowly with basis size because smooth functions can't reproduce the kink where two electrons meet (Kato's cusp, [*The Many-Electron Problem*](/chemistry/the-many-electron-problem/)).

**Extrapolation.** Dunning's **correlation-consistent** sets cc-pV$X$Z ($X$ = D, T, Q, 5 for double, triple, … zeta) add shells systematically, and the correlation energy converges as

$$
E_X = E_{\rm CBS} + A\,X^{-3} .
$$

Two calculations, at $X$ and $Y$, give two equations for the two unknowns. Eliminating $A$:

$$
E_{\rm CBS} = \frac{X^3E_X - Y^3E_Y}{X^3 - Y^3},
$$

the **complete-basis-set** limit.

**Explicitly correlated** F12 methods add terms depending directly on the electron–electron distance $r_{12}$ (descendants of Hylleraas's 1929 helium wavefunction) and reach that limit with triple-zeta bases. For weakly bound complexes, the "basis-set superposition error" is corrected by the counterpoise method ([*Pseudopotentials and Basis Sets*](/chemistry/pseudopotentials-and-basis-sets/)).

## Static correlation and beyond

**CASSCF**: choose an **active space** of the chemically important orbitals (bonds being broken, a metal's d shell), do full CI inside it, and optimise the orbitals too. **CASPT2** or **MRCI** then add dynamic correlation. Active spaces beyond about 18 orbitals are intractable, so:
- **DMRG** (the density-matrix renormalisation group, a matrix-product-state method from condensed matter) and **selected CI** stretch them to 50–100 orbitals: nitrogenase's FeMo cofactor, photosystem II's manganese cluster.

**Quantum Monte Carlo.** Variational MC optimises Slater–Jastrow wavefunctions; **diffusion MC** projects onto the ground state in imaginary time ([*Path Integrals*](/mechanics/path-integrals/)), exact apart from the "fixed-node" error from the nodes of the trial function. It costs $N^3$–$N^4$ and parallelises perfectly. QMC energies of the electron gas underlie DFT functionals.

**Quantum computers** could reach exact correlation energies by phase estimation on qubit-encoded Hamiltonians (Jordan–Wigner or Bravyi–Kitaev mappings); estimates for FeMoco run to a few million physical qubits. Variational quantum eigensolvers target near-term devices ([*Quantum Simulation*](/information/quantum-simulation/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Dynamic correlation (avoidance) vs static correlation (near-degeneracy).
2. Full CI is exact but combinatorial ($\binom{50}{5}^2\approx4\times10^{12}$); truncated CI is not size consistent.
3. MP2: $E^{(2)}=\frac14\sum|\langle ij\Vert ab\rangle|^2/(\varepsilon_i+\varepsilon_j-\varepsilon_a-\varepsilon_b)$, cost $N^5$.
4. Coupled cluster $e^T|\Phi_0\rangle$ is size extensive; CCSD(T) at $N^7$ reaches 1 kcal/mol.
5. Basis convergence $\propto X^{-3}$ (extrapolate, or F12); CASSCF/CASPT2, DMRG and QMC for hard cases.

</div>
