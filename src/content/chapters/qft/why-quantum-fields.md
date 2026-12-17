---
title: "Why Quantum Fields"
key: "Why Quantum Fields"
part: "qft"
order: 1
summary: "Natural units, four-vectors, the three reasons one-particle quantum mechanics breaks down at relativistic energies, how quantised fields fix them, and the first triumph: why atoms emit light."
plain: "Quantum mechanics plus relativity can't be a theory of a fixed number of particles. Put enough energy into a small region and new particles appear; a single particle's wave would leak faster than light. The fix is to make fields the basic objects, spread through all of space, and to treat particles as their quantised ripples, exactly as photons are ripples of the electromagnetic field."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 1 and §2.1", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 1–2", "S. Weinberg, *The Quantum Theory of Fields*, vol. 1, ch. 1"]
labs: ["causality_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=why-quantum-fields"
---
## Natural units: one unit for everything

Particle physicists set $\hbar = 1$ and $c = 1$. That sounds like cheating, but it only means choosing units in which the speed of light is "one length per one time" and $\hbar$ is "one unit of action". Then mass, energy, momentum and inverse length all share **one** unit, usually the electronvolt (eV) or GeV ($10^9$ eV). To convert back, remember one number:

$$
\hbar c\approx197.3\ \text{MeV·fm},\qquad\text{so}\qquad 1\ \text{GeV}^{-1}\approx0.197\ \text{fm},\qquad 1\ \text{GeV}^{-2}\approx0.389\ \text{mb} .
$$

(1 fm = $10^{-15}$ m, about the size of a proton; 1 mb = $10^{-31}$ m² is a unit of cross section.)

**Mass dimension.** Every quantity now has a single "mass dimension": a mass has dimension 1, a length $-1$ (a length is an inverse mass), a derivative $\partial_\mu$ has 1, and an action is dimensionless. Counting these dimensions becomes a powerful tool; for example it decides which interactions are "renormalisable" (chapter [*Renormalization*](/qft/renormalization/)).

**Two famous numbers.** The **fine-structure constant** $\alpha = e^2/4\pi\approx1/137$ is dimensionless: it measures the strength of electromagnetism. Newton's gravitational constant has dimension $-2$: $G = 1/M_{\rm Pl}^2$ with the **Planck mass** $M_{\rm Pl}\approx1.2\times10^{19}$ GeV. Gravity is weak because $M_{\rm Pl}$ is huge.

## Four-vectors and Lorentz invariance

Write an event as a **four-vector** $x^\mu = (t,\mathbf x)$, with $\mu = 0,1,2,3$. Use the **metric** $\eta_{\mu\nu} = \mathrm{diag}(1,-1,-1,-1)$ to form the "length"

$$
x^2 = x^\mu x_\mu = t^2 - \mathbf x^2,
$$

(repeated indices up and down are summed). This combination is the same in every inertial frame: it doesn't change under rotations or boosts (Lorentz transformations).

Momentum is the four-vector $p^\mu = (E,\mathbf p)$, and its length is the mass:

$$
p^2 = E^2 - \mathbf p^2 = m^2 .
$$

A real, freely moving particle satisfies this and is said to be **on shell**.

**The rule for building theories.** A relativistic theory should have an action $S = \int d^4x\,\mathcal L$ where the **Lagrangian density** $\mathcal L$ is a Lorentz scalar (same in every frame), built from fields and their derivatives. Fields are classified by how they transform: **scalars** (spin 0), **spinors** (spin ½), **vectors** (spin 1), and so on. This bookkeeping decides which fields can describe which particles.

## Why one-particle quantum mechanics fails

Try to make a relativistic quantum mechanics of a single particle, with $H = \sqrt{\mathbf p^2 + m^2}$. Three things go wrong.

**1. Causality is violated.** Ask for the amplitude to go from $\mathbf x_0$ to $\mathbf x$ in time $t$. Doing the momentum integral, for points far outside the light cone ($|\mathbf x - \mathbf x_0|^2\gg t^2$, so no signal at light speed could connect them):

$$
\langle\mathbf x|e^{-iHt}|\mathbf x_0\rangle\sim e^{-m\sqrt{|\mathbf x - \mathbf x_0|^2 - t^2}}\ \neq0 .
$$

Small, but not zero: the particle could show up faster than light.

**2. Particles get created.** To squeeze a particle into a region smaller than its **Compton wavelength** $1/m$, the uncertainty principle demands momenta above $m$, i.e. energies above $2m$: enough to create a particle–antiparticle pair. A Hilbert space with a fixed number of particles can't describe what happens next.

**3. Negative energies.** Relativistic wave equations (Klein–Gordon, Dirac) have negative-energy solutions with no bottom (chapter [*The Dirac Equation*](/mechanics/the-dirac-equation/)).

**The fix: quantum fields.** A quantum field theory solves all three at once:
- Its measurable quantities **commute outside the light cone**, $[\phi(x),\phi(y)] = 0$ when $(x - y)^2 < 0$, because the amplitude for a particle to go from $x$ to $y$ is exactly cancelled by that of an antiparticle going from $y$ to $x$ (chapter [*Field Quantization*](/qft/field-quantization/)).
- Particle number isn't fixed: the field **creates and destroys** quanta.
- **Antiparticles** are built in, with positive energy.

The [*Causality and light cones*](/qft/why-quantum-fields/#lab-causality_lab) lab shows the leaky one-particle amplitude next to the commutator that stays exactly zero.

## A first triumph: why atoms emit light

Einstein's 1917 argument (chapter [*Time-Dependent Perturbation Theory*](/mechanics/time-dependent-perturbation-theory/)) required excited atoms to decay **on their own**. But ordinary quantum mechanics has no mechanism for it: an excited atom in empty space is an energy eigenstate and should live forever.

**Quantise the light.** Treat each mode of the electromagnetic field as a quantum harmonic oscillator (chapter [*The Harmonic Oscillator*](/mechanics/the-harmonic-oscillator/)), whose level $n$ means "$n$ photons in this mode". An atom emitting a photon raises the mode from $n$ to $n + 1$, with matrix element

$$
\langle n + 1|\hat a^\dagger|n\rangle = \sqrt{n + 1} .
$$

The emission **rate** goes like the square, $n + 1$:
- the $n$ is **stimulated emission**: more photons already there, more emission (the laser);
- the $+1$, present even when the field is empty ($n = 0$), is **spontaneous emission**.

Dirac's 1927 calculation along these lines reproduced Einstein's $A$ coefficient exactly. This is the template for all of quantum field theory: **particles are excitations of oscillators, and interactions change their numbers.**

## What the theory computes

In practice quantum field theory predicts **scattering cross sections** and **decay rates** (chapter [*Scattering Amplitudes and Cross Sections*](/qft/scattering-amplitudes-and-cross-sections/)). The first example in every course is an electron and a positron annihilating into a muon and an antimuon, $e^+e^-\to\mu^+\mu^-$, at energies well above the muon mass. The result (chapter [*Tree-Level QED*](/qft/tree-level-qed/)):

$$
\frac{d\sigma}{d\Omega} = \frac{\alpha^2}{4s}\big(1 + \cos^2\theta\big),\qquad \sigma = \frac{4\pi\alpha^2}{3s},
$$

where $\sqrt s$ is the total energy in the centre-of-mass frame and $\theta$ the angle between the incoming electron and outgoing muon.

- **Dimensions** tell you $\sigma\propto\alpha^2/s$ before any calculation: two powers of the coupling, and $1/s$ is the only quantity with the units of an area.
- The **angular factor** $1 + \cos^2\theta$ encodes the spins of the particles.
- Replace muons by quarks and the rate triples (times the squared quark charges): measuring the ratio of hadron production to muon production **counts the colours of quarks** (three).

The chapters that follow build the machinery to derive such formulas and their quantum corrections.

<div class="takeaways">
<h6>Key takeaways</h6>

1. In natural units (ħ = c = 1) everything is measured in powers of energy; ħc = 197.3 MeV·fm converts back.
2. Four-vectors with $x^2=t^2-\mathbf x^2$; a free particle is on shell, $p^2=m^2$; theories use Lorentz-scalar Lagrangians.
3. One-particle relativistic QM leaks outside the light cone, can't handle pair creation and has negative energies.
4. Quantum fields commute outside the light cone, create and destroy particles, and include antiparticles.
5. The +1 in √(n+1) is spontaneous emission: the first triumph of field quantisation.

</div>
