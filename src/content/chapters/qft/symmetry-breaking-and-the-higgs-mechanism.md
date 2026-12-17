---
title: "Symmetry Breaking and the Higgs Mechanism"
key: "Symmetry Breaking and the Higgs Mechanism"
part: "qft"
order: 14
summary: "When the laws are symmetric but the ground state isn't: a broken discrete symmetry, Goldstone's theorem and the Mexican hat, the Higgs mechanism worked out for the abelian model, superconductors, and why longitudinal W bosons needed the Higgs."
plain: "A pencil balanced on its tip is symmetric, but it falls in some particular direction. Physics can do the same: the laws are symmetric while the lowest-energy state is not. For an ordinary symmetry this leaves behind massless particles. For a gauge symmetry those particles are eaten by the force carriers, which become heavy. That is how the W and Z bosons, and through them the weak force, get their short range."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), §11.1, ch. 20–21", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 28", "P. W. Higgs, Phys. Rev. Lett. 13, 508 (1964)", "P. W. Anderson, Phys. Rev. 130, 439 (1963)"]
labs: ["mexican_hat_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=symmetry-breaking-and-the-higgs-mechanism"
---
## A broken mirror symmetry

Take a real scalar field with the potential

$$
V(\phi) = -\tfrac12\mu^2\phi^2 + \tfrac\lambda4\phi^4 .
$$

**The symmetry** $\phi\to-\phi$ is exact: $V$ only contains even powers.

**But the minimum isn't at zero.** Set $V'(\phi) = -\mu^2\phi + \lambda\phi^3 = 0$: besides $\phi = 0$ (a maximum), there are two minima at $\phi = \pm v$ with

$$
v = \frac{\mu}{\sqrt\lambda} .
$$

The vacuum must pick **one** of them, breaking the symmetry, like the pencil falling left or right.

**Particles around the chosen vacuum.** Write $\phi = v + h$ and expand. The curvature at the minimum, $V''(v) = -\mu^2 + 3\lambda v^2 = 2\mu^2$, gives a particle of mass

$$
m_h = \sqrt2\,\mu,
$$

with cubic and quartic self-interactions that no longer *look* symmetric, though the underlying theory still is.

Regions of the universe that pick different minima are separated by **domain walls**, a mechanism important in cosmology.

## Goldstone's theorem and the Mexican hat

**A continuous symmetry.** Now take a complex field with $V = -\mu^2|\phi|^2 + \lambda|\phi|^4$, unchanged by any phase rotation $\phi\to e^{i\alpha}\phi$. Its minima form a **circle** of radius $|\phi| = v/\sqrt2$ (with $v = \mu/\sqrt\lambda$): the famous **Mexican hat** shape, with a hump in the middle and a circular valley around it.

**Expand around one point of the valley**: $\phi = \frac{1}{\sqrt2}(v + h)\,e^{i\pi/v}$, with $h$ the radial direction and $\pi$ the angle.

- **$h$**, climbing the walls of the valley, costs energy: mass $\sqrt2\mu$.
- **$\pi$**, moving **along** the valley floor, costs **no energy** at all: it is **massless**.

**Goldstone's theorem.** For every generator of a continuous global symmetry that the vacuum breaks, there is a massless spin-0 particle (a **Goldstone boson**). With $N$ real fields and symmetry $O(N)$ broken to $O(N - 1)$, there are $N - 1$ of them.

**Examples in nature:**
- **Pions** are the (nearly) Goldstone bosons of QCD's chiral symmetry, broken by a quark condensate. They are light, not massless, because the small quark masses break the symmetry slightly.
- **Magnons** (spin waves) in ferromagnets: broken rotation symmetry.
- **Phonons** in crystals: broken translation symmetry.

The [*Mexican hat*](/qft/symmetry-breaking-and-the-higgs-mechanism/#lab-mexican_hat_lab) lab shows the potential in 3D, a ball rolling into the valley, and the symmetry returning when you heat it up.

## The Higgs mechanism

**Now make the symmetry local** (a gauge symmetry), coupling the complex field to a photon-like field:

$$
\mathcal L = -\tfrac14F^2 + |D_\mu\phi|^2 - V(\phi),\qquad D_\mu = \partial_\mu + ieA_\mu .
$$

**Step 1: remove the Goldstone.** A gauge transformation can rotate away the phase $e^{i\pi/v}$ at every point. In this **unitary gauge**, $\phi = \frac{1}{\sqrt2}(v + h)$ is real.

**Step 2: expand the kinetic term.** With $\phi$ real, $D_\mu\phi = \frac{1}{\sqrt2}\big(\partial_\mu h + ieA_\mu(v + h)\big)$, so

$$
|D_\mu\phi|^2 = \tfrac12(\partial_\mu h)^2 + \tfrac12e^2(v + h)^2A_\mu A^\mu\ \supset\ \tfrac12e^2v^2A_\mu A^\mu .
$$

That is a **mass term** for the gauge field:

$$
m_A = ev .
$$

**Step 3: count.** Before: a massless vector (2 polarisations) plus a complex scalar (2 real fields) = 4. After: a massive vector (3 polarisations) plus one real scalar $h$ = 4. ✓ The Goldstone mode didn't disappear: it became the **third (longitudinal) polarisation** of the now-massive vector. It was "eaten".

**A superconductor does this.** The condensate of Cooper pairs (charge $2e$) gives the photon a mass **inside the material**, and the inverse of that mass is the **London penetration depth**: magnetic fields can't get in, which is the Meissner effect. Anderson pointed this out in 1962; Higgs, Englert and Brout, and Guralnik, Hagen and Kibble gave the relativistic version in 1964.

## Why the LHC was guaranteed a discovery

**Gauges.** Unitary gauge shows the physical particles clearly, but its massive-vector propagator $\frac{-i(g_{\mu\nu} - k_\mu k_\nu/m^2)}{k^2 - m^2}$ doesn't fall off at high momentum, hiding renormalisability. The **$R_\xi$ gauges** keep the Goldstone fields (with fake mass $\sqrt\xi\,m_A$) and give propagators falling like $1/k^2$: renormalisability becomes obvious, and the $\xi$ dependence cancels in physical results.

**The equivalence theorem.** At energies $E\gg m_W$, the longitudinal polarisation vector grows like $E/m_W$, threatening to make scattering probabilities exceed 1. The **Goldstone boson equivalence theorem** resolves the puzzle: amplitudes with longitudinal W or Z bosons equal, up to corrections of order $m_W/E$, the amplitudes for the eaten Goldstone bosons.

**The no-lose theorem.** In the Standard Model, the scattering of longitudinal W bosons, $W_LW_L\to W_LW_L$, would violate unitarity near 1 TeV **unless** something new appeared. With a Higgs boson, the dangerous growth cancels exactly. So a collider reaching about 1 TeV was guaranteed to find either the Higgs or other new physics. The LHC found the Higgs, at 125 GeV, in 2012.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A symmetric Lagrangian can have an asymmetric vacuum: V = −½μ²φ² + ¼λφ⁴ has minima at ±μ/√λ and m_h = √2 μ.
2. Each broken continuous global symmetry gives a massless Goldstone boson (pions, magnons, phonons).
3. With a gauge symmetry the Goldstone becomes the longitudinal polarisation and the gauge boson gets mass $m_A=ev$.
4. Superconductivity is the Higgs mechanism for the photon (the Meissner effect).
5. Longitudinal W/Z behave as Goldstones at high energy; the Higgs keeps their scattering unitary.

</div>
