---
title: "Antiferromagnetism and Frustration"
key: "Antiferromagnetism and Frustration"
part: "magnetism"
order: 5
summary: "Néel's two-sublattice theory, parallel and perpendicular susceptibility, spin flop, ferrimagnets (magnetite, ferrites, garnets), geometric frustration, spin ice and its Pauling entropy, spin glasses, and the map of magnetic models."
plain: "When neighbouring spins prefer to point opposite ways, the crystal splits into interlocking sublattices with opposite magnetisation, and the total moment cancels. If the two sublattices are unequal, a net moment survives: ferrites. On triangular arrangements the spins cannot all be antiparallel, and this frustration can stop order altogether, giving exotic states like spin ice, whose disorder mimics the hydrogen arrangement in water ice."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 6", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 33", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 12"]
labs: ["afm_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=antiferromagnetism-and-frustration"
---
## Néel's theory

**Two sublattices.** Split the lattice into A and B, each site's neighbours belonging to the other sublattice. Each feels a molecular field from the other that **opposes** it, $H_A = H - n|M_B|$ and similarly for B. Below the **Néel temperature** $T_N$ the two magnetise in opposite directions and the total moment cancels.

**Above $T_N$:**

$$
\chi = \frac{C}{T + \theta_p},\qquad \theta_p > 0 .
$$

So $1/\chi$ plotted against $T$ extrapolates to a **negative** temperature $-\theta_p$: the fingerprint of antiferromagnetic interactions (MnO: $T_N = 118$ K, $\theta_p\approx610$ K).

**Below $T_N$** the response depends on direction:
- along the ordered axis, $\chi_\parallel$ falls to zero as $T\to0$ (no spin can be flipped cheaply);
- perpendicular to it, $\chi_\perp$ stays at its value at $T_N$ (the spins simply tilt).

**Spin flop.** When a field along the ordered axis exceeds a critical value, the moments suddenly rotate to lie perpendicular to it, where they can tilt and gain energy.

**Seeing it.** Antiferromagnetic order is invisible to a magnetometer but obvious to neutrons, which carry a magnetic moment. Shull and Wollan's 1949 neutron diffraction on MnO found extra peaks at half-integer positions: a magnetic unit cell twice as big as the chemical one (Nobel 1994).

## Ferrimagnets

If the two sublattices carry **unequal** moments, a net magnetisation survives: **ferrimagnetism** (Néel, 1948).

- **Magnetite** Fe$_3$O$_4$, the oldest known magnet (lodestone). Fe³⁺ on tetrahedral sites points opposite to Fe²⁺ + Fe³⁺ on octahedral sites; the Fe³⁺ moments cancel, leaving about $4\mu_B$ per formula unit. $T_C = 858$ K; at 120 K it undergoes the Verwey transition and stops conducting.
- **Spinel ferrites** MFe$_2$O$_4$ (M = Mn, Ni, Zn, Co): insulating soft magnets for high-frequency cores.
- **Garnets** such as yttrium iron garnet (YIG), with the sharpest magnetic resonance known, used in microwave devices and magnonics. Rare-earth garnets have **compensation points**, temperatures where the sublattice moments exactly cancel.
- **Hexaferrites** BaFe$_{12}$O$_{19}$: cheap permanent magnets.

Ferrimagnets look like ferromagnets to a magnetometer, but above $T_C$ their $1/\chi(T)$ is curved (a hyperbola), not straight.

## Frustration

**Three spins on a triangle** that each want to be antiparallel to their neighbours can't all be satisfied: once two are opposite, the third is parallel to one of them. At least one bond loses, and for Ising spins there are six equally good ground states.

On lattices built from triangles and tetrahedra (triangular, kagome, pyrochlore), this **frustration** can make the number of ground states grow with the size of the system. A useful measure is the **frustration index**

$$
f = \frac{|\theta_p|}{T_N} :
$$

the interactions are strong ($\theta_p$ big) but order sets in only at a much lower $T_N$. Values above about 10 signal strong frustration.

Heisenberg spins on the triangular lattice compromise with **120°** order. On kagome and pyrochlore lattices the classical ground states form huge families, and quantum fluctuations may produce **spin liquids** ([*Quantum Magnetism*](/magnetism/quantum-magnetism/)).

**Spin ice.** In Ho$_2$Ti$_2$O$_7$ and Dy$_2$Ti$_2$O$_7$, Ising moments on corner-sharing tetrahedra point into or out of each tetrahedron, and the lowest energy needs **"two in, two out"** on every tetrahedron: exactly the rule for hydrogen positions in water ice. The vast number of ways to satisfy it leaves a residual entropy even at absolute zero,

$$
S_0 = \frac R2\ln\frac32\ \text{per mole of spins},
$$

Pauling's value for ice, measured by Ramirez and colleagues (1999). Defects that violate the rule behave as free **magnetic monopoles** with an effective magnetic charge.

## Spin glasses

A few percent of magnetic atoms in a metal (CuMn, AuFe) interact through RKKY couplings ([*Exchange Interactions*](/magnetism/exchange-interactions/)) whose sign depends randomly on their distance. Below a **freezing temperature** $T_f$ the spins freeze pointing in random directions, with no long-range order. The ac susceptibility shows a sharp cusp at $T_f$, and the system ages, remembers its history and relaxes extremely slowly.

The Edwards–Anderson model and the infinite-range Sherrington–Kirkpatrick model capture this. Parisi's solution, with **replica symmetry breaking**, describes a rugged landscape of very many nearly equal states. Its ideas spread to optimisation, neural networks and protein folding (Nobel Prize 2021).

## A map of magnetic models

Models are classified by the lattice dimension $d$ and the number of spin components $n$: Ising ($n = 1$), XY ($n = 2$), Heisenberg ($n = 3$).

- **Above four dimensions**, mean-field theory is exact.
- **$d = 1$**: nothing orders at any temperature above zero.
- **$d = 2$**: Ising orders (Onsager), Heisenberg does not (Mermin–Wagner), and XY shows the **Berezinskii–Kosterlitz–Thouless** transition: a topological change where bound vortex–antivortex pairs unbind, with "quasi-long-range" order below it (Nobel 2016).
- **$d = 3$**: all order.

Real materials realise each case: K$_2$NiF$_4$ (2D Heisenberg with anisotropy), CsNiCl$_3$ (1D chains), BaCo$_2$(AsO$_4$)$_2$ (2D XY-like).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Néel: $\chi=C/(T+\theta_p)$ above $T_N$; below, $\chi_\parallel\to0$ and $\chi_\perp$ stays constant; spin flop.
2. Neutron diffraction revealed antiferromagnetic order (MnO, 1949).
3. Ferrimagnets (magnetite, ferrites, garnets) have unequal sublattices and a net moment.
4. Frustration index $|\theta_p|/T_N$; spin ice obeys 'two in, two out' with Pauling entropy $\frac R2\ln\frac32$.
5. Spin glasses freeze without order; BKT and Mermin–Wagner organise low-dimensional models.

</div>
