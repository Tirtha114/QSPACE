---
title: "Semiclassical Electron Dynamics"
key: "Semiclassical Electron Dynamics"
part: "solid"
order: 6
summary: "Bloch electrons in fields: the semiclassical equations, effective mass, why full bands carry no current, holes, Bloch oscillations, orbits in a magnetic field and cyclotron mass, and the Hall effect in real metals."
plain: "Inside a crystal an electron behaves like a particle with a strange personality: its mass depends on direction, it can have negative mass, and a completely full band carries no current at all. The missing electrons in an almost-full band act like positive particles called holes, which explains why some metals have a Hall effect of the 'wrong' sign. In a magnetic field electrons circle along contours of the band structure, which is how the shape of the Fermi surface can be measured."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 12", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 8–9"]
labs: ["band_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=semiclassical-electron-dynamics"
---
## The semiclassical model

Think of an electron in band $n$ as a small wave packet centred at position $\mathbf r$ and crystal momentum $\hbar\mathbf k$. Between collisions it moves by

$$
\dot{\mathbf r} = \mathbf v_n(\mathbf k) = \frac1\hbar\nabla_{\mathbf k}E_n(\mathbf k),\qquad \hbar\dot{\mathbf k} = -e\big[\mathbf E + \mathbf v_n(\mathbf k)\times\mathbf B\big] .
$$

(Dots mean time derivatives.) The external fields act classically through the Lorentz force; the crystal's periodic potential acts exactly, hidden inside the band energy $E_n(\mathbf k)$. The second equation looks like Newton's law for $\hbar\mathbf k$, but the velocity is **not** $\hbar\mathbf k/m$.

**When is it valid?** The band index must stay fixed: fields must vary slowly over atomic distances and be weak enough not to kick electrons across gaps,

$$
eEa\ll\frac{E_g^2}{E_F},\qquad \hbar\omega_c\ll\frac{E_g^2}{E_F},
$$

($E_g$ is the gap to the nearest other band, $\omega_c$ the cyclotron frequency below). Otherwise **Zener tunnelling** or **magnetic breakdown** carries electrons across small gaps.

*A modern refinement:* in bands with **Berry curvature** $\boldsymbol\Omega_n$ ([*Berry Phase and Band Topology*](/materials/berry-phase-and-band-topology/)), the velocity gains an extra "anomalous" term $-\dot{\mathbf k}\times\boldsymbol\Omega_n$, which causes the anomalous Hall effect.

## Effective mass

Differentiate the velocity in time:

$$
\dot{\mathbf v} = \mathbf M^{-1}(\mathbf k)\,\hbar\dot{\mathbf k},\qquad \big[\mathbf M^{-1}\big]_{ij} = \frac1{\hbar^2}\frac{\partial^2E_n}{\partial k_i\partial k_j} .
$$

The force $\hbar\dot{\mathbf k}$ produces an acceleration through the **effective-mass tensor** $\mathbf M$, set by the band's **curvature**. It can depend on direction, and near the top of a band (where the curvature is negative) the mass is **negative**: push the electron forward and it accelerates backward.

Near a band minimum, $E\approx E_c + \sum_i\hbar^2k_i^2/2m_i^*$, and the electron behaves like a free particle with mass $m_i^*$ along each principal axis. **Silicon's** conduction band has six cigar-shaped valleys with $m_l^*\approx0.92m$ along the cigar and $m_t^*\approx0.19m$ across. **Gallium arsenide** has one light valley, $m^*\approx0.067m$, which is why it makes fast transistors. Effective masses are measured by cyclotron resonance.

## Full bands and holes

**A full band carries no current.** The current from all states in a band is

$$
\mathbf j = -e\int_{\rm BZ}\mathbf v(\mathbf k)\,\frac{2\,d^3k}{(2\pi)^3} = -\frac{e}{\hbar}\int_{\rm BZ}\nabla_{\mathbf k}E\,\frac{2\,d^3k}{(2\pi)^3} = 0,
$$

because the integral of the gradient of a periodic function over one full period is zero. A full band can't absorb energy from a field either. That's why insulators are inert: every band is either full or empty.

**Holes.** For an almost-full band, split the zero total into occupied and empty parts:

$$
\mathbf j = -e\int_{\rm occupied}\mathbf v\,\frac{2\,d^3k}{(2\pi)^3} = +e\int_{\rm unoccupied}\mathbf v\,\frac{2\,d^3k}{(2\pi)^3} .
$$

The current of all the electrons equals the current of the **empty** states, carried with charge $+e$. So we can describe the band by its few **holes**: positive charge and, near the top of the band where the electron mass is negative, **positive** effective mass $m_h^* = -m_e^*$.

Holes are not a bookkeeping fiction: they give positive Hall coefficients (fixing one of Drude's puzzles) and are the carriers in p-type semiconductors ([*Semiconductors*](/solid/semiconductors/)).

## Bloch oscillations

In a steady electric field with no scattering, the crystal momentum grows steadily: $\mathbf k(t) = \mathbf k(0) - e\mathbf Et/\hbar$. It sweeps right across the Brillouin zone and, because bands repeat, starts again. The velocity, being periodic in $\mathbf k$, goes up and down. So the electron does **not** accelerate forever; it **oscillates in space** at the **Bloch frequency**

$$
\omega_B = \frac{eEa}{\hbar},
$$

with amplitude $W/eE$ ($W$ is the bandwidth). In ordinary metals collisions ($\tau\sim10^{-14}$ s) interrupt this long before one period, which is the only reason a steady current flows at all. Bloch oscillations were finally seen in semiconductor superlattices (large spacing $a$) and beautifully with ultracold atoms in optical lattices.

## Orbits in a magnetic field

With only a magnetic field, $\hbar\dot{\mathbf k} = -e\mathbf v\times\mathbf B$ is perpendicular to both $\mathbf v$ (so energy is conserved) and $\mathbf B$ (so $k_\parallel$, the component along $\mathbf B$, is conserved). The electron therefore moves around a **contour**: the intersection of a constant-energy surface with a plane perpendicular to $\mathbf B$. In real space its path, viewed along $\mathbf B$, is the same contour rotated by 90° and scaled by $\hbar/eB$.

**Cyclotron mass.** A closed orbit enclosing an area $A(E, k_\parallel)$ of $k$-space takes a time that defines the cyclotron frequency and **cyclotron mass**:

$$
\omega_c = \frac{eB}{m^*},\qquad m^* = \frac{\hbar^2}{2\pi}\frac{\partial A}{\partial E} .
$$

For free electrons $A = \pi k^2 = 2\pi mE/\hbar^2$, so $m^* = m$. ✓

Orbits enclosing filled states circulate one way (**electron orbits**); those enclosing empty states go the other way (**hole orbits**). Some Fermi surfaces connect across zone boundaries, and orbits on them never close: **open orbits**.

## The Hall effect in real metals

**At high field** ($\omega_c\tau\gg1$: many orbits between collisions), if all orbits are closed, the Hall coefficient depends only on how much $k$-space is enclosed by electron-like and hole-like Fermi surfaces:

$$
R_H = -\frac{1}{(n_e - n_h)\,e} .
$$

So a metal whose Fermi surface is mostly hole-like (Al, Be, Zn) has a **positive** Hall constant, solving Drude's puzzle. All details of band shape and scattering drop out.

**Magnetoresistance.** In a "compensated" metal with $n_e = n_h$, the resistance grows like $B^2$ without limit. Open orbits make the resistance grow without limit only for certain field directions, producing striking angular patterns that map the Fermi surface's connectivity (classic experiments on copper).

**At low field** with a single parabolic band, Drude's results survive with $m\to m^*$, which is why the free-electron model works so well for alkali metals and doped semiconductors. The [*Quantum Hall plateaus*](/materials/quantum-hall-effects/#lab-qhall_lab) lab shows what happens when the cyclotron orbits themselves become quantised.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\dot{\mathbf r}=\nabla_{\mathbf k}E/\hbar$ and $\hbar\dot{\mathbf k}=-e(\mathbf E+\mathbf v\times\mathbf B)$; the band index is conserved.
2. Effective mass from band curvature, $M^{-1}_{ij}=\hbar^{-2}\partial^2E/\partial k_i\partial k_j$; negative near band tops.
3. Full bands carry no current; almost-full bands act as positive holes.
4. A uniform field without scattering gives Bloch oscillations at $eEa/\hbar$.
5. Cyclotron mass $\frac{\hbar^2}{2\pi}\partial A/\partial E$; high-field $R_H=-1/(n_e-n_h)e$ explains positive Hall constants.

</div>
