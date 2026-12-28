---
title: "Cohesion and Elasticity"
key: "Cohesion and Elasticity"
part: "solid"
order: 10
summary: "Why solids hold together: van der Waals, ionic, covalent, metallic and hydrogen bonding, Lennard-Jones lattice sums, Madelung constants and Born–Mayer repulsion; then strain, stress, elastic constants and sound."
plain: "Atoms stick together in solids for different reasons. Noble gases cling through fleeting fluctuating dipoles, salts through the attraction of oppositely charged ions, diamond through shared electron pairs, metals through a sea of shared electrons. Each kind of glue gives a typical binding energy and stiffness. Squeeze or shear a crystal and it pushes back according to a small table of elastic constants, which also sets the speed of sound."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 19–20 and 22", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 3", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 2 and Appendix F"]
labs: ["cohesion_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=cohesion-and-elasticity"
---
## Five kinds of glue

The **cohesive energy** is the energy needed to pull a solid apart into separate atoms.

- **Molecular (van der Waals) crystals** (Ne, Ar, Kr, Xe, N$_2$, CH$_4$): closed-shell atoms held by weak fluctuating-dipole forces. 0.02–0.2 eV per atom; low melting points.
- **Ionic crystals** (NaCl, MgO): electrons transferred completely, oppositely charged ions attract. 6–10 eV per ion pair.
- **Covalent crystals** (C, Si, Ge, SiC): shared electron pairs in directional bonds. 4–7 eV per atom; hard, open structures.
- **Metals**: delocalised valence electrons shared by all. 1–9 eV per atom (mercury weak, tungsten strong).
- **Hydrogen-bonded solids** (ice, many organic crystals): 0.1–0.5 eV per bond, directional. They make ice float and hold DNA's base pairs together.

Real solids mix these: GaAs is partly ionic and partly covalent.

## Noble-gas solids

**Attraction from fluctuations.** A neutral atom has no permanent dipole, but its electron cloud fluctuates. A momentary dipole in one atom induces a dipole in its neighbour, and the two attract with energy $-C/r^6$ (London's dispersion force). A simple model, two oscillators coupled by their dipole field, shows their **zero-point** energy drops by an amount $\propto\hbar\omega_0\alpha^2/r^6$ ($\alpha$ is the polarisability): the attraction is a purely quantum effect.

**Repulsion from Pauli.** At short range the closed electron shells overlap and the exclusion principle pushes them apart. The **Lennard-Jones potential** combines both:

$$
\phi(r) = 4\epsilon\Big[\Big(\frac\sigma r\Big)^{12} - \Big(\frac\sigma r\Big)^6\Big] .
$$

($\epsilon$ is the well depth, $\sigma$ the distance where $\phi = 0$.)

**Summing over a crystal.** For an fcc lattice with nearest-neighbour distance $r$, adding up all pairs gives

$$
\frac UN = 2\epsilon\Big[A_{12}\Big(\frac\sigma r\Big)^{12} - A_6\Big(\frac\sigma r\Big)^6\Big],\qquad A_{12} = 12.13,\quad A_6 = 14.45 .
$$

($A_{12}$ and $A_6$ are lattice sums: 12 nearest neighbours plus smaller contributions from farther ones.) Setting $dU/dr = 0$:

$$
r_0 = \Big(\frac{2A_{12}}{A_6}\Big)^{1/6}\sigma = 1.09\,\sigma,\qquad \frac{U_0}{N} = -\frac{A_6^2\,\epsilon}{2A_{12}} = -8.6\,\epsilon,
$$

and a bulk modulus $B = 75\epsilon/\sigma^3$. These match neon to xenon well, except that neon's **zero-point motion** expands its lattice. For helium the quantum jiggling is so large that it stays **liquid** down to absolute zero at normal pressure.

## Ionic crystals

**The Madelung energy.** In a lattice of charges $\pm e$ with nearest-neighbour distance $R$, the electrostatic energy per ion pair is $-\alpha e^2/4\pi\epsilon_0R$, where the **Madelung constant** sums the contributions of all other ions with their signs:

$$
\alpha = \sum_j\frac{\pm1}{p_j},\qquad \alpha_{\rm NaCl} = 1.7476,\quad \alpha_{\rm CsCl} = 1.7627,\quad \alpha_{\rm zincblende} = 1.6381 .
$$

($p_jR$ is the distance to ion $j$.) The sum converges only conditionally: its value depends on the order of summation unless you add neutral shells. **Ewald's method** splits it into two fast-converging sums, one in real space and one in reciprocal space: the same trick every electronic-structure code uses.

**Adding repulsion (Born–Mayer).** Overlapping closed shells repel with a short-range term $\lambda e^{-R/\rho}$ for each of the $z$ neighbours:

$$
\frac UN = -\frac{\alpha e^2}{4\pi\epsilon_0R} + z\lambda\,e^{-R/\rho},\qquad \frac{U_0}N = -\frac{\alpha e^2}{4\pi\epsilon_0R_0}\Big(1 - \frac{\rho}{R_0}\Big),
$$

with $\rho\approx0.1R_0$. For NaCl this gives about 7.9 eV per ion pair relative to free ions, within a few per cent of experiment (via the Born–Haber cycle, which adds the ionisation energy and electron affinity).

## Covalent and metallic bonding

**Covalent bonds** form when two electrons of opposite spin share a bonding orbital (Heitler–London; [*Chemical Bonding*](/chemistry/chemical-bonding/)). Their direction follows the orbitals' shapes: carbon's $sp^3$ hybrids point to the corners of a tetrahedron, giving diamond; $sp^2$ hybrids lie in a plane at 120°, giving graphite and graphene. Covalent energy is shared, not simply added up pair by pair like Coulomb energy, so open structures can be stable.

**Metallic bonding.** Model a simple metal as ions in a uniform electron gas ("jellium"). The energy per electron is kinetic $2.21/r_s^2$, exchange $-0.916/r_s$, correlation, plus the attraction between the ions and the gas. A simple estimate of the last, $-1.8/r_s$ Ry, gives a minimum near $r_s\approx1.6$, too dense; accounting for the ion cores (which repel conduction electrons, i.e. pseudopotentials) moves it to the observed 2–6. Across a transition-metal row cohesive energies rise and fall in an arch, peaking where the d band is half full (Mo, W), as the Friedel model of a rectangular d-band density of states predicts.

## Elasticity and sound

**Strain and stress.** Deform a crystal so each point moves by $\mathbf u(\mathbf r)$. The **strain** is $e_{ij} = \frac12(\partial_iu_j + \partial_ju_i)$ (how stretched or sheared it is); the **stress** $\sigma_{ij}$ is the force per area it pushes back with. For small strains they are proportional, **Hooke's law**:

$$
\sigma_{ij} = C_{ijkl}\,e_{kl} .
$$

The 81 constants $C_{ijkl}$ reduce to 21 by the symmetry of stress, strain and energy, and further by crystal symmetry. In "Voigt" shorthand ($xx\to1$, $yy\to2$, $zz\to3$, $yz\to4$, $zx\to5$, $xy\to6$) a **cubic** crystal has just three:

$$
C_{11},\quad C_{12},\quad C_{44},\qquad B = \frac{C_{11} + 2C_{12}}3,\qquad A_Z = \frac{2C_{44}}{C_{11} - C_{12}} .
$$

$B$ is the bulk modulus and $A_Z$ (Zener's anisotropy) equals 1 for an elastically isotropic crystal. Hexagonal crystals have 5 constants, the least symmetric 21. If atoms interacted only by central pair forces, $C_{12} = C_{44}$ (the **Cauchy relation**); its failure in metals measures the role of the electron gas.

**Sound.** Newton's law for the displacement, $\rho\ddot u_i = C_{ijkl}\partial_j\partial_lu_k$ ($\rho$ is the density), gives three sound waves for each direction. Along a cube edge [100], longitudinal waves travel at $\sqrt{C_{11}/\rho}$ and both transverse waves at $\sqrt{C_{44}/\rho}$. Sound speeds of a few km/s set the low-frequency end of the phonon spectrum and the Debye temperature ([*Thermal Properties of Crystals*](/solid/thermal-properties-of-crystals/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Van der Waals, ionic, covalent, metallic and hydrogen bonding span 0.02 to 10 eV per atom.
2. Lennard-Jones fcc solid: $r_0=1.09\sigma$, $U_0=-8.6\epsilon$ per atom; zero-point motion keeps helium liquid.
3. Madelung constant $\alpha_{\rm NaCl}=1.7476$; Born–Mayer repulsion gives about 8 eV per ion pair for NaCl.
4. Covalent bonds are directional (sp³, sp²); metallic cohesion is electron-gas energy plus the ions.
5. Cubic elasticity: $C_{11}, C_{12}, C_{44}$; $B=(C_{11}+2C_{12})/3$; sound speeds $\sqrt{C/\rho}$.

</div>
