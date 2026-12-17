---
title: "Berry Phase and Band Topology"
key: "Berry Phase and Band Topology"
part: "materials"
order: 1
summary: "Geometric phases in band theory: Berry connection and curvature, Chern numbers, two-band models and winding, the Zak phase and polarisation, the SSH chain, the Thouless pump, anomalous velocity and the bulk–boundary correspondence."
plain: "When a quantum state is carried slowly around a loop it can come back with an extra twist, a phase that depends only on the geometry of the path. In a crystal, carrying an electron's wavefunction around the Brillouin zone gives such twists, and adding them up over the whole zone gives an integer that cannot change without closing an energy gap. These integers classify insulators into ordinary and topological ones, and topological ones must have conducting edges."
refs: ["R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 24–26 and Appendix P", "D. Xiao, M.-C. Chang and Q. Niu, 'Berry phase effects on electronic properties', Rev. Mod. Phys. 82, 1959 (2010)", "J. K. Asbóth, L. Oroszlány and A. Pályi, *A Short Course on Topological Insulators* (Springer, 2016)"]
labs: ["ssh_lab"]
minutes: 8
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=berry-phase-and-band-topology"
---
## The Berry phase, briefly

**Carrying a state around a loop.** Let a Hamiltonian $H(\boldsymbol\lambda)$ depend on some knobs $\boldsymbol\lambda$ (a field direction, a momentum, …). Turn the knobs **slowly** around a closed loop $C$. By the adiabatic theorem the system stays in the $n$-th eigenstate, and when the knobs return, the state returns too, but multiplied by a phase. Part of it is the ordinary "dynamical" phase $-\frac1\hbar\int E\,dt$. The rest, found by Berry (1984), depends **only on the geometry of the loop**:

$$
\gamma_n = \oint_C\mathbf A_n\cdot d\boldsymbol\lambda,\qquad \mathbf A_n = i\langle n(\boldsymbol\lambda)|\nabla_{\boldsymbol\lambda}n(\boldsymbol\lambda)\rangle .
$$

**A magnetic field in parameter space.** The **Berry connection** $\mathbf A_n$ behaves just like a vector potential: re-phasing the states $|n\rangle\to e^{i\chi}|n\rangle$ changes it by a gradient, $\mathbf A\to\mathbf A - \nabla\chi$, but leaves $\gamma_n$ around a closed loop unchanged (mod $2\pi$). By Stokes' theorem,

$$
\gamma_n = \int_S\boldsymbol\Omega_n\cdot d\mathbf S,\qquad \boldsymbol\Omega_n = \nabla\times\mathbf A_n,
$$

the flux of the **Berry curvature** $\boldsymbol\Omega_n$ through the loop. Its sources are **degeneracies**, points where two levels touch.

**Example: a spin in a field.** For spin ½ in a field $\mathbf B$, the two levels touch at $\mathbf B = 0$, which acts as a magnetic **monopole** in field-direction space. Turning the field around a cone gives $\gamma = -\frac12\times$(solid angle of the cone). The [*Berry phase and Landau–Zener*](/mechanics/adiabatic-theorem-and-berry-phase/#lab-berry_lz_lab) lab measures it ([*Adiabatic Theorem and Berry Phase*](/mechanics/adiabatic-theorem-and-berry-phase/)). Aharonov–Bohm phases, Foucault's pendulum and conical intersections in molecules are all Berry phases.

## Bloch bands: curvature and Chern numbers

**The knob is the momentum.** In a crystal, the natural parameter is the crystal momentum $\mathbf k$, and the states are the periodic parts $|u_{n\mathbf k}\rangle$ of the Bloch functions ([*Bloch's Theorem and Energy Bands*](/solid/bloch-s-theorem-and-energy-bands/)):

$$
\mathbf A_n(\mathbf k) = i\langle u_{n\mathbf k}|\nabla_{\mathbf k}u_{n\mathbf k}\rangle,\qquad \Omega_n^{xy}(\mathbf k) = \partial_{k_x}A_n^y - \partial_{k_y}A_n^x .
$$

**Why an integer appears.** The Brillouin zone of a 2D crystal is a **torus**: leaving one edge brings you back at the opposite edge, so it has no boundary. The total Berry flux through a closed surface must be a whole number of $2\pi$ (the same reason a sphere around a monopole catches a quantised flux). So

$$
C_n = \frac{1}{2\pi}\int_{\rm BZ}\Omega_n^{xy}\,d^2k\ \in\ \mathbb Z,
$$

the **Chern number** (or TKNN invariant). Being an integer, it **can't change smoothly**: it can only jump when this band touches another, i.e. when a gap closes.

**Symmetry constraints.**
- Time reversal gives $\Omega_n(-\mathbf k) = -\Omega_n(\mathbf k)$, so the integral cancels: $C = 0$. A Chern number needs **broken time reversal** (a magnetic field or magnetism).
- Inversion gives $\Omega_n(-\mathbf k) = \Omega_n(\mathbf k)$.
- Both together force $\Omega = 0$ wherever bands don't touch.

## Two-band models: counting wraps

**Every $2\times2$ Bloch Hamiltonian** can be written with Pauli matrices ([*Operators and Matrices*](/foundations/operators-and-matrices/)):

$$
H(\mathbf k) = d_0(\mathbf k) + \mathbf d(\mathbf k)\cdot\boldsymbol\sigma,
$$

with energies $d_0\pm|\mathbf d|$. The gap is open as long as $\mathbf d\ne0$. The lower band's curvature depends only on the unit vector $\hat{\mathbf d} = \mathbf d/|\mathbf d|$:

$$
\Omega^{xy} = -\frac12\,\hat{\mathbf d}\cdot\big(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\big) .
$$

The quantity in brackets is the area that $\hat{\mathbf d}$ sweeps on the unit sphere as $\mathbf k$ moves. So the Chern number **counts how many times $\hat{\mathbf d}(\mathbf k)$ wraps the sphere** as $\mathbf k$ covers the Brillouin zone: a topological degree, like the number of times a rubber band is wound around a ball.

**Example (the Qi–Wu–Zhang model).** $\mathbf d = (\sin k_x,\ \sin k_y,\ m + \cos k_x + \cos k_y)$. Check the four special points $(k_x,k_y) = (0,0), (\pi,0), (0,\pi), (\pi,\pi)$, where the first two components vanish and $d_z = m+2,\ m,\ m,\ m-2$.
- If $|m| > 2$, $d_z$ has the same sign at all four: $\hat{\mathbf d}$ never reaches the opposite pole, so it can't wrap. $C = 0$.
- If $0 < |m| < 2$, $d_z$ changes sign between points: $\hat{\mathbf d}$ visits both poles and wraps once. $C = \pm1$.

The transitions at $m = 0, \pm2$ are where the gap closes ($\mathbf d = 0$ somewhere).

## One dimension: Zak phase, polarisation and the SSH chain

**The Zak phase.** In 1D the Brillouin zone is a circle, and the Berry phase around it, $\gamma = \oint A(k)\,dk$, is the **Zak phase**. Its meaning (King-Smith and Vanderbilt, 1993): it locates the centre of the electron charge in each unit cell. The **polarisation** of a band insulator is

$$
P = \frac{e}{2\pi}\sum_n\oint A_n(k)\,dk\quad(\text{mod } e \text{ per cell}),
$$

defined only up to a lattice vector because moving every electron one cell over changes nothing. This replaced the ill-defined "dipole per cell" and underlies modern calculations of ferroelectric polarisation ([*Wannier Functions and Polarization*](/chemistry/wannier-functions-and-polarization/)).

**The SSH chain** (Su, Schrieffer and Heeger). A chain of atoms with alternating hoppings: $v$ inside each two-atom cell, $w$ between cells. Then

$$
\mathbf d(k) = \big(v + w\cos k,\ w\sin k,\ 0\big) .
$$

As $k$ goes around the zone, $\mathbf d$ traces a **circle of radius $w$ centred at $(v, 0)$**. A symmetry between the two sublattices (chiral symmetry) keeps $\mathbf d$ in the plane, so the invariant is the **winding number** of this circle around the origin:
- $v > w$: the circle doesn't enclose the origin. Winding 0, **trivial**.
- $v < w$: it does. Winding 1, **topological**.

Both phases have the **same** bulk energies $E = \pm|v + we^{ik}|$; only the winding differs. At $v = w$ the circle passes through the origin: the gap closes.

**End states.** A finite chain in the topological phase has a **zero-energy state at each end**, living on one sublattice. Picture the extreme case $v = 0$: every atom is bonded to its neighbour in the **next** cell, so the first and last atoms are left with no partner. This is the simplest **bulk–boundary correspondence**: the number of protected edge states equals the change of the bulk invariant across the edge. The [*SSH chain*](/materials/berry-phase-and-band-topology/#lab-ssh_lab) lab shows them appear and vanish as $v/w$ crosses 1. Polyacetylene, cold atoms and photonic lattices realise it.

## Pumping and anomalous velocity

**The Thouless pump.** Vary a 1D insulator's Hamiltonian slowly and periodically in time. Treat time as a second momentum: $(k, t)$ forms a torus. The charge moved along the chain in one cycle equals the **Chern number** on that torus: an exact integer, whatever the details, as long as the gap stays open. Quantised pumping was seen with cold atoms in 2016; it is the moving-picture version of the quantum Hall effect.

**Anomalous velocity.** Berry curvature changes how electrons move. The semiclassical velocity ([*Semiclassical Electron Dynamics*](/solid/semiclassical-electron-dynamics/)) gains an extra term:

$$
\dot{\mathbf r} = \frac{1}{\hbar}\nabla_{\mathbf k}E_n - \dot{\mathbf k}\times\boldsymbol\Omega_n(\mathbf k) .
$$

An electric field changes $\mathbf k$, and the curvature then pushes the electron **sideways**, with no magnetic field at all. Summed over occupied states this gives the intrinsic **anomalous Hall effect** of ferromagnets,

$$
\sigma_{xy} = -\frac{e^2}{\hbar}\int\frac{d^3k}{(2\pi)^3}\sum_nf_n\,\Omega_n^{xy},
$$

and in materials with two valleys, a **valley Hall effect**. For a filled 2D band the integral is just the Chern number: $\sigma_{xy} = Ce^2/h$, the quantum Hall effect without Landau levels (next chapters).

<div class="takeaways">
<h6>Key takeaways</h6>

1. Berry phase $\gamma=\oint\mathbf A\cdot d\boldsymbol\lambda$, curvature $\Omega=\nabla\times\mathbf A$; degeneracies act as monopoles.
2. Chern number $C=\frac1{2\pi}\int_{\rm BZ}\Omega\,d^2k\in\mathbb Z$; it changes only when a gap closes.
3. Two bands: $C$ counts how often $\hat{\mathbf d}(\mathbf k)$ wraps the sphere; time reversal forces $C=0$.
4. Zak phase = polarisation (mod e); the SSH winding number predicts zero-energy end states.
5. Thouless pumps move $C$ charges per cycle; the anomalous velocity $-\dot{\mathbf k}\times\Omega$ gives anomalous Hall effects.

</div>
