---
title: "Phase Transitions and Critical Phenomena"
key: "Phase Transitions and Critical Phenomena"
part: "materials"
order: 6
summary: "Order parameters and Landau theory, critical exponents and scaling laws, the Ginzburg criterion, Kadanoff blocks and Wilson's renormalisation group, universality, the BKT transition, and quantum phase transitions."
plain: "Water boiling, iron magnetising and metals superconducting are all phase transitions. Near a continuous transition, fluctuations happen on every length scale at once, and very different systems behave identically, governed by the same handful of numbers. The renormalisation group explains why: zooming out washes away microscopic details. At absolute zero, quantum fluctuations can drive transitions too."
refs: ["N. Goldenfeld, *Lectures on Phase Transitions and the Renormalization Group* (Addison-Wesley, 1992)", "S. Sachdev, *Quantum Phase Transitions*, 2nd ed. (Cambridge, 2011)", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 33", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 16"]
labs: ["meanfield_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=phase-transitions-and-critical-phenomena"
---
## Order parameters and Landau theory

**What a phase transition is.** Mathematically, a point where the free energy isn't smooth (some derivative jumps or diverges). Most transitions are described by an **order parameter**: a quantity that is zero in the disordered phase and non-zero in the ordered one, together with the **symmetry** its appearance breaks:
- magnetisation (breaks rotations, or the up/down symmetry $\mathbb Z_2$ of an Ising magnet);
- the superfluid or superconducting amplitude (breaks the phase symmetry U(1));
- a crystal's density wave (breaks translations).

**Landau theory.** Near the transition the order parameter $m$ is small, so expand the free energy density in powers of $m$, keeping only terms the symmetry allows:

$$
f = a(T - T_c)m^2 + bm^4 + c(\nabla m)^2 - hm .
$$

Above $T_c$ the minimum is at $m = 0$; below, at $m = \pm\sqrt{a(T_c - T)/2b}$ ([*Ferromagnetism*](/magnetism/ferromagnetism/)). This gives the **mean-field** exponents below. If a cubic term is allowed, or $b < 0$, the transition becomes first order.

**Goldstone modes.** Breaking a **continuous** symmetry always produces gapless excitations: spin waves in magnets, phonons in crystals, sound in superfluids. The exception is a gauge symmetry, where the would-be Goldstone mode is eaten: the Higgs mechanism, seen in superconductors ([*BCS Theory*](/supercond/bcs-theory/)).

## Critical exponents and scaling

**Power laws.** Near $T_c$, with reduced temperature $t = (T - T_c)/T_c$, measured quantities follow power laws:

$$
C\propto|t|^{-\alpha},\quad m\propto(-t)^\beta,\quad \chi\propto|t|^{-\gamma},\quad m\propto h^{1/\delta},\quad \xi\propto|t|^{-\nu},\quad G(r)\propto\frac{1}{r^{d-2+\eta}}\ (t = 0) .
$$

$C$ is the heat capacity, $\chi$ the susceptibility, $\xi$ the correlation length (the size of fluctuating regions), $G(r)$ the correlation between points a distance $r$ apart, and $d$ the dimension.

**They are not independent.** If near $T_c$ the only important length is $\xi$, the free energy must have a scaling form, and the exponents obey

$$
\alpha + 2\beta + \gamma = 2,\qquad \gamma = \beta(\delta - 1),\qquad \gamma = \nu(2 - \eta),\qquad d\nu = 2 - \alpha .
$$

**Check with the known values.**
- Mean field: $(\alpha,\beta,\gamma,\delta,\nu,\eta) = (0, \frac12, 1, 3, \frac12, 0)$. Then $0 + 1 + 1 = 2$ ✓ and $\frac12(3 - 1) = 1$ ✓. But $d\nu = 2 - \alpha$ needs $d = 4$: a hint that mean field is right only in four dimensions.
- 2D Ising, exact (Onsager, Yang): $(0_{\log}, \frac18, \frac74, 15, 1, \frac14)$. Then $0 + \frac14 + \frac74 = 2$ ✓, $\frac18\times14 = \frac74$ ✓, $1\times(2 - \frac14) = \frac74$ ✓, $2\times1 = 2$ ✓.
- 3D Ising: $\beta\approx0.326$, $\gamma\approx1.237$, $\nu\approx0.630$. 3D Heisenberg: $\beta\approx0.369$, $\nu\approx0.711$.

**When does mean field fail?** The **Ginzburg criterion** compares fluctuations of $m$ over one correlation volume with $m^2$ itself. Fluctuations win below the **upper critical dimension** $d_c = 4$: mean field fails in 3D magnets, but works for conventional superconductors, whose huge coherence length shrinks the critical region to nothing.

## The renormalisation group

**Kadanoff's blocks (1966).** Group spins into blocks of size $b$ and replace each block by a single "block spin". Near criticality the blocks behave like the spins of a **new** model with changed couplings, and every length shrinks by $b$: $\xi\to\xi/b$. The [*Block-spin coarse-graining*](/qft/the-renormalization-group/#lab-block_spin_lab) lab does this to an Ising lattice.

**Wilson's flow (1971).** Repeat the step, and the couplings $K$ move: $K' = R_b(K)$, a **flow** in the space of all possible Hamiltonians. At a critical point $\xi = \infty$, and infinity divided by $b$ is still infinity, so critical points are **fixed points** $K^*$ of the flow. Near one, small deviations grow or shrink like $b^{y_i}$:
- **relevant** ($y > 0$): they grow. They must be tuned to zero to reach criticality: temperature and field. And $\nu = 1/y_t$.
- **irrelevant** ($y < 0$): they shrink away. This is why microscopic details don't matter.
- **marginal** ($y = 0$): logarithmic corrections.

**Universality.** All systems that flow to the same fixed point share the same exponents, set only by dimension, the symmetry of the order parameter, and the range of interactions: not by the lattice or the material. The liquid–gas critical point of CO$_2$ and the uniaxial magnet FeF$_2$ share 3D Ising exponents.

**Computing exponents.** Wilson and Fisher expanded around four dimensions, $d = 4 - \epsilon$, finding e.g. $\nu = \frac12 + \frac{\epsilon}{12} + \dots$ for Ising. Today the conformal bootstrap and Monte Carlo pin 3D Ising exponents to six digits. The same mathematics governs running couplings in particle physics ([*The Renormalization Group*](/qft/the-renormalization-group/)).

## The Berezinskii–Kosterlitz–Thouless transition

**A transition without order.** In 2D systems with a continuous U(1) symmetry (XY magnets, superfluid films, thin superconductors), the Mermin–Wagner theorem forbids true long-range order. Yet there's a sharp transition.

**Vortices decide.** A single vortex in a system of size $L$ (lattice spacing $a$, stiffness $J$) costs energy $\pi J\ln(L/a)$, but can sit in about $(L/a)^2$ places, giving entropy $2k_B\ln(L/a)$. Its free energy is

$$
F = (\pi J - 2k_BT)\ln\frac La,
$$

which changes sign at $k_BT = \pi J/2$ (corrected by screening from vortex pairs).
- **Below** $T_{BKT}$: free vortices cost infinite energy in a large system; they exist only as bound pairs. Correlations decay as a power law ("quasi-long-range order").
- **Above**: free vortices proliferate and scramble the phase; correlations decay exponentially.

The superfluid stiffness jumps from a universal value $\frac2\pi k_BT_{BKT}$ to zero (Nelson and Kosterlitz), measured in helium films (Bishop and Reppy, 1978). No symmetry is broken: the transition is **topological** (Nobel 2016).

## Quantum phase transitions

**Transitions at absolute zero.** At $T = 0$, varying a parameter $g$ (field, pressure, doping) can change the ground state, driven by **quantum** fluctuations. Near the quantum critical point $g_c$ the gap closes as

$$
\Delta\propto|g - g_c|^{z\nu},
$$

with a **dynamic exponent** $z$ relating how times and lengths scale ($\tau\propto\xi^z$).

**Quantum = classical in one more dimension.** Through the path integral ([*Path Integrals*](/mechanics/path-integrals/)), a $d$-dimensional quantum system at $T = 0$ maps onto a $(d + z)$-dimensional classical one, with imaginary time as the extra direction. The transverse-field Ising chain ($d = 1$, $z = 1$; [*Quantum Magnetism*](/magnetism/quantum-magnetism/)) is therefore in the 2D classical Ising class.

**The quantum critical fan.** Above $g_c$ at finite temperature, $k_BT$ is the only energy scale: relaxation times $\sim\hbar/k_BT$ ("Planckian"). Examples: LiHoF$_4$ in a transverse field, heavy-fermion QCPs ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)), the superconductor–insulator transition in films, and the Mott transition of cold atoms. Some transitions lie beyond Landau's paradigm: between topologically ordered phases, or "deconfined" critical points between two different ordered phases.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Landau $f=a(T-T_c)m^2+bm^4+c(\nabla m)^2$ gives mean-field exponents; breaking a continuous symmetry gives Goldstone modes.
2. Scaling laws $\alpha+2\beta+\gamma=2$, $\gamma=\beta(\delta-1)$, $\gamma=\nu(2-\eta)$, $d\nu=2-\alpha$; 2D Ising checks all four.
3. Fluctuations dominate below d = 4 (Ginzburg); 2D Ising β = 1/8 exactly.
4. RG: fixed points with relevant and irrelevant directions ⇒ universality; ε-expansion and bootstrap give exponents.
5. BKT: a topological vortex-unbinding transition with a universal stiffness jump; quantum transitions map to d + z classical ones.

</div>
