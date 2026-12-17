---
title: "Josephson Effects"
key: "Josephson Effects"
part: "supercond"
order: 5
summary: "The DC and AC Josephson relations, the Ambegaokar–Baratoff critical current, Fraunhofer patterns and SQUIDs, the RSJ and RCSJ models with the tilted washboard, hysteresis and Shapiro steps, and the Josephson voltage standard."
plain: "Two superconductors separated by a thin barrier let a supercurrent flow with no voltage at all, set by the difference between their quantum phases. Apply a voltage and the current oscillates at a frequency fixed by fundamental constants, half a terahertz per millivolt. These effects give the world's voltage standard, the most sensitive magnetometers, and the nonlinear element at the heart of superconducting quantum computers."
refs: ["N. B. Kopnin, *Introduction to the Theory of Superconductivity* (lecture notes, Cryocourse, Helsinki, 2009), ch. 4", "M. Tinkham, *Introduction to Superconductivity*, 2nd ed. (McGraw-Hill, 1996), ch. 6", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 10"]
labs: ["josephson_lab"]
minutes: 5
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=josephson-effects"
---
## The two Josephson relations

**Pairs tunnel too.** Josephson (1962), then a student, predicted that Cooper pairs tunnel **coherently** between two superconductors through a thin barrier. Each side has its own condensate phase, $\theta_1$ and $\theta_2$ ([*Superconductivity*](/supercond/superconductivity/)). What matters is their difference, made gauge-invariant by including the vector potential:

$$
\varphi = \theta_2 - \theta_1 - \frac{2e}{\hbar}\int_1^2\mathbf A\cdot d\mathbf l .
$$

Then

$$
I = I_c\sin\varphi,\qquad \frac{d\varphi}{dt} = \frac{2eV}{\hbar} .
$$

**DC Josephson effect.** With no voltage, $\varphi$ stays fixed and a supercurrent up to $I_c$ (the **critical current**) flows with **zero voltage**.

**AC Josephson effect.** Hold a constant voltage $V$: the phase winds steadily, $\varphi = \varphi_0 + 2eVt/\hbar$, and the current oscillates at

$$
f = \frac{2e}{h}V = 483.6\ \text{GHz per mV} .
$$

A junction is a voltage-to-frequency converter fixed by fundamental constants.

**How big is $I_c$?** For a tunnel junction between identical BCS superconductors, Ambegaokar and Baratoff found $I_cR_N = \frac{\pi\Delta(T)}{2e}\tanh\frac{\Delta(T)}{2k_BT}$, about $\pi\Delta/2e$ at $T = 0$ ($R_N$ is the junction's normal-state resistance).

## Energy and inductance

**Stored energy.** Work done by the current source, $\int IV\,dt$, with $V = (\hbar/2e)\dot\varphi$, gives the junction an energy

$$
U(\varphi) = -E_J\cos\varphi,\qquad E_J = \frac{\hbar I_c}{2e} .
$$

$E_J$ is the **Josephson energy**: a potential with minima at $\varphi = 0, 2\pi, \dots$

**A nonlinear inductor.** Differentiate $I = I_c\sin\varphi$ in time and use $\dot\varphi = 2eV/\hbar$: $\dot I = I_c\cos\varphi\,(2eV/\hbar)$, i.e. $V = L_J\dot I$ with

$$
L_J = \frac{\hbar}{2eI_c\cos\varphi} .
$$

An inductance that depends on the current through it, and has no resistance: the key ingredient of superconducting qubits ([*Superconducting Qubits*](/supercond/superconducting-qubits/)) and quantum-limited parametric amplifiers.

## Interference: Fraunhofer patterns and SQUIDs

**One wide junction.** A magnetic field through the junction makes $\varphi$ vary linearly across its width. Adding up $I_c\sin\varphi$ across the width is exactly the sum behind single-slit diffraction of light, so the maximum current is

$$
I_c(\Phi) = I_{c0}\left|\frac{\sin(\pi\Phi/\Phi_0)}{\pi\Phi/\Phi_0}\right|,
$$

with $\Phi$ the flux through the junction and $\Phi_0 = h/2e$: a **Fraunhofer pattern**, with zeros at every whole flux quantum.

**Two junctions in a loop: the SQUID.** The two paths around a loop interfere like a double slit:

$$
I_c(\Phi) = 2I_0\left|\cos\frac{\pi\Phi}{\Phi_0}\right|,
$$

repeating with every flux quantum threading the loop. Biased just above $I_c$, the voltage across this **DC SQUID** swings with flux. SQUIDs resolve a millionth of a flux quantum per root hertz, fields below a femtotesla: they record brain activity (magnetoencephalography), map rocks and fields at the microscale, and read out cryogenic detectors.

**A landmark.** Tsuei and Kirtley used a ring of three crystal grains to trap a **half** flux quantum, possible only if the pair wavefunction changes sign with direction: proof of d-wave pairing in cuprates ([*Unconventional and High-Temperature Superconductors*](/supercond/unconventional-and-high-temperature-superconductors/)).

## Real junctions: the tilted washboard

**The circuit.** A real junction has a resistance $R$ and capacitance $C$ in parallel with the ideal Josephson element (the resistively and capacitively shunted junction, **RCSJ**). Kirchhoff's law with $V = (\hbar/2e)\dot\varphi$ gives

$$
\frac{\hbar C}{2e}\ddot\varphi + \frac{\hbar}{2eR}\dot\varphi + I_c\sin\varphi = I .
$$

**A ball on a washboard.** This is Newton's law for a particle at position $\varphi$, with mass $\propto C$, friction $\propto1/R$, in a **tilted washboard** potential

$$
U(\varphi) = -E_J\cos\varphi - \frac{\hbar I}{2e}\varphi .
$$

The bias current $I$ sets the tilt. Below $I_c$ the wells survive and the ball sits still: $\dot\varphi = 0$, **zero voltage**. Above $I_c$ the wells vanish and the ball rolls: a running phase is a **voltage**.

- **Overdamped** (small capacitance; Stewart–McCumber parameter $\beta_c = 2eI_cR^2C/\hbar\ll1$): the average voltage is $\bar V = R\sqrt{I^2 - I_c^2}$ for $I > I_c$. No hysteresis.
- **Underdamped** ($\beta_c\gg1$): once rolling, the ball's inertia keeps it going even when the tilt is reduced below $I_c$, until a much smaller **retrapping** current. The $I$–$V$ curve is **hysteretic**, typical of tunnel junctions.

## Shapiro steps and the voltage standard

**Locking to microwaves.** Shine microwaves of frequency $f$ on the junction. The phase can lock to the drive, advancing by $2\pi n$ per cycle, so the average voltage is pinned at

$$
V_n = n\,\frac{hf}{2e} .
$$

The $I$–$V$ curve shows flat **Shapiro steps** at these voltages, whose positions depend **only on $f$ and fundamental constants**: not on the material, the temperature or the junction.

**The volt.** Arrays of about $10^5$ junctions produce 10 V accurate to $10^{-10}$, the world's **voltage standard**. Since 2019 the SI defines the Josephson constant $K_J = 2e/h$ as exact. The [*Josephson junction*](/supercond/josephson-effects/#lab-josephson_lab) lab integrates the RSJ equation and shows the steps.

**Fluctuations.** Thermal noise can kick the ball over a barrier before $I = I_c$, rounding the curve and making the switching current random. At low temperature the ball escapes instead by **quantum tunnelling**, the subject of the next chapter. In thin wires, **phase slips** (where superconductivity briefly collapses and the phase unwinds by $2\pi$) give a small resistance even below $T_c$.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $I=I_c\sin\varphi$, $\dot\varphi=2eV/\hbar$: 483.6 GHz per mV; $I_cR_N\approx\pi\Delta/2e$.
2. $E_J=\hbar I_c/2e$; nonlinear inductance $L_J=\hbar/2eI_c\cos\varphi$.
3. Fraunhofer $|\sin x/x|$ for one junction, SQUID $|\cos(\pi\Phi/\Phi_0)|$ for two.
4. RCSJ tilted washboard: overdamped $\bar V=R\sqrt{I^2-I_c^2}$; underdamped junctions are hysteretic.
5. Shapiro steps $V_n=nhf/2e$ define the volt.

</div>
