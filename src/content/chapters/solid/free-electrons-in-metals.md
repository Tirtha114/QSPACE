---
title: "Free Electrons in Metals"
key: "Free Electrons in Metals"
part: "solid"
order: 1
summary: "The Drude model and what it gets right (Ohm's law, why metals shine, the Hall effect), the Sommerfeld gas with Fermi–Dirac statistics, heat capacity, Wiedemann–Franz, and the failures that force us to include the lattice."
plain: "A metal conducts because some of its electrons are not tied to any atom. Treating them as a gas of tiny balls that bounce off the ions explains Ohm's law and why metals shine. But it gets heat capacity badly wrong, until one remembers that electrons obey the exclusion principle: almost all of them are frozen deep in a sea of filled states, and only those near the top can do anything. That single idea, due to Sommerfeld, fixes most of the puzzles. The rest need the crystal lattice."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 1–3", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 6"]
labs: ["free_electron_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=free-electrons-in-metals"
---
## The Drude model

In 1900, three years after the electron was discovered, Paul Drude treated the loose electrons of a metal as a **gas**, like the molecules of air. His assumptions:

1. Between collisions an electron moves freely, feeling no force from the ions or other electrons (the **free** and **independent** electron approximations).
2. Collisions are instantaneous and send the electron off in a random direction. The chance of a collision in a short time $dt$ is $dt/\tau$, where $\tau$ is the **relaxation time** (the average time between collisions).
3. Collisions keep the electrons at the temperature of the metal.

**How many electrons?** Each atom gives $Z$ of them (its valence). With mass density $\rho_m$ and atomic mass $A$ (grams per mole), the electron density is

$$
n = \frac{Z\rho_mN_A}{A},
$$

where $N_A$ is Avogadro's number. Typical metals have $10^{22}$–$10^{23}$ electrons per cm³. A handy way to quote it: the radius $r_s$ of a sphere holding one electron, $\frac43\pi r_s^3 = 1/n$. For metals $r_s$ is 2–6 Bohr radii ($a_0 = 0.529$ Å).

**Ohm's law.** The average momentum $\mathbf p$ of an electron changes because of the force $\mathbf F$ and is reset by collisions at rate $1/\tau$:

$$
\frac{d\mathbf p}{dt} = -\frac{\mathbf p}\tau + \mathbf F .
$$

In a steady electric field ($\mathbf F = -e\mathbf E$, $d\mathbf p/dt = 0$) the electrons drift with $\mathbf p = -e\tau\mathbf E$. The current density $\mathbf j = -ne\mathbf p/m$ is then proportional to the field, $\mathbf j = \sigma\mathbf E$, with conductivity

$$
\sigma_0 = \frac{ne^2\tau}m .
$$

Measured room-temperature resistivities of a few μΩ·cm imply $\tau\sim10^{-14}$ s.

## What Drude gets right

**Why metals shine.** In an oscillating field $\mathbf E(t)\propto e^{-i\omega t}$ the same equation gives

$$
\sigma(\omega) = \frac{\sigma_0}{1 - i\omega\tau},\qquad \epsilon(\omega) = 1 - \frac{\omega_p^2}{\omega^2}\ \ (\text{for }\omega\tau\gg1),\qquad \omega_p^2 = \frac{ne^2}{\epsilon_0m} .
$$

$\epsilon(\omega)$ is the dielectric function and $\omega_p$ the **plasma frequency**. Below $\omega_p$, $\epsilon < 0$: light can't propagate and is **reflected**, which is why metals shine. Above it the metal turns **transparent**. Alkali metals indeed become transparent in the ultraviolet, near the predicted $\hbar\omega_p\approx5$–6 eV. The electron gas can also oscillate collectively at $\omega_p$: these quanta are **plasmons**, seen when fast electrons lose energy in metal foils.

**The Hall effect: counting carriers.** Pass a current $j_x$ along a strip in a magnetic field $B$ along $z$. The magnetic force pushes electrons sideways until a transverse field $E_y$ builds up to balance it. Setting the sideways force to zero gives $E_y = R_Hj_xB$ with the **Hall coefficient**

$$
R_H = -\frac1{ne} .
$$

It is independent of $\tau$: a direct count of carriers, including their **sign**. For alkali metals it matches one electron per atom.

**Wiedemann–Franz law.** Electrons carry heat as well as charge. Kinetic theory gives a thermal conductivity $\kappa = \frac13v^2\tau c_v$ ($c_v$ is the electronic heat capacity per volume). Since $\tau$ cancels in the ratio $\kappa/\sigma$, the **Lorenz number** $\kappa/\sigma T$ comes out the same for all metals, as observed. Drude even got roughly the right value, but only by luck: his heat capacity was about 100 times too big and his $v^2$ about 100 times too small.

## Sommerfeld: electrons obey the exclusion principle

**The key fact Drude missed.** Electrons are fermions: no two can occupy the same state ([*Identical Particles*](/mechanics/identical-particles/)).

**Filling the states.** Put $N$ electrons in a box of volume $V$. The allowed plane waves $e^{i\mathbf k\cdot\mathbf r}$ have wavevectors on a grid in $\mathbf k$-space, $V/(2\pi)^3$ of them per unit $k$-volume, each holding two electrons (spin up and down). At zero temperature the electrons fill the lowest energies $E = \hbar^2k^2/2m$, which means a sphere in $k$-space: the **Fermi sphere**. Counting, $2\times\frac{V}{(2\pi)^3}\times\frac43\pi k_F^3 = N$, gives

$$
k_F = (3\pi^2n)^{1/3},\qquad E_F = \frac{\hbar^2k_F^2}{2m},\qquad v_F = \frac{\hbar k_F}m,\qquad T_F = \frac{E_F}{k_B} .
$$

($k_B$ is Boltzmann's constant.) Handy formulas: $E_F = 50.1\ \text{eV}/(r_s/a_0)^2$ and $k_F = 3.63\ \text{Å}^{-1}/(r_s/a_0)$.

**Copper:** $E_F\approx7.0$ eV, a **Fermi temperature** $T_F\approx80\,000$ K, and a **Fermi velocity** $v_F\approx1.6\times10^6$ m/s, about 1% of the speed of light. Even at absolute zero the electrons zip around at enormous speeds, just because the exclusion principle forces them into high-energy states.

**Pauli pressure.** The average energy is $\frac35E_F$ per electron. Squeezing the metal raises it, which gives a pressure and a bulk modulus (stiffness)

$$
P = \tfrac25nE_F,\qquad B = -V\frac{\partial P}{\partial V} = \tfrac23nE_F,
$$

within a factor of order one of measured values for alkali metals: much of a simple metal's stiffness is the exclusion principle at work.

**At finite temperature** the occupation of a state of energy $E$ is the **Fermi–Dirac** function

$$
f(E) = \frac{1}{e^{(E-\mu)/k_BT} + 1},
$$

($\mu$ is the chemical potential, very close to $E_F$). It is a sharp step smoothed out only within a few $k_BT$ of $\mu$, and $k_BT$ is just 0.025 eV at room temperature. The number of states per unit energy and volume is the **density of states**, $g(E)\propto\sqrt E$, and at the Fermi level $g(E_F) = \frac{3n}{2E_F}$.

## Heat capacity and the Sommerfeld expansion

**The puzzle.** A classical gas of $n$ electrons per volume would add $\frac32nk_B$ to a metal's heat capacity. Experiment sees about 1% of that.

**The answer.** Only electrons within about $k_BT$ of the Fermi level can absorb heat: deeper ones would need to jump into states that are already full. That is a fraction $\sim k_BT/E_F\approx1\%$ of them.

**Making it precise.** For any smooth function $H(E)$, the **Sommerfeld expansion** says

$$
\int H(E)f(E)\,dE = \int_0^\mu H(E)\,dE + \frac{\pi^2}{6}(k_BT)^2H'(\mu) + O(T^4) .
$$

(The Fermi function differs from a step only in a narrow window; this formula is the first correction.) Applying it to the energy of the gas gives

$$
c_v = \frac{\pi^2}3k_B^2T\,g(E_F) = \frac{\pi^2}2\Big(\frac{k_BT}{E_F}\Big)nk_B\equiv\gamma T .
$$

The heat capacity is **linear in $T$** and about a hundred times smaller than the classical value. At low temperature a metal's heat capacity is $C = \gamma T + AT^3$ (electrons plus lattice vibrations, [*Thermal Properties of Crystals*](/solid/thermal-properties-of-crystals/)). Plotting $C/T$ against $T^2$ gives a straight line whose intercept $\gamma$ measures $g(E_F)$. In "heavy-fermion" compounds $\gamma$ is up to a thousand times the free-electron value ([*Strongly Correlated Systems*](/materials/strongly-correlated-systems/)).

**Wiedemann–Franz fixed.** Using this $c_v$ and $v = v_F$ in $\kappa = \frac13v^2\tau c_v$:

$$
\frac{\kappa}{\sigma T} = \frac{\pi^2}3\Big(\frac{k_B}e\Big)^2 = 2.44\times10^{-8}\ \text{W}\,\Omega\,\text{K}^{-2},
$$

in excellent agreement with metals at room temperature and near absolute zero.

**A hint of what's coming.** The mean free path $\ell = v_F\tau$ is about 40 nm in copper at room temperature: hundreds of atomic spacings. Electrons do **not** bump into every ion. A perfect crystal, it will turn out, doesn't scatter them at all.

## Where the free-electron model fails

1. **Wrong-sign Hall coefficients.** Be, Al, Zn, Cd and others have **positive** $R_H$, as if carriers were positively charged.
2. **Magnetoresistance.** The model predicts none; real metals' resistance grows in a magnetic field, sometimes without limit.
3. **Thermopower** has the wrong sign or size in many metals.
4. **Temperature dependence.** Resistivity grows like $T$ near room temperature and like $T^5$ at low temperature. Why?
5. **Direction dependence.** Non-cubic metals conduct differently along different axes.
6. **Insulators.** Why doesn't diamond conduct at all, when lead does?
7. **Colour.** Copper and gold are coloured because of absorption the free gas lacks.

**All are fixed** by keeping independent electrons but adding the **periodic potential of the ions**: Bloch waves, energy bands, holes and Fermi surfaces, the subject of the next chapters ([*Bloch's Theorem and Energy Bands*](/solid/bloch-s-theorem-and-energy-bands/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Drude: $\sigma=ne^2\tau/m$ with $\tau\sim10^{-14}$ s; plasma frequency $\omega_p^2=ne^2/\epsilon_0m$; Hall coefficient $-1/ne$.
2. Sommerfeld: $k_F=(3\pi^2n)^{1/3}$, $E_F$ several eV, $T_F\sim10^4$–$10^5$ K, $v_F\approx1\%$ of light speed.
3. Only electrons within $k_BT$ of $E_F$ respond: $c_v=\frac{\pi^2}3k_B^2T\,g(E_F)$, linear in $T$.
4. Wiedemann–Franz: $\kappa/\sigma T=\frac{\pi^2}3(k_B/e)^2=2.44\times10^{-8}$ W Ω K⁻².
5. Positive Hall coefficients, magnetoresistance and insulators need the periodic lattice.

</div>
