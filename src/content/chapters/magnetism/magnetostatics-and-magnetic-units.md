---
title: "Magnetostatics and Magnetic Units"
key: "Magnetostatics and Magnetic Units"
part: "magnetism"
order: 1
summary: "Magnetic moments and the Bohr magneton, the fields B, H and M, demagnetising fields and shape anisotropy, energy, forces and torques, hysteresis loops, units, and why classical physics predicts no magnetism at all."
plain: "Every magnet is made of tiny circulating currents and spinning electrons, each acting as a small compass needle. Adding them up gives the magnetisation of a material. Magnets also make fields that act back on themselves, which is why the shape of a magnet matters as much as what it is made of. A surprising theorem says classical physics predicts no magnetism whatsoever; every magnet is a quantum object."
refs: ["J. M. D. Coey, *Magnetism and Magnetic Materials* (Cambridge, 2010), ch. 1–2", "N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 31"]
labs: ["demag_lab"]
minutes: 6
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=magnetostatics-and-magnetic-units"
---
## Magnetic moments

**A current loop is a tiny magnet.** A loop of area $A$ carrying current $I$ has a **magnetic moment** $\mathfrak m = IA$ (units A m²), pointing perpendicular to the loop.

**The natural unit.** An electron going round a hydrogen-like orbit with angular momentum $\hbar$ is such a loop. Its moment is the **Bohr magneton**:

$$
\mu_B = \frac{e\hbar}{2m_e} = 9.274\times10^{-24}\ \text{A m}^2 .
$$

**Moments are angular momenta.** In general $\mathfrak m = \gamma\mathbf L$, with **gyromagnetic ratio** $\gamma = -e/2m_e$ for orbital motion. Electron **spin** has almost exactly twice that ratio: its "g-factor" is $g\approx2.0023$.

**Precession.** In a field $\mathbf B$ a moment feels a torque $\mathfrak m\times\mathbf B$. Because the moment is tied to angular momentum, it doesn't simply swing into line: it **precesses** around the field like a spinning top, at the **Larmor frequency**

$$
\omega_L = \gamma B :
$$

28 GHz per tesla for electron spins, 42.6 MHz per tesla for protons (the basis of MRI).

The **Einstein–de Haas effect** proved the link: reversing the magnetisation of a hanging iron rod makes it twist, because its electrons' angular momentum flips.

## The three fields: B, H and M

The **magnetisation** $\mathbf M$ is the magnetic moment per unit volume (A/m). It is related to the two magnetic fields by

$$
\mathbf B = \mu_0(\mathbf H + \mathbf M),\qquad \nabla\cdot\mathbf B = 0,\qquad \nabla\times\mathbf H = \mathbf j_{\rm free} .
$$

($\mu_0 = 4\pi\times10^{-7}$ T m/A.)
- $\mathbf B$ (tesla) is the field that pushes on moving charges and moments.
- $\mathbf H$ (A/m) is the field we control with currents in wires, plus the field the magnet makes itself.

**Magnetic "charges".** A magnetised body acts as if it carried magnetic charge $\rho_m = -\nabla\cdot\mathbf M$ inside and $\sigma_m = \mathbf M\cdot\hat n$ on its surface (where $\hat n$ is the outward normal). These fictitious charges are the source of $\mathbf H$, just as electric charges are the source of $\mathbf E$.

**Susceptibility.** In many materials $\mathbf M = \chi\mathbf H$, with a dimensionless **susceptibility** $\chi$:
- about $-10^{-5}$ for **diamagnets** (weakly repelled);
- $+10^{-5}$ to $10^{-3}$ for **paramagnets** (weakly attracted);
- up to $10^5$ for soft **ferromagnets**.

**Units.** Much of the literature uses cgs units: $\mathbf B = \mathbf H + 4\pi\mathbf M$, 1 tesla = $10^4$ gauss, 1 A/m = $4\pi\times10^{-3}$ oersted, and $\chi_{\rm SI} = 4\pi\chi_{\rm cgs}$.

## The demagnetising field

**A magnet's own field fights it.** Inside a uniformly magnetised ellipsoid the surface "charges" make a uniform field pointing **against** $\mathbf M$:

$$
\mathbf H_d = -\mathcal N\mathbf M,\qquad \mathcal N_x + \mathcal N_y + \mathcal N_z = 1 .
$$

The **demagnetising factor** $\mathcal N$ depends only on shape:
- sphere: $\mathcal N = \frac13$ in every direction;
- long needle along its axis: $\mathcal N\approx0$ (the charges are far apart at the tips);
- thin film magnetised perpendicular to its plane: $\mathcal N\approx1$ (big charged faces close together).

So the field inside is $\mathbf H = \mathbf H_{\rm applied} - \mathcal N\mathbf M$, and measured susceptibilities must be corrected: $\chi_{\rm measured} = \chi/(1 + \mathcal N\chi)$, which can never exceed $1/\mathcal N$.

**Shape anisotropy.** The energy stored in this self-field is

$$
E_d = \frac12\mu_0\mathcal N M^2V .
$$

Because $\mathcal N$ depends on direction, so does $E_d$: a thin film prefers to be magnetised in its plane, a needle along its length. Lowering $E_d$ is what makes big magnets break into **domains** ([*Micromagnetism, Domains and Hysteresis*](/magnetism/micromagnetism-domains-and-hysteresis/)).

## Energy, force and torque

A moment in an external field has energy

$$
E = -\mathfrak m\cdot\mathbf B,
$$

lowest when aligned. It feels a torque $\mathfrak m\times\mathbf B$ and, in a field that varies in space, a **force** $\nabla(\mathfrak m\cdot\mathbf B)$. Stern–Gerlach magnets, magnetic levitation and magnetic separation all use field gradients.

**Two moments** interact through the dipole–dipole energy

$$
E_{12} = \frac{\mu_0}{4\pi r^3}\Big[\mathfrak m_1\cdot\mathfrak m_2 - 3(\mathfrak m_1\cdot\hat r)(\mathfrak m_2\cdot\hat r)\Big] .
$$

Between neighbouring atomic moments this is only about 1 K worth of energy: **far** too weak to keep iron magnetised up to 1043 K. The real cause is quantum mechanical: exchange ([*Exchange Interactions*](/magnetism/exchange-interactions/)).

## Hysteresis loops

In a ferromagnet, $M$ depends on the field's history, not just its present value. Cycling $H$ traces a **hysteresis loop**, described by three numbers:
- the **saturation magnetisation** $M_s$ (everything aligned);
- the **remanence** $M_r$, what is left at $H = 0$;
- the **coercivity** $H_c$, the reverse field needed to bring $M$ back to zero.

**Soft magnets** ($H_c < 10^3$ A/m: silicon steel, permalloy, ferrites) are easy to flip; they guide flux in transformers and motors. **Hard magnets** ($H_c > 10^5$ A/m: NdFeB, SmCo, hexaferrites) resist demagnetisation and store energy; their figure of merit is the **energy product** $(BH)_{\max}$, which can never exceed $\mu_0M_s^2/4$.

Over a hundred thousand tonnes of permanent magnets are made each year; a modern home contains hundreds of magnets and billions of magnetic bits.

## Magnetism is quantum: Bohr–van Leeuwen

**A startling theorem (Bohr, 1911; van Leeuwen, 1919).** In classical physics a magnetic field enters the energy only through the combination $\mathbf p - q\mathbf A$ (momentum minus charge times vector potential). In the classical partition function you integrate over all momenta $\mathbf p$, so you can simply shift the integration variable to $\mathbf p' = \mathbf p - q\mathbf A$, and the field **disappears**. The free energy is then independent of $\mathbf B$, so the equilibrium magnetisation of **any** classical system is **zero**.

**Conclusion:** diamagnetism, paramagnetism and ferromagnetism all need quantum mechanics: quantised angular momentum, spin, and the Pauli principle that creates exchange. Every fridge magnet is a macroscopic quantum object.

<div class="takeaways">
<h6>Key takeaways</h6>

1. $\mu_B=e\hbar/2m_e=9.27\times10^{-24}$ A m²; spin $g\approx2$; Larmor precession 28 GHz/T for electrons.
2. $\mathbf B=\mu_0(\mathbf H+\mathbf M)$; magnetic 'charges' $-\nabla\cdot\mathbf M$ are the source of $\mathbf H$.
3. Demagnetising field $-\mathcal N\mathbf M$ with $\sum\mathcal N=1$; its energy $\frac12\mu_0\mathcal NM^2V$ gives shape anisotropy.
4. Hysteresis: $M_s$, $M_r$, $H_c$; soft versus hard magnets; $(BH)_{\max}\le\mu_0M_s^2/4$.
5. Classical statistical mechanics gives zero magnetisation: all magnetism is quantum.

</div>
