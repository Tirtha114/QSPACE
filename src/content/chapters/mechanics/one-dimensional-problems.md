---
title: "One-Dimensional Problems"
key: "One Dimensional Problems"
part: "mechanics"
order: 3
summary: "The particle in a box, free wave packets and spreading, the delta well, the finite well solved by graphs, steps and barriers, tunnelling, transfer matrices, and the theorems behind them all."
plain: "One dimension is the laboratory of quantum mechanics: the equations can be solved exactly, and every important effect already shows up. Trapping a particle makes its energy come in steps. A particle can sit partly inside a wall it could never enter classically, and even pass right through a thin barrier. Waves bounce back even from a drop in potential. These effects run tunnel diodes, scanning tunnelling microscopes and radioactive decay."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 2", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 5"]
labs: ["shooting_lab", "stationary_states_lab"]
minutes: 9
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=one-dimensional-problems"
---
## The particle in a box

**The set-up.** $V = 0$ for $0 < x < a$ and $V = \infty$ outside: a particle trapped between two perfect walls.

**Inside**, the time-independent equation is $-\frac{\hbar^2}{2m}\psi'' = E\psi$, i.e. $\psi'' = -k^2\psi$ with $k = \sqrt{2mE}/\hbar$. Its general solution is $\psi = A\sin kx + B\cos kx$.

**The walls** force $\psi(0) = \psi(a) = 0$ (the particle can't be in the walls, and $\psi$ must be continuous). $\psi(0) = 0$ gives $B = 0$. Then $\psi(a) = A\sin ka = 0$ requires $ka = n\pi$ with $n = 1, 2, 3, \dots$ (not $n = 0$, which gives $\psi = 0$).

**The result.** Normalising ($\int_0^a A^2\sin^2(n\pi x/a)dx = A^2a/2 = 1$):

$$
\psi_n(x) = \sqrt{\frac2a}\,\sin\frac{n\pi x}{a},\qquad E_n = \frac{n^2\pi^2\hbar^2}{2ma^2},\qquad n = 1,2,3,\dots
$$

**Energy is quantised** simply because only whole numbers of half-wavelengths fit in the box, like the notes of a guitar string.

**Properties shared by many potentials:**
- They alternate even and odd about the centre of the box.
- $\psi_n$ has $n - 1$ nodes (zeros inside the box).
- They are orthonormal, $\int\psi_m\psi_n\,dx = \delta_{mn}$, and complete (Fourier's theorem; see the *Functions as Vectors* lab).

**Zero-point energy.** The lowest energy is not zero. Squeezing the particle into a width $a$ forces a momentum spread $\Delta p\gtrsim\hbar/a$, and hence kinetic energy. For an electron in a 1 nm box:

$$
E_1 = \frac{\pi^2\hbar^2}{2ma^2} = \frac{h^2}{8ma^2} = \frac{(6.63\times10^{-34})^2}{8\times9.11\times10^{-31}\times(10^{-9})^2}\ \text{J}\approx0.38\ \text{eV},
$$

the energy scale of quantum dots, whose colour is set by their size.

## The free particle and spreading wave packets

With $V = 0$ everywhere, the solutions are plane waves $e^{ikx}$ with $E = \hbar^2k^2/2m$. A plane wave is not normalisable (it fills all space evenly), so it is not a physical state on its own. Physical states are **wave packets**, superpositions of many plane waves:

$$
\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int\phi(k)\,e^{i(kx - \hbar k^2t/2m)}\,dk,\qquad \phi(k) = \frac{1}{\sqrt{2\pi}}\int\Psi(x,0)\,e^{-ikx}\,dx .
$$

($\phi$ is the Fourier transform of the starting wavefunction: the coordinates in the momentum basis.)

**Group and phase velocity.** Each component has frequency $\omega = \hbar k^2/2m$ (the **dispersion relation**). The packet as a whole moves at the **group velocity** $d\omega/dk = \hbar k/m = p/m$, the classical velocity. The individual crests move at half that.

**Spreading.** Because different $k$ components travel at different speeds, packets spread. A Gaussian of starting width $\sigma$ has width

$$
\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2} .
$$

An electron localised to 1 Å doubles its width in about $10^{-16}$ s. A 1 g ball localised to 1 μm would take far longer than the age of the universe. That is one reason everyday objects look classical.

## The delta-function well

$V(x) = -\alpha\,\delta(x)$: an infinitely deep, infinitely narrow well of "strength" $\alpha$ at the origin.

**The jump condition.** Integrate the Schrödinger equation over a tiny interval $(-\epsilon,\epsilon)$. The $E\psi$ term vanishes as $\epsilon\to0$; the delta function picks out $\psi(0)$:

$$
-\frac{\hbar^2}{2m}\Big[\psi'(\epsilon) - \psi'(-\epsilon)\Big] - \alpha\psi(0) = 0\quad\Rightarrow\quad \Delta\psi'\big|_0 = -\frac{2m\alpha}{\hbar^2}\psi(0) .
$$

The slope jumps; $\psi$ itself is continuous (a kink).

**The bound state** ($E < 0$). Away from 0 the solutions decay: $\psi = Ae^{-\kappa|x|}$ with $\kappa = \sqrt{-2mE}/\hbar$. The slope jumps from $+\kappa A$ to $-\kappa A$, so $\Delta\psi' = -2\kappa A$. The jump condition gives $\kappa = m\alpha/\hbar^2$, so there is **exactly one** bound state:

$$
\psi(x) = \sqrt\kappa\,e^{-\kappa|x|},\qquad E = -\frac{m\alpha^2}{2\hbar^2} .
$$

**Scattering** ($E > 0$). Send in $e^{ikx}$ from the left; there is a reflected wave $Be^{-ikx}$ and a transmitted wave $Fe^{ikx}$. Matching gives

$$
R = \frac{1}{1 + 2\hbar^2E/m\alpha^2},\qquad T = \frac{1}{1 + m\alpha^2/2\hbar^2E},\qquad R + T = 1 .
$$

The same $R$ and $T$ hold for a delta **barrier** ($\alpha\to-\alpha$): the particle tunnels through an infinitely high, infinitely thin wall with finite probability.

## The finite square well, solved with a graph

$V = -V_0$ for $|x| < a$ and $0$ outside. Look for bound states, $-V_0 < E < 0$.

**Outside** the well $\psi\propto e^{-\kappa|x|}$ with $\kappa = \sqrt{-2mE}/\hbar$ (decaying). **Inside**, $\psi = \cos lx$ (even solutions) or $\sin lx$ (odd) with $l = \sqrt{2m(E + V_0)}/\hbar$.

**Matching** $\psi$ and $\psi'$ at $x = a$ for an even solution: dividing $\psi'$ by $\psi$ on both sides, $-l\tan la = -\kappa$, i.e. $\kappa = l\tan la$.

**Dimensionless form.** Let $z = la$ and $z_0 = \frac a\hbar\sqrt{2mV_0}$ (a measure of how deep and wide the well is). Since $\kappa^2 + l^2 = 2mV_0/\hbar^2$, we get $\kappa a = \sqrt{z_0^2 - z^2}$, and the condition becomes

$$
\tan z = \sqrt{(z_0/z)^2 - 1}\quad\text{(even)},\qquad -\cot z = \sqrt{(z_0/z)^2 - 1}\quad\text{(odd)} .
$$

**Solve it graphically.** Plot both sides against $z$. The right side starts at infinity near $z = 0$ and falls to zero at $z = z_0$; each branch of $\tan z$ rises from 0 to infinity. Every crossing is an allowed energy.

- **There is always at least one bound state**, however shallow the well. (True in 1D and 2D, false in 3D.)
- The number of bound states is $\lceil2z_0/\pi\rceil$, which grows with depth and width.
- For $z_0\gg1$ the levels approach the box levels.
- The wavefunction **leaks into the walls** over a distance $1/\kappa$ (the penetration depth), a region forbidden in classical mechanics.

The [*Potential wells*](/mechanics/one-dimensional-problems/#lab-stationary_states_lab) lab shows these levels and wavefunctions.

## Steps, barriers and tunnelling

**A step up** $V = V_0$ for $x > 0$, with energy $E > V_0$. Wavenumbers $k = \sqrt{2mE}/\hbar$ on the left and $k' = \sqrt{2m(E - V_0)}/\hbar$ on the right. Matching gives

$$
R = \Big(\frac{k - k'}{k + k'}\Big)^2,\qquad T = \frac{4kk'}{(k + k')^2} .
$$

A classical particle with enough energy always continues. A quantum one is **sometimes reflected**, and the same happens on a step **down**. (Transmission uses currents, hence the extra factor $k'/k$ compared with $|F|^2$.) If $E < V_0$, all of it reflects, but the wave still penetrates a little into the step.

**A rectangular barrier** of height $V_0$ and width $L$, with $E < V_0$ and $\kappa = \sqrt{2m(V_0 - E)}/\hbar$:

$$
T = \Big[1 + \frac{V_0^2\sinh^2(\kappa L)}{4E(V_0 - E)}\Big]^{-1}\ \approx\ \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa L}\quad(\kappa L\gg1) .
$$

**Tunnelling** falls off exponentially with width: each extra $1/2\kappa$ of thickness costs a factor $e$. For an electron 1 eV below the top, $1/\kappa\approx0.2$ nm.

**Where tunnelling matters.** Alpha decay (Gamow: nuclei leak alpha particles through the Coulomb barrier, explaining lifetimes from microseconds to billions of years); field emission; tunnel diodes; the scanning tunnelling microscope, whose current falls about tenfold per ångström of tip height, which is why it can see single atoms. For $E > V_0$, $T$ has **resonances** ($T = 1$) when a whole number of half-wavelengths fits across the barrier. The [*Tunnelling*](/mechanics/the-wkb-approximation/#lab-tunnelling_lab) lab compares exact and approximate results.

## Transfer matrices: any piecewise potential

For a potential made of flat pieces, write $\psi = A_je^{ik_jx} + B_je^{-ik_jx}$ in region $j$. Matching $\psi$ and $\psi'$ at each boundary is a linear map from $(A_j,B_j)$ to $(A_{j+1},B_{j+1})$: a $2\times2$ matrix $M_j$. The whole structure is the product $M = M_{N}\cdots M_2M_1$ (rightmost acts first, as in [*Operators and Matrices*](/foundations/operators-and-matrices/)).

For a wave coming from the left only, the transmitted amplitude is $t = \det M/M_{22}$ and $T = \frac{k_{\rm out}}{k_{\rm in}}|t|^2$.

**Crystals.** Repeat one unit cell $N$ times: $M = M_{\rm cell}^N$. Its eigenvalues are $e^{\pm iqa}$ (Bloch waves) when $|\mathrm{tr}\,M_{\rm cell}| \le 2$; when $|\mathrm{tr}\,M_{\rm cell}| > 2$ no wave can travel and the energy lies in a **gap**. This is the Kronig–Penney model, the one-dimensional seed of band theory (chapter [*Atoms and Solids*](/mechanics/atoms-and-solids/)).

## Six theorems for one dimension

1. **No degeneracy.** Two bound states with the same energy are the same state. *Why:* their Wronskian $\psi_1\psi_2' - \psi_2\psi_1'$ is constant (differentiate it and use the equation), and it vanishes at infinity, so $\psi_2\propto\psi_1$.
2. **Node theorem.** The $n$-th bound state has $n - 1$ nodes.
3. **Parity.** For $V(-x) = V(x)$, bound states are even or odd, alternating as the energy rises.
4. **Reality.** Bound states can be chosen real.
5. **Bound or not.** If $E$ is below $V$ at both infinities, the spectrum is discrete; if it exceeds $V$ at either, it is continuous.
6. **Unitarity.** $R + T = 1$, and for a real potential $T$ is the same from the left and the right.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Box: $E_n=n^2\pi^2\hbar^2/2ma^2$, $n-1$ nodes, zero-point energy (0.38 eV for an electron in 1 nm).
2. Free packets move at $p/m$ and spread: $\sigma(t)=\sigma\sqrt{1+(\hbar t/2m\sigma^2)^2}$.
3. Delta well: one bound state, $E=-m\alpha^2/2\hbar^2$; a finite well in 1D always has at least one.
4. Tunnelling: $T\approx\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa L}$; quantum particles reflect even off a step down.
5. No degeneracy, node counting and parity organise every 1D bound state.

</div>
