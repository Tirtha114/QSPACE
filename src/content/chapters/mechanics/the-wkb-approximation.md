---
title: "The WKB Approximation"
key: "The WKB Approximation"
part: "mechanics"
order: 14
summary: "Wavefunctions for slowly varying potentials: the semiclassical wave, tunnelling as an exponential, Gamow's theory of alpha decay, and Bohr–Sommerfeld quantisation with its half-quantum."
plain: "When the potential changes slowly compared with the particle's wavelength, the wavefunction locally looks like a plane wave whose wavelength stretches and shrinks with the kinetic energy. That one idea gives simple formulas for tunnelling through barriers, explains why some radioactive nuclei live microseconds and others billions of years, and recovers the old Bohr quantisation rule with a crucial half-quantum correction."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), ch. 9", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), §16.2", "G. Gamow, Z. Phys. 51, 204 (1928)"]
labs: ["tunnelling_lab"]
minutes: 4
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=the-wkb-approximation"
---
## The semiclassical wavefunction

**The idea.** In a flat potential, $\psi = e^{ipx/\hbar}$ with constant $p$. If $V$ changes **slowly**, use the local momentum

$$
p(x) = \sqrt{2m\big(E - V(x)\big)}
$$

and let the wave adjust its wavelength $\lambda(x) = h/p(x)$ as it goes.

**The result** (named after Wentzel, Kramers and Brillouin). Writing $\psi = A(x)e^{i\phi(x)}$ and assuming the amplitude $A$ varies slowly, the Schrödinger equation gives $\phi' = \pm p/\hbar$ and $A\propto1/\sqrt p$:

$$
\psi(x)\approx\frac{C}{\sqrt{p(x)}}\exp\Big(\pm\frac i\hbar\int^xp(x')\,dx'\Big) .
$$

**Reading it.** The phase advances by $p/\hbar$ per unit distance, like a plane wave with the local momentum. The amplitude says $|\psi|^2\propto1/p$: the particle is more likely to be found **where it moves slowly**, exactly as for a classical particle (which spends more time there).

**In a forbidden region** ($E < V$), $p$ is imaginary; the same formula holds with $|p|$ and real exponentials, $\psi\propto|p|^{-1/2}e^{\pm\frac1\hbar\int|p|\,dx}$: growing or decaying instead of oscillating.

**When it works.** The wavelength must change little over one wavelength, $|d\lambda/dx|\ll1$. It **fails at turning points**, where $E = V$, $p\to0$ and $\lambda\to\infty$.

## Tunnelling as an exponential

For a barrier between turning points $x_1$ and $x_2$ (with $E < V$ in between), the wavefunction decays across the barrier, and the transmission probability is

$$
T\approx e^{-2\gamma},\qquad \gamma = \frac1\hbar\int_{x_1}^{x_2}\sqrt{2m\big(V(x) - E\big)}\,dx .
$$

For a rectangular barrier of height $V_0$ and width $a$, $\gamma = \kappa a$ with $\kappa = \sqrt{2m(V_0 - E)}/\hbar$, and $T\approx e^{-2\kappa a}$, matching the exact result of [*One-Dimensional Problems*](/mechanics/one-dimensional-problems/) when $\kappa a\gg1$ (apart from a prefactor of order 1).

**Exponential sensitivity.** Because $\gamma$ sits in an exponent, tunnelling rates swing wildly with barrier width and height. This is why the scanning tunnelling microscope sees single atoms: its current falls about tenfold per ångström of gap. The [*Tunnelling*](/mechanics/the-wkb-approximation/#lab-tunnelling_lab) lab compares the WKB formula with the exact transmission.

## Alpha decay: Gamow's explanation

An alpha particle (charge $2e$) inside a nucleus is held by the strong force out to a radius $r_1$, after which the remaining nucleus (charge $Z'e$) repels it with the Coulomb potential $V = k/r$, where $k = \frac{2Z'e^2}{4\pi\epsilon_0}$. The particle has energy $E$, so it is classically trapped out to the turning point $r_2 = k/E$.

**The WKB integral** across $r_1 < r < r_2$, for $r_1\ll r_2$, gives

$$
\gamma\approx\frac{\pi k\sqrt{2m}}{2\hbar\sqrt E} - \frac2\hbar\sqrt{2mkr_1} .
$$

**The lifetime.** The alpha particle rattles back and forth inside the nucleus about $10^{21}$ times per second, escaping each time with probability $e^{-2\gamma}$. So $\ln\tau\approx\frac{K_1Z'}{\sqrt E} - K_2\sqrt{Z'r_1} + \text{const}$ (the Geiger–Nuttall law).

Because $E$ appears as $1/\sqrt E$ **inside an exponent**, changing the decay energy from 4 MeV to 9 MeV changes $e^{-2\gamma}$ by more than twenty orders of magnitude. That is why alpha emitters have lifetimes from $10^{-7}$ s to $10^{10}$ years. Gamow's 1928 explanation was one of the first triumphs of quantum mechanics in nuclear physics.

## Connecting at turning points, and quantisation

**The fix at turning points.** Near a turning point the potential is nearly a straight line, and the exact solution there is an **Airy function**. Its two far-away forms match the WKB solutions on either side, which fixes how an oscillating piece connects to a decaying one, with a characteristic phase of $\pi/4$:

$$
\frac{2C}{\sqrt p}\cos\Big(\frac1\hbar\int_x^{x_2}p\,dx' - \frac\pi4\Big)\ \longleftrightarrow\ \frac{C}{\sqrt{|p|}}\exp\Big(-\frac1\hbar\int_{x_2}^x|p|\,dx'\Big) .
$$

**Quantisation.** In a well with turning points $x_1$ and $x_2$, the oscillating solution built from the left turning point must agree with the one built from the right. That requires

$$
\int_{x_1}^{x_2}p(x)\,dx = \Big(n + \frac12\Big)\pi\hbar,\qquad n = 0,1,2,\dots
$$

This is the old **Bohr–Sommerfeld rule** with a half-quantum correction (the "Maslov index") built in: each soft turning point contributes a quarter wavelength. Equivalently, the area enclosed by the classical orbit in phase space is $\oint p\,dx = 2\pi\hbar(n + \frac12)$.

**For the oscillator** it gives $E_n = \hbar\omega(n + \frac12)$ **exactly** (see worked problem 2 of [*Classical Mechanics Toolkit*](/mechanics/classical-mechanics-toolkit/)). With one hard wall the $\frac12$ becomes $\frac34$; with two hard walls (the box) it becomes 1, giving the exact box levels too.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\psi\approx C\,p^{-1/2}e^{\pm\frac i\hbar\int p\,dx}$ where the wavelength changes slowly; $|\psi|^2\propto1/p$ like a classical particle.
2. Tunnelling probability $T\approx e^{-2\gamma}$, $\gamma=\frac1\hbar\int\sqrt{2m(V-E)}\,dx$.
3. The exponential sensitivity explains alpha-decay lifetimes spanning about 30 orders of magnitude.
4. Connecting at turning points gives $\oint p\,dx=2\pi\hbar(n+\frac12)$, exact for the oscillator.

</div>
