---
title: "Photons and Gauge Invariance"
key: "Photons and Gauge Invariance"
part: "qft"
order: 7
summary: "Why a massless spin-1 particle needs gauge symmetry, polarisation vectors and the Ward identity, covariant derivatives that fix how light couples to charge, and the photon propagator."
plain: "A photon has two polarisations, but the field that describes it, the four-component potential, has four components. The extra two are a redundancy, not physics, and keeping them harmless requires gauge invariance. Turned around, gauge invariance tells you exactly how light must couple to charged matter: through a conserved charge, with the same strength for every particle carrying that charge."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), §4.8, §5.5, §9.4", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 8–9", "S. Weinberg, Phys. Rev. 135, B1049 (1964)"]
labs: ["gauge_freedom_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=photons-and-gauge-invariance"
---
## Too many components

A massless particle of spin 1 (the photon) has only **two** states: helicity $+1$ and $-1$ (the two circular polarisations of light). But the simplest relativistic field that can carry spin 1 is a four-vector $A_\mu$, with **four** components. And Lorentz transformations mix the two physical polarisations with the two unphysical ones, so you can't simply throw the extras away in one frame.

**The resolution:** make the extra components pure redundancy, so that they never affect anything physical. Require the Lagrangian to be unchanged by

$$
A_\mu(x)\ \to\ A_\mu(x) + \partial_\mu\alpha(x),
$$

for **any** function $\alpha(x)$: a **gauge transformation**. The only kinetic term with two derivatives that respects this is the Maxwell Lagrangian:

$$
\mathcal L = -\tfrac14F_{\mu\nu}F^{\mu\nu},\qquad F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu .
$$

(Check: under the gauge change, $F_{\mu\nu}$ gains $\partial_\mu\partial_\nu\alpha - \partial_\nu\partial_\mu\alpha = 0$.) Its equations of motion are Maxwell's equations in empty space.

**A mass term breaks it.** $\frac12m^2A_\mu A^\mu$ changes under the gauge transformation, so gauge symmetry forces the photon to be **massless**. A massive vector particle (described by the "Proca" field) has three polarisations and needs no gauge symmetry; the W and Z get their masses in a subtler way ([*Symmetry Breaking and the Higgs Mechanism*](/qft/symmetry-breaking-and-the-higgs-mechanism/)).

## Polarisation vectors and the Ward identity

A photon with momentum $k$ is described by a **polarisation vector** $\epsilon^\mu$ with $k\cdot\epsilon = 0$. Because of gauge freedom, $\epsilon^\mu$ is only defined up to $\epsilon^\mu\to\epsilon^\mu + c\,k^\mu$ (adding a bit of the momentum changes nothing physical). For a photon moving along $z$, the physical polarisations are

$$
\epsilon^\mu_\pm = \frac{1}{\sqrt2}(0,1,\pm i,0),
$$

the two circular polarisations.

**The Ward identity.** Write an amplitude with an external photon as $\mathcal M = \epsilon_\mu\mathcal M^\mu$. Replacing $\epsilon\to\epsilon + ck$ must not change it, so

$$
k_\mu\mathcal M^\mu = 0 .
$$

This is the diagram version of **charge conservation**. It guarantees that the unphysical polarisations never show up, and it allows a huge shortcut when summing over photon polarisations:

$$
\sum_{\rm pol}\epsilon_\mu\epsilon_\nu^*\ \to\ -g_{\mu\nu} .
$$


## How light couples to charge: covariant derivatives

A charged field $\phi$ is unchanged by a **global** phase rotation $\phi\to e^{i\alpha}\phi$ (the same $\alpha$ everywhere). Ask for more: a **local** rotation, $\alpha = \alpha(x)$, different at each point. Then the derivative of $\phi$ picks up an unwanted extra term, $\partial_\mu(e^{i\alpha}\phi) = e^{i\alpha}(\partial_\mu\phi + i\phi\,\partial_\mu\alpha)$.

**The fix:** replace $\partial_\mu$ by a **covariant derivative** that includes the photon field:

$$
D_\mu = \partial_\mu + ieQA_\mu,\qquad \phi\to e^{i\alpha(x)}\phi,\qquad A_\mu\to A_\mu - \frac{1}{eQ}\partial_\mu\alpha .
$$

Now the photon's change cancels the unwanted term, and $D_\mu\phi$ transforms just like $\phi$. This is **minimal coupling**, the field-theory version of $\mathbf p\to\mathbf p - q\mathbf A$ ([*Charged Particles and Spin in Fields*](/mechanics/charged-particles-and-spin-in-fields/)). **Demanding local phase symmetry forces the photon to exist and fixes how it couples.**

**Scalar QED**, $\mathcal L = -\frac14F^2 + |D_\mu\phi|^2 - m^2|\phi|^2$, then has two interaction vertices: a three-line vertex $-ie(p + p')^\mu$ and a four-line "seagull" vertex $2ie^2g^{\mu\nu}$. Both are needed for the Ward identity to hold.

**Charge universality.** Gauge invariance also forces a massless spin-1 particle to couple, at low energies, only to a **conserved charge**, with the same strength for every particle with that charge (Weinberg's soft-photon theorem). That is why the electron's and the proton's charges have exactly equal size, even though the proton is a complicated bound state of quarks.

## The photon propagator

**A problem.** Because of the redundancy, the quadratic part of $-\frac14F^2$ can't be inverted: it gives zero on pure-gauge configurations $A_\mu = \partial_\mu\alpha$. So there's no propagator.

**Gauge fixing.** Add a term that picks one representative from each family of equivalent configurations, $-\frac{1}{2\xi}(\partial_\mu A^\mu)^2$. The propagator then is

$$
\langle A_\mu A_\nu\rangle(k) = \frac{-i}{k^2 + i\epsilon}\Big[g_{\mu\nu} - (1 - \xi)\frac{k_\mu k_\nu}{k^2}\Big] .
$$

$\xi = 1$ (**Feynman gauge**) is the simplest, giving just $-ig_{\mu\nu}/k^2$; $\xi = 0$ is Landau gauge. **Physical results never depend on $\xi$**: the $k_\mu k_\nu$ terms are killed by the Ward identity.

**Coulomb's law.** Exchange of one photon between two static charges picks out the $g_{00}$ component and gives $\mathcal M\propto e^2/|\mathbf q|^2$: by the Born approximation, the $1/r$ Coulomb potential, **repulsive between like charges**. That's general: exchanging a vector (spin 1) makes like charges repel; exchanging a scalar (spin 0, Yukawa) makes like charges attract; exchanging a spin-2 tensor (the graviton) attracts everything.

<div class="takeaways">
<h6>Key takeaways</h6>

1. A massless spin-1 field has two redundant components; gauge invariance makes them harmless and forbids a photon mass.
2. Ward identity $k_\mu\mathcal M^\mu=0$ (charge conservation) lets one sum photon polarisations with $-g_{\mu\nu}$.
3. Local phase symmetry forces the covariant derivative $D_\mu=\partial_\mu+ieQA_\mu$ and fixes the couplings; charge is universal.
4. The photon propagator is $-ig_{\mu\nu}/k^2$ in Feynman gauge; physics doesn't depend on the gauge parameter ξ.
5. Vector exchange makes like charges repel; scalar exchange attracts them; tensor exchange (gravity) attracts everything.

</div>
