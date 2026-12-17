---
title: "Nearly Free Electrons and Tight Binding"
key: "Nearly Free Electrons and Tight Binding"
part: "solid"
order: 5
summary: "Two opposite limits of band theory: a weak periodic potential that opens gaps at Bragg planes, and atomic orbitals that hop between neighbours; empty lattices and Fermi-surface construction, pseudopotentials, graphene, and Wannier functions."
plain: "There are two easy ways to picture electrons in a crystal. Start from free electrons and switch on a weak ripple from the ions: waves that fit the lattice spacing get stuck and energy gaps appear. Or start from isolated atoms and let electrons hop to their neighbours: each atomic level spreads into a band whose width measures how easily they hop. Real materials sit between the two, and both pictures give the same qualitative answers."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 9–11", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 7 and 9", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 12, 14 and 23"]
labs: ["band_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=nearly-free-electrons-and-tight-binding"
---
## A weak periodic potential

Start from free electrons, $\varepsilon_{\mathbf k} = \hbar^2k^2/2m$, and treat the ions' potential $U$ as a small perturbation ([*Time-Independent Perturbation Theory*](/mechanics/time-independent-perturbation-theory/)), using its Fourier components $U_{\mathbf K}$.

**Away from Bragg planes**, second-order perturbation theory gives a small shift:

$$
E(\mathbf k) = \varepsilon_{\mathbf k} + \sum_{\mathbf K\neq0}\frac{|U_{\mathbf K}|^2}{\varepsilon_{\mathbf k} - \varepsilon_{\mathbf k-\mathbf K}} .
$$

**Near a Bragg plane** the denominator becomes small, because $\varepsilon_{\mathbf k}\approx\varepsilon_{\mathbf k-\mathbf K}$: two plane waves have nearly the same energy. Then we need degenerate perturbation theory: diagonalise the $2\times2$ problem for those two waves. Its eigenvalues are

$$
E_\pm = \frac{\varepsilon_{\mathbf k} + \varepsilon_{\mathbf k-\mathbf K}}{2}\pm\sqrt{\Big(\frac{\varepsilon_{\mathbf k} - \varepsilon_{\mathbf k-\mathbf K}}{2}\Big)^2 + |U_{\mathbf K}|^2} .
$$

**On the plane** (where the two $\varepsilon$'s are equal) the levels are split by a **gap of $2|U_{\mathbf K}|$**.

**Why a gap?** The two eigenstates there are standing waves, $\cos(\mathbf K\cdot\mathbf r/2)$ and $\sin(\mathbf K\cdot\mathbf r/2)$. One piles charge **on** the ions, the other **between** them. For an attractive potential the first has lower energy. Same wavelength, different energy: a gap.

Constant-energy surfaces meet Bragg planes at right angles, which rounds Fermi surfaces wherever they touch a zone boundary.

## Empty lattices and Fermi-surface construction

**The empty lattice.** Let $U\to0$ but keep the zone folding: draw the free-electron parabolas $\hbar^2(\mathbf k - \mathbf K)^2/2m$ shifted back into the first zone. This already reproduces the rough shape of real band structures for sodium, aluminium and even silicon's valence bands. The real potential mostly just opens gaps where branches cross.

**Harrison's construction** of Fermi surfaces. Draw the free-electron Fermi sphere in $k$-space. The pieces lying in the $n$-th Brillouin zone, translated back into the first zone, form the Fermi surface of band $n$. Aluminium (fcc, 3 electrons) has a sphere spilling into the second and third zones: a second-zone **hole** surface and third-zone electron "monster" arms. This explains aluminium's mixed electron-and-hole Hall response.

**Why is the potential "weak"?** The bare attraction of a nucleus is enormous. But conduction electrons must be orthogonal to the tightly bound core electrons, which forces them to wiggle rapidly inside the core and cancels most of the attraction there. The leftover is a weak, smooth **pseudopotential** acting on a smooth pseudo-wavefunction, giving the same valence energies (Phillips and Kleinman). It's why plane-wave calculations of solids are practical ([*Pseudopotentials and Basis Sets*](/chemistry/pseudopotentials-and-basis-sets/)).

## Tight binding

**The opposite limit.** Start from an atomic orbital $\phi(\mathbf r)$ with energy $E_0$, one on every atom. Combine them into a **Bloch sum**:

$$
\psi_{\mathbf k}(\mathbf r) = \frac1{\sqrt N}\sum_{\mathbf R}e^{i\mathbf k\cdot\mathbf R}\phi(\mathbf r - \mathbf R) .
$$

It obeys Bloch's theorem by construction. Its energy, ignoring the small overlap between orbitals on different atoms, is

$$
E(\mathbf k) = E_0 - \beta - \sum_{\mathbf R\neq0}t(\mathbf R)\,e^{i\mathbf k\cdot\mathbf R},
$$

where $\beta$ is a small shift from the neighbours' potentials and $t(\mathbf R)$ is the **hopping integral**: how strongly an electron on one atom couples to the orbital on an atom at $\mathbf R$ ([*Molecular Orbitals*](/chemistry/molecular-orbitals/) gives the two-atom version).

**Examples (nearest-neighbour hopping $t$):**
- **1D chain**, spacing $a$: $E(k) = E_0 - 2t\cos ka$. Bandwidth $4t$. Near the bottom, $E\approx E_0 - 2t + ta^2k^2$, so the electron behaves like a free particle with **effective mass** $m^* = \hbar^2/2ta^2$.
- **Simple cubic**: $E = E_0 - 2t(\cos k_xa + \cos k_ya + \cos k_za)$, bandwidth $12t$. In general the bandwidth is $2zt$ for $z$ neighbours.
- **Square lattice**: two cosines. At half filling the Fermi surface is a perfect square that maps onto itself when shifted (it "nests"), with a logarithmic van Hove peak at the Fermi level: the starting point for cuprate superconductors.

**Small overlap → narrow bands → heavy electrons.** That's why transition-metal d bands (a few eV wide) and rare-earth f bands (very narrow) have large densities of states and are prone to magnetism. **Slater–Koster** tables parameterise hopping between s, p, d orbitals by a few numbers ($V_{ss\sigma}$, $V_{pp\pi}$, ...), and fitted tight-binding models describe semiconductors and metals efficiently. The [*Energy bands*](/solid/bloch-s-theorem-and-energy-bands/#lab-band_lab) lab draws these bands with their densities of states.

## Graphene

Carbon atoms on a honeycomb lattice form two interleaved triangular sublattices, A and B. Each A atom has three B neighbours. With hopping $t\approx2.7$ eV between neighbouring $p_z$ orbitals, the Bloch Hamiltonian is a $2\times2$ matrix (amplitude on A, amplitude on B):

$$
H(\mathbf k) = \begin{pmatrix}0 & -t\,f(\mathbf k)\\ -t\,f^*(\mathbf k) & 0\end{pmatrix},\qquad f(\mathbf k) = 1 + e^{i\mathbf k\cdot\mathbf a_1} + e^{i\mathbf k\cdot\mathbf a_2},\qquad E = \pm t\,|f(\mathbf k)| .
$$

**Dirac points.** $f$ vanishes at the zone corners K and K′, where the two bands touch. Expanding nearby gives

$$
H\approx\hbar v_F(\sigma_xq_x\pm\sigma_yq_y),\qquad v_F = \frac{3ta_{\rm cc}}{2\hbar}\approx10^6\ \text{m/s},
$$

($a_{\rm cc} = 1.42$ Å is the carbon–carbon distance, $\mathbf q$ the distance from the corner): a **massless two-dimensional Dirac equation**, with energy rising linearly in every direction (a cone). One electron per site fills the lower band exactly, so the Fermi level sits right at the Dirac points. The consequences, from the half-integer quantum Hall effect to Klein tunnelling, are in [*Graphene and Two-Dimensional Materials*](/materials/graphene-and-two-dimensional-materials/).

## Wannier functions

Bloch states spread over the whole crystal. Adding them up over the Brillouin zone with phases gives **localised** orbitals, the **Wannier functions**:

$$
w_n(\mathbf r - \mathbf R) = \frac{v}{(2\pi)^3}\int_{\rm BZ}e^{-i\mathbf k\cdot\mathbf R}\psi_{n\mathbf k}(\mathbf r)\,d^3k .
$$

They are orthonormal and centred on each cell: the "atomic orbitals" a band is secretly made of.

**Not unique.** Each $\psi_{n\mathbf k}$ has an arbitrary phase (a "gauge" freedom), and for groups of bands any unitary mixing is allowed. Choosing the phases to make them as compact as possible gives **maximally localised Wannier functions** (Marzari and Vanderbilt). They build tight-binding models from first-principles calculations, reveal chemical bonds, and compute electric polarisation ([*Wannier Functions and Polarization*](/chemistry/wannier-functions-and-polarization/)).

**Topology can forbid them.** For an isolated band with zero Chern number they decay exponentially; for a band with non-zero Chern number ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)) no exponentially localised Wannier functions exist.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Weak potential: gaps $2|U_{\mathbf K}|$ open on Bragg planes; the two standing waves differ in where they put charge.
2. Empty lattice + Harrison's construction give simple metals' Fermi surfaces; pseudopotentials explain why the potential is weak.
3. Tight binding: $E(\mathbf k)=E_0-\sum t(\mathbf R)e^{i\mathbf k\cdot\mathbf R}$; bandwidth $2zt$; $m^*=\hbar^2/2ta^2$ in 1D.
4. Graphene: two sublattices, Dirac cones at K and K′ with $v_F\approx10^6$ m/s.
5. Wannier functions are localised orbitals built from Bloch states, unique only up to a gauge; topology can forbid them.

</div>
