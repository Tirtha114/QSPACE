---
title: "Transport and the Boltzmann Equation"
key: "Transport and the Boltzmann Equation"
part: "solid"
order: 7
summary: "The Boltzmann equation, the relaxation-time solution, conductivity as a Fermi-surface property, thermoelectric effects and the Mott formula, Matthiessen's rule, umklapp, and why resistance goes as T⁵ and then T."
plain: "Electrons in a metal are pushed by fields and knocked about by impurities and vibrating atoms. The Boltzmann equation keeps track of how many electrons are moving with each momentum, balancing pushing against scattering. From it come electrical and thermal conductivity, thermoelectric voltages, and the familiar rule that a metal's resistance rises with temperature, steeply at low temperature and linearly near room temperature."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 13, 16 and 26", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 6"]
labs: ["transport_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=transport-and-the-boltzmann-equation"
---
## The Boltzmann equation

**The bookkeeping.** Let $g(\mathbf r, \mathbf k, t)$ be the number of electrons (per phase-space volume) at position $\mathbf r$ with crystal momentum $\hbar\mathbf k$. Electrons drift through phase space by the semiclassical equations ([*Semiclassical Electron Dynamics*](/solid/semiclassical-electron-dynamics/)), and collisions knock them from one $\mathbf k$ to another. Following a group of electrons along its path:

$$
\frac{\partial g}{\partial t} + \dot{\mathbf r}\cdot\nabla_{\mathbf r}g + \dot{\mathbf k}\cdot\nabla_{\mathbf k}g = \Big(\frac{\partial g}{\partial t}\Big)_{\rm coll} .
$$

Left: how $g$ changes due to motion in space and in momentum. Right: the change due to collisions.

**Collisions with impurities.** If an electron at $\mathbf k$ scatters to $\mathbf k'$ at rate $W_{\mathbf k\mathbf k'}$ (with no energy change),

$$
\Big(\frac{\partial g}{\partial t}\Big)_{\rm coll} = -\int\frac{d^3k'}{(2\pi)^3}W_{\mathbf k\mathbf k'}\big[g(\mathbf k) - g(\mathbf k')\big] :
$$

electrons leave $\mathbf k$ (first term) and arrive from elsewhere (second term).

**The relaxation-time approximation** replaces this by $-(g - g^0)/\tau$: whatever the deviation from equilibrium $g^0$, collisions erase it at rate $1/\tau$.

**Not all collisions are equal.** A collision that deflects an electron by only a small angle barely reduces a current. The right rate for relaxing current is the **transport rate**

$$
\frac1{\tau_{\rm tr}} = \int\frac{d^3k'}{(2\pi)^3}W_{\mathbf k\mathbf k'}\big(1 - \cos\theta_{\mathbf k\mathbf k'}\big),
$$

which weighs each collision by $1 - \cos\theta$: zero for straight-ahead scattering, 2 for straight back.

## Conductivities

**Solving to first order.** For weak fields, $g = g^0 + \delta g$ with

$$
\delta g = \tau\Big(-\frac{\partial f^0}{\partial E}\Big)\mathbf v\cdot\Big[-e\mathbf E - \nabla\mu - \frac{E - \mu}{T}\nabla T\Big] .
$$

The factor $-\partial f^0/\partial E$ is a narrow peak at the Fermi level ([*Free Electrons in Metals*](/solid/free-electrons-in-metals/)): **only electrons within $k_BT$ of the Fermi surface carry current**.

**Electrical conductivity.** The current $\mathbf j = -e\int\mathbf v\,\delta g$ gives

$$
\sigma_{ij} = e^2\int\frac{2\,d^3k}{(2\pi)^3}\,\tau\,v_iv_j\Big(-\frac{\partial f^0}{\partial E}\Big)\ \xrightarrow{\text{cubic crystal}}\ \frac{e^2}3\,\tau(E_F)\,v_F^2\,g(E_F) .
$$

For a simple parabolic band this equals Drude's $ne^2\tau/m^*$. But the derivation shows conductivity really belongs to the **Fermi surface**, not to all $n$ electrons. Writing the **diffusion constant** $D = \frac13v_F^2\tau$ gives the **Einstein relation** $\sigma = e^2g(E_F)D$.

**Thermoelectric effects.** A temperature gradient also drives current, and an electric field also drives heat:

$$
\mathbf j = L^{11}\boldsymbol{\mathcal E} + L^{12}(-\nabla T),\qquad \mathbf j_q = L^{21}\boldsymbol{\mathcal E} + L^{22}(-\nabla T),
$$

with $\boldsymbol{\mathcal E} = \mathbf E + \nabla\mu/e$. **Onsager reciprocity** relates the cross terms: $L^{21} = TL^{12}$. The measurable quantities:
- **thermal conductivity** $\kappa = L^{22} - L^{21}(L^{11})^{-1}L^{12}$ (heat flow with no electric current);
- **thermopower** (Seebeck coefficient) $S = (L^{11})^{-1}L^{12}$: the voltage per degree across a heated sample;
- **Peltier coefficient** $\Pi = TS$ (the Kelvin relation): heat carried per unit current.

The Sommerfeld expansion gives the **Mott formula**

$$
S = -\frac{\pi^2}3\,\frac{k_B^2T}{e}\,\frac{d\ln\sigma(E)}{dE}\Big|_{E_F},
$$

of order $(k_B/e)\times(k_BT/E_F)$: a few μV/K in metals. Its sign depends on how conductivity changes with energy, which explains "wrong-sign" thermopowers.

## Where resistance comes from

A perfect lattice doesn't scatter Bloch electrons at all. Resistance comes from **imperfections**:

- **impurities and defects**: a temperature-independent **residual resistivity** $\rho_0$;
- **phonons** (lattice vibrations): more of them as temperature rises;
- **other electrons**: allowed only near the Fermi level by the exclusion principle, giving $\rho\propto T^2$;
- **magnetic impurities**: the **Kondo effect**, a logarithmic rise at low temperature that makes the resistance pass through a minimum.

**Matthiessen's rule.** Independent scattering rates add, so resistivities add: $\rho(T)\approx\rho_0 + \rho_{\rm ph}(T) + \cdots$. The **residual resistance ratio** $\rho(300\text{ K})/\rho(4\text{ K})$ measures purity; it exceeds $10^5$ in the best copper and potassium.

**Umklapp.** Crystal momentum is conserved only up to a reciprocal vector. A collision with $\mathbf k + \mathbf q = \mathbf k' + \mathbf K$ and $\mathbf K\neq0$ is an **umklapp** ("flip-over") process: the electron is thrown across the zone and the flow can be reversed. Umklapp is essential for electron–electron and phonon–phonon resistance: a gas with only momentum-conserving ("normal") collisions would keep flowing forever.

## Why resistance goes as T⁵, then T

For scattering by phonons the **Bloch–Grüneisen** formula interpolates between two limits:

$$
\rho_{\rm ph}(T)\propto\Big(\frac{T}{\Theta_D}\Big)^5\int_0^{\Theta_D/T}\frac{x^5\,dx}{(e^x - 1)(1 - e^{-x})},
$$

where $\Theta_D$ is the Debye temperature ([*Thermal Properties of Crystals*](/solid/thermal-properties-of-crystals/)).

- **Hot** ($T\gtrsim\Theta_D$): every vibration mode is excited and the number of phonons grows like $T$, so $\rho\propto T$. This is the familiar **linear** resistance of metals near room temperature.
- **Cold** ($T\ll\Theta_D$): the number of phonons goes like $T^3$, and each can only deflect an electron by a small angle $\theta\sim T/\Theta_D$, whose effect on the current is $(1 - \cos\theta)\sim T^2$. Together: $\rho\propto T^5$.

The slope of the linear regime is set by the **electron–phonon coupling** $\lambda$, the same quantity that controls conventional superconductivity ([*BCS Theory*](/supercond/bcs-theory/)). That's why the best conductors (Cu, Ag, Au) are poor superconductors. Metals whose resistivity stays linear in $T$ down to low temperature, with a scattering rate near the "Planckian" limit $1/\tau\approx k_BT/\hbar$, are called **strange metals**, a major unsolved puzzle.

**Beyond Boltzmann.** Waves travelling a closed loop in opposite directions interfere constructively, slightly raising the chance of returning: **weak localisation**, which lowers conductivity and is destroyed by a weak magnetic field. Strong disorder gives Anderson localisation ([*Defects, Disorder and Localization*](/solid/defects-disorder-and-localization/)). In ultraclean graphene and PdCoO$_2$, electron–electron collisions dominate and electrons flow like a **viscous fluid**.

<div class="takeaways">
<h6>Key takeaways</h6>

1. The Boltzmann equation balances drift in fields against collisions; only Fermi-surface electrons contribute.
2. $\sigma=\frac{e^2}3\tau v_F^2g(E_F)=e^2g(E_F)D$; the transport rate weighs collisions by $1-\cos\theta$.
3. Mott formula $S=-\frac{\pi^2}3\frac{k_B^2T}e\frac{d\ln\sigma}{dE}$; Kelvin relation $\Pi=TS$.
4. Matthiessen: $\rho=\rho_0+\rho_{\rm ph}(T)$; umklapp processes are needed to relax momentum.
5. Bloch–Grüneisen: $\rho\propto T^5$ for $T\ll\Theta_D$, $\rho\propto T$ above.

</div>
