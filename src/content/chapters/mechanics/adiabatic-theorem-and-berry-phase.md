---
title: "Adiabatic Theorem and Berry Phase"
key: "Adiabatic Theorem and Berry Phase"
part: "mechanics"
order: 16
summary: "What happens when a Hamiltonian changes slowly: the adiabatic theorem, Berry's geometric phase, a spin in a rotating field, Landau–Zener jumps, and the step to topological bands."
plain: "Change a system slowly enough and it stays in the same energy level, just as a pendulum carried gently keeps swinging in the same way. But after a slow round trip the wavefunction picks up an extra phase that depends only on the shape of the path, not on how long it took. This 'Berry phase' turns out to be the language of topological materials. Change things too fast, though, and the system can jump levels."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), §11.5", "M. V. Berry, Proc. R. Soc. Lond. A 392, 45 (1984)", "D. Xiao, M.-C. Chang and Q. Niu, Rev. Mod. Phys. 82, 1959 (2010)"]
labs: ["berry_lz_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=adiabatic-theorem-and-berry-phase"
---
## The adiabatic theorem

Let $\hat H(t)$ change slowly. At every moment it has **instantaneous** eigenstates: $\hat H(t)|n(t)\rangle = E_n(t)|n(t)\rangle$.

**The theorem.** If the system starts in $|n(0)\rangle$, and the change is slow compared with $\hbar/\Delta E$ (where $\Delta E$ is the gap to the neighbouring levels), it **stays** in the $n$-th instantaneous eigenstate:

$$
|\psi(t)\rangle\approx e^{i\theta_n(t)}\,e^{i\gamma_n(t)}\,|n(t)\rangle,\qquad \theta_n(t) = -\frac1\hbar\int_0^tE_n(t')\,dt' .
$$

The **dynamic phase** $\theta_n$ is what you would expect: energy times time, accumulated. The second phase, $\gamma_n$, is new:

$$
\gamma_n(t) = i\int_0^t\Big\langle n(t')\Big|\frac{\partial}{\partial t'}n(t')\Big\rangle\,dt' .
$$

**Adiabatic following is everywhere.** The Born–Oppenheimer approximation lets electrons follow slowly moving nuclei (chemistry). Adiabatic quantum computing slowly morphs an easy Hamiltonian into one whose ground state encodes the answer to a problem.

## Berry's geometric phase

Suppose $\hat H$ depends on time only through some parameters $\mathbf R(t)$ (a field direction, a position, a shape). Then

$$
\gamma_n = i\int_{\mathbf R_i}^{\mathbf R_f}\langle n|\nabla_{\mathbf R}n\rangle\cdot d\mathbf R,
$$

which depends on the **path** through parameter space but not on **how fast** it is followed. That is why it is called **geometric**.

**Open or closed?** For an open path, $\gamma_n$ can be changed by redefining the phases of the states $|n(\mathbf R)\rangle$, so it means nothing physical. Berry (1984) noticed that for a **closed loop** it cannot be removed:

$$
\gamma_n(C) = \oint_C\mathbf A_n\cdot d\mathbf R = \int_S\boldsymbol\Omega_n\cdot d\mathbf a,\qquad \mathbf A_n = i\langle n|\nabla_{\mathbf R}n\rangle,\qquad \boldsymbol\Omega_n = \nabla\times\mathbf A_n .
$$

The **Berry connection** $\mathbf A_n$ behaves exactly like a vector potential in parameter space, and the **Berry curvature** $\boldsymbol\Omega_n$ like a magnetic field. The phase is the "flux" of Berry curvature through the loop, just as the Aharonov–Bohm phase is the magnetic flux through a loop. (In fact the Aharonov–Bohm phase is a Berry phase, with the parameter being the position of a box containing the electron.)

## A spin in a slowly rotating field

A spin-½ starts aligned with a magnetic field. Now slowly turn the field's direction $\hat n(t)$ around a closed loop on the sphere of directions. The spin follows (adiabatic theorem), and at the end it has acquired, beyond its dynamic phase,

$$
\gamma_\pm = \mp\frac12\,\Omega_{\rm solid},
$$

where $\Omega_{\rm solid}$ is the **solid angle** enclosed by the loop. The Berry curvature here is that of a "magnetic monopole" sitting at the centre of the sphere.

**Example.** Drag the field around a cone of half-angle $\theta$. The enclosed solid angle is $2\pi(1 - \cos\theta)$, so the spin-up state gains $\gamma = -\pi(1 - \cos\theta)$. Around the equator ($\theta = 90^\circ$), that is $-\pi$: a sign flip.

This phase has been measured with neutrons, with nuclear spins in NMR, and with photons whose polarisation follows a coiled optical fibre. The [*Berry phase and Landau–Zener*](/mechanics/adiabatic-theorem-and-berry-phase/#lab-berry_lz_lab) lab sweeps the cone angle.

## Landau–Zener: when slow isn't slow enough

Take two levels that would cross, with energies $\pm\alpha t/2$ (the "diabatic" levels), coupled by a constant $\Delta$:

$$
\hat H(t) = \begin{pmatrix}\alpha t/2 & \Delta\\ \Delta & -\alpha t/2\end{pmatrix} .
$$

The true (adiabatic) levels are $\pm\sqrt{(\alpha t/2)^2 + \Delta^2}$: they **avoid** each other, with a minimum gap $2\Delta$ at $t = 0$.

Sweep from $t = -\infty$ to $+\infty$. The probability of **jumping across** the gap (failing to follow adiabatically) is the **Landau–Zener formula**:

$$
P_{\rm LZ} = \exp\Big(-\frac{2\pi\Delta^2}{\hbar\alpha}\Big) .
$$

- **Slow sweep or big gap** ($\Delta^2\gg\hbar\alpha$): $P\to0$, the system follows its level around the avoided crossing.
- **Fast sweep** ($\Delta^2\ll\hbar\alpha$): $P\to1$, the system doesn't notice the coupling and keeps its original (diabatic) character.

It governs atomic and molecular collisions, molecular break-up, and the speed limit of adiabatic quantum algorithms (whose minimum gap sets how slowly they must run).

## From Berry phase to topology

In a crystal, the parameter is the Bloch wavevector $\mathbf k$, and the Brillouin zone is a **closed** surface (in 2D, a torus, because $\mathbf k$ and $\mathbf k + $ a reciprocal-lattice vector are the same point). Integrating the Berry curvature of a filled band over a closed surface gives an **integer**:

$$
C = \frac{1}{2\pi}\int_{\rm BZ}\Omega_{xy}(\mathbf k)\,d^2k\ \in\ \mathbb Z,
$$

the **Chern number**. (It's an integer for the same reason the total flux out of a closed surface around a monopole is quantised.)

Thouless, Kohmoto, Nightingale and den Nijs (1982) showed that the Hall conductance of a filled band is $\sigma_{xy} = Ce^2/h$, explaining why it is quantised to one part in a billion regardless of sample details. The **Zak phase** of the SSH chain is the one-dimensional cousin (Part VIII, [*Topological Materials*](/materials/topological-materials/), and the [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Slow changes keep a system in its instantaneous eigenstate, up to a dynamic phase and a geometric phase.
2. Around a closed loop the Berry phase is physical: the flux of Berry curvature through the loop.
3. A spin-½ following a field gains minus half the enclosed solid angle, −π(1 − cos θ) around a cone.
4. Landau–Zener: jump probability $e^{-2\pi\Delta^2/\hbar\alpha}$ through an avoided crossing.
5. Integrated over a Brillouin zone, Berry curvature gives the integer Chern number of topological bands.

</div>
