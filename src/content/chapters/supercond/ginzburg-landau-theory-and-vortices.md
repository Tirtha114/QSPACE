---
title: "Ginzburg–Landau Theory and Vortices"
key: "Ginzburg–Landau Theory and Vortices"
part: "supercond"
order: 2
summary: "The Ginzburg–Landau free energy and equations, the coherence length and penetration depth, κ and the sign of the interface energy, Abrikosov vortices and their lattice, H_c1 and H_c2, pinning and critical currents, and fluctuations."
plain: "Ginzburg and Landau described a superconductor by a single complex number at each point, measuring how strongly it is superconducting and with what phase. Writing down the simplest energy allowed by symmetry explains almost all large-scale behaviour. In many superconductors it predicts that magnetic field enters as tiny whirlpools of current, each carrying exactly one flux quantum, which arrange into a regular lattice and must be pinned in place for the material to carry big currents."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 1", "M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 4–5", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 10"]
labs: ["vortex_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=ginzburg-landau-theory-and-vortices"
---
## The free energy

**The order parameter.** Ginzburg and Landau (1950) described the superconductor by a complex function $\psi(\mathbf r)$, with $|\psi|^2 = n_s$ the density of superconducting electrons and its phase the phase of the condensate.

**The simplest energy symmetry allows.** Near $T_c$, $\psi$ is small, so expand the free energy (as Landau did for magnets, [*Ferromagnetism*](/magnetism/ferromagnetism/)):

$$
F_s = F_n + \int\Big[\alpha|\psi|^2 + \frac\beta2|\psi|^4 + \frac{1}{2m^*}\big|(-i\hbar\nabla - e^*\mathbf A)\psi\big|^2 + \frac{(\nabla\times\mathbf A)^2}{2\mu_0}\Big]d^3r .
$$

- $\alpha = \alpha'(T - T_c)$ turns negative below $T_c$, favouring superconductivity; $\beta > 0$ keeps $|\psi|$ finite.
- The gradient term is the kinetic energy of the condensate, with the vector potential entering through $-i\hbar\nabla - e^*\mathbf A$ ("minimal coupling") so that the energy doesn't depend on the choice of gauge.
- The last term is the magnetic field energy.

Gor'kov (1959) derived this from BCS theory and showed $e^* = 2e$ and $m^* = 2m$: pairs again.

**Uniform state.** Minimising $\alpha|\psi|^2 + \frac\beta2|\psi|^4$ gives $|\psi_\infty|^2 = -\alpha/\beta$ and a condensation energy $\alpha^2/2\beta$, which equals $\mu_0H_c^2/2$.

## The equations and two lengths

Minimising the energy with respect to $\psi^*$ and $\mathbf A$ gives the **Ginzburg–Landau equations**:

$$
\alpha\psi + \beta|\psi|^2\psi + \frac{1}{2m^*}\big(-i\hbar\nabla - e^*\mathbf A\big)^2\psi = 0,\qquad \mathbf j = \frac{e^*\hbar}{2m^*i}\big(\psi^*\nabla\psi - \psi\nabla\psi^*\big) - \frac{e^{*2}}{m^*}|\psi|^2\mathbf A .
$$

The first is a nonlinear Schrödinger equation; the second is the supercurrent.

**Two lengths**, both growing without limit as $T\to T_c$:

$$
\xi(T) = \frac{\hbar}{\sqrt{2m^*|\alpha|}}\propto\Big(1 - \frac{T}{T_c}\Big)^{-1/2},\qquad \lambda(T) = \sqrt{\frac{m^*}{\mu_0e^{*2}|\psi_\infty|^2}}\propto\Big(1 - \frac{T}{T_c}\Big)^{-1/2} .
$$

- The **coherence length** $\xi$: how far it takes $|\psi|$ to recover from a disturbance (balance the gradient term against $\alpha|\psi|^2$).
- The **penetration depth** $\lambda$: how far magnetic fields reach in (London's result with $n_s = |\psi_\infty|^2$).

Their ratio, the **Ginzburg–Landau parameter**, stays constant near $T_c$:

$$
\kappa = \frac{\lambda}{\xi} .
$$

The energy of a boundary between normal and superconducting regions is **positive** for $\kappa < 1/\sqrt2$ (type I) and **negative** for $\kappa > 1/\sqrt2$ (type II). In type II it pays to make as much boundary as possible, so the field enters as many thin tubes.

## Vortices

**Abrikosov vortices (1957).** In a type II superconductor the field enters as **vortices**: lines around which the phase of $\psi$ winds by $2\pi$, each carrying exactly **one flux quantum** $\Phi_0$. In the core, of radius about $\xi$, superconductivity is destroyed ($|\psi|\to0$); around it, circulating supercurrents confine the field to a tube of radius about $\lambda$. For $\kappa\gg1$, solving London's equation outside the core gives

$$
B(r) = \frac{\Phi_0}{2\pi\lambda^2}\,K_0\Big(\frac r\lambda\Big),
$$

where $K_0$ is a modified Bessel function (growing logarithmically towards the core, decaying exponentially beyond $\lambda$). The energy per length of vortex is $\varepsilon_1\approx\frac{\Phi_0^2}{4\pi\mu_0\lambda^2}\ln\kappa$.

**Critical fields.** Vortices start to enter when the energy of one vortex is paid for by the field; superconductivity dies when the vortex cores overlap (about one flux quantum per area $2\pi\xi^2$):

$$
\mu_0H_{c1} = \frac{\Phi_0}{4\pi\lambda^2}\ln\kappa,\qquad \mu_0H_{c2} = \frac{\Phi_0}{2\pi\xi^2},\qquad H_{c1}H_{c2}\approx H_c^2\ln\kappa .
$$

$\mu_0H_{c2}$ reaches 15 T in NbTi, 30 T in Nb$_3$Sn and over 100 T in cuprates. Vortices repel each other and settle into a triangular **vortex lattice**, imaged by decoration with iron particles, neutron diffraction, scanning tunnelling microscopy and scanning SQUIDs. Near a surface, superconductivity survives up to $H_{c3}\approx1.7H_{c2}$.

## Pinning and critical currents

**The problem.** A current pushes on vortices with a Lorentz force $\mathbf j\times\Phi_0\hat z$ per unit length. If they move, they dissipate energy (a "flux-flow" resistivity $\approx\rho_nB/\mu_0H_{c2}$, Bardeen and Stephen). So a type II superconductor carries current **without loss only if its vortices are pinned** in place by defects, precipitates or grain boundaries.

The **critical current density** $J_c$ is set by the pinning force, and engineering it (artificial pinning centres in REBCO tapes, α-Ti precipitates in NbTi wire) is the heart of superconducting-wire technology. Vortices can still hop thermally between pins ("flux creep"); in high-$T_c$ materials, with high temperatures and tiny $\xi$, the vortex lattice can even **melt** into a vortex liquid.

## Fluctuations and limits

Ginzburg–Landau theory is a mean-field theory. Above $T_c$, thermal fluctuations of $\psi$ add a little extra conductivity (Aslamazov–Larkin) and diamagnetism. In conventional superconductors these are negligible (mean field is essentially exact), but in cuprates the critical region is observable. In thin films the transition is of the Berezinskii–Kosterlitz–Thouless type, driven by unbinding vortex–antivortex pairs ([*Antiferromagnetism and Frustration*](/magnetism/antiferromagnetism-and-frustration/)).

**Little–Parks effect.** In a ring about the size of $\xi$, $T_c$ itself oscillates as the flux through the ring changes, with period $h/2e$: another confirmation that the carriers are pairs.

<div class="takeaways">
<h6>Key takeaways</h6>

1. GL free energy $\alpha|\psi|^2+\frac\beta2|\psi|^4+\frac1{2m^*}|(-i\hbar\nabla-e^*\mathbf A)\psi|^2$; Gor'kov: $e^*=2e$.
2. $\xi(T)$ and $\lambda(T)$ both diverge as $(1-T/T_c)^{-1/2}$; $\kappa=\lambda/\xi$ decides the type.
3. Abrikosov vortices carry $\Phi_0$; $\mu_0H_{c1}=\frac{\Phi_0}{4\pi\lambda^2}\ln\kappa$, $\mu_0H_{c2}=\frac{\Phi_0}{2\pi\xi^2}$.
4. Lossless current in type II needs pinned vortices; flux flow and creep cause dissipation.
5. Mean field is nearly exact for conventional superconductors; fluctuations matter in cuprates and films.

</div>
