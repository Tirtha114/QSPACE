---
title: "Time-Dependent Perturbation Theory"
key: "Time-Dependent Perturbation Theory"
part: "mechanics"
order: 15
summary: "How a time-dependent push makes atoms jump between levels: two-level systems, Rabi oscillations, Fermi's golden rule, absorption and emission of light, Einstein's coefficients and selection rules."
plain: "Shine light on an atom and it can jump between levels. When the light's frequency matches the gap, even a weak field slowly drives the atom up and down again (Rabi oscillation). When the final states form a continuum, the probability instead grows steadily, at a rate given by Fermi's golden rule. These two results explain lasers, spectral lines, and how long excited states live."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), §11.1–11.4", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 18", "A. Einstein, Phys. Z. 18, 121 (1917)"]
labs: ["rabi_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=time-dependent-perturbation-theory"
---
## Two-level systems

Take two states $|a\rangle$ and $|b\rangle$ with energies $E_a < E_b$ and **Bohr frequency** $\omega_0 = (E_b - E_a)/\hbar$, and add a time-dependent perturbation $\hat H'(t)$ that only connects them ($H'_{aa} = H'_{bb} = 0$).

**Separate off the fast phases.** Write $|\psi\rangle = c_a(t)\,e^{-iE_at/\hbar}|a\rangle + c_b(t)\,e^{-iE_bt/\hbar}|b\rangle$. Substituting into the Schrödinger equation, the unperturbed parts cancel, leaving slow equations for the coefficients:

$$
\dot c_a = -\frac i\hbar H'_{ab}\,e^{-i\omega_0t}c_b,\qquad \dot c_b = -\frac i\hbar H'_{ba}\,e^{i\omega_0t}c_a .
$$

**First order.** Start in $|a\rangle$ ($c_a = 1$, $c_b = 0$). If the perturbation is weak, $c_a$ stays near 1, so

$$
c_b(t)\approx-\frac i\hbar\int_0^tH'_{ba}(t')\,e^{i\omega_0t'}\,dt' .
$$

**Meaning:** transitions are driven by the part of the perturbation that oscillates **at the transition frequency** $\omega_0$ (its Fourier component). Push at the wrong rhythm and nothing much happens.

## Driving at a frequency: Rabi oscillations

Let the perturbation oscillate: $\hat H' = V\cos\omega t$. Write $\cos\omega t = \frac12(e^{i\omega t} + e^{-i\omega t})$; near resonance only one of the two terms keeps step with $e^{i\omega_0t}$, so drop the other (the **rotating-wave approximation**). First order gives

$$
P_{a\to b}(t)\approx\frac{|V_{ab}|^2}{\hbar^2}\,\frac{\sin^2\big[(\omega_0 - \omega)t/2\big]}{(\omega_0 - \omega)^2},
$$

sharply peaked at resonance, with width about $2\pi/t$. At exact resonance this grows like $t^2$ and soon exceeds 1, which is impossible: first order has broken down.

**The exact answer.** The two coupled equations can be solved exactly (in the rotating-wave approximation), giving the **Rabi formula**:

$$
P_{a\to b}(t) = \frac{\Omega^2}{\Omega^2 + \delta^2}\,\sin^2\Big(\frac{\sqrt{\Omega^2 + \delta^2}}{2}\,t\Big),\qquad \Omega = \frac{|V_{ab}|}{\hbar},\qquad \delta = \omega - \omega_0 .
$$

**Reading it.**
- **On resonance** ($\delta = 0$) the population swings **completely** between the two levels at the **Rabi frequency** $\Omega$.
- **Off resonance** the swing is faster ($\sqrt{\Omega^2 + \delta^2}$) but never complete (maximum $\Omega^2/(\Omega^2 + \delta^2)$).
- A "**π pulse**" ($\Omega t = \pi$) flips $|a\rangle$ to $|b\rangle$ exactly: this is how qubits are switched in real quantum computers. The [*Rabi oscillations*](/mechanics/time-dependent-perturbation-theory/#lab-rabi_lab) lab lets you try it.

## Fermi's golden rule

If the final state belongs to a **continuum** (an atom emitting into any direction, an electron kicked into a band), add up the first-order probabilities over all final states, with $\rho(E)$ final states per unit energy.

**The key limit.** For long times the resonance factor becomes infinitely sharp: $\frac{\sin^2(\Delta t/2)}{\Delta^2}\to\frac{\pi t}{2}\delta(\Delta)$, a spike of area proportional to $t$. So the total probability grows **linearly** in time, which means a constant **rate**:

$$
\Gamma_{i\to f} = \frac{2\pi}{\hbar}\,\big|\langle f|\hat H'|i\rangle\big|^2\,\rho(E_f),\qquad E_f = E_i\ (\pm\hbar\omega) .
$$

**Rate = $2\pi/\hbar$ × (coupling)² × (number of places to go).** It is called "golden" because it is used everywhere: decay rates of excited atoms and nuclei, scattering cross sections, absorption of light in semiconductors, beta decay, and the lowest-order rates of quantum field theory all take this form.

## Absorption, stimulated and spontaneous emission

**An atom in light.** A light wave much longer than the atom acts on it as a uniform oscillating field, $\hat H' = -q\mathcal E\,\hat{\mathbf r}\cdot\hat{\mathbf n}\cos\omega t$. For light with a spread of frequencies (energy density $\rho(\omega)$ per unit frequency) and random polarisation, the golden rule gives an absorption rate

$$
R_{a\to b} = \frac{\pi}{3\epsilon_0\hbar^2}\,|\boldsymbol\wp|^2\,\rho(\omega_0),\qquad \boldsymbol\wp = q\,\langle b|\hat{\mathbf r}|a\rangle,
$$

where $\boldsymbol\wp$ is the **transition dipole moment**.

**Stimulated emission.** The same formula holds for $b\to a$: light drives the atom down as readily as up.

**Spontaneous emission.** Einstein (1917) showed that atoms could not reach thermal equilibrium with blackbody radiation unless excited atoms also decay **on their own**, at a rate

$$
A = \frac{\omega_0^3|\boldsymbol\wp|^2}{3\pi\epsilon_0\hbar c^3} .
$$

The lifetime of the excited state is $\tau = 1/A$ (summed over all lower states). For hydrogen's $2p\to1s$, $\tau\approx1.6$ ns.

**Lasers** keep more atoms in $|b\rangle$ than in $|a\rangle$ (**population inversion**), so stimulated emission amplifies light instead of absorbing it. And spontaneous emission is really stimulated emission by the **vacuum fluctuations** of the quantised electromagnetic field, the first fact that quantum electrodynamics explains (Part III).

## Selection rules

Every rate above is proportional to $|\langle b|\hat{\mathbf r}|a\rangle|^2$, which is zero for most pairs of states. For hydrogen-like states $|nlm\rangle$, the commutators of $\hat{\mathbf r}$ with $\hat L_z$ and $\hat L^2$, plus parity (chapter [*Symmetries and Conservation Laws*](/mechanics/symmetries-and-conservation-laws/)), give

$$
\Delta m = 0,\pm1,\qquad \Delta l = \pm1 .
$$

**Why:** a photon carries one unit of angular momentum and has odd parity.

**Forbidden transitions.** $2s\to1s$ has $\Delta l = 0$, so it can't happen by emitting one photon. The $2s$ state lives about 0.12 s, decaying by emitting **two** photons: about $10^8$ times longer than $2p$. Such "metastable" states give the "forbidden" lines that are prominent in the spectra of thin gases in space, where atoms rarely collide.

<div class="takeaways">
<h6>Key takeaways</h6>

1. To first order, transitions are driven by the part of the perturbation oscillating at the Bohr frequency.
2. Rabi: $P=\frac{\Omega^2}{\Omega^2+\delta^2}\sin^2(\frac12\sqrt{\Omega^2+\delta^2}\,t)$; on resonance the population swings fully, and a π pulse flips a qubit.
3. Golden rule: $\Gamma=\frac{2\pi}{\hbar}|H'_{fi}|^2\rho(E_f)$ for transitions into a continuum.
4. Equilibrium with light requires spontaneous emission; Einstein's A coefficient sets lifetimes (1.6 ns for hydrogen 2p).
5. Dipole selection rules: $\Delta l=\pm1$, $\Delta m=0,\pm1$; 2s → 1s is forbidden and lives 0.12 s.

</div>
