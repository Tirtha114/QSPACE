---
title: "Micromagnetism, Domains and Hysteresis"
key: "Micromagnetism, Domains and Hysteresis"
part: "magnetism"
order: 7
summary: "The micromagnetic energy, anisotropy, exchange length and domain walls, why magnets form domains, single-domain particles, Stoner–Wohlfarth switching and the astroid, Brown's paradox, superparamagnetism and imaging."
plain: "A large piece of iron is usually not magnetised overall, because it splits into regions magnetised in different directions, cancelling the outside field. The walls between regions cost energy but save more. Small enough particles stay single-domain and flip as a whole, but if they are too small, heat flips them randomly. Balancing these energies is how engineers design everything from transformer steel to hard-disk bits."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 7–8", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 12"]
labs: ["sw_lab", "domains_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=micromagnetism-domains-and-hysteresis"
---
## The micromagnetic energy

Treat the magnetisation as a smooth field of fixed length, $\mathbf M = M_s\mathbf m(\mathbf r)$ with $|\mathbf m| = 1$. Four energies compete:

$$
E = \int\Big[A(\nabla\mathbf m)^2 + K_1\sin^2\theta - \mu_0M_s\,\mathbf m\cdot\mathbf H - \frac12\mu_0M_s\,\mathbf m\cdot\mathbf H_d\Big]d^3r .
$$

- **Exchange** ($A\approx10^{-11}$ J/m, the "exchange stiffness") penalises the magnetisation turning from place to place.
- **Magnetocrystalline anisotropy** $K_1$ (from spin–orbit coupling and the crystal field) prefers certain **easy axes**; $\theta$ is the angle from the easy axis. Uniaxial $K_1$ ranges from $10^4$ J/m³ (permalloy) to $5\times10^6$ (NdFeB) and $1.7\times10^7$ (SmCo$_5$).
- **Zeeman**: alignment with the applied field $\mathbf H$.
- **Demagnetising**: the cost of the field the magnet creates itself; long-ranged and tricky.

Two length scales come out: the **exchange length** $l_{\rm ex} = \sqrt{A/\mu_0M_s^2}$ (2–5 nm) and the **wall-width parameter** $\delta_w = \sqrt{A/K_1}$.

## Domain walls and domains

**Domain walls.** Between two regions magnetised in opposite directions, the magnetisation turns gradually. Exchange wants the turn spread out (gentle gradients); anisotropy wants it short (few spins pointing off the easy axis). Balancing the two gives a **Bloch wall** with width and energy per area

$$
\delta = \pi\sqrt{\frac{A}{K_1}},\qquad \gamma_w = 4\sqrt{AK_1} :
$$

about 50 nm and 3 mJ/m² in iron, a few nm and 25 mJ/m² in NdFeB. (Dimensional check: $\sqrt{A/K}$ is a length, $\sqrt{AK}$ an energy per area.) In thin films, Néel walls, turning within the plane, replace Bloch walls.

**Why domains form.** A uniformly magnetised body pays a demagnetising energy $\sim\mu_0M_s^2V$, growing with volume. Breaking into domains that close the flux removes most of it, at the cost of wall area. For a large body, walls are cheaper. Below a critical radius

$$
R_{sd}\approx\frac{36\sqrt{AK_1}}{\mu_0M_s^2}
$$

a particle stays a **single domain**: about 10 nm for iron, 100 nm for barium ferrite.

**Magnetising.** An applied field grows domains pointing its way by **moving walls**. Defects pin walls, so they move in jerks (Barkhausen jumps), which is the origin of coercivity in many magnets.

## Stoner–Wohlfarth switching

**A single-domain particle** with uniaxial anisotropy, in a field at angle $\psi$ from the easy axis, has energy per volume

$$
\frac EV = K\sin^2\theta - \mu_0M_sH\cos(\theta - \psi) .
$$

The first term wants $\theta = 0$ or $\pi$; the second wants $\theta = \psi$.

**Switching.** Start magnetised along $+$easy and apply a growing field the other way. The energy minimum near $\theta = 0$ becomes shallower and finally disappears; the magnetisation then jumps to the other minimum. Along the easy axis ($\psi = 0$) this happens at the **anisotropy field**

$$
H_K = \frac{2K}{\mu_0M_s},
$$

giving a perfectly square loop with coercivity $H_c = H_K$. At other angles switching is easier; it's easiest at $45°$, at $H_K/2$.

**The astroid.** In the plane of field components along and across the easy axis (scaled by $H_K$), the switching boundary is the **Stoner–Wohlfarth astroid**

$$
h_\parallel^{2/3} + h_\perp^{2/3} = 1 .
$$

Inside it two minima coexist and the particle remembers its past (memory); outside only one survives. The [*Hysteresis loops*](/magnetism/micromagnetism-domains-and-hysteresis/#lab-sw_lab) lab traces loops at any angle and draws the astroid.

**Brown's paradox.** Real coercivities are only 10–30% of $H_K$: reversal starts ("nucleates") at defects, edges and grain boundaries, then spreads. Engineering coercivity, for example by diffusing dysprosium into NdFeB grain boundaries, means controlling nucleation and pinning.

## Superparamagnetism

**Small particles flip by themselves.** A single-domain particle must cross an energy barrier $KV$ to reverse. Heat can supply it. The average time between flips (Néel–Arrhenius) is

$$
\tau = \tau_0\,e^{KV/k_BT},\qquad \tau_0\approx10^{-9}\ \text{s} .
$$

Over a 100 s measurement, the magnetisation looks frozen only if $KV > 25k_BT$ (since $e^{25}\times10^{-9}\ \text{s}\approx70$ s). Below the **blocking temperature** the particle acts as a tiny permanent magnet; above it, as a giant paramagnet.

**Why it limits hard disks.** Storing data for ten years needs $KV/k_BT\gtrsim60$. Smaller grains (more bits) therefore need higher anisotropy $K$, which drives high-anisotropy FePt media and heat-assisted recording ([*Spintronics and Magnetic Recording*](/magnetism/spintronics-and-magnetic-recording/)). Superparamagnetic iron-oxide particles are used as MRI contrast agents, for magnetic hyperthermia and in ferrofluids.

## Thin films, exchange bias and imaging

- **Perpendicular anisotropy.** In ultrathin films, interfaces (Co/Pt, CoFeB/MgO) can create anisotropy strong enough to beat shape anisotropy and make the magnetisation point out of the plane: the basis of modern MRAM.
- **Exchange bias.** A ferromagnet touching an antiferromagnet, cooled in a field, shows a hysteresis loop shifted sideways along the field axis. It's used to pin the reference layer of read heads.
- **Imaging domains:** magneto-optical Kerr microscopy, magnetic force microscopy, Lorentz electron microscopy, X-ray photoemission microscopy with circular dichroism, and NV-centre magnetometry, the last two with nanometre resolution.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Micromagnetic energy: exchange A, anisotropy K, Zeeman, demagnetising.
2. Bloch wall width $\pi\sqrt{A/K}$, energy $4\sqrt{AK}$; exchange length $\sqrt{A/\mu_0M_s^2}$.
3. Single-domain below $R\approx36\sqrt{AK}/\mu_0M_s^2$; domains cut the demagnetising energy.
4. Stoner–Wohlfarth: $H_K=2K/\mu_0M_s$, astroid $h_\parallel^{2/3}+h_\perp^{2/3}=1$; real $H_c\ll H_K$ (Brown).
5. Superparamagnetism: $\tau=\tau_0e^{KV/k_BT}$; stability needs $KV\gtrsim25$–60 $k_BT$.

</div>
