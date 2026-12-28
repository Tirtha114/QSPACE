---
title: "Graphene and Two-Dimensional Materials"
key: "Graphene and Two-Dimensional Materials"
part: "materials"
order: 4
summary: "Dirac electrons in graphene with pseudospin and Berry phase π, Klein tunnelling and minimal conductivity, bilayer graphene, transition-metal dichalcogenides with valley physics and strong excitons, van der Waals heterostructures, moiré superlattices and magic-angle graphene, and 2D magnets."
plain: "Graphene is a single sheet of carbon atoms, and its electrons move as if they had no mass, behaving like light rather than like ordinary particles. Stacking such atom-thin sheets, like Lego, creates materials that never existed before. Twisting two layers by about one degree slows the electrons almost to a halt, and their mutual repulsion then produces insulators, magnets and superconductors that can be switched with a gate voltage."
refs: ["C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 18", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 2, 14 and 22", "A. H. Castro Neto et al., 'The electronic properties of graphene', Rev. Mod. Phys. 81, 109 (2009)", "E. Y. Andrei and A. H. MacDonald, 'Graphene bilayers with a twist', Nat. Mater. 19, 1265 (2020)"]
labs: ["graphene_lab", "band_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=graphene-and-two-dimensional-materials"
---
## Dirac electrons

**Where they come from.** Graphene is a honeycomb of carbon atoms with two atoms per cell (sublattices A and B). Its tight-binding bands ([*Nearly Free Electrons and Tight Binding*](/solid/nearly-free-electrons-and-tight-binding/)) touch at the corners K and K′ of the Brillouin zone. Expanding near K, with $\mathbf q$ the momentum measured from K:

$$
H_K = \hbar v_F\,(\sigma_xq_x + \sigma_yq_y),\qquad E = \pm\hbar v_F|\mathbf q|,\qquad v_F\approx1.0\times10^6\ \text{m/s} .
$$

Energy is **linear** in momentum, like light: these electrons are **massless**, moving at $v_F\approx c/300$. The Pauli matrices act not on spin but on the sublattice label: a **pseudospin**. The [*Energy bands*](/solid/bloch-s-theorem-and-energy-bands/#lab-band_lab) lab draws the honeycomb bands.

**Chirality and Berry phase.** The pseudospin is locked parallel (electrons) or antiparallel (holes) to the momentum. Carrying it once around the cone turns it by $2\pi$, giving a **Berry phase π** ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)). Consequences:
- smooth impurities can't scatter electrons straight back (the reversed state has opposite pseudospin, orthogonal to the original);
- the half-integer quantum Hall effect ([*Quantum Hall Effects*](/materials/quantum-hall-effects/));
- weak antilocalisation.

**The field effect.** The density of states vanishes linearly at the Dirac point, and a gate tunes the carriers continuously from electrons to holes (Novoselov and Geim, 2004; Nobel 2010).

## Klein tunnelling and ultra-clean graphene

**Klein tunnelling.** A Dirac electron hitting a potential barrier head-on passes through with probability 1, however high the barrier. Inside the barrier it continues as a hole, whose pseudospin matches, so nothing reflects ([*The Dirac Equation*](/mechanics/the-dirac-equation/); the [*Klein paradox and Zitterbewegung*](/mechanics/the-dirac-equation/#lab-dirac_lab) lab).

At the Dirac point a **minimal conductivity** of order $4e^2/\pi h$ survives. Encapsulated in hexagonal boron nitride, graphene reaches mobilities above $10^6$ cm²/Vs: electrons travel micrometres ballistically, and at higher temperatures flow like a viscous liquid ("electron hydrodynamics").

## Bilayer and multilayer graphene

In Bernal-stacked **bilayers**, coupling between layers ($\gamma_1\approx0.4$ eV) makes the electrons **massive** but still chiral: quadratic bands touching at K, Berry phase $2\pi$, and an eight-fold degenerate zero-energy Landau level.

**A gate-tunable gap.** A perpendicular electric field makes the two layers inequivalent and opens a band gap up to about 0.25 eV, adjustable with gates. **Rhombohedral** multilayers have ever flatter band edges ($E\propto q^N$ for $N$ layers) and show spontaneous magnetism, superconductivity and fractional Chern insulators.

## Transition-metal dichalcogenides

**MoS$_2$, WSe$_2$ and relatives** are semiconductors whose band gap changes from **indirect** in the bulk to **direct** in a monolayer (at K and K′, 1.6–2 eV), making monolayers bright light emitters.

**Valleys as a new label.** Broken inversion gives the two valleys K and K′ opposite Berry curvature and opposite orbital magnetic moments. Strong spin–orbit coupling splits the valence band in **opposite directions** in the two valleys (**spin–valley locking**, up to 0.4 eV in WSe$_2$). So:
- circularly polarised light of one handedness excites only one valley (**valley polarisation**);
- an in-plane field pushes the valleys sideways in opposite directions (**valley Hall effect**).

Using valleys to carry information is "valleytronics".

**Strong excitons.** In 2D, the electric field between an electron and a hole spreads outside the sheet where little screens it, so they bind into **excitons** by 0.2–0.5 eV (compare a few meV in bulk GaAs). Excitons dominate the optics even at room temperature, with trions and biexcitons too. In heterobilayers, electrons and holes in different layers form long-lived **interlayer excitons**.

## Van der Waals stacks and moiré materials

**Lego with atoms.** Layers held together by weak van der Waals forces can be stacked in any order without matching their lattices: graphene on hexagonal boron nitride (an atomically flat insulator with a 6 eV gap), TMD bilayers, superconducting NbSe$_2$, magnetic CrI$_3$.

**Moiré patterns.** Two lattices with a slight mismatch $\delta$ or twist angle $\theta$ (in radians) beat against each other, like two overlaid fences, producing a **moiré** superlattice of period

$$
L\approx\frac{a}{\sqrt{\delta^2 + \theta^2}} .
$$

For $a = 0.246$ nm and $\theta = 1°$ ($0.0175$ rad): $L\approx14$ nm, nearly sixty times the atomic spacing. The superlattice folds the bands into narrow **minibands** whose filling a gate can sweep completely (the Hofstadter butterfly was measured this way).

**Magic-angle graphene.** Bistritzer and MacDonald (2011) predicted that near $\theta\approx1.1°$ the Dirac velocity of twisted bilayer graphene vanishes and the lowest bands become extremely **flat**. In a flat band, kinetic energy is negligible and repulsion dominates. Cao, Jarillo-Herrero and colleagues (2018) found **correlated insulators** at integer fillings and **superconductivity** nearby, with phase diagrams like the cuprates', all tuned by a gate. Flat-band physics now includes orbital ferromagnetism, the quantum anomalous Hall effect, **Wigner crystals** in TMD moirés, Hubbard-model simulation ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)) and fractional Chern insulators at zero field (twisted MoTe$_2$, 2023).

## Magnetism and more in two dimensions

**2D magnets.** The Mermin–Wagner theorem forbids long-range order of **isotropic** 2D magnets above zero temperature ([*Spin Waves and Magnetic Resonance*](/magnetism/spin-waves-and-magnetic-resonance/)). But magnetic anisotropy opens a gap in the spin waves and restores Ising-like order: monolayer CrI$_3$ (an Ising ferromagnet, $T_C = 45$ K), Fe$_3$GeTe$_2$ and Cr$_2$Ge$_2$Te$_6$ (2017). In CrI$_3$ bilayers the layers couple antiferromagnetically, giving giant tunnelling magnetoresistance switchable by gates.

**More 2D materials:** black phosphorus (anisotropic, tunable gap), MXenes, borophene, and 2D ferroelectrics (In$_2$Se$_3$, and "sliding" ferroelectricity in stacked bilayers). Exfoliation, chemical vapour deposition and robotic stacking make 2D materials a design platform for electronics, optoelectronics and quantum devices.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Graphene: $H=\hbar v_F\boldsymbol\sigma\cdot\mathbf q$, pseudospin chirality, Berry phase π, Klein tunnelling.
2. Bilayers: massive chiral bands with a gate-tunable gap; rhombohedral stacks are nearly flat.
3. TMD monolayers: direct gaps at K/K′, spin–valley locking, valley optics, excitons bound by hundreds of meV.
4. Moiré period $a/\sqrt{\delta^2+\theta^2}$; the magic angle ≈ 1.1° gives flat bands, correlated insulators and superconductivity.
5. Anisotropy stabilises 2D magnets (CrI₃); stacking creates designer materials.

</div>
