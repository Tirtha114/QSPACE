---
title: "Charged Particles and Spin in Fields"
key: "Charged Particles and Spin in Fields"
part: "mechanics"
order: 9
summary: "How charges couple to fields (minimal coupling and gauge invariance), Landau levels, the Aharonov–Bohm effect, Larmor precession and magnetic resonance, the Zeeman effect, and Stern–Gerlach."
plain: "Magnetic fields act on quantum particles in two ways. They bend the paths of charges, which in quantum mechanics means shifting the phase of the wavefunction, even in places where the field itself is zero. And they twist spins, which precess like tiny gyroscopes. Both effects are measured to extraordinary precision and are used every day in MRI scanners and atomic clocks."
refs: ["D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed. (Cambridge, 2018), §4.4–4.5", "R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Springer, 1994), ch. 14", "Y. Aharonov and D. Bohm, Phys. Rev. 115, 485 (1959)"]
labs: ["zeeman_ab_lab", "bloch_sphere"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=charged-particles-and-spin-in-fields"
---
## Minimal coupling and gauge invariance

Quantising the classical Hamiltonian of a charge $q$ ([*Classical Mechanics Toolkit*](/mechanics/classical-mechanics-toolkit/)):

$$
\hat H = \frac{1}{2m}\big(\hat{\mathbf p} - q\mathbf A(\hat{\mathbf r},t)\big)^2 + q\,\phi(\hat{\mathbf r},t) .
$$

**Gauge freedom.** Changing the potentials by $\mathbf A\to\mathbf A + \nabla\lambda$, $\phi\to\phi - \partial_t\lambda$ leaves the fields $\mathbf E$, $\mathbf B$ untouched. The Schrödinger equation keeps its form **provided the wavefunction picks up a position-dependent phase**:

$$
\psi\ \longrightarrow\ e^{iq\lambda(\mathbf r,t)/\hbar}\,\psi .
$$

(Check: $(\hat{\mathbf p} - q\mathbf A - q\nabla\lambda)\,e^{iq\lambda/\hbar}\psi = e^{iq\lambda/\hbar}(\hat{\mathbf p} - q\mathbf A)\psi$, because $\hat{\mathbf p}$ acting on the phase produces exactly $q\nabla\lambda$, which cancels.)

So only gauge-invariant things are physical: $|\psi|^2$, and the **kinetic momentum** $\hat{\boldsymbol\pi} = \hat{\mathbf p} - q\mathbf A$ (mass times velocity), not the canonical $\hat{\mathbf p}$.

**Turned into a principle.** Demand that the phase of $\psi$ can be chosen freely and independently at every point of space and time. Then derivatives of $\psi$ pick up unwanted terms, and a field $\mathbf A$ **must exist** to cancel them. This is how gauge theories, from quantum electrodynamics to the whole Standard Model, are built (chapter [*Photons and Gauge Invariance*](/qft/photons-and-gauge-invariance/)).

## Landau levels

Take a uniform field $\mathbf B = B\hat z$. The two in-plane components of the kinetic momentum don't commute:

$$
[\hat\pi_x,\hat\pi_y] = i\hbar qB .
$$

That is the same algebra as $[\hat x,\hat p] = i\hbar$, up to a constant. So the in-plane energy $(\hat\pi_x^2 + \hat\pi_y^2)/2m$ is mathematically **a harmonic oscillator**, and its levels are

$$
E_n = \hbar\omega_c\Big(n + \frac12\Big) + \frac{p_z^2}{2m},\qquad \omega_c = \frac{|q|B}{m},
$$

where $\omega_c$ is the classical cyclotron frequency. The circular orbits of classical physics become discrete **Landau levels**.

**Huge degeneracy.** Each Landau level holds one state for every **flux quantum** $h/|q|$ of magnetic flux through the sample: $N = |q|BA/h$ states for area $A$. For electrons in a 10 T field that is about $2.4\times10^{11}$ states per cm². Filling a whole number $\nu$ of Landau levels gives the exactly quantised Hall conductance $\sigma_{xy} = \nu e^2/h$ of the quantum Hall effect (Part VIII).

## The Aharonov–Bohm effect

Send electrons around both sides of a long, thin solenoid, and recombine them on a screen. Outside the solenoid $\mathbf B = 0$ exactly, but $\mathbf A\neq0$, because Stokes' theorem gives $\oint\mathbf A\cdot d\mathbf l = \Phi$, the magnetic flux inside.

**In a region with no field**, the solution is the field-free one times a phase: $\psi = e^{i(q/\hbar)\int^{\mathbf r}\mathbf A\cdot d\mathbf l}\,\psi_0$. The two paths around the solenoid accumulate different phases, differing by

$$
\Delta\varphi = \frac{q}{\hbar}\oint\mathbf A\cdot d\mathbf l = \frac{q\Phi}{\hbar} .
$$

So the interference pattern **shifts** as the current in the solenoid changes, although the electrons never pass through any magnetic field. With $q = e$ the pattern repeats each time $\Phi$ grows by one flux quantum $h/e$. Tonomura and collaborators confirmed it in 1986 with tiny toroidal magnets wrapped in superconductor so that no field could leak out.

**The moral.** In quantum mechanics the potentials, through gauge-invariant loop integrals like $\oint\mathbf A\cdot d\mathbf l$, carry physics that the local fields do not.

## Spin in a magnetic field: Larmor precession

A spin carries a magnetic moment $\hat{\boldsymbol\mu} = \gamma\hat{\mathbf S}$, where $\gamma$ is the **gyromagnetic ratio**: $\gamma = -g\frac{e}{2m_e}$ for the electron, with $g\approx2$. In a field $\mathbf B = B\hat z$:

$$
\hat H = -\hat{\boldsymbol\mu}\cdot\mathbf B = -\gamma B\,\hat S_z .
$$

Heisenberg's equation gives, for the average spin,

$$
\frac{d\langle\hat{\mathbf S}\rangle}{dt} = \gamma\,\langle\hat{\mathbf S}\rangle\times\mathbf B,
$$

which is the equation of a gyroscope: the spin **precesses** around $\mathbf B$ at the **Larmor frequency**

$$
\omega_L = \gamma B .
$$

On the Bloch sphere the state circles the field axis at constant latitude (see the Formalism chapter's worked example). **Magnetic resonance:** a weak extra field oscillating at exactly $\omega_L$ tips the spin over step by step (the [*Rabi oscillations*](/mechanics/time-dependent-perturbation-theory/#lab-rabi_lab) lab). For protons $\omega_L/2\pi\approx42.6$ MHz per tesla: this is NMR and MRI. For electrons it is electron spin resonance.

## The Zeeman effect

An atom in a field gains energy $\hat H_Z = \frac{e}{2m_e}\big(\hat{\mathbf L} + 2\hat{\mathbf S}\big)\cdot\mathbf B$ (orbital moment with $g = 1$, spin with $g\approx2$). Its effect depends on how strong the field is compared with the atom's own internal spin–orbit coupling:

- **Weak field (Zeeman regime).** The total $j$ and $m_j$ stay good labels, and each level splits into $2j + 1$ equally spaced lines, $E = \mu_Bg_JBm_j$, with the **Landé factor** $g_J = 1 + \frac{j(j+1) - l(l+1) + 3/4}{2j(j+1)}$ and $\mu_B = e\hbar/2m_e\approx5.79\times10^{-5}$ eV/T.
- **Strong field (Paschen–Back regime).** The field wins: $m_l$ and $m_s$ become the good labels and $E = \mu_BB(m_l + 2m_s)$.

In between the levels bend and avoid each other; the [*Zeeman and Aharonov–Bohm*](/mechanics/charged-particles-and-spin-in-fields/#lab-zeeman_ab_lab) lab follows them through the crossover. Details of the weak-field formula are in [*Time-Independent Perturbation Theory*](/mechanics/time-independent-perturbation-theory/).

## Stern–Gerlach and the discreteness of spin

In a non-uniform field the energy $-\boldsymbol\mu\cdot\mathbf B$ depends on position, so an atom feels a force $F_z\approx\gamma\,\frac{\partial B_z}{\partial z}S_z$. Classically $S_z$ could be anything between $\pm|S|$ and a beam would smear out. Stern and Gerlach (1922) saw silver atoms split into **two** spots: $S_z = \pm\hbar/2$.

Magnets in a row show the whole structure of quantum measurement: select $S_z = +\hbar/2$, measure $S_x$ (50:50), select $S_x = +\hbar/2$, measure $S_z$ again: 50:50 once more. Measuring $S_x$ erased the earlier $S_z$ result, because $[\hat S_x,\hat S_z]\neq0$. The *Stern–Gerlach Sequencer* in the Formalism chapter lets you try any sequence.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Charges couple by $\hat{\mathbf p}\to\hat{\mathbf p}-q\mathbf A$; a gauge change multiplies $\psi$ by the local phase $e^{iq\lambda/\hbar}$.
2. A uniform field turns orbits into Landau levels $\hbar\omega_c(n+\frac12)$, each holding one state per flux quantum h/q.
3. Aharonov–Bohm: enclosed flux shifts interference by $q\Phi/\hbar$ even where $\mathbf B=0$.
4. Spins precess at $\omega_L=\gamma B$; a field oscillating at $\omega_L$ flips them (NMR, MRI).
5. Zeeman splitting changes character between weak and strong fields; Stern–Gerlach shows spin components are quantised and incompatible.

</div>
