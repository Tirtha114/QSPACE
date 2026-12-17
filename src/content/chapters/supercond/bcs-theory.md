---
title: "BCS Theory"
key: "BCS Theory"
part: "supercond"
order: 3
summary: "Cooper's instability, the BCS ground state and Bogoliubov quasiparticles, the gap equation and its universal numbers 3.53 and 1.43, the density of states and coherence factors, strong coupling, and the link to the Higgs mechanism."
plain: "Bardeen, Cooper and Schrieffer explained superconductivity in 1957. Lattice vibrations make two electrons near the Fermi surface weakly attract, and the filled sea of other electrons turns even a tiny attraction into a bound pair. All pairs then condense into one collective state. Breaking a pair costs a finite energy, the gap, which is why the current cannot be degraded by small kicks. The theory predicts several numbers that are the same for every conventional superconductor."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 2", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 34", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 10", "M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 3"]
labs: ["bcs_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=bcs-theory"
---
## Why electrons attract

Electrons repel. But a moving electron pulls the positive ions slightly towards itself. The ions are heavy and slow, so this pile-up of positive charge **lingers** after the electron has passed, and a second electron is drawn into it. The result is a delayed ("retarded") **attraction mediated by lattice vibrations** (phonons). It acts only between electrons within about the Debye energy $\hbar\omega_D$ of the Fermi surface, and there it can beat the screened Coulomb repulsion.

## The Cooper problem

**Cooper (1956)** asked: put two electrons, with opposite momenta and spins, above a filled Fermi sea, and let them attract with strength $-V$ when both are within $\hbar\omega_D$ of the Fermi level. Write their state as $\sum_{\mathbf k}g_{\mathbf k}\,c^\dagger_{\mathbf k\uparrow}c^\dagger_{-\mathbf k\downarrow}|F\rangle$ (an amplitude $g_{\mathbf k}$ for each pair of states $\mathbf k\uparrow$, $-\mathbf k\downarrow$). The Schrödinger equation gives the condition

$$
1 = V\sum_{\mathbf k}\frac{1}{2\xi_{\mathbf k} - E}\quad\Rightarrow\quad E\approx-2\hbar\omega_D\,e^{-2/N(0)V},
$$

where $\xi_{\mathbf k}$ is an electron's energy above the Fermi level, $E$ is the pair's energy relative to two electrons at the Fermi level, and $N(0)$ is the density of states per spin at $E_F$.

**The punchline.** $E$ is negative for **any** $V > 0$, however small: a **bound pair always forms**. That's because the filled Fermi sea blocks states below $E_F$, making the problem effectively two-dimensional in energy, where any attraction binds. And the binding energy depends on $V$ as $e^{-2/N(0)V}$, which has no power-series expansion in $V$: no amount of perturbation theory could have found it. The normal metal is **unstable**.

## The BCS ground state

**Bardeen, Cooper and Schrieffer (1957)** let **all** electrons near the Fermi surface pair at once, in one coherent state:

$$
|\Psi_{BCS}\rangle = \prod_{\mathbf k}\big(u_{\mathbf k} + v_{\mathbf k}\,c^\dagger_{\mathbf k\uparrow}c^\dagger_{-\mathbf k\downarrow}\big)|0\rangle,\qquad |u_{\mathbf k}|^2 + |v_{\mathbf k}|^2 = 1 .
$$

Each pair state $(\mathbf k\uparrow, -\mathbf k\downarrow)$ is empty with amplitude $u_{\mathbf k}$ or occupied with amplitude $v_{\mathbf k}$. The particle number isn't fixed, like a laser's photon number: a coherent state of pairs.

**Mean-field solution.** With the pairing Hamiltonian $H = \sum\xi_kc^\dagger c - V\sum_{\mathbf k\mathbf k'}c^\dagger_{\mathbf k'\uparrow}c^\dagger_{-\mathbf k'\downarrow}c_{-\mathbf k\downarrow}c_{\mathbf k\uparrow}$, replace the pair operators by their average, the **gap**

$$
\Delta = V\sum_{\mathbf k}\langle c_{-\mathbf k\downarrow}c_{\mathbf k\uparrow}\rangle .
$$

The Hamiltonian then becomes a sum of independent $2\times2$ problems (one per $\mathbf k$), each diagonalised by a rotation (the Bogoliubov transformation):

$$
H_{MF} = \sum_{\mathbf k}E_{\mathbf k}\big(\gamma^\dagger_{\mathbf k0}\gamma_{\mathbf k0} + \gamma^\dagger_{\mathbf k1}\gamma_{\mathbf k1}\big) + \text{const},\qquad E_{\mathbf k} = \sqrt{\xi_{\mathbf k}^2 + |\Delta|^2},
$$

with $u_k^2, v_k^2 = \frac12(1\pm\xi_k/E_k)$.

**Reading it.** The new excitations $\gamma$, **Bogoliubov quasiparticles**, are mixtures of an electron and a hole. Their energy $E_{\mathbf k}$ is never less than $|\Delta|$: there's a **gap**. Breaking a pair makes two quasiparticles, costing at least $2\Delta$. So small disturbances can't scatter the condensate: the current flows without resistance. For non-uniform systems the same structure gives the **Bogoliubov–de Gennes** equations, the tool for vortices, interfaces and topological superconductors.

## The gap equation and its universal numbers

**Self-consistency.** $\Delta$ depends on the pairs, and the pairs depend on $\Delta$. At temperature $T$, quasiparticles are thermally excited and weaken the pairing. The condition becomes

$$
1 = N(0)V\int_0^{\hbar\omega_D}\frac{\tanh(E/2k_BT)}{E}\,d\xi,\qquad E = \sqrt{\xi^2 + \Delta^2} .
$$

**At zero temperature** ($\tanh\to1$) the integral is $\sinh^{-1}(\hbar\omega_D/\Delta)$, giving

$$
\Delta_0 = \frac{\hbar\omega_D}{\sinh(1/N(0)V)}\approx2\hbar\omega_D\,e^{-1/N(0)V} .
$$

**The transition temperature** is where $\Delta\to0$:

$$
k_BT_c = 1.13\,\hbar\omega_D\,e^{-1/N(0)V},\qquad \frac{2\Delta_0}{k_BT_c} = 2\pi e^{-\gamma_E}\approx3.53 .
$$

($\gamma_E = 0.577$ is Euler's constant.) The unknowns $\omega_D$ and $V$ **cancel** in the ratio: a number the same for every weak-coupling superconductor.

**Near $T_c$**, $\Delta(T)\approx3.06\,k_BT_c\sqrt{1 - T/T_c}$ (the mean-field square root), and the heat capacity jumps by

$$
\frac{\Delta C}{C_n} = 1.43 .
$$

**Checks.** Since $T_c\propto\omega_D\propto M^{-1/2}$, BCS explains the isotope effect. Measured $2\Delta_0/k_BT_c$: Al 3.4, Sn 3.5, Nb 3.8, Pb 4.3 (lead couples strongly, below). The lab [*The BCS gap*](/supercond/bcs-theory/#lab-bcs_lab) solves the gap equation.

## Spectra and coherence factors

**Density of states.** The states removed from inside the gap pile up at its edges:

$$
\frac{N_s(E)}{N(0)} = \frac{|E|}{\sqrt{E^2 - \Delta^2}}\quad(|E| > \Delta),\qquad 0\quad(|E| < \Delta) .
$$

It diverges at $\pm\Delta$: the sharp peaks seen in tunnelling spectra ([*Andreev Reflection and Tunnelling*](/supercond/andreev-reflection-and-tunnelling/)).

**Coherence factors.** Because quasiparticles mix electrons and holes, scattering processes carry factors $(uu'\mp vv')^2$, with the sign set by whether the disturbance is even or odd under time reversal. So different probes behave oppositely: ultrasound attenuation drops steeply below $T_c$, while nuclear spin relaxation shows a **Hebel–Slichter peak** just below $T_c$. Only BCS's coherence explained this contrast: a decisive early test. Electromagnetic absorption starts at $2\Delta$ (Mattis–Bardeen).

## Strong coupling, and the Higgs connection

**Eliashberg theory** goes beyond BCS's constant attraction, treating the delayed phonon interaction through its spectral function $\alpha^2F(\omega)$ (which phonons couple, how strongly). The coupling constant is $\lambda = 2\int\alpha^2F(\omega)\,d\omega/\omega$, and the leftover Coulomb repulsion enters as $\mu^*\approx0.1$. The **McMillan** (Allen–Dynes) formula

$$
T_c = \frac{\omega_{\log}}{1.2}\exp\Big[-\frac{1.04(1 + \lambda)}{\lambda - \mu^*(1 + 0.62\lambda)}\Big]
$$

guided the hunt for high-$T_c$ phonon superconductors and, with first-principles $\alpha^2F$, predicted the 200 K superconductivity of compressed H$_3$S before it was measured.

**The Higgs mechanism.** The superconducting state breaks the phase symmetry that electromagnetism is built on. Because that symmetry is a **gauge** symmetry, the would-be massless Goldstone mode is absorbed and the photon gains a mass inside the superconductor: the **Meissner effect is the Anderson–Higgs mechanism**, with $\lambda_L$ the inverse photon mass ([*Symmetry Breaking and the Higgs Mechanism*](/qft/symmetry-breaking-and-the-higgs-mechanism/); the [*Mexican hat*](/qft/symmetry-breaking-and-the-higgs-mechanism/#lab-mexican_hat_lab) lab). A "Higgs" amplitude mode of the order parameter at $2\Delta$ has been observed with terahertz light.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Any attraction binds a Cooper pair above the Fermi sea: $E\approx-2\hbar\omega_De^{-2/N(0)V}$.
2. BCS state $\prod(u_k+v_kc^\dagger_{k\uparrow}c^\dagger_{-k\downarrow})|0\rangle$; quasiparticles $E_k=\sqrt{\xi_k^2+\Delta^2}$.
3. $k_BT_c=1.13\hbar\omega_De^{-1/N(0)V}$; universal $2\Delta_0/k_BT_c=3.53$ and $\Delta C/C_n=1.43$.
4. The density of states diverges at the gap edge; coherence factors explain the Hebel–Slichter peak.
5. Eliashberg/McMillan handle strong coupling; the Meissner effect is the Higgs mechanism.

</div>
