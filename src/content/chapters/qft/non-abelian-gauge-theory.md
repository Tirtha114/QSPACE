---
title: "Non-Abelian Gauge Theory"
key: "Non-Abelian Gauge Theory"
part: "qft"
order: 13
summary: "Gauge theories where the force carriers carry charge: Lie algebras in brief, the Yang–Mills Lagrangian and gluon self-interactions, ghosts and BRST, asymptotic freedom and confinement."
plain: "Electromagnetism lets you rotate the phase of a charged field independently at each point. Yang and Mills asked what happens if instead you rotate several fields into each other, the way an SU(3) rotation mixes the three colours of a quark. The answer needs several force carriers, and unlike photons they carry the charge themselves. That self-interaction makes the strong force weak at short distances and confining at long ones."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 15–16", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 25–26", "C. N. Yang and R. L. Mills, Phys. Rev. 96, 191 (1954)", "D. J. Gross and F. Wilczek, Phys. Rev. Lett. 30, 1343 (1973)"]
labs: ["running_coupling_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=non-abelian-gauge-theory"
---
## Lie algebras in brief

**From phases to rotations.** Electromagnetism's symmetry is a phase $e^{i\alpha}$: a single number, and two such rotations always commute ("abelian"). The strong force's symmetry rotates the **three colours** of a quark into each other, using $3\times3$ unitary matrices with determinant 1: the group $SU(3)$. These rotations don't commute ("non-abelian").

**Generators.** Near the identity, every such rotation is $U = e^{i\alpha^aT^a}$, with Hermitian **generators** $T^a$ (like the Pauli matrices for $SU(2)$). Their commutators close:

$$
[T^a,T^b] = if^{abc}\,T^c,
$$

with numbers $f^{abc}$ called **structure constants**. For $SU(2)$ these are $\epsilon^{abc}$, exactly the angular-momentum algebra. $SU(N)$ has $N^2 - 1$ generators: 3 for $SU(2)$ (the weak force), 8 for $SU(3)$ (colour).

**Representations.** Quarks sit in the **fundamental** representation ($N$ components: three colours). The force carriers sit in the **adjoint** ($N^2 - 1$ of them: eight gluons). Three numbers appear in loop calculations:

$$
T^aT^a = C_F\,\mathbb 1,\quad C_F = \frac{N^2 - 1}{2N};\qquad f^{acd}f^{bcd} = C_A\,\delta^{ab},\quad C_A = N;\qquad \mathrm{tr}(T^aT^b) = T_F\,\delta^{ab},\quad T_F = \tfrac12 .
$$

For QCD ($N = 3$): $C_F = \frac43$ and $C_A = 3$.

## The Yang–Mills Lagrangian

**Make the rotation local.** Demand invariance under $\psi\to e^{i\alpha^a(x)T^a}\psi$ with a different rotation at every point. As for electromagnetism ([*Photons and Gauge Invariance*](/qft/photons-and-gauge-invariance/)), the derivative picks up unwanted terms, cured by one gauge field for **each** generator in the covariant derivative:

$$
D_\mu = \partial_\mu - igA_\mu^aT^a .
$$

**The field strength.** Define it by the commutator of covariant derivatives, $[D_\mu,D_\nu] = -igF^a_{\mu\nu}T^a$. Because the $T^a$ don't commute, an extra term appears:

$$
F^a_{\mu\nu} = \partial_\mu A^a_\nu - \partial_\nu A^a_\mu + g\,f^{abc}A^b_\mu A^c_\nu,\qquad \mathcal L = -\tfrac14F^a_{\mu\nu}F^{a\mu\nu} + \bar\psi\big(i\not D - m\big)\psi .
$$

**Gluons interact with each other.** That extra quadratic term in $F$ means $-\frac14F^2$ contains terms with **three and four** gauge fields: three-gluon and four-gluon vertices. Gluons carry colour, unlike photons, which are neutral. Gauge invariance fixes these self-couplings to be the **same** $g$ that couples quarks, for every quark flavour.

**Wilson lines.** Geometrically, $A_\mu$ tells you how to compare colour at neighbouring points. The **Wilson line** $P\exp\big(ig\int A^a_\mu T^a\,dx^\mu\big)$ carries colour from one point to another; the trace of a closed loop is gauge invariant and serves as the order parameter for confinement in lattice calculations.

## Quantising: ghosts and BRST

**Ghosts.** In the Faddeev–Popov procedure ([*Functional Methods*](/qft/functional-methods/)), the determinant now depends on $A$, because a gauge transformation of $A$ involves $A$ itself. Write that determinant as a path integral over new **anticommuting scalar** fields $c$, $\bar c$, the **ghosts**:

$$
\det\Big(\frac{\delta G}{\delta\alpha}\Big) = \int\mathcal Dc\,\mathcal D\bar c\ \exp\Big[i\int d^4x\ \bar c^a\big(-\partial^\mu D^{ac}_\mu\big)c^c\Big] .
$$

Ghosts are **not particles**: they only appear inside loops, and their job is to cancel exactly the contributions of the unphysical gluon polarisations, which keeps probabilities adding up to 1.

**BRST symmetry.** After gauge fixing, the full Lagrangian still has a hidden symmetry that mixes ordinary fields with ghosts (BRST, after Becchi, Rouet, Stora and Tyutin), with a charge satisfying $Q_B^2 = 0$. Physical states are those annihilated by $Q_B$ (modulo trivial ones). This gives a clean definition of what is physical and underlies the proof that Yang–Mills theories are renormalisable ('t Hooft and Veltman, 1971–72, Nobel 1999).

## Asymptotic freedom and confinement

**The beta function** at one loop:

$$
\beta(g) = -\frac{g^3}{16\pi^2}\Big(\frac{11}{3}C_A - \frac43n_fT_F\Big) = -\frac{g^3}{16\pi^2}\Big(11 - \frac{2n_f}{3}\Big)\quad\text{(QCD)} .
$$

It is **negative** for up to 16 quark flavours. Two competing effects:
- Quarks **screen** colour, just as electrons screen electric charge (the $n_f$ term, which would make the coupling grow with energy).
- Gluons, being coloured themselves, **antiscreen**: a cloud of virtual gluons spreads colour out, so close up you see **less** of it (the 11).

Gluons win. The coupling **shrinks** at high energy: **asymptotic freedom** (Gross, Wilczek and Politzer, 1973; Nobel 2004). It explained why quarks inside protons, hit hard in deep inelastic scattering, behaved almost as free particles.

**Confinement.** At long distances the coupling grows, and perturbation theory fails near $\Lambda_{\rm QCD}\approx0.2$–$0.3$ GeV. Lattice simulations show that the energy between a static quark and antiquark grows **linearly** with distance,

$$
V(r)\approx\sigma r,\qquad \sigma\approx0.9\ \text{GeV/fm},
$$

like a stretched string that never lets go. Pull hard enough and the string snaps by creating a new quark–antiquark pair: colour is **confined**, and only colour-neutral hadrons are ever seen.

**Where your mass comes from.** Lattice QCD reproduces the proton mass and the light hadron spectrum to a few per cent. Since the up and down quarks weigh only a few MeV, **almost all the mass of ordinary matter is the energy of confined quarks and gluons** ($E = mc^2$ at work).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Non-abelian symmetries have generators with $[T^a,T^b]=if^{abc}T^c$; for SU(3), $C_F=4/3$, $C_A=3$.
2. $F^a_{\mu\nu}$ contains $gf^{abc}A^bA^c$, so gluons carry colour and interact with each other with the same g.
3. Ghosts cancel the unphysical polarisations; BRST symmetry defines physical states and underlies renormalisability.
4. Gluon antiscreening beats quark screening: β < 0, asymptotic freedom at high energy.
5. At long distance V(r) ≈ σr with σ ≈ 0.9 GeV/fm: confinement; most of the proton's mass is QCD energy.

</div>
