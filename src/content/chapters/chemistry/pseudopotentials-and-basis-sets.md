---
title: "Pseudopotentials and Basis Sets"
key: "Pseudopotentials and Basis Sets"
part: "chemistry"
order: 8
summary: "Choosing a basis: plane waves, Gaussians, numerical orbitals, grids; pseudopotentials from OPW to norm-conserving, ultrasoft and PAW; augmented methods (APW, LAPW, KKR, LMTO); Brillouin-zone sampling; iterative eigensolvers and linear scaling."
plain: "To solve the electronic equations on a computer, wavefunctions must be written in terms of building blocks: waves, bells or numbers on a grid. Electrons near the nucleus wiggle fiercely and would need enormous numbers of building blocks, so one replaces the nucleus and its tightly bound core electrons by a smooth effective potential that the chemically active electrons cannot tell apart from the real thing. Choosing these ingredients well decides whether a calculation takes seconds or years."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 11–18 and Appendices L–M", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 11", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 9"]
labs: ["basis_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=pseudopotentials-and-basis-sets"
---
## Why a basis

A computer can't store a function; it stores numbers. So write each orbital as a combination of known **basis functions** $\phi_\mu$:

$$
\psi = \sum_\mu c_\mu\phi_\mu .
$$

The Schrödinger equation becomes a matrix eigenvalue problem for the coefficients $c_\mu$ ([*Operators and Matrices*](/foundations/operators-and-matrices/)), just as in the Roothaan–Hall equations ([*Hartree–Fock Theory*](/chemistry/hartree-fock-theory/)). The art is choosing basis functions that capture the answer with as few terms as possible.

## The main kinds of basis

- **Plane waves** $e^{i(\mathbf k + \mathbf G)\cdot\mathbf r}$ ($\mathbf G$ a reciprocal lattice vector, [*Reciprocal Lattice and Diffraction*](/solid/reciprocal-lattice-and-diffraction/)), kept up to a kinetic-energy **cutoff** $E_{\rm cut} = \hbar^2|\mathbf k + \mathbf G|^2/2m$. One knob controls accuracy; fast Fourier transforms switch between real and momentum space; no bias towards any atom. Natural for crystals; molecules and surfaces go in **supercells** with vacuum. They need pseudopotentials (below).
- **Gaussian-type orbitals** $x^ay^bz^ce^{-\alpha r^2}$, grouped into atom-like functions (STO-3G minimal; split-valence 6-31G*; correlation-consistent cc-pV$X$Z). Compact, and every two-electron integral is analytic. Standard in molecular chemistry. Because they sit on atoms, a molecule's partner can "borrow" its neighbour's functions (**basis-set superposition error**, corrected by counterpoise).
- **Numerical atomic orbitals** (SIESTA, FHI-aims): strictly localised, efficient for large systems.
- **Real-space grids and wavelets**: finite differences, finite elements, multiresolution (BigDFT); natural for massively parallel and non-periodic problems.

## Pseudopotentials

**The problem.** Valence wavefunctions oscillate rapidly inside the core, because they must stay orthogonal to the core states. Describing those wiggles with plane waves would need enormous cutoffs.

**The idea.** Chemistry happens outside the core. Herring's **orthogonalised plane waves** (1940) built the orthogonality in explicitly; Phillips and Kleinman (1959) rewrote it as a weak, repulsive **pseudopotential** acting on a smooth **pseudo-wavefunction**. The strong nuclear attraction and the orthogonality "repulsion" nearly cancel, which is why nearly-free-electron bands work so well in simple metals ([*Nearly Free Electrons and Tight Binding*](/solid/nearly-free-electrons-and-tight-binding/)).

**Modern kinds.**
- **Norm-conserving** (Hamann, Schlüter and Chiang, 1979; Troullier–Martins): the pseudo and true wavefunctions agree outside a core radius $r_c$, and the charge inside is the same. That guarantees the right scattering properties over a range of energies (**transferability**: the same pseudopotential works in different environments). Different for each angular momentum $l$.
- **Ultrasoft** (Vanderbilt, 1990): drop norm conservation and add back "augmentation charges"; much lower cutoffs for 2p, 3d and 4f elements.
- **Projector augmented wave** (PAW, Blöchl, 1994): a linear transformation maps smooth pseudo-wavefunctions to the full all-electron ones; all-electron accuracy at pseudopotential cost. The default in VASP, also in GPAW and Quantum ESPRESSO.

Standard libraries (SSSP, SG15, PseudoDojo) are checked against all-electron benchmarks to better than 1 meV per atom.

## Augmented and multiple-scattering methods

**Augmented plane waves** (Slater, 1937). Divide space into **muffin-tin spheres** around atoms, where wavefunctions are atomic-like radial functions times spherical harmonics, and the region between them, where they are plane waves; match the two at the sphere surfaces. Because the radial functions depend on energy, the equations are nonlinear in $E$.

**Linearised** methods (Andersen, 1975) expand that energy dependence to first order using a radial function $u_l$ and its energy derivative $\dot u_l$. **LAPW** (with a full potential, as in WIEN2k) is the all-electron reference for solids; **LMTO**'s "canonical bands" separate what depends on the crystal structure from what depends on the atom.

**KKR** (Korringa–Kohn–Rostoker) describes a solid through each atom's scattering phase shifts ([*Scattering Theory*](/mechanics/scattering-theory/)) plus structure constants; with the coherent-potential approximation it handles random alloys.

## Sampling the Brillouin zone

Densities and energies are integrals over $\mathbf k$ in the Brillouin zone, done as weighted sums over a grid.
- **Insulators** converge exponentially fast with a uniform grid of special points (Monkhorst–Pack), reduced by symmetry to the irreducible wedge.
- **Metals** have occupations that jump at the Fermi surface, so sums converge slowly. Remedies: **smearing** the step (Fermi–Dirac, Gaussian, Methfessel–Paxton, Marzari–Vanderbilt "cold" smearing) or the **tetrahedron method**.

**Wannier interpolation** then gives quantities on very dense $\mathbf k$ grids cheaply: Fermi surfaces, Berry curvature, transport ([*Wannier Functions and Polarization*](/chemistry/wannier-functions-and-polarization/)).

## Solving the equations at scale

**Iterative eigensolvers.** A plane-wave Hamiltonian has $10^4$–$10^6$ basis functions, but only the lowest few hundred states are needed. Methods such as Davidson, conjugate gradients, RMM-DIIS and LOBPCG never build the full matrix: they apply $H$ to trial vectors using FFTs ($N\log N$ per vector). Keeping the states orthogonal ($N^3$) dominates for large systems. Car and Parrinello (1985) went further, treating orbitals as dynamical variables ([*Forces, Dynamics and Response*](/chemistry/forces-dynamics-and-response/)).

**Linear scaling.** In insulators the density matrix decays exponentially with distance ("nearsightedness"), so the work can grow only as $N$: density-matrix purification, localised orbitals, divide-and-conquer. Codes like ONETEP, CONQUEST and BigDFT reach millions of atoms.

**Codes:** VASP, Quantum ESPRESSO, ABINIT, CASTEP, GPAW (plane waves/PAW); WIEN2k, Elk, exciting (LAPW); SIESTA, FHI-aims, CP2K (localised/mixed bases); Gaussian, ORCA, PySCF, Q-Chem, Psi4, Molpro (molecular chemistry).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Plane waves: one cutoff knob, FFTs, need pseudopotentials; Gaussians: compact, analytic integrals.
2. Pseudopotentials replace core electrons by a weak potential; norm-conserving, ultrasoft and PAW trade cost and accuracy.
3. APW/LAPW: muffin tins plus interstitial plane waves, linearised with u and u-dot; KKR + CPA for alloys.
4. Insulators converge fast in k; metals need smearing or tetrahedra.
5. Iterative eigensolvers and nearsightedness give O(N) methods for very large systems.

</div>
