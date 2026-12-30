---
title: "Topological Materials"
key: "Topological Materials"
part: "materials"
order: 3
summary: "From Chern insulators to time-reversal-invariant topological insulators: the Haldane and Kane–Mele models, the Z₂ invariant, HgTe quantum wells, 3D topological insulators with Dirac surface states, Weyl and Dirac semimetals with Fermi arcs, crystalline and higher-order topology, and the tenfold way."
plain: "Some insulators are insulating only inside: their surfaces are forced to conduct, with electrons whose spin is locked to their direction of motion so that ordinary impurities cannot turn them back. The difference between these and ordinary insulators is a topological number of the bulk bands, like the number of holes in a doughnut. Related metals, called Weyl semimetals, contain points that act as sources of a fictitious magnetic field in momentum space, and leave open arcs of states on their surfaces."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 27–28", "M. Z. Hasan and C. L. Kane, 'Colloquium: Topological insulators', Rev. Mod. Phys. 82, 3045 (2010)", "X.-L. Qi and S.-C. Zhang, 'Topological insulators and superconductors', Rev. Mod. Phys. 83, 1057 (2011)", "N. P. Armitage, E. J. Mele and A. Vishwanath, 'Weyl and Dirac semimetals in three-dimensional solids', Rev. Mod. Phys. 90, 015001 (2018)"]
labs: ["haldane_lab", "ssh_lab", "topo_surface_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=topological-materials"
---
## Chern insulators: the Haldane model

**Graphene with two masses.** Near its two Dirac points K and K′, graphene's electrons are massless ([*Graphene and Two-Dimensional Materials*](/materials/graphene-and-two-dimensional-materials/)). Haldane (1988) added two ingredients that each open a gap, i.e. give the Dirac electrons a **mass**:
- a different on-site energy $\pm M$ on the two sublattices (breaks inversion), giving the **same** mass sign in both valleys;
- complex second-neighbour hopping $t_2e^{\pm i\phi}$ (breaks time reversal with zero net flux), giving **opposite** mass signs in the two valleys.

The valley masses are $m_{K,K'} = M\mp3\sqrt3\,t_2\sin\phi$, and the Chern number is

$$
C = \tfrac12\big[\mathrm{sgn}(m_K) - \mathrm{sgn}(m_{K'})\big] .
$$

Each massive Dirac cone contributes $\pm\frac12$ according to its mass sign. If both masses have the same sign the halves cancel ($C = 0$, ordinary insulator); if the time-reversal-breaking mass wins, they add ($C = \pm1$): a **quantum Hall insulator without Landau levels**. Realised with cold atoms (2014) and as the quantum anomalous Hall effect.

## Time reversal and the quantum spin Hall effect

**Kramers pairs.** For spin-½ electrons the time-reversal operation $\Theta$ squares to $-1$. A consequence (**Kramers' theorem**): every state at a time-reversal-invariant momentum is at least two-fold degenerate.

**Two copies of Haldane.** Kane and Mele (2005) noticed that spin–orbit coupling in graphene acts like a Haldane mass of **opposite sign for the two spins**: spin-up electrons form a $C = +1$ state, spin-down a $C = -1$ state. The total Chern number is zero (as time reversal demands), but each edge carries a **helical** pair: spin-up moving one way, spin-down the other.

**Why the edge is protected.** To scatter an electron backwards, an impurity would have to connect two Kramers partners. Time reversal forbids that matrix element exactly. So as long as nothing magnetic is present, edge transport is protected.

**The $\mathbb Z_2$ invariant.** Here the invariant isn't an integer but a parity: an **even** number of edge pairs can scatter into each other and disappear; an **odd** number can't. With inversion symmetry it's simple to compute (Fu and Kane): multiply the parity eigenvalues $\xi_m = \pm1$ of the occupied Kramers pairs at the special momenta $\Gamma_i$ (four in 2D, eight in 3D):

$$
(-1)^\nu = \prod_i\delta_i,\qquad \delta_i = \prod_m\xi_m(\Gamma_i) .
$$

**HgTe quantum wells.** Bernevig, Hughes and Zhang (2006) predicted that HgTe/CdTe wells thicker than $d_c\approx6.3$ nm have **inverted** bands and are quantum spin Hall insulators. König and colleagues (2007) measured an edge conductance of $2e^2/h$ (one channel per edge, each $e^2/h$) in thick wells and zero in thin ones. Monolayer WTe$_2$ shows the effect up to 100 K.

## Three-dimensional topological insulators

**Strong and weak.** In 3D there are four $\mathbb Z_2$ indices. If the first, $\nu_0$, is 1, the material is a **strong topological insulator**: **every** surface has an odd number of Dirac cones. If $\nu_0 = 0$ but others aren't, it's "weak", like a stack of 2D quantum spin Hall layers.

**Materials.** Bi$_{1-x}$Sb$_x$ was first (2008). Bi$_2$Se$_3$ and Bi$_2$Te$_3$ have a single surface Dirac cone and a bulk gap of 0.3 eV (Bi$_2$Se$_3$). ARPES sees the cone directly, and spin-resolved ARPES shows **spin–momentum locking**: the spin points perpendicular to the momentum and turns once around the cone. The surface Hamiltonian is

$$
H = \hbar v\,(\boldsymbol\sigma\times\mathbf k)\cdot\hat z .
$$

**Magnetic surfaces and axions.** A magnetic coating gaps the surface cone and gives a half-integer surface Hall conductance. The bulk response is described by an extra term in electrodynamics, $\mathcal L_\theta = \frac{\theta e^2}{2\pi h}\mathbf E\cdot\mathbf B$ with $\theta = \pi$: a quantised **magnetoelectric effect** ("axion electrodynamics"). Topological insulators in contact with ordinary superconductors are predicted to host Majorana modes in vortex cores (Fu and Kane; [*Unconventional and High-Temperature Superconductors*](/supercond/unconventional-and-high-temperature-superconductors/)).

## Weyl and Dirac semimetals

**Weyl points.** If inversion or time reversal is broken, two bands in 3D can touch at isolated points, near which

$$
H\approx\hbar v\,\chi\,\mathbf k\cdot\boldsymbol\sigma,
$$

the Hamiltonian of a massless "Weyl fermion" with **chirality** $\chi = \pm1$ ([*The Dirac Equation*](/mechanics/the-dirac-equation/)). Each Weyl node is a **monopole of Berry curvature** of charge $\chi$: a sphere around it has Chern number $\pm1$. Nodes always come in pairs of opposite chirality (Nielsen–Ninomiya) and can only disappear by meeting.

**Fingerprints.**
- **Fermi arcs**: surface states that connect the surface projections of opposite-chirality nodes. They are open arcs, not closed loops: impossible for an ordinary 2D material (TaAs family, 2015).
- **Chiral anomaly**: parallel $\mathbf E$ and $\mathbf B$ pump electrons from nodes of one chirality to the other at a rate $\propto\mathbf E\cdot\mathbf B$, giving a resistance that falls with field along the current. It's the solid-state version of the Adler–Bell–Jackiw anomaly ([*Anomalies*](/qft/anomalies/)).

**Relatives.** **Dirac semimetals** (Na$_3$Bi, Cd$_3$As$_2$) have four-fold degenerate nodes protected by crystal symmetry; **nodal-line semimetals** have bands touching along closed curves.

## Crystalline topology and the tenfold way

**Crystal symmetries protect more phases:**
- **topological crystalline insulators** (SnTe), with surface cones only on mirror-symmetric faces;
- **higher-order** topological insulators, with gapped surfaces but protected states on hinges or corners (bismuth);
- "fragile" topology.

**Topological quantum chemistry** and symmetry indicators (2017) read these off the symmetry labels of occupied bands. Database searches suggest a large fraction of known materials have some non-trivial topology.

**The tenfold way.** For non-interacting electrons without crystal symmetry, the possible invariants are fixed by dimension and by three symmetries: time reversal, particle–hole and chiral. This gives ten classes (Altland–Zirnbauer; Schnyder, Ryu, Furusaki and Ludwig; Kitaev's "periodic table", 2008). Examples:
- class A (no symmetry): $\mathbb Z$ in 2D, the Chern number;
- class AII (spinful time reversal): $\mathbb Z_2$ in 2D and 3D, the topological insulators;
- class D (superconductors): $\mathbb Z_2$ in 1D, the Kitaev chain;
- class BDI (chiral): $\mathbb Z$ in 1D, the SSH chain (the [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab).

Interactions can shrink some invariants (in class BDI in 1D, $\mathbb Z$ becomes $\mathbb Z_8$, Fidkowski and Kitaev) and create new interacting phases.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Haldane: a Chern insulator from time-reversal breaking with zero net flux; $C=\frac12[\mathrm{sgn}\,m_K-\mathrm{sgn}\,m_{K'}]$.
2. Kane–Mele / BHZ: time-reversal-invariant Z₂ insulators with helical edges protected by Kramers; HgTe wells above 6.3 nm.
3. Fu–Kane parity formula $(-1)^\nu=\prod\delta_i$; strong 3D TIs have spin–momentum-locked surface Dirac cones.
4. Weyl nodes are Berry monopoles; Fermi arcs and the chiral anomaly are their fingerprints.
5. Crystalline and higher-order topology; the tenfold way classifies free-fermion phases.

</div>
