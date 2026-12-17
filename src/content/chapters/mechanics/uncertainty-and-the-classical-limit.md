---
title: "Uncertainty and the Classical Limit"
key: "Uncertainty and the Classical Limit"
part: "mechanics"
order: 5
summary: "The general uncertainty relation proved, minimum-uncertainty packets, the meaning of energy–time uncertainty, when averages follow Newton's laws, the Heisenberg picture, and estimates."
plain: "Two quantities that can't be measured together, like position and momentum, can't both be sharp in any state. That is a theorem, not a complaint about clumsy instruments. Yet large objects look perfectly classical. The bridge is Ehrenfest's theorem: averages obey Newton's laws whenever the wave packet is small compared with the distance over which the forces change."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), §1.6, §3.5", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 6 and 9", "J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics*, 3rd ed. (Cambridge, 2020), §1.4, §2.2"]
labs: ["ehrenfest_lab", "wavepacket_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=uncertainty-and-the-classical-limit"
---
## The general uncertainty relation

This was derived in [*Measurement Incompatibility*](/foundations/measurement-incompatibility/); here is the version used throughout quantum mechanics.

For observables $\hat A$, $\hat B$ and a state $|\psi\rangle$, define the "deviation vectors" $|f\rangle = (\hat A - \langle A\rangle)|\psi\rangle$ and $|g\rangle = (\hat B - \langle B\rangle)|\psi\rangle$. Then $\sigma_A^2 = \langle f|f\rangle$ and $\sigma_B^2 = \langle g|g\rangle$. Cauchy–Schwarz, followed by "a complex number is at least as big as its imaginary part", gives

$$
\sigma_A^2\sigma_B^2\ \ge\ |\langle f|g\rangle|^2\ \ge\ \big(\mathrm{Im}\langle f|g\rangle\big)^2 = \Big(\frac{1}{2i}\langle[\hat A,\hat B]\rangle\Big)^2 .
$$

So

$$
\sigma_A\,\sigma_B\ \ge\ \frac12\big|\langle[\hat A,\hat B]\rangle\big| .
$$

For position and momentum, $[\hat x,\hat p] = i\hbar$ gives the famous

$$
\sigma_x\,\sigma_p\ \ge\ \frac\hbar2 .
$$

**Read it carefully.** It is about the spread of results over many identically prepared systems, some measured for $A$ and others for $B$. It says nothing about disturbing a single system. Commuting observables can be sharp together; non-commuting ones cannot. (Keeping the real part of $\langle f|g\rangle$ too gives the slightly stronger Robertson–Schrödinger relation.)

## The minimum-uncertainty wave packet

When is the bound reached exactly? Cauchy–Schwarz becomes an equality only if $|g\rangle$ is a multiple of $|f\rangle$, and dropping the real part costs nothing only if that multiple is purely imaginary: $|g\rangle = ia|f\rangle$ with $a$ real. For position and momentum this is the differential equation

$$
\Big(-i\hbar\frac{d}{dx} - \langle p\rangle\Big)\psi = ia\,(x - \langle x\rangle)\,\psi,
$$

whose solution is a **Gaussian**:

$$
\psi(x)\propto\exp\Big[-\frac{a}{2\hbar}(x - \langle x\rangle)^2 + \frac{i\langle p\rangle x}{\hbar}\Big] .
$$

Gaussians are the only states that saturate $\sigma_x\sigma_p = \hbar/2$. A free Gaussian does not stay minimal: its width grows as $\sigma_x(t) = \sigma_0\sqrt{1 + (\hbar t/2m\sigma_0^2)^2}$ because its momentum components travel at different speeds. (A harmonic oscillator's coherent state, by contrast, stays minimal for ever.)

## Energy and time

Time is a parameter, not an operator, so "$\Delta E\,\Delta t\ge\hbar/2$" needs its own meaning. Apply the general relation to $\hat H$ and any observable $\hat Q$, and use $\frac{d\langle Q\rangle}{dt} = \frac i\hbar\langle[\hat H,\hat Q]\rangle$:

$$
\sigma_H\,\sigma_Q\ \ge\ \frac\hbar2\Big|\frac{d\langle Q\rangle}{dt}\Big|\quad\Longrightarrow\quad \sigma_H\,\Delta t\ \ge\ \frac\hbar2,\qquad \Delta t\equiv\frac{\sigma_Q}{|d\langle Q\rangle/dt|} .
$$

**Meaning:** $\Delta t$ is how long it takes the average of $Q$ to change by one standard deviation (the Mandelstam–Tamm relation). A state with a sharp energy ($\sigma_H = 0$, a stationary state) never changes at all. A state that changes quickly must have a broad spread of energies.

**Examples.** An excited atom with lifetime $\tau$ emits light with an energy spread $\Gamma\approx\hbar/\tau$ (the natural linewidth). An unstable particle with energy width $\Gamma$ lives for about $\hbar/\Gamma$: the Z boson's width of 2.5 GeV means it lives about $3\times10^{-25}$ s.

## When do averages follow Newton?

For $\hat H = \frac{\hat p^2}{2m} + V(\hat x)$, Ehrenfest's theorem gives

$$
\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m},\qquad \frac{d\langle p\rangle}{dt} = -\big\langle V'(x)\big\rangle .
$$

It looks like Newton, but the force is **averaged over the packet**. Expand $V'$ around the centre of the packet (a Taylor series; the first-order term averages to zero):

$$
\langle V'(x)\rangle = V'(\langle x\rangle) + \tfrac12V'''(\langle x\rangle)\,\sigma_x^2 + \cdots
$$

So the averages follow classical trajectories when **the packet is narrow compared with the distance over which the force changes**. For a free particle, a uniform force or a harmonic oscillator, $V''' = 0$ and the agreement is exact for any packet. For a billiard ball, $\sigma_x$ might be $10^{-20}$ m while forces change over millimetres: quantum corrections are invisible. In an anharmonic well, by contrast, a wide packet's average drifts away from the classical path, and the packet eventually smears around the whole well.

## The Heisenberg picture

Instead of moving the state, move the operators: $\hat A_H(t) = \hat U^\dagger(t)\,\hat A\,\hat U(t)$ with $\hat U = e^{-i\hat Ht/\hbar}$. Every average comes out the same, because $\langle\psi(t)|\hat A|\psi(t)\rangle = \langle\psi(0)|\hat U^\dagger\hat A\hat U|\psi(0)\rangle$. The operators obey

$$
\frac{d\hat A_H}{dt} = \frac i\hbar\big[\hat H,\hat A_H\big] + \Big(\frac{\partial\hat A}{\partial t}\Big)_H,
$$

which is the Poisson-bracket equation of classical mechanics with $\{\cdot,\cdot\}\to\frac{1}{i\hbar}[\cdot,\cdot]$.

**Oscillator example.** The equations $\dot{\hat x} = \hat p/m$ and $\dot{\hat p} = -m\omega^2\hat x$ are solved by

$$
\hat x(t) = \hat x\cos\omega t + \frac{\hat p}{m\omega}\sin\omega t,
$$

the classical solution with operators in place of numbers. The Heisenberg picture is the natural language of quantum field theory, where the fields themselves are operators that evolve in time.

## Estimating with the uncertainty principle

A quick, surprisingly accurate trick: replace $p$ by $\hbar/r$ for a particle confined to size $r$, and minimise the energy.

**Hydrogen.** $E(r)\approx\frac{\hbar^2}{2mr^2} - \frac{e^2}{4\pi\epsilon_0r}$. Set $dE/dr = 0$:

$$
-\frac{\hbar^2}{mr^3} + \frac{e^2}{4\pi\epsilon_0r^2} = 0\ \Rightarrow\ r_{\min} = \frac{4\pi\epsilon_0\hbar^2}{me^2} = a_0\approx0.53\ \text{Å},\qquad E_{\min} = -13.6\ \text{eV} .
$$

That is exactly the Bohr radius and the hydrogen ground-state energy, better than such a rough argument deserves. But the logic is real: **atoms don't collapse** because squeezing the electron closer raises its kinetic energy faster than it lowers its potential energy.

The same estimate explains why nuclei (confinement to about 1 fm) involve energies of MeV, a million times atomic energies, and why white-dwarf stars are held up against gravity by electron degeneracy pressure.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\sigma_A\sigma_B\ge\frac12|\langle[\hat A,\hat B]\rangle|$, from Cauchy–Schwarz; for $x$ and $p$, $\sigma_x\sigma_p\ge\hbar/2$.
2. Gaussians are the only minimum-uncertainty states.
3. Energy–time uncertainty: a state that changes in time Δt has an energy spread at least ħ/2Δt; lifetimes set line widths.
4. Averages follow Newton when the packet is narrow compared with the scale of the force (Ehrenfest).
5. In the Heisenberg picture operators carry the time dependence and obey the quantised Poisson-bracket equations.

</div>
