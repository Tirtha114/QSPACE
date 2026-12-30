---
title: "Electron–Phonon Coupling, Polarons and Charge Density Waves"
key: "Electron–Phonon Coupling, Polarons and Charge Density Waves"
part: "materials"
order: 7
summary: "The electron–phonon interaction and mass enhancement, large (Fröhlich) and small (Holstein) polarons, the Peierls instability and charge-density waves, sliding CDWs, solitons in polyacetylene, and Jahn–Teller physics."
plain: "An electron moving through a crystal tugs on the atoms around it, and the distortion it drags along makes it heavier. In ionic crystals the electron and its cloud of distortion form a new particle, a polaron. In one-dimensional metals the coupling goes further: the lattice spontaneously ripples with the wavelength of the electrons, opening a gap and turning the metal into an insulator."
refs: ["C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 14", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 26", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 20", "G. Grüner, *Density Waves in Solids* (Addison-Wesley, 1994)"]
labs: ["ssh_lab", "cdw_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=electron-phonon-coupling-polarons-and-charge-density-waves"
---
## The electron–phonon interaction

**Moving ions shift the potential.** When ions move by small displacements $\mathbf u$, the potential an electron feels changes in proportion. Writing displacements in terms of phonon operators ([*Lattice Vibrations and Phonons*](/solid/lattice-vibrations-and-phonons/)) gives

$$
H_{\rm e\text{-}ph} = \sum_{\mathbf k\mathbf q\nu}g_\nu(\mathbf k,\mathbf q)\,c^\dagger_{\mathbf k+\mathbf q}c_{\mathbf k}\big(a_{\mathbf q\nu} + a^\dagger_{-\mathbf q\nu}\big) .
$$

Read it as: an electron scatters from $\mathbf k$ to $\mathbf k + \mathbf q$ while absorbing a phonon of momentum $\mathbf q$ or emitting one of $-\mathbf q$, with strength $g$ (computable from first principles by density-functional perturbation theory).

**Effects.**
- **Heavier electrons.** Near the Fermi level, electrons drag a cloud of virtual phonons: $m^*/m = 1 + \lambda$, where $\lambda = 2\int\alpha^2F(\omega)\,d\omega/\omega$ is typically 0.2–1.5. ARPES sees a **kink** in the band at the phonon energy; the heat-capacity coefficient grows by $1 + \lambda$.
- **Resistance** rising with temperature (Bloch–Grüneisen; [*Transport and the Boltzmann Equation*](/solid/transport-and-the-boltzmann-equation/)).
- **Superconductivity** via phonon-mediated attraction ([*BCS Theory*](/supercond/bcs-theory/)).
- **Softened phonons**: dips ("Kohn anomalies") at wavevector $2k_F$, which can become a lattice instability (below).

## Polarons

**Large (Fröhlich) polarons.** In an ionic crystal, an electron polarises the lattice around it through the long-range electric field, coupling to longitudinal optical phonons of frequency $\omega_{LO}$. The strength is a dimensionless number

$$
\alpha_F = \frac{e^2}{4\pi\epsilon_0\hbar}\sqrt{\frac{m^*}{2\hbar\omega_{LO}}}\Big(\frac{1}{\epsilon_\infty} - \frac{1}{\epsilon(0)}\Big),
$$

where the bracket measures how much of the dielectric screening comes from the ions ($\epsilon_\infty$ is the high-frequency and $\epsilon(0)$ the static dielectric constant). It ranges from 0.02 (GaAs) to about 3 (alkali halides). For weak coupling the energy drops by $\alpha_F\hbar\omega_{LO}$ and the mass grows to $m^*(1 + \alpha_F/6)$; Feynman's path-integral method covers all couplings. The polaron spreads over many lattice spacings and still moves like a wave.

**Small (Holstein) polarons.** With strong, short-range coupling and a narrow band, the electron digs itself a hole: it **self-traps** on one site inside its own lattice distortion, with binding energy $E_p = g^2/\hbar\omega$. To hop, it must take its distortion along, so the effective hopping is exponentially reduced:

$$
t_{\rm eff}\approx t\,e^{-E_p/\hbar\omega} .
$$

At high temperature it moves by thermally activated hops, conductivity $\propto e^{-E_a/k_BT}$: transition-metal oxides, organic semiconductors, halide perovskites. Two polarons can bind into a **bipolaron**.

## The Peierls instability

**One-dimensional metals are unstable.** Take a chain with a half-filled band, so $k_F = \pi/2a$. Let every second atom shift slightly, so the period doubles to $2a$. The new Brillouin-zone boundary sits exactly at $\pm\pi/2a = \pm k_F$, so a gap $2\Delta\propto u$ opens right at the Fermi level ($u$ is the size of the displacement).

**Energy accounting** (Peierls, 1955):
- Occupied states just below the gap are pushed **down**, saving electronic energy $\propto-u^2\ln(1/u)$.
- Distorting the lattice costs elastic energy $\propto+u^2$.

For small enough $u$, $\ln(1/u)$ is huge, so the electronic gain always beats the elastic cost: **the distortion always pays**. The metal becomes an insulator.

**A BCS-like equation.** The gap obeys an equation like BCS's ([*BCS Theory*](/supercond/bcs-theory/)), with a mean-field transition temperature

$$
k_BT_P\approx2.28\,\epsilon_F\,e^{-1/\lambda} .
$$

The result is a **charge-density wave** (CDW): a periodic ripple in electron density locked to a lattice distortion. The root cause is **nesting**: in 1D the whole Fermi surface (two points) maps onto itself under a shift by $2k_F$, so the electronic response at $2k_F$ diverges. Above the transition, the phonon at $2k_F$ softens towards zero frequency: a giant Kohn anomaly.

**Materials.** Quasi-1D conductors (TTF–TCNQ, the "blue bronze" K$_{0.3}$MoO$_3$, NbSe$_3$) and layered dichalcogenides (NbSe$_2$, 1T-TaS$_2$). An incommensurate CDW can **slide** as a whole above a threshold field, carrying a collective current (Fröhlich conduction). In spin chains, the analogous **spin–Peierls** transition dimerises the spins (CuGeO$_3$).

## Solitons in polyacetylene

**Two equally good patterns.** trans-Polyacetylene is a carbon chain whose bonds alternate short–long. There are two equivalent patterns (short–long or long–short). A domain wall between them is a **soliton** (Su, Schrieffer and Heeger, 1979), which carries an electronic state in the middle of the gap.

**Strange quantum numbers.** A neutral soliton has spin ½ but no charge; a charged one has charge $\pm e$ but no spin: **spin–charge separation**. In variants with unequal patterns, solitons even carry fractional charge.

**Connection to topology.** The SSH Hamiltonian is exactly the topological SSH chain ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)): the soliton is an interface between the two topological phases, and its midgap state is the protected zero-energy end state. Doping polyacetylene raised its conductivity by a factor of $10^9$ (Heeger, MacDiarmid and Shirakawa; Nobel Chemistry 2000). The [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab shows these states.

## Jahn–Teller physics

**Degeneracy is unstable.** A molecule or ion whose ground state is orbitally degenerate distorts to lift the degeneracy (the **Jahn–Teller theorem**, except for linear molecules and Kramers degeneracy): one orbital is lowered, the other raised, and the electron takes the lower one.

In crystals of Jahn–Teller ions (Cu$^{2+}$, Mn$^{3+}$), the distortions order cooperatively, ordering the orbitals too. This couples to magnetism (Kugel–Khomskii) and to transport (polarons in the colossal-magnetoresistance manganites). Dynamic Jahn–Teller coupling contributes to superconductivity in fullerides.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Electron–phonon coupling: $m^*/m=1+\lambda$, ARPES kinks, Kohn anomalies.
2. Fröhlich polaron: energy $-\alpha_F\hbar\omega_{LO}$, mass $m^*(1+\alpha_F/6)$; Holstein small polarons hop with $t\,e^{-E_p/\hbar\omega}$.
3. Peierls: 1D metals dimerise at $2k_F$ because $-u^2\ln(1/u)$ beats $u^2$; CDW with $k_BT_P\approx2.28\epsilon_Fe^{-1/\lambda}$.
4. Sliding CDWs carry collective current above a threshold field.
5. SSH solitons: spin without charge, charge without spin; Jahn–Teller distortions order orbitals.

</div>
