---
title: "Quantum Hall Effects"
key: "Quantum Hall Effects"
part: "materials"
order: 2
summary: "Landau levels in two dimensions, disorder and plateaus, the TKNN formula and Laughlin's argument, chiral edge states, graphene's half-integer effect, the fractional effect with Laughlin states, fractional charge, anyons and composite fermions, and quantum Hall states without a field."
plain: "A sheet of electrons in a strong magnetic field at low temperature shows a Hall resistance that is exactly a fundamental constant divided by a whole number, independent of the material and its imperfections. The reason is topological: the electrons fill bands with a quantised twist, and current flows only along the edges, in one direction, unable to scatter backwards. Electron repulsion adds fractional plateaus whose excitations carry a fraction of an electron's charge."
refs: ["C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 17", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 25 and Appendix Q", "S. M. Girvin and K. Yang, *Modern Condensed Matter Physics* (Cambridge, 2019), ch. 12–16", "D. J. Thouless, M. Kohmoto, M. P. Nightingale and M. den Nijs, Phys. Rev. Lett. 49, 405 (1982)"]
labs: ["qhall_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=quantum-hall-effects"
---
## Landau levels and the Hall resistance

**Landau levels.** Electrons confined to a plane, in a perpendicular field $B$, circle at the cyclotron frequency $\omega_c = eB/m$. Quantum mechanically their energies are those of a harmonic oscillator ([*Charged Particles and Spin in Fields*](/mechanics/charged-particles-and-spin-in-fields/)):

$$
E_n = \hbar\omega_c\Big(n + \frac12\Big),\qquad n = 0, 1, 2, \dots
$$

Each **Landau level** is hugely degenerate: it holds $eB/h$ states per unit area (one per flux quantum $h/e$ through the sample). The natural length is the **magnetic length** $\ell = \sqrt{\hbar/eB}$, 26 nm at 1 T.

**The classical Hall formula.** A current density $j$ in a field $B$ builds up a sideways (Hall) field; balancing forces gives $\rho_{xy} = B/ne$, with $n$ the electron density. Now fill exactly $\nu$ Landau levels: $n = \nu\,eB/h$. Then

$$
\rho_{xy} = \frac{B}{ne} = \frac{B}{\nu(eB/h)e} = \frac{h}{\nu e^2} .
$$

**The surprise** (von Klitzing, 1980; Nobel 1985): $\rho_{xy}$ stays **exactly** at this value over a whole range of fields, forming flat **plateaus**, while the ordinary resistance $\rho_{xx}$ drops to zero.

## Why plateaus need dirt

**Disorder broadens each level.** States in the tails of a broadened level are **localised**, trapped around hills and valleys of the random potential, and carry no current. States near the centre are extended across the sample.

**How a plateau forms.** As $B$ changes, the Fermi level moves through the localised states. Filling or emptying them doesn't change the population of current-carrying states, so the Hall resistance stays put: a **plateau**. Only when the Fermi level crosses the extended states at a level's centre does $\rho_{xy}$ step to the next value, and there $\rho_{xx}$ briefly peaks.

So **disorder is necessary** for plateaus to have any width, but their **values are fixed by topology**. The [*Quantum Hall plateaus*](/materials/quantum-hall-effects/#lab-qhall_lab) lab builds them from a broadened density of states.

## Why exactly quantised

**TKNN (1982).** Thouless, Kohmoto, Nightingale and den Nijs computed the Hall conductance of a filled band from linear-response theory and found it equals the band's **Chern number** ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)):

$$
\sigma_{xy} = \frac{e^2}{h}\sum_{n\ \text{filled}}C_n .
$$

Each Landau level has $C = 1$. With a periodic potential as well, bands split into the fractal **Hofstadter butterfly**, each piece with its own Chern number; it has been measured in moiré superlattices.

**Laughlin's argument (1981).** Roll the sample into a cylinder and thread a magnetic flux $\Phi$ through its axis. Increasing $\Phi$ by one flux quantum $h/e$ is a gauge transformation: the Hamiltonian comes back to itself. If the bulk has a gap, the only thing that can have happened is that a whole number $\nu$ of electrons was carried from one edge to the other. The EMF $-d\Phi/dt$ around the cylinder and the charge moved give $\sigma_{xy} = \nu e^2/h$ **exactly**, whatever the disorder, material or shape.

**A standard.** The von Klitzing constant $R_K = h/e^2 = 25\,812.807\,45\ \Omega$ is exact in the SI and is how resistance is calibrated worldwide.

## Edge states

At the sample's edge, the confining potential bends each Landau level upwards, so each filled level crosses the Fermi energy once at every edge. There it forms a **chiral edge channel**: classically, an electron "skipping" along the boundary in bouncing orbits.

**One-way traffic.** All channels on one edge move the **same way**; those on the opposite edge move the other way. To turn back, an electron would have to cross the insulating bulk to the far edge, which it can't. So there is **no backscattering**: current flows without dissipation.

In the Landauer–Büttiker picture ([*Surfaces, Nanostructures and Quantum Transport*](/solid/surfaces-nanostructures-and-quantum-transport/)), $\nu$ perfectly transmitting channels give $R_{xy} = h/\nu e^2$ and $R_{xx} = 0$. The number of chiral edge channels equals the total Chern number of the bulk: the **bulk–boundary correspondence** again. Edge channels also serve as electron waveguides for interferometers and "electron quantum optics".

## Graphene's half-integer effect

Graphene's electrons behave as massless Dirac particles ([*Graphene and Two-Dimensional Materials*](/materials/graphene-and-two-dimensional-materials/)). Their Landau levels are

$$
E_n = \pm v_F\sqrt{2e\hbar B|n|},
$$

including a level at **exactly zero** energy, shared half-and-half between electrons and holes (a consequence of graphene's Berry phase π). With four-fold spin and valley degeneracy,

$$
\sigma_{xy} = \pm\frac{4e^2}{h}\Big(n + \frac12\Big),
$$

the **half-integer** quantum Hall effect (2005). The level spacing is so large (about 1000 K at 45 T) that it survives even at room temperature.

## The fractional quantum Hall effect

**Plateaus at fractions.** Tsui, Störmer and Gossard (1982) found a plateau at $\nu = \frac13$ in very clean GaAs. A partly filled Landau level has no single-particle gap, so this gap must come from the **electrons' repulsion**.

**Laughlin's wavefunction** (1983) for $\nu = 1/m$, $m$ odd, with each electron's position written as a complex number $z = x + iy$:

$$
\Psi_m = \prod_{i<j}(z_i - z_j)^m\exp\Big(-\sum_i\frac{|z_i|^2}{4\ell^2}\Big) .
$$

The factor $(z_i - z_j)^m$ vanishes very fast when two electrons approach, keeping them apart: ideal for repulsion. It's nearly exact for short-range forces and describes an incompressible quantum liquid. $m$ must be odd so that swapping two electrons flips the sign (fermions).

**Fractional charge.** Inserting one flux quantum creates a "quasihole" with charge **$e/m$**, measured in current noise ($e/3$, 1997). Exchanging two quasiparticles multiplies the state by $e^{i\pi/m}$: they are **anyons**, neither bosons nor fermions; the braiding phase was measured in 2020.

**Composite fermions** (Jain): attach two flux quanta to each electron, and the fractions $\nu = p/(2p\pm1)$ become ordinary integer effects of the new particles in a reduced field; at $\nu = \frac12$ they form a Fermi sea. The plateau at $\nu = \frac52$ is believed to be the **Moore–Read** state, whose quasiparticles are **non-abelian** anyons, a proposed basis for topologically protected quantum computing. Fractional quantum Hall states are the textbook example of **topological order**: ground-state degeneracy on a torus, long-range entanglement, fractional excitations.

## Without a magnetic field

Haldane (1988) showed that a lattice with complex hoppings but **zero** net magnetic flux can have Chern bands: the quantum Hall effect needs broken time reversal, not Landau levels ([*Topological Materials*](/materials/topological-materials/)).

The **quantum anomalous Hall effect** was observed in magnetically doped (Bi,Sb)$_2$Te$_3$ films (2013), later in MnBi$_2$Te$_4$ and in twisted bilayer graphene. In 2023 **fractional** versions, fractional Chern insulators at zero field, appeared in twisted MoTe$_2$ and in rhombohedral multilayer graphene.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Landau levels hold $eB/h$ states per area; $\nu$ filled levels give $\rho_{xy}=h/\nu e^2$; plateaus need localised states.
2. TKNN: $\sigma_{xy}=\frac{e^2}h\sum C_n$; Laughlin: threading $h/e$ pumps a whole number of electrons.
3. $R_K=h/e^2=25\,812.807\ \Omega$ exactly; chiral edge channels cannot backscatter.
4. Graphene: $\sigma_{xy}=4(n+\frac12)e^2/h$.
5. FQHE: Laughlin $\prod(z_i-z_j)^m$, charge $e/m$, anyons; composite fermions; non-abelian 5/2; fractional Chern insulators at zero field.

</div>
