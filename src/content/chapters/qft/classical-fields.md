---
title: "Classical Fields"
key: "Classical Fields"
part: "qft"
order: 2
summary: "From a chain of masses to a field, the field Euler–Lagrange equations, the Klein–Gordon and Maxwell fields, Noether's theorem with currents and the energy–momentum tensor, and fields as oscillators."
plain: "A field is a quantity defined at every point of space and time, like temperature or the electric field. Its behaviour can be packed into one expression, the Lagrangian, from which the equations of motion follow. The same expression reveals which quantities are conserved: every symmetry gives a conservation law. And a free field turns out to be nothing but a huge collection of independent oscillators, which is exactly what makes it easy to quantise."
refs: ["M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Westview, 1995), ch. 2 (§2.1–2.2)", "M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge, 2014), ch. 3", "T. Lancaster and S. J. Blundell, *Quantum Field Theory for the Gifted Amateur* (Oxford, 2014), ch. 1–7"]
labs: ["chain_to_field_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=classical-fields"
---
## From a chain of masses to a field

**Start with something familiar.** A chain of masses $m$ joined by springs of stiffness $k$, spacing $a$, with $q_i(t)$ the displacement of mass $i$. Its Lagrangian (kinetic minus potential energy, [*Classical Mechanics Toolkit*](/mechanics/classical-mechanics-toolkit/)) is

$$
L = \sum_i\Big[\tfrac12m\dot q_i^2 - \tfrac12k\big(q_{i+1} - q_i\big)^2\Big] .
$$

**Shrink the spacing** $a\to0$, keeping the mass per length $\mu = m/a$ and the tension $Y = ka$ fixed. The label $i$ becomes a position $x = ia$, the displacements become a function $\phi(x,t)$, differences become derivatives, $\frac{q_{i+1} - q_i}{a}\to\frac{\partial\phi}{\partial x}$, and the sum becomes an integral $\sum_ia\to\int dx$:

$$
L = \int dx\,\Big[\tfrac12\mu\,\dot\phi^2 - \tfrac12Y\Big(\frac{\partial\phi}{\partial x}\Big)^2\Big] .
$$

This is a **field**: one coordinate at every point. Its equation of motion is the wave equation $\mu\ddot\phi = Y\phi''$, with waves travelling at speed $\sqrt{Y/\mu}$. The [*Chain to field*](/qft/classical-fields/#lab-chain_to_field_lab) lab shows the normal modes of the chain becoming those of a continuous string.

**In general**, the action of a field is

$$
S = \int d^4x\,\mathcal L(\phi,\partial_\mu\phi),
$$

with $\mathcal L$ the **Lagrangian density**. Requiring $\delta S = 0$ (the same integration by parts as for particles) gives the field **Euler–Lagrange equations**:

$$
\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\Big) - \frac{\partial\mathcal L}{\partial\phi} = 0 .
$$

**Three constraints** make field theory rigid: **locality** (only the field and a few derivatives at one point), **Lorentz invariance** ($\mathcal L$ is a scalar), and **dimensions**: in four dimensions $\mathcal L$ has mass dimension 4, so a scalar field has dimension 1, a fermion field $\frac32$, and the photon field $A_\mu$ dimension 1.

## The Klein–Gordon field

The simplest relativistic Lagrangian for a real scalar field:

$$
\mathcal L = \tfrac12\partial_\mu\phi\,\partial^\mu\phi - \tfrac12m^2\phi^2 .
$$

**Applying Euler–Lagrange:** $\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)} = \partial^\mu\phi$ and $\frac{\partial\mathcal L}{\partial\phi} = -m^2\phi$, so

$$
(\partial^2 + m^2)\,\phi = 0,\qquad \partial^2 = \partial_t^2 - \nabla^2 .
$$

This is the **Klein–Gordon equation**. Plane waves $e^{-ip\cdot x}$ solve it exactly when $p^2 = E^2 - \mathbf p^2 = m^2$: the relativistic energy–momentum relation.

**A complex scalar,**

$$
\mathcal L = \partial_\mu\phi^*\partial^\mu\phi - m^2|\phi|^2,
$$

is unchanged by a phase rotation $\phi\to e^{i\alpha}\phi$. It describes a particle and a **distinct antiparticle** of the same mass (charged pions, for example).

**Interactions** are added as polynomial potentials, such as $-\frac{\lambda}{4!}\phi^4$. In four dimensions $\phi^4$ has dimension 4, so $\lambda$ is a pure number: the simplest interacting field theory.

## The Maxwell field

Electromagnetism uses the four-potential $A_\mu = (\phi,-\mathbf A)$ and the field-strength tensor $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu$, whose six independent entries are the components of $\mathbf E$ and $\mathbf B$. The Lagrangian

$$
\mathcal L = -\tfrac14F_{\mu\nu}F^{\mu\nu} - J^\mu A_\mu
$$

gives, by Euler–Lagrange, $\partial_\mu F^{\mu\nu} = J^\nu$: Gauss's law and the Ampère–Maxwell law. The other two Maxwell equations are automatic identities from the definition of $F$. In components $-\frac14F^2 = \frac12(\mathbf E^2 - \mathbf B^2)$: electric energy minus magnetic energy, like kinetic minus potential.

**Gauge invariance.** $\mathcal L$ is unchanged by $A_\mu\to A_\mu + \partial_\mu\alpha$ for any function $\alpha$ (provided the current is conserved, $\partial_\mu J^\mu = 0$). So $A_\mu$ contains **redundant** components: of its four, only **two** describe physical states, the two polarisations of light. Handling this redundancy when quantising is the subject of [*Photons and Gauge Invariance*](/qft/photons-and-gauge-invariance/).

## Noether's theorem for fields

**The statement.** Suppose a small change $\phi\to\phi + \epsilon\,\Delta\phi$ leaves $\mathcal L$ unchanged, or changes it only by a total derivative $\epsilon\,\partial_\mu\mathcal J^\mu$. Then the **current**

$$
j^\mu = \frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\,\Delta\phi - \mathcal J^\mu
$$

is conserved, $\partial_\mu j^\mu = 0$, whenever the equations of motion hold, and the **charge** $Q = \int d^3x\,j^0$ never changes.

**Proof.** Compute the change of $\mathcal L$ directly: $\delta\mathcal L = \frac{\partial\mathcal L}{\partial\phi}\Delta\phi + \frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\mu\Delta\phi$. Using the equation of motion to replace $\frac{\partial\mathcal L}{\partial\phi}$ by $\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}$, this becomes $\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\Delta\phi\Big)$. It must also equal $\partial_\mu\mathcal J^\mu$; subtracting gives $\partial_\mu j^\mu = 0$. ✓

**Internal symmetry.** For the complex scalar, the phase rotation has $\Delta\phi = i\phi$, giving

$$
j^\mu = i\big(\phi^*\partial^\mu\phi - \phi\,\partial^\mu\phi^*\big)
$$

(up to a sign convention): the conserved number of particles minus antiparticles, which becomes **electric charge** once the field is coupled to $A_\mu$.

**Spacetime translations** give four conserved currents, the **energy–momentum tensor**:

$$
T^\mu{}_\nu = \frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\nu\phi - \delta^\mu{}_\nu\mathcal L,\qquad \partial_\mu T^{\mu\nu} = 0,
$$

with conserved energy $H = \int d^3x\,T^{00}$ and momentum $P^i = \int d^3x\,T^{0i}$. For Klein–Gordon, the energy density is $T^{00} = \frac12\dot\phi^2 + \frac12(\nabla\phi)^2 + \frac12m^2\phi^2$: all positive. Lorentz transformations give six more conserved currents (angular momentum and boosts).

## A free field is a crowd of oscillators

**The Hamiltonian.** The momentum conjugate to $\phi$ at each point is $\pi(x) = \partial\mathcal L/\partial\dot\phi(x)$, and

$$
H = \int d^3x\,\big[\pi\dot\phi - \mathcal L\big]\qquad\Rightarrow\qquad \text{Klein–Gordon: }\ H = \int d^3x\,\Big[\tfrac12\pi^2 + \tfrac12(\nabla\phi)^2 + \tfrac12m^2\phi^2\Big] .
$$

**Fourier transform.** Write $\phi(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}e^{i\mathbf p\cdot\mathbf x}\phi(\mathbf p)$. The gradient becomes $i\mathbf p$, and the Klein–Gordon equation becomes, for each momentum separately,

$$
\ddot\phi(\mathbf p) = -\omega_{\mathbf p}^2\,\phi(\mathbf p),\qquad \omega_{\mathbf p} = \sqrt{\mathbf p^2 + m^2} .
$$

That is the equation of a **harmonic oscillator** with frequency $\omega_{\mathbf p}$. So a free field is an infinite collection of **independent harmonic oscillators, one for each momentum**, exactly like the normal modes of the chain of masses.

We already know how to quantise a harmonic oscillator (ladder operators). Doing it for every mode at once is the next chapter, and the ladder of each oscillator's levels will turn out to be the number of particles with that momentum.

(The Hamiltonian picture singles out time, hiding Lorentz invariance; that's why the Lagrangian and path-integral forms are preferred for interacting theories.)

<div class="takeaways">
<h6>Key takeaways</h6>

1. A chain of masses with spacing → 0 becomes a field; fields have Lagrangian densities and Euler–Lagrange equations.
2. Klein–Gordon: $(\partial^2+m^2)\phi=0$, solved by waves with $p^2=m^2$; Maxwell: $\partial_\mu F^{\mu\nu}=J^\nu$ with gauge redundancy.
3. Noether: each continuous symmetry gives a conserved current $\partial_\mu j^\mu=0$ and charge; translations give $T^{\mu\nu}$.
4. A free field is a collection of independent harmonic oscillators, one per momentum, with $\omega_{\mathbf p}=\sqrt{\mathbf p^2+m^2}$.

</div>
