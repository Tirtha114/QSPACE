---
title: "Ferromagnetism"
key: "Ferromagnetism"
part: "magnetism"
order: 4
summary: "Weiss mean-field theory and the Curie–Weiss law, critical exponents and exact Ising results, Landau theory, itinerant ferromagnetism with the Stoner criterion, non-integer moments and the Slater–Pauling curve."
plain: "In a ferromagnet each spin feels its neighbours as an extra internal field, so once some spins line up they encourage the rest to follow. Below a critical temperature this feedback produces spontaneous magnetisation; above it, heat wins. The simple version of this idea gets the main facts right and the details near the transition wrong. In metals like iron, the magnetic electrons also move through the crystal, and magnetism comes from splitting a band of states rather than aligning fixed atoms."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 5", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 33", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 12"]
labs: ["meanfield_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=ferromagnetism"
---
## Weiss mean-field theory

**Weiss's idea (1907).** Each moment feels, besides the applied field $H$, an internal **molecular field** proportional to the magnetisation of the material around it: $H_m = n_WM$. Each moment behaves as a paramagnet in the total field $H + n_WM$, so the magnetisation must satisfy the **self-consistency** condition

$$
M = M_s\,B_J\Big(\frac{\mu_0g_J\mu_BJ\,(H + n_WM)}{k_BT}\Big),
$$

with $B_J$ the Brillouin function ([*Diamagnetism and Paramagnetism*](/magnetism/diamagnetism-and-paramagnetism/)). $M$ appears on both sides: the magnetisation must produce exactly the field that sustains it.

**Spontaneous magnetisation.** With $H = 0$, plot both sides against $M$. The right side is S-shaped; the left is a straight line. At high temperature they cross only at $M = 0$. Below the **Curie temperature**

$$
T_C = \mu_0n_WC = \frac{\mu_0n_Wn\,g_J^2\mu_B^2J(J+1)}{3k_B},
$$

a second crossing appears at $M\neq0$: the material magnetises **by itself**. ($C$ is the Curie constant.) The [*Mean-field magnet*](/magnetism/ferromagnetism/#lab-meanfield_lab) lab solves this graphically.

**Above $T_C$** the response to a small field is enhanced by the feedback, giving the **Curie–Weiss law**

$$
\chi = \frac{C}{T - T_C} .
$$

**Connecting to exchange.** For the Heisenberg model with $z$ neighbours, the same approximation gives $k_BT_C = zJ\,S(S+1)/3$. Measured Curie temperatures: Fe 1043 K, Co 1388 K, Ni 627 K, Gd 292 K, CrO$_2$ 390 K, Nd$_2$Fe$_{14}$B 588 K. The molecular fields this implies, $\mu_0H_m\sim1000$ T, are a thousand times the real dipolar fields: their origin is exchange.

## Near the transition: critical behaviour

Close to $T_C$, quantities follow **power laws**:

$$
M\propto(T_C - T)^\beta,\qquad \chi\propto|T - T_C|^{-\gamma},\qquad M\propto H^{1/\delta}\ \ (\text{at }T = T_C) .
$$

Mean-field theory predicts $\beta = \frac12$, $\gamma = 1$, $\delta = 3$. Reality differs:
- 3D Heisenberg magnets: $\beta\approx0.365$, $\gamma\approx1.39$;
- 3D Ising: $\beta\approx0.326$;
- 2D Ising, solved exactly by Onsager (1944): $\beta = \frac18$, $\gamma = \frac74$, with $k_BT_C = 2J/\ln(1 + \sqrt2)\approx2.27J$ for the square lattice, versus the mean-field $4J$.

**Why mean-field fails:** it ignores fluctuations, which dominate near the transition in fewer than four dimensions. And the exponents depend only on dimension and the symmetry of the order parameter, not on microscopic details (**universality**), explained by the renormalisation group ([*Phase Transitions and Critical Phenomena*](/materials/phase-transitions-and-critical-phenomena/); the [*Block-spin coarse-graining*](/qft/the-renormalization-group/#lab-block_spin_lab) lab).

## Landau theory

Near $T_C$ the magnetisation is small, so expand the free energy in powers of it (only even powers, since flipping all spins changes nothing without a field):

$$
F(M) = F_0 + a(T - T_C)M^2 + bM^4 - \mu_0HM .
$$

Above $T_C$ the minimum is at $M = 0$; below, the $M^2$ coefficient turns negative and the minimum moves to $M = \pm\sqrt{a(T_C - T)/2b}$: $\beta = \frac12$ again. The theory reproduces all mean-field exponents and predicts a **jump** in the heat capacity at $T_C$.

**Arrott plots** (graph $M^2$ against $H/M$) turn this equation of state into straight lines, and the line through the origin locates $T_C$ precisely. Adding a gradient term $A(\nabla M)^2$ gives a correlation length $\xi\propto|T - T_C|^{-1/2}$ and Ginzburg's criterion for when fluctuations make the theory fail.

## Itinerant ferromagnetism: the Stoner criterion

**In Fe, Co and Ni the magnetic 3d electrons move through the crystal** in bands, so the picture of fixed atomic moments needs revising.

**Stoner's argument.** Split the band into spin-up and spin-down. Move $\delta n$ electrons from the down band to the up band:
- **kinetic cost**: they must go into higher states, costing energy $\propto(\delta n)^2/g(E_F)$ (fewer states near the Fermi level means a bigger cost);
- **exchange gain**: same-spin electrons avoid each other, saving energy $\propto-I(\delta n)^2$, where $I$ (~1 eV) is the **Stoner parameter**.

Both are quadratic, so the non-magnetic state becomes unstable when the gain wins:

$$
I\,g(E_F) > 1\qquad(\text{the Stoner criterion}),
$$

with $g(E_F)$ per atom per spin. Transition metals with large d densities of states at the Fermi level satisfy it. Palladium almost does, so its Pauli susceptibility is enhanced tenfold, $\chi = \chi_P/(1 - Ig(E_F))$. The exchange splitting of the bands (about 2 eV in iron) is seen directly in spin-resolved photoemission.

**Consequences.**
- Moments need not be whole numbers of $\mu_B$: Fe $2.22\mu_B$, Co $1.72\mu_B$, Ni $0.62\mu_B$ per atom.
- The **Slater–Pauling curve** of moment against electron count in alloys rises then falls with slopes of $\pm1$, from filling the majority and minority d bands.
- **Half-metals** (CrO$_2$, Heusler alloys, La$_{0.7}$Sr$_{0.3}$MnO$_3$) conduct for one spin and insulate for the other: 100% spin-polarised currents ([*Spintronics and Magnetic Recording*](/magnetism/spintronics-and-magnetic-recording/)).

Stoner theory badly overestimates $T_C$, because local moments survive above it and their fluctuations dominate; modern methods (spin-fluctuation theory, DFT + dynamical mean-field theory) bridge the localised and band pictures.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Molecular field: a self-consistent Brillouin equation; $T_C=\mu_0n_WC$; Curie–Weiss $\chi=C/(T-T_C)$.
2. Mean field: $\beta=\frac12$, $\gamma=1$, $\delta=3$; real 3D Heisenberg $\beta\approx0.37$; 2D Ising $\beta=\frac18$ exactly.
3. Landau $F=a(T-T_C)M^2+bM^4$; Arrott plots locate $T_C$.
4. Stoner criterion $Ig(E_F)>1$; non-integer moments Fe 2.22, Co 1.72, Ni 0.62 $\mu_B$.
5. Half-metals are fully spin-polarised; spin fluctuations matter above T_C.

</div>
