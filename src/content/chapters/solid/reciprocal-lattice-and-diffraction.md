---
title: "Reciprocal Lattice and Diffraction"
key: "Reciprocal Lattice and Diffraction"
part: "solid"
order: 3
summary: "The reciprocal lattice and Brillouin zones, the Bragg and von Laue conditions and why they agree, the Ewald sphere, structure factors and extinction rules, thermal vibrations, and X-ray, neutron and electron diffraction."
plain: "Shine X-rays on a crystal and they come out only in certain sharp directions, because waves scattered from the regularly spaced atoms add up in some directions and cancel in all others. The set of allowed directions forms a second lattice, the reciprocal lattice, which is the natural home of wavevectors. The brightness of each spot tells you what sits inside the unit cell. This is how almost every crystal structure, from salt to DNA, has been solved."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 5–6", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 2", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 4"]
labs: ["diffraction_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=reciprocal-lattice-and-diffraction"
---
## The reciprocal lattice

**Definition.** The **reciprocal lattice** is the set of wavevectors $\mathbf K$ whose plane waves $e^{i\mathbf K\cdot\mathbf r}$ repeat with the crystal: they take the same value at every lattice point,

$$
e^{i\mathbf K\cdot\mathbf R} = 1\quad\text{for every lattice vector } \mathbf R .
$$

It is itself a lattice, with primitive vectors

$$
\mathbf b_1 = 2\pi\frac{\mathbf a_2\times\mathbf a_3}{\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)}\ \ (\text{and cyclically for }\mathbf b_2, \mathbf b_3),\qquad \mathbf a_i\cdot\mathbf b_j = 2\pi\delta_{ij} .
$$

($\delta_{ij}$ is 1 if $i = j$, else 0.) Each $\mathbf b_j$ is perpendicular to the two $\mathbf a$'s with different labels. Then for $\mathbf K = h\mathbf b_1 + k\mathbf b_2 + l\mathbf b_3$ and $\mathbf R = n_1\mathbf a_1 + \cdots$, we get $\mathbf K\cdot\mathbf R = 2\pi(hn_1 + kn_2 + ln_3)$, a multiple of $2\pi$. ✓

**Examples.** Simple cubic of side $a$ ↔ simple cubic of side $2\pi/a$. **fcc ↔ bcc**: the reciprocal of fcc with cube side $a$ is bcc with cube side $4\pi/a$, and vice versa. The reciprocal of the reciprocal is the original. The volume of its primitive cell is $(2\pi)^3/v$.

**Why it matters.** Anything with the crystal's periodicity, such as the electron density, can be written as a Fourier series using **only** reciprocal-lattice wavevectors:

$$
n(\mathbf r) = \sum_{\mathbf K}n_{\mathbf K}e^{i\mathbf K\cdot\mathbf r} .
$$

Each family of lattice planes corresponds to the shortest reciprocal vector perpendicular to it, with plane spacing $d = 2\pi/|\mathbf K|$.

**Brillouin zones.** The Wigner–Seitz cell of the reciprocal lattice is the **first Brillouin zone**: a truncated octahedron for fcc, a rhombic dodecahedron for bcc. Its special points have standard names ($\Gamma$ at the centre; X, L, K, W for fcc) used in every band-structure plot.

## Bragg and von Laue

**Bragg's picture (1913).** Treat each family of planes as a weak mirror. Waves reflected from neighbouring planes travel extra distance $2d\sin\theta$ ($\theta$ is the angle between the beam and the planes). They add up when that extra path is a whole number of wavelengths:

$$
2d\sin\theta = n\lambda .
$$

**Von Laue's picture.** Each lattice point scatters an incoming wave of wavevector $\mathbf k$ into an outgoing wave $\mathbf k'$ of the same length (elastic scattering). The wave from the point at $\mathbf R$ picks up an extra phase $(\mathbf k' - \mathbf k)\cdot\mathbf R$. All points add in step if this is a multiple of $2\pi$ for every $\mathbf R$, which is exactly the definition of the reciprocal lattice:

$$
\mathbf k' - \mathbf k = \mathbf K .
$$

**They are the same.** Squaring $\mathbf k' = \mathbf k + \mathbf K$ with $|\mathbf k'| = |\mathbf k|$ gives $\mathbf k\cdot\hat{\mathbf K} = -\frac12K$: the tip of the wavevector must lie on a **Bragg plane**, the plane bisecting a reciprocal vector at right angles. Using $|\mathbf K| = 2\pi n/d$ and $\mathbf k\cdot\hat{\mathbf K} = k\sin\theta$ turns this into Bragg's law. The Brillouin-zone faces are exactly these Bragg planes, which is why electrons with wavevectors there are strongly scattered and **energy gaps open** ([*Nearly Free Electrons and Tight Binding*](/solid/nearly-free-electrons-and-tight-binding/)).

**The Ewald sphere.** Draw a sphere of radius $k$ in reciprocal space, passing through the origin. A diffraction spot appears for every reciprocal-lattice point that lies on its surface. For a fixed crystal and a single wavelength this is rare, so experiments vary something:
- the wavelength (the **Laue method**, using white X-rays);
- the crystal orientation (the **rotating-crystal** method);
- or use a powder of randomly oriented grains (**Debye–Scherrer**), giving rings at angles $2\theta$ with $K = 2k\sin\theta$.

## What's inside the cell: structure factors

With several atoms per cell (atom $j$ at position $\mathbf d_j$), the waves they scatter interfere. The amplitude of the spot at $\mathbf K$ is proportional to the **structure factor**

$$
S_{\mathbf K} = \sum_jf_j(\mathbf K)\,e^{-i\mathbf K\cdot\mathbf d_j},\qquad f_j(\mathbf K) = \int n_j(\mathbf r)e^{-i\mathbf K\cdot\mathbf r}\,d^3r,
$$

and the spot's brightness to $|S_{\mathbf K}|^2$. The **atomic form factor** $f_j$ is the Fourier transform of atom $j$'s electron cloud: equal to its number of electrons at $\mathbf K = 0$ and falling off at large $K$.

**Missing spots (extinction rules)** reveal the structure.
- **bcc** viewed as simple cubic with atoms at $0$ and $\frac a2(1,1,1)$: $S = f[1 + e^{-i\pi(h+k+l)}] = f[1 + (-1)^{h+k+l}]$. Spots with odd $h + k + l$ vanish; the survivors form an fcc lattice, as they must.
- **fcc** (four atoms per cube): spots survive only if $h, k, l$ are all even or all odd.
- **Diamond** adds a factor $1 + i^{h+k+l}$, which also kills $h + k + l = 4m + 2$, such as (200).
- **NaCl**: $S = f_{\rm Na} + (-1)^{h+k+l}f_{\rm Cl}$. In **KCl**, K⁺ and Cl⁻ have the same number of electrons, so the odd spots nearly vanish and KCl looks like a simple cubic crystal of side $a/2$.

**Thermal vibrations** don't blur the spots. They make them weaker by the **Debye–Waller factor** $e^{-2W}$, with $2W = \langle(\mathbf K\cdot\mathbf u)^2\rangle$ ($\mathbf u$ is an atom's displacement), and move the lost intensity into a diffuse background. Sharp spots survive right up to melting.

## Probes and the phase problem

- **X-rays** (wavelength ~1 Å, energy ~10 keV) scatter from **electrons**: they see electron density. Synchrotrons and X-ray free-electron lasers provide intense, tunable, even femtosecond pulses.
- **Neutrons** (thermal, ~1–2 Å, ~25 meV) scatter from **nuclei**, with strengths that vary irregularly between isotopes (hydrogen and deuterium differ hugely, and light atoms are visible), and through their magnetic moment from electron **spins**: the main tool for magnetic structures. Their energy matches lattice vibrations, so inelastic neutron scattering measures excitation spectra ([*Lattice Vibrations and Phonons*](/solid/lattice-vibrations-and-phonons/)).
- **Electrons** interact strongly and probe surfaces (LEED, RHEED) or thin films (transmission electron diffraction).

**The phase problem.** A detector records brightness $|S_{\mathbf K}|^2$ but not the phase of $S_{\mathbf K}$, so the electron density can't simply be Fourier-transformed back. Crystallographers recover the phases with Patterson maps, "direct methods" (Hauptman and Karle, Nobel 1985), heavy-atom substitution and anomalous scattering near absorption edges. This solved NaCl (1913), DNA (1953) and myoglobin (1958), and solves proteins and new materials daily.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Reciprocal lattice: $e^{i\mathbf K\cdot\mathbf R}=1$, $\mathbf a_i\cdot\mathbf b_j=2\pi\delta_{ij}$; fcc ↔ bcc.
2. Diffraction when $\mathbf k'-\mathbf k=\mathbf K$, equivalent to $2d\sin\theta=n\lambda$; zone faces are Bragg planes.
3. Spot brightness ∝ $|S_{\mathbf K}|^2$ with $S=\sum_jf_je^{-i\mathbf K\cdot\mathbf d_j}$; extinction rules identify the lattice.
4. Thermal vibrations weaken spots (Debye–Waller) but don't broaden them.
5. X-rays see electrons, neutrons see nuclei and spins; only brightness is measured (the phase problem).

</div>
