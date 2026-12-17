---
title: "Path Integrals"
key: "Path Integrals"
part: "mechanics"
order: 6
summary: "Feynman's sum over histories derived from slicing time, the free-particle propagator, why the classical path wins, equivalence with the Schrödinger equation, and imaginary time."
plain: "A quantum particle going from A to B doesn't take one path. Every conceivable path contributes an arrow of the same length, pointing in a direction set by that path's classical action. Paths far from the classical one point every which way and cancel; paths near it point the same way and add. This picture is exactly equivalent to the Schrödinger equation, makes the classical limit obvious, and is the workhorse of quantum field theory."
refs: ["R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 8 and 21", "R. P. Feynman and A. R. Hibbs, *Quantum Mechanics and Path Integrals*", "M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory*, §9.1"]
labs: ["sum_over_paths_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=path-integrals"
---
## The propagator

Everything about how a particle moves is contained in the **propagator**:

$$
U(x,t;x',0) = \langle x|e^{-i\hat Ht/\hbar}|x'\rangle,\qquad \psi(x,t) = \int U(x,t;x',0)\,\psi(x',0)\,dx' .
$$

It is the **amplitude** to find the particle at $x$ at time $t$ if it started exactly at $x'$. If you know the energy eigenstates, $U = \sum_n\psi_n(x)\psi_n^*(x')\,e^{-iE_nt/\hbar}$ (insert the completeness relation twice). Feynman found a way to write $U$ without knowing the eigenstates at all.

## Slicing time: the derivation

**Step 1: chop the time into pieces.** Split $t$ into $N$ slices of length $\varepsilon = t/N$, so $e^{-i\hat Ht/\hbar} = \big(e^{-i\varepsilon\hat H/\hbar}\big)^N$. Between every two slices insert the completeness relation $\int|x_k\rangle\langle x_k|\,dx_k = \mathbb 1$:

$$
U = \int dx_1\cdots dx_{N-1}\ \prod_{k=0}^{N-1}\langle x_{k+1}|e^{-i\varepsilon\hat H/\hbar}|x_k\rangle,
$$

with $x_0 = x'$ and $x_N = x$. Each choice of $(x_1,\dots,x_{N-1})$ is a zig-zag path.

**Step 2: one short step.** For small $\varepsilon$, $e^{-i\varepsilon(\hat T + \hat V)/\hbar}\approx e^{-i\varepsilon\hat T/\hbar}e^{-i\varepsilon\hat V/\hbar}$ (the error is of order $\varepsilon^2$). The potential factor just multiplies by $e^{-i\varepsilon V(x_k)/\hbar}$. The kinetic factor, done by inserting momentum states, is a Gaussian integral:

$$
\langle x_{k+1}|e^{-i\varepsilon\hat H/\hbar}|x_k\rangle\approx\sqrt{\frac{m}{2\pi i\hbar\varepsilon}}\ \exp\Big\{\frac{i\varepsilon}{\hbar}\Big[\frac m2\Big(\frac{x_{k+1} - x_k}{\varepsilon}\Big)^2 - V(x_k)\Big]\Big\} .
$$

The exponent is $i/\hbar$ times **the action of a straight segment**: (kinetic minus potential energy) times the time step.

**Step 3: multiply all the slices** and let $N\to\infty$. The exponents add up to the action of the whole path:

$$
U(x,t;x',0) = \int\mathcal D[x(t)]\ e^{iS[x]/\hbar},\qquad S = \int_0^t\Big(\tfrac12m\dot x^2 - V(x)\Big)dt' .
$$

"$\int\mathcal D[x]$" means: integrate over the position at every intermediate time, with the normalisation factors above. **Every path from $x'$ to $x$ contributes a unit complex number $e^{iS/\hbar}$.**

## The free particle

For $V = 0$ each slice is a Gaussian, and a Gaussian convolved with a Gaussian is a Gaussian, so the slices can be done one after another. The result:

$$
U_{\rm free}(x,t;x',0) = \sqrt{\frac{m}{2\pi i\hbar t}}\ \exp\Big[\frac{im(x - x')^2}{2\hbar t}\Big] .
$$

Look at the exponent: it is exactly $iS_{\rm cl}/\hbar$, where $S_{\rm cl} = \frac12m\big(\frac{x - x'}{t}\big)^2t = \frac{m(x - x')^2}{2t}$ is the action of the straight classical path.

This is no accident. For any Lagrangian at most quadratic in $x$ and $\dot x$ (free particle, uniform field, harmonic oscillator):

$$
U = A(t)\,e^{iS_{\rm cl}/\hbar},
$$

with a prefactor that doesn't depend on $x$ or $x'$. For the oscillator, $S_{\rm cl} = \frac{m\omega}{2\sin\omega t}\big[(x^2 + x'^2)\cos\omega t - 2xx'\big]$.

## Why the classical path wins

Every path contributes an arrow of length 1 (see [*Complex Numbers*](/foundations/complex-numbers/)). The arrow points at angle $S/\hbar$.

**Far from the classical path.** For everyday objects $S$ is enormous compared with $\hbar$ (a thrown ball has $S/\hbar\sim10^{30}$). Changing the path a tiny bit changes $S/\hbar$ by many full turns, so neighbouring paths point in all directions and **cancel**.

**Near the classical path.** Where $S$ is **stationary** ($\delta S = 0$), small changes of path barely change $S$, so neighbouring paths point the same way and **add up**.

So the path that survives is exactly the one with $\delta S = 0$: **the principle of least action, now derived instead of assumed.** The method of *stationary phase* makes this quantitative: expand $S$ to second order around the classical path and do the Gaussian integral over the fluctuations. This "semiclassical" approximation gives $U\approx A\,e^{iS_{\rm cl}/\hbar}$, and it is exact for quadratic Lagrangians.

When $S$ is comparable to $\hbar$, as for an electron in an atom, many paths contribute and quantum behaviour (interference, tunnelling) appears. The [*Sum over paths*](/mechanics/path-integrals/#lab-sum_over_paths_lab) lab lets you shrink $\hbar$ and watch the classical path take over.

## The same theory as Schrödinger's

Apply one short time slice to a wavefunction, writing $x' = x + \eta$:

$$
\psi(x,t+\varepsilon) = \sqrt{\frac{m}{2\pi i\hbar\varepsilon}}\int e^{im\eta^2/2\hbar\varepsilon}\,e^{-i\varepsilon V(x)/\hbar}\,\psi(x + \eta,t)\,d\eta .
$$

The Gaussian factor only lets $\eta$ be of size $\sqrt{\hbar\varepsilon/m}$, which is small, so expand: $\psi(x+\eta) = \psi + \eta\psi' + \frac12\eta^2\psi''$. The odd term integrates to zero, the Gaussian gives $\langle\eta^2\rangle = i\hbar\varepsilon/m$, and $e^{-i\varepsilon V/\hbar}\approx1 - i\varepsilon V/\hbar$. Keeping everything of order $\varepsilon$:

$$
\psi + \varepsilon\frac{\partial\psi}{\partial t} = \psi + \frac{i\hbar\varepsilon}{2m}\psi'' - \frac{i\varepsilon}{\hbar}V\psi\quad\Longrightarrow\quad i\hbar\frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\psi'' + V\psi .
$$

The path integral and the Schrödinger equation are the same theory in two languages.

## Imaginary time and temperature

Substitute $t = -i\tau$ ("imaginary time"). Then $e^{iS/\hbar}\to e^{-S_E/\hbar}$ with the **Euclidean action** $S_E = \int\big(\frac12m\dot x^2 + V\big)d\tau$ (note the plus sign). The integral becomes a sum of **positive weights**, like the Boltzmann factors of statistical mechanics. Two big consequences:

- **Projecting onto the ground state.** $e^{-\hat H\tau/\hbar} = \sum_ne^{-E_n\tau/\hbar}|n\rangle\langle n|$, so after a long imaginary time every excited state is suppressed relative to the ground state. Computers exploit this: path-integral Monte Carlo and lattice QCD sample paths with weight $e^{-S_E/\hbar}$.
- **Quantum statistical mechanics.** Setting $\tau = \hbar/k_BT$ and joining the ends of the path into loops,

$$
Z = \mathrm{Tr}\,e^{-\hat H/k_BT} = \oint\mathcal D[x]\,e^{-S_E/\hbar}:
$$

the partition function at temperature $T$ is a path integral over closed loops of imaginary-time length $\hbar/k_BT$.

In field theory the same move turns a quantum field theory into a statistical system in one more dimension: the bridge between particle physics and critical phenomena (chapter [*The Renormalization Group*](/qft/the-renormalization-group/)).

<div class="takeaways">
<h6>Key takeaways</h6>

1. $U=\int\mathcal D[x]\,e^{iS[x]/\hbar}$: slice time, insert completeness, and every path contributes a unit arrow.
2. For quadratic Lagrangians, $U=A(t)\,e^{iS_{\rm cl}/\hbar}$ exactly.
3. Stationary phase: when S ≫ ħ only paths near δS = 0 survive, which derives the principle of least action.
4. One time slice reproduces the Schrödinger equation.
5. In imaginary time the path integral becomes a partition function and projects onto the ground state.

</div>
