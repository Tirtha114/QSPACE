---
title: "The Superconducting State"
key: "Superconductivity"
part: "supercond"
order: 1
summary: "The phenomena: zero resistance, the Meissner effect, critical fields and thermodynamics, the London equations and penetration depth, the macroscopic wavefunction and flux quantisation in units of h/2e, the gap, and type I versus type II."
plain: "Below a critical temperature some metals lose all electrical resistance: a current set running in a ring keeps going for years. They also push magnetic fields out of their interior, which is why a magnet can float above one. Both facts follow from a single idea: the electrons pair up and the pairs share one giant quantum wavefunction across the whole sample. Proof is that magnetic flux through a superconducting ring comes in packets fixed by Planck's constant and twice the electron charge."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 1", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 34", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 10", "M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 1"]
labs: ["bcs_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=superconductivity"
---
## Zero resistance and the Meissner effect

**Zero resistance.** In 1911 Kamerlingh Onnes found that mercury's resistance vanishes below 4.2 K. Currents started in superconducting rings show no measurable decay over years, which puts the resistivity below $10^{-25}$ Ω m.

**Transition temperatures** $T_c$: aluminium 1.2 K, tin 3.7 K, mercury 4.2 K, lead 7.2 K, niobium 9.2 K; alloys and compounds NbTi 9.5 K, Nb$_3$Sn 18 K, MgB$_2$ 39 K; cuprates above 130 K. Oddly, the best ordinary conductors (Cu, Ag, Au) and ferromagnets never superconduct.

**More than a perfect conductor.** Zero resistance alone would make a **perfect conductor**, which keeps whatever magnetic flux it held when it became perfect (changing the flux would induce a current that, with no resistance, would cancel the change). Meissner and Ochsenfeld (1933) found something stronger: a superconductor cooled in a field **pushes the field out**, $\mathbf B = 0$ inside, whatever its history. So superconductivity is a genuine **thermodynamic phase** with its own equilibrium state, not just very good conduction. It's why a magnet floats above a superconductor.

**Critical field.** A strong enough field destroys it. Roughly,

$$
H_c(T)\approx H_c(0)\Big[1 - \Big(\frac{T}{T_c}\Big)^2\Big],
$$

tens of millitesla for elemental superconductors.

## Thermodynamics, the gap and the isotope effect

**Condensation energy.** Pushing out a field $H$ costs magnetic energy $\frac12\mu_0H^2$ per volume. At the critical field this cost exactly equals the free energy gained by being superconducting:

$$
F_n(T) - F_s(T) = \frac{\mu_0H_c^2(T)}2 .
$$

This **condensation energy** is tiny, about $10^{-7}$ eV per electron, because only electrons near the Fermi level take part.

**Consequences.** Differentiating gives the entropy: $S_s < S_n$, the superconductor is more ordered. At $T_c$ in zero field the transition is second order, with a **jump in the heat capacity**.

**Evidence for a gap.** Below $T_c$ the electronic heat capacity falls like $e^{-\Delta/k_BT}$: the signature of an **energy gap** $\Delta$ (exciting anything costs at least $\Delta$). Microwaves and infrared light are absorbed only above photon energy $2\Delta$ (enough to break a pair), and tunnelling shows the gap directly ([*Andreev Reflection and Tunnelling*](/supercond/andreev-reflection-and-tunnelling/)).

**The isotope effect.** Replacing atoms by heavier isotopes of mass $M$ lowers $T_c$, as $T_c\propto M^{-1/2}$ (Maxwell; Reynolds and colleagues, 1950). Lattice vibrations, whose frequencies scale as $M^{-1/2}$, must be the "glue" ([*BCS Theory*](/supercond/bcs-theory/)).

## The London equations

F. and H. London (1935) added two equations to Maxwell's, for the superconducting electrons of density $n_s$, charge $e$ and mass $m$:

$$
\frac{\partial}{\partial t}(\Lambda\mathbf j_s) = \mathbf E,\qquad \nabla\times(\Lambda\mathbf j_s) = -\mathbf B,\qquad \Lambda = \frac{m}{n_se^2} .
$$

- The **first** says superfluid electrons accelerate freely in an electric field (Newton's law with no friction): zero resistance.
- The **second** encodes the Meissner effect.

**Deriving the penetration depth.** Take the curl of Ampère's law $\nabla\times\mathbf B = \mu_0\mathbf j_s$ and use the second London equation and $\nabla\cdot\mathbf B = 0$. The result:

$$
\nabla^2\mathbf B = \frac{\mathbf B}{\lambda_L^2},\qquad \lambda_L = \sqrt{\frac{m}{\mu_0n_se^2}} .
$$

In one dimension the solution is $B(x) = B_0e^{-x/\lambda_L}$: fields **die away exponentially** inside, over the **London penetration depth**, typically 30–100 nm in elements and longer in cuprates. In a "two-fluid" picture $n_s$ grows from zero at $T_c$; empirically $\lambda(T)\approx\lambda(0)[1 - (T/T_c)^4]^{-1/2}$.

**The coherence length.** Pippard showed the response isn't local: the superconductor averages over a **coherence length** $\xi_0$, which in clean BCS superconductors is $\xi_0 = \hbar v_F/\pi\Delta$: about 1 μm in aluminium, a few nm in Nb$_3$Sn, 1–2 nm in cuprates.

## One wavefunction for the whole sample

**London's insight.** The second equation follows if all the superconducting electrons share **one** wavefunction with a rigid phase:

$$
\psi = \sqrt{n_s}\,e^{i\theta(\mathbf r)} .
$$

For carriers of charge $q$ and mass $m^*$, the current carried by such a wavefunction in a vector potential $\mathbf A$ is ([*Charged Particles and Spin in Fields*](/mechanics/charged-particles-and-spin-in-fields/))

$$
\mathbf j_s = \frac{q\,n_s}{m^*}\big(\hbar\nabla\theta - q\mathbf A\big) .
$$

**Flux quantisation.** Go round a loop deep inside a superconducting ring, where $\mathbf j_s = 0$. Then $\hbar\nabla\theta = q\mathbf A$ along the loop, and integrating:

$$
\hbar\oint\nabla\theta\cdot d\mathbf l = q\oint\mathbf A\cdot d\mathbf l = q\Phi,
$$

where $\Phi$ is the flux through the ring (Stokes' theorem). But $\psi$ must be single-valued, so going once around can only change the phase by a whole number of $2\pi$: $\oint\nabla\theta\cdot d\mathbf l = 2\pi n$. Therefore

$$
\Phi = n\,\frac hq = n\,\Phi_0,\qquad \Phi_0 = \frac{h}{2e} = 2.068\times10^{-15}\ \text{Wb} .
$$

**The carriers are pairs.** Experiments in 1961 (Deaver and Fairbank; Doll and Näbauer) found the flux quantum is $h/2e$: $q = 2e$. The superconducting electrons move in **pairs**.

**Why currents persist.** A current in a ring corresponds to a phase winding a fixed number of times. It can only decay by a "phase slip" that changes the winding number, which in a bulk wire is exponentially rare.

## Type I and type II

Two lengths compete: the penetration depth $\lambda$ (how far fields reach in) and the coherence length $\xi$ (how sharply superconductivity can switch on).

- If $\lambda < \xi/\sqrt2$, a boundary between normal and superconducting regions **costs** energy, so the field is expelled completely until $H_c$: **type I** (Pb, Hg, Al, Sn).
- If $\lambda > \xi/\sqrt2$, a boundary **gains** energy, so the field enters as many thin quantised **vortices** between a lower field $H_{c1}$ and an upper field $H_{c2}$ that can reach tens of tesla: **type II** (Nb, all alloys and compounds, cuprates).

Ginzburg–Landau theory explains this (next chapter). The maximum current is limited by the field it creates at the surface (Silsbee's rule) in type I, and by how firmly vortices are held in place ("pinning") in type II. The lab [*The BCS gap*](/supercond/bcs-theory/#lab-bcs_lab) plots $\Delta(T)$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Zero resistance plus the Meissner effect: superconductivity is a thermodynamic phase.
2. Condensation energy $\mu_0H_c^2/2$; heat-capacity jump at $T_c$ and $e^{-\Delta/k_BT}$ below; isotope effect $T_c\propto M^{-1/2}$.
3. London: $\nabla^2\mathbf B=\mathbf B/\lambda_L^2$ with $\lambda_L=\sqrt{m/\mu_0n_se^2}$: fields decay over ~50 nm.
4. One macroscopic wavefunction ⇒ flux quantisation $\Phi_0=h/2e$: electrons pair.
5. $\kappa=\lambda/\xi$: type I below $1/\sqrt2$, type II with vortices above.

</div>
