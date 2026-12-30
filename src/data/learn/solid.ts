import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "free-electrons-in-metals": {
    needs: ["mechanics/identical-particles"],
    simple: r`Inside a metal, some electrons have left their atoms and wander freely. That is why metals conduct electricity and heat, and why they shine.

You might picture a gas in a box. But electrons obey Pauli's rule: no two in the same state. So they must fill the energies from the bottom up, like water in a tank. The top ones race around at about one percent of the speed of light, even at the coldest temperature.

Only the few at the surface of the tank can take part in anything. All the others have no free place to go. This one idea explains most of what metals do.`,
    deeper: { t: "The Wiedemann–Franz law and its luck", x: r`Heat and charge are carried by the same electrons, so $\kappa/\sigma T = L = \tfrac{\pi^2}{3}\big(\tfrac{k_B}e\big)^2 = 2.44\times10^{-8}\ \mathrm{W\Omega/K^2}$. Drude got nearly the right value by accident: he used a heat capacity about 100 times too large and a squared speed about 100 times too small. The law holds when collisions are elastic, at low and at high temperatures. In between, phonons with small momentum relax heat but not charge, and $L$ dips. A clear break at $T\to0$ would mean that the carriers are not ordinary electron-like quasiparticles.` },
    worked: { q: r`Copper has a resistivity of $1.7\times10^{-8}\ \Omega$m and $8.5\times10^{28}$ electrons per m³. Find the time between collisions and the mean free path.`, s: [r`$\tau = m/(ne^2\rho)$.`, r`$= 9.11\times10^{-31}/(8.5\times10^{28}\times2.57\times10^{-38}\times1.7\times10^{-8}) = 2.5\times10^{-14}$ s.`, r`Multiply by the Fermi velocity $1.57\times10^6$ m/s.`], a: r`$\ell\approx39$ nm: more than a hundred atoms. The electrons do not bump into the ions of a perfect lattice at all.` },
    quiz: [
      { q: r`What is copper's Fermi energy ($n=8.49\times10^{28}\ \mathrm{m^{-3}}$) as a temperature, in units of $10^4$ K?`, n: 8.17, unit: r`$\times10^4$ K`, why: r`$E_F/k_B$ with $E_F=7.04$ eV.`, calc: "hbar**2/(2*me)*(3*pi**2*8.49e28)**(2/3)/kB/1e4" },
      { q: r`Why is the electrons' heat capacity so small?`, o: ["They are light", "Only those near the Fermi surface can be excited", "They move too fast", "They have no spin"], a: 1, why: r`A fraction of about $T/T_F$ takes part, below 1% at room temperature.` },
      { q: r`What is the Lorenz number in units of $10^{-8}\ \mathrm{W\Omega/K^2}$?`, n: 2.443, unit: r`$\times10^{-8}$`, why: r`$\tfrac{\pi^2}3(k_B/e)^2$.`, calc: "pi**2/3*(kB/e)**2*1e8" },
      { q: r`An electric field of 1 V/m drives a current in copper ($\tau=2.5\times10^{-14}$ s). What is the drift speed, in mm/s?`, n: 4.4, tol: 0.04, unit: "mm/s", why: r`$eE\tau/m$, a snail's pace next to the Fermi velocity.`, calc: "e*2.5e-14/me*1000" },
    ],
    story: { y: 1927, t: "Sommerfeld revises Drude", x: r`Paul Drude had explained metals in 1900 with a gas of electrons, only three years after the electron was discovered. One thing never fitted: the electrons should soak up heat like any other gas, and they do not. Arnold Sommerfeld gave the old model the new quantum statistics, and within months the puzzle was gone. Among the students who worked with him were Heisenberg, Pauli, Bethe and Debye.` },
  },
  "crystal-lattices-and-symmetry": {
    needs: ["foundations/vectors-and-inner-products"],
    simple: r`A crystal is a pattern that repeats, like wallpaper in three dimensions. Salt, diamond, snow and steel are all built this way: a small group of atoms, copied again and again at equal steps.

Such patterns can only have certain symmetries. You can tile a floor with triangles, squares or hexagons, but not with pentagons. So nobody believed that a crystal could have fivefold symmetry.

In 1982 one was found that did. It never repeats exactly, and yet it is perfectly ordered. The whole definition of a crystal had to be changed.`,
    deeper: { t: "Why no fivefold crystals", x: r`A rotation that maps a lattice onto itself is, in the lattice's own basis, a matrix of integers. So its trace is an integer. In an ordinary basis the trace is $1+2\cos\theta$. Therefore $2\cos\theta\in\{-2,-1,0,1,2\}$, which allows only 1-, 2-, 3-, 4- and 6-fold axes. Quasicrystals escape because they are not periodic in three dimensions. They can be described as slices through a periodic lattice in **six** dimensions, where a fivefold integer matrix does exist. Their diffraction spots need six integers in place of three.` },
    worked: { q: r`How densely are spheres packed in the fcc structure?`, s: [r`4 atoms per cubic cell of side $a$.`, r`They touch along the face diagonal: $4R=\sqrt2a$, so $R=\tfrac{\sqrt2}{4}a$.`, r`$4\times\tfrac43\pi R^3/a^3 = \tfrac{16\pi}{3}\cdot\tfrac{2\sqrt2}{64}$.`], a: r`$\tfrac{\pi}{3\sqrt2} = 74\%$. Kepler guessed in 1611 that nothing is denser. The proof was completed in 1998 and checked by computer in 2014.` },
    quiz: [
      { q: r`How many Bravais lattices are there in three dimensions?`, n: 14, tol: 0.001, why: r`And 230 space groups, once you count what sits on the lattice.`, calc: "14" },
      { q: r`What is the packing fraction of bcc, in %?`, n: 68.0, tol: 0.01, unit: "%", why: r`$\tfrac{\sqrt3\pi}8$.`, calc: "100*sqrt(3)*pi/8" },
      { q: r`Which plane cuts the axes at $a$, $2a$ and never $z$?`, o: ["(120)", "(210)", "(211)", "(012)"], a: 1, why: r`Take reciprocals $1,\tfrac12,0$ and clear fractions.` },
      { q: r`What is the spacing of the (111) planes of a cubic crystal with $a=0.3615$ nm (copper), in nm?`, n: 0.2087, unit: "nm", why: r`$a/\sqrt{h^2+k^2+l^2}$.`, calc: "0.3615/sqrt(3)" },
      { q: r`How many atoms are in the cubic cell of diamond?`, n: 8, tol: 0.001, why: r`An fcc lattice (4) with two atoms at each point.`, calc: "4*2" },
    ],
    story: { y: 1982, t: "There is no such animal", x: r`On 8 April 1982 Dan Shechtman saw ten bright spots in a circle in his electron microscope, a symmetry that every textbook declared impossible. "Eyn chaya kazo," he said to himself in Hebrew: there is no such creature. His group leader handed him a textbook on diffraction and asked him to leave the team. Linus Pauling said there were no quasicrystals, only quasi-scientists. In 2011 Shechtman received the Nobel Prize alone.` },
  },
  "reciprocal-lattice-and-diffraction": {
    needs: ["solid/crystal-lattices-and-symmetry", "foundations/complex-numbers"],
    simple: r`Atoms are far too small to see with light. But send X-rays through a crystal, and out come sharp beams in special directions. The rows of atoms act like a stack of half-mirrors. In most directions the reflections cancel. In a few, all of them add up.

From the directions you can work out how the atoms are arranged. This is how the structures of salt, of proteins and of DNA were found.

To make sense of the spots, physicists use a second, imaginary lattice: the **reciprocal lattice**. Each of its points is one possible spot.`,
    deeper: { t: "The phase problem", x: r`The amplitude at a spot is $F_{\vec G} = \sum_jf_je^{-i\vec G\cdot\vec r_j}$, and the electron density is its Fourier sum. But a detector records only $|F|^2$: all phases are lost, and they carry most of the information. Several ways out exist. For small molecules, the density must be positive and made of atoms, which creates statistical relations between the phases (direct methods, Hauptman and Karle). For proteins, one swaps in heavy atoms or tunes the energy through an absorption edge. Today a predicted structure often gives good starting phases.` },
    worked: { q: r`Show which reflections of a bcc crystal are missing.`, s: [r`Atoms at $(0,0,0)$ and $(\tfrac12,\tfrac12,\tfrac12)$.`, r`$F = f\big(1+e^{-i\pi(h+k+l)}\big)$.`, r`$F=2f$ if $h+k+l$ is even and 0 if it is odd.`], a: r`(100) and (111) are missing; (110) and (200) are present. In fcc the indices must be all even or all odd.` },
    quiz: [
      { q: r`Copper Kα X-rays (0.15406 nm) fall on planes 0.2087 nm apart. What is $2\theta$, in degrees?`, n: 43.3, tol: 0.01, unit: "°", why: r`$\sin\theta=\lambda/2d$. This is copper's (111) line.`, calc: "2*asin(0.15406/(2*0.2087))*180/pi" },
      { q: r`The reciprocal lattice of fcc is…`, o: ["fcc", "bcc", "simple cubic", "hexagonal"], a: 1, why: r`And the other way round.` },
      { q: r`Which reflection is missing in bcc iron?`, o: ["(110)", "(200)", "(211)", "(111)"], a: 3, why: r`$1+1+1$ is odd.` },
      { q: r`Why are neutrons useful beside X-rays?`, o: ["They are cheaper", "They see light atoms and magnetism", "They need no reactor", "They travel faster"], a: 1, why: r`They scatter off nuclei and magnetic moments, and their energy matches that of phonons.` },
    ],
    story: { y: 1912, t: "One experiment, two questions answered", x: r`Max von Laue suggested to two young physicists in Munich that they shine X-rays through a crystal. The boss, Sommerfeld, thought it a waste of time, so they did it half in secret. The photographic plate showed a pattern of spots. In one stroke it proved that X-rays are waves **and** that crystals are regular arrays of atoms. Lawrence Bragg, aged 22, read the paper and found the simple law. He is still the youngest winner of a Nobel Prize in physics, at 25.` },
  },
  "bloch-s-theorem-and-energy-bands": {
    needs: ["solid/crystal-lattices-and-symmetry", "mechanics/one-dimensional-problems"],
    simple: r`An electron in a crystal passes millions of atoms. You might expect it to bounce off every one. It does not. In a perfectly regular crystal its wave fits the pattern and glides through as if nothing were there.

The regular pattern has one strong effect, though. It allows some energies and forbids others. The allowed ones form **bands**, the forbidden ones **gaps**.

If the electrons fill a band only partly, the material is a metal. If they fill bands completely, and the next one is far away, it is an insulator. That is the difference between copper and glass.`,
    deeper: { t: "Filling bands: a counting rule", x: r`Each band holds exactly $2N$ electrons for $N$ unit cells. So an **odd** number of electrons per cell must leave a band half full: a metal, if electrons do not interact strongly. An even number may give an insulator, if the bands do not overlap. Sodium (1), aluminium (3): metals. Diamond (8): insulator. Calcium (2) is a metal because its bands overlap. The rule fails for NiO or La₂CuO₄, which have an odd count and still insulate: these are Mott insulators, where the repulsion between electrons does the work.` },
    worked: { q: r`In the Kronig–Penney model with delta barriers, the bands follow from $\cos ka = \cos qa+P\,\dfrac{\sin qa}{qa}$. Where are the band edges when $P\to\infty$?`, s: [r`The right side must lie between $-1$ and $1$.`, r`For $P\to\infty$ this forces $\sin qa=0$, except in ever narrower intervals.`, r`So $qa=n\pi$.`], a: r`$E = \hbar^2\pi^2n^2/2ma^2$: the levels of separate boxes. For $P\to0$ you get the free electron back.` },
    quiz: [
      { q: r`Bloch's theorem says that the wavefunction is…`, o: ["constant", "a plane wave times a function with the period of the lattice", "zero at the atoms", "localised on one atom"], a: 1, why: r`$\psi_k = e^{ikx}u_k(x)$.` },
      { q: r`How many electrons fit into one band of a crystal with 1000 cells?`, n: 2000, tol: 0.001, why: r`One $k$ value per cell, times two spins.`, calc: "2*1000" },
      { q: r`What is the edge of the first Brillouin zone for $a=0.3$ nm, in nm⁻¹?`, n: 10.47, tol: 0.01, unit: r`$\mathrm{nm^{-1}}$`, why: r`$\pi/a$.`, calc: "pi/0.3" },
      { q: r`Three electrons per unit cell and weak interactions: the crystal must be…`, o: ["an insulator", "a semiconductor", "a metal", "a superconductor"], a: 2, why: r`A band is left half full.` },
    ],
    story: { y: 1928, t: "Bloch finds free passage", x: r`Felix Bloch was Heisenberg's first doctoral student. He asked how electrons can sneak past all the ions in a metal. "By straight Fourier analysis I found to my delight," he recalled, "that the wave differed from the plane wave of free electrons only by a periodic modulation. This was so simple that I didn't think it could be much of a discovery, but when I showed it to Heisenberg, he said right away: that's it!"` },
  },
  "nearly-free-electrons-and-tight-binding": {
    needs: ["solid/bloch-s-theorem-and-energy-bands", "mechanics/time-independent-perturbation-theory"],
    simple: r`There are two ways to picture electrons in a crystal. Start from free ones and add weak bumps: gaps open wherever the wave fits the spacing of the atoms. Or start from single atoms and let the electrons hop: each sharp level spreads into a band.

Both roads meet in the middle and tell the same story.

The hopping picture gives a famous result for a single sheet of carbon, **graphene**. Its electrons behave as if they had no mass at all. The easier the hop, the wider the band, and the lighter the electron feels.`,
    deeper: { t: "Graphene from two sublattices", x: r`With one orbital per carbon atom and hopping $t\approx2.7$ eV, $H(\vec k) = \begin{pmatrix}0&-tf(\vec k)\\-tf^*(\vec k)&0\end{pmatrix}$ with $f = \sum_je^{i\vec k\cdot\vec\delta_j}$ over three neighbours. $E = \pm t|f|$ vanishes at the two corners $K, K'$, and near them $|f|\approx\tfrac32ak$. So $E = \pm\hbar v_Fk$ with $v_F = \tfrac{3ta}{2\hbar}\approx9\times10^5$ m/s ($a=0.142$ nm). The crossing is protected by inversion times time reversal. Make the two atoms different, as in boron nitride, and a gap opens at once.` },
    worked: { q: r`For a chain with $E = -2t\cos ka$, find the band width and the effective mass at the bottom for $t=1$ eV, $a=0.3$ nm.`, s: [r`Width: from $-2t$ to $2t$, so $4t$.`, r`Near $k=0$: $E\approx-2t+ta^2k^2$, so $\tfrac{\hbar^2}{2m^*}=ta^2$.`, r`$m^* = \hbar^2/(2ta^2)$.`], a: r`4 eV wide and $m^* = 3.9\times10^{-31}$ kg $=0.42\,m_e$. Weaker hopping means a heavier electron.` },
    quiz: [
      { q: r`What is the band width of a simple cubic lattice with hopping $t=0.5$ eV, in eV?`, n: 6, tol: 0.005, unit: "eV", why: r`$12t$: each of 3 directions gives $4t$.`, calc: "12*0.5" },
      { q: r`What gap does a weak potential with Fourier component $U_G=0.2$ eV open, in eV?`, n: 0.4, tol: 0.01, unit: "eV", why: r`$2|U_G|$.`, calc: "2*0.2" },
      { q: r`What is $v_F$ in graphene for $t=2.7$ eV and $a=0.142$ nm, in units of $10^5$ m/s?`, n: 8.74, tol: 0.02, unit: r`$\times10^5$ m/s`, why: r`$3ta/2\hbar$.`, calc: "3*2.7*e*0.142e-9/(2*hbar)/1e5" },
      { q: r`Gaps open at a Brillouin-zone boundary because there…`, o: ["the electrons stop interacting", "waves $k$ and $k-G$ have the same energy and mix", "the density of states is zero", "the atoms are missing"], a: 1, why: r`Degenerate perturbation theory with two states.` },
    ],
  },
  "semiclassical-electron-dynamics": {
    needs: ["solid/nearly-free-electrons-and-tight-binding"],
    simple: r`Push an electron in a crystal and it answers as if it had a different mass, sometimes lighter, sometimes heavier, sometimes even **negative**: you push it forward and it slows down. The crystal does the rest.

An almost full band behaves in a surprising way too. The few empty places act like particles of positive charge. They are called **holes**, like bubbles in water that rise while the water sinks. Half of all electronics runs on holes.

And if you push steadily and nothing gets in the way, the electron does not speed up for ever. It swings back and forth.`,
    deeper: { t: "The anomalous velocity", x: r`The full semiclassical equations are $\dot{\vec r} = \tfrac1\hbar\nabla_kE-\dot{\vec k}\times\vec\Omega(\vec k)$ and $\hbar\dot{\vec k} = -e\vec E-e\dot{\vec r}\times\vec B$. The extra term contains the **Berry curvature** Ω of the band and was missing from textbooks for decades. In an electric field it drives a sideways current with no magnetic field at all. It vanishes only if the crystal has both inversion and time-reversal symmetry. In a filled band the sideways current is $\tfrac{e^2}{h}$ times the Chern number per unit field, and in a ferromagnet it causes the intrinsic anomalous Hall effect.` },
    worked: { q: r`How strong must a field be for Bloch oscillations to beat scattering: in a crystal with $a=0.3$ nm, and in a superlattice with $d=10$ nm? Take $\tau=0.3$ ps.`, s: [r`$\omega_B = eEa/\hbar$, and we need $\omega_B\tau>1$.`, r`$E>\hbar/(ea\tau)$.`, r`Crystal: $1.05\times10^{-34}/(1.6\times10^{-19}\times3\times10^{-10}\times3\times10^{-13})$.`], a: r`$7\times10^6$ V/m in the crystal, near breakdown, but only $2\times10^5$ V/m in the superlattice. That is where they were first seen, in 1992.` },
    quiz: [
      { q: r`The effective mass is given by…`, o: ["the slope of the band", "the curvature of the band", "the width of the gap", "the density of states only"], a: 1, why: r`$1/m^* = \tfrac{1}{\hbar^2}\tfrac{d^2E}{dk^2}$.` },
      { q: r`At which field (in $10^5$ V/m) is $\omega_B\tau=1$ in a 10 nm superlattice with $\tau=0.3$ ps?`, n: 2.19, tol: 0.03, unit: r`$\times10^5$ V/m`, why: r`$\hbar/ed\tau$.`, calc: "hbar/(e*1e-8*0.3e-12)/1e5" },
      { q: r`A completely filled band carries…`, o: ["no current", "a very large current", "only heat", "holes"], a: 0, why: r`For every electron with velocity $v$ there is one with $-v$, and a field just shifts them around.` },
      { q: r`The Hall coefficient of aluminium in strong fields is positive. This means…`, o: ["aluminium has positrons", "the carriers behave like holes", "the field was reversed", "no carriers move"], a: 1, why: r`Orbits around the empty part of a band turn the other way.` },
    ],
  },
  "transport-and-the-boltzmann-equation": {
    needs: ["solid/semiclassical-electron-dynamics"],
    simple: r`Electrons in a wire are pushed forward by the voltage and knocked off course by obstacles. The balance between the two is electrical resistance.

What are the obstacles? Not the atoms of a perfect crystal. It is the **flaws**: foreign atoms, missing atoms, and the trembling of the atoms with heat. Cool a pure metal and the trembling stops, so its resistance can fall a thousandfold. What remains comes from the flaws alone, and tells you how pure the metal is.

Heat a semiconductor instead, and its resistance falls, because more electrons are set free. That is a quick way to tell the two apart.`,
    deeper: { t: "Why T⁵?", x: r`At low temperature only phonons with $\hbar\omega\lesssim k_BT$ exist, and their momentum is $q\sim T$. Their number grows as $T^3$. But each one turns the electron only by a small angle $\sim q/k_F$, and what matters for resistance is the loss of forward momentum, $1-\cos\theta\sim\theta^2\sim T^2$. Together: $\rho\sim T^3\cdot T^2 = T^5$. At high temperature all phonons are active and their number is proportional to $T$, so $\rho\sim T$. In clean metals at very low temperature the electron–electron part, $\rho\sim T^2$, can win in the end.` },
    worked: { q: r`A copper wire has a residual resistivity of $0.02\ \mu\Omega$cm and $1.7\ \mu\Omega$cm at room temperature. What is its residual resistance ratio and the mean free path at low temperature, if it is 39 nm at room temperature?`, s: [r`RRR $=1.7/0.02$.`, r`$\ell\propto1/\rho$.`, r`$\ell = 39\ \text{nm}\times85$.`], a: r`RRR = 85 and $\ell\approx3.3$ µm. The purest copper reaches ratios above 1000 and paths near a millimetre.` },
    quiz: [
      { q: r`Impurities scatter electrons every 40 fs and phonons every 10 fs, on average. How long is it between collisions of any kind, in fs?`, n: 8, tol: 0.01, unit: "fs", why: r`Matthiessen's rule: independent rates add, $\tfrac1{40}+\tfrac1{10}=\tfrac18$.`, calc: "1/(1/40+1/10)" },
      { q: r`At very low temperature the phonon part of a metal's resistance goes as…`, o: [r`$T$`, r`$T^3$`, r`$T^5$`, r`$e^{-1/T}$`], a: 2, why: r`Bloch–Grüneisen: $T^3$ phonons times $T^2$ for small angles.` },
      { q: r`What does a thermocouple use?`, o: ["The Hall effect", "The Seebeck effect", "Superconductivity", "Piezoelectricity"], a: 1, why: r`Hot carriers spread to the cold side and build up a voltage.` },
      { q: r`The thermopower of a free-electron metal is about $\tfrac{\pi^2}2\tfrac{k_B}e\tfrac{T}{T_F}$. What is it for $T/T_F=0.004$, in µV/K?`, n: 1.70, unit: "µV/K", why: r`$4.93\times86.2\times0.004$: small, as seen in simple metals.`, calc: "pi**2/2*kB/e*0.004*1e6" },
    ],
  },
  "fermi-surfaces-and-quantum-oscillations": {
    needs: ["solid/semiclassical-electron-dynamics", "mechanics/charged-particles-and-spin-in-fields"],
    simple: r`Every metal has its own hidden shape: the surface of its sea of electrons. In sodium it is a ball. In copper it is a ball with necks, in others a wild sculpture. This shape decides how the metal behaves.

How can you see it? Put the metal in a strong magnet at very low temperature and slowly increase the field. Its magnetism wiggles in a regular rhythm. The faster the wiggles, the bigger the cross-section of the hidden shape.

Turn the crystal, measure again, and piece by piece the whole shape appears, just as a doctor builds an image from many X-ray shots.`,
    deeper: { t: "What damps the wiggles", x: r`The Lifshitz–Kosevich formula multiplies the amplitude by two factors. **Temperature:** $R_T = X/\sinh X$ with $X = 14.69\,\tfrac{m^*}{m_e}\tfrac{T}{B}$ (kelvin and tesla). Fit the decay with $T$ and you get the cyclotron mass. **Disorder:** $R_D = e^{-\pi/\omega_c\tau}$. A plot of phase against $1/B$ gives more: for ordinary electrons the intercept is $\tfrac12$. For Dirac electrons it is 0, because the Berry phase of π cancels it. In graphene this shift was the first proof that the electrons are Dirac-like.` },
    worked: { q: r`The belly of copper's Fermi surface gives oscillations with $F = 5.8\times10^4$ T. What is its area and the radius of an equal circle?`, s: [r`Onsager: $F = \dfrac{\hbar}{2\pi e}A$.`, r`$A = 2\pi eF/\hbar = 2\pi\times1.60\times10^{-19}\times5.8\times10^4/1.05\times10^{-34}$.`, r`$k = \sqrt{A/\pi}$.`], a: r`$A = 5.5\times10^{20}\ \mathrm{m^{-2}}$ and $k = 1.33\times10^{10}\ \mathrm{m^{-1}}$, close to the free-electron value 1.36.` },
    quiz: [
      { q: r`Quantum oscillations are periodic in…`, o: [r`$B$`, r`$1/B$`, r`$B^2$`, r`$T$`], a: 1, why: r`$\Delta(1/B) = 2\pi e/\hbar A$.` },
      { q: r`What Fermi wave vector (in nm⁻¹) belongs to $F=5.8\times10^4$ T?`, n: 13.27, unit: r`$\mathrm{nm^{-1}}$`, why: r`$\sqrt{2eF/\hbar}$.`, calc: "sqrt(2*e*5.8e4/hbar)/1e9" },
      { q: r`What is $R_T$ for $m^*=m_e$, $T=1$ K, $B=10$ T?`, n: 0.7185, tol: 0.03, why: r`$X=1.469$ and $X/\sinh X$.`, calc: "1.469/sinh(1.469)" },
      { q: r`Which method photographs bands directly?`, o: ["de Haas–van Alphen", "Photoemission with angle resolution (ARPES)", "X-ray diffraction", "NMR"], a: 1, why: r`Light kicks electrons out, and their angle and energy give $\vec k$ and $E$.` },
    ],
    story: { y: 1930, t: "Landau did not believe it could be seen", x: r`In 1930 Lev Landau predicted that the magnetism of electrons should wiggle with the field, and added that no real magnet would be even enough to show it. In the same year, unaware of this, Wander de Haas and Pieter van Alphen in Leiden saw exactly such wiggles in bismuth. It took until 1952 for Lars Onsager to explain, in three pages, that they draw a map of the Fermi surface.` },
  },
  "electron-interactions-and-screening": {
    needs: ["solid/free-electrons-in-metals"],
    simple: r`Electrons repel each other strongly. So why does the simple picture of independent electrons work at all?

Part of the answer: they hide from one another. Each electron pushes the others away and so surrounds itself with a little empty zone. From outside, the zone cancels its charge. A few atoms away you cannot feel it any more. This is **screening**.

The rest of the answer is subtler. An electron with its cloud moves almost like a free one, only heavier. Such a dressed electron is called a **quasiparticle**. It is like a horse galloping in a cloud of dust: you see horse and dust as one.`,
    deeper: { t: "Why quasiparticles survive", x: r`Take an electron with energy ε above the Fermi sea. It can lose energy only by lifting another out of the sea, and Pauli's rule leaves few free places: both final states and the hole must lie within ε of the Fermi level. Two independent energies, each limited to ε, give a rate $\hbar/\tau\propto\varepsilon^2/E_F$. As $\varepsilon\to0$ the width $\varepsilon^2$ vanishes faster than ε itself, so quasiparticles become **sharper** the closer you get to the Fermi surface. In one dimension the argument fails, and spin and charge travel separately (a Luttinger liquid).` },
    worked: { q: r`Find the plasma energy of aluminium: 3 electrons per atom, $n=1.81\times10^{29}\ \mathrm{m^{-3}}$.`, s: [r`$\omega_p = \sqrt{ne^2/\epsilon_0m}$.`, r`$= \sqrt{1.81\times10^{29}\times2.57\times10^{-38}/(8.85\times10^{-12}\times9.11\times10^{-31})} = 2.4\times10^{16}\ \mathrm{s^{-1}}$.`, r`Multiply by ħ and divide by $e$.`], a: r`15.8 eV. The measured value is 15.3 eV. Light below this energy (all visible light) is reflected, so aluminium shines.` },
    quiz: [
      { q: r`What is the plasma energy for $n=1.81\times10^{29}\ \mathrm{m^{-3}}$, in eV?`, n: 15.8, tol: 0.02, unit: "eV", why: r`$\hbar\sqrt{ne^2/\epsilon_0m}$.`, calc: "hbar*sqrt(1.81e29*e**2/(eps0*me))/e" },
      { q: r`How long is the Thomas–Fermi screening length in copper ($n=8.49\times10^{28}$, $E_F=7.04$ eV), in pm?`, n: 55.2, unit: "pm", why: r`$\sqrt{2\epsilon_0E_F/3ne^2}$: shorter than an atom.`, calc: "sqrt(2*eps0*7.04*e/(3*8.49e28*e**2))*1e12" },
      { q: r`The lifetime of a quasiparticle at energy ε above $E_F$ goes as…`, o: [r`$\varepsilon$`, r`$1/\varepsilon$`, r`$1/\varepsilon^2$`, "a constant"], a: 2, why: r`Pauli's rule limits both the partner and the final states.` },
      { q: r`At very low density electrons…`, o: ["become free", "freeze into a Wigner crystal", "form atoms", "become bosons"], a: 1, why: r`Kinetic energy falls as $1/r_s^2$, repulsion only as $1/r_s$. So the repulsion wins.` },
    ],
  },
  "cohesion-and-elasticity": {
    needs: ["solid/crystal-lattices-and-symmetry"],
    simple: r`What holds a stone together? Always the same thing, electric attraction, in five disguises. In salt, one atom gives an electron to the other and they attract. In diamond, neighbours share electrons in stiff bonds. In metals, a sea of electrons glues everything together. In ice, hydrogen acts as a bridge. And in frozen argon there is only a faint flutter.

The glue decides everything else: how hard something is, when it melts, whether it bends or shatters.

If you squeeze a solid just a little, it behaves like a spring. The stiffer the spring and the lighter the atoms, the faster sound runs through it.`,
    deeper: { t: "Summing the salt crystal", x: r`The electric energy per ion pair is $-\alpha\,\tfrac{e^2}{4\pi\epsilon_0d}$, with the Madelung constant $\alpha = 1.7476$ for rock salt. The sum over neighbours, $6-\tfrac{12}{\sqrt2}+\tfrac{8}{\sqrt3}-\dots$, converges only conditionally: add it in spheres and it never settles, add it in cubes and it does. Ewald's trick splits $\tfrac1r = \tfrac{\mathrm{erfc}(\eta r)}{r}+\tfrac{\mathrm{erf}(\eta r)}r$. The first part falls off quickly in real space, the second quickly in reciprocal space. Every simulation of charged matter, proteins included, uses it.` },
    worked: { q: r`Estimate the cohesive energy of NaCl per ion pair ($d=0.282$ nm, repulsion exponent $n\approx8$).`, s: [r`Electric energy: $1.7476\times1.440\ \text{eV nm}/0.282\ \text{nm} = 8.92$ eV.`, r`At equilibrium the repulsion takes back a fraction $1/n$.`, r`$8.92\times(1-\tfrac18)$.`], a: r`7.8 eV per pair. Measured: 7.9 eV. A purely electrostatic picture works very well here.` },
    quiz: [
      { q: r`What is the electrostatic energy of an ion pair in NaCl, in eV?`, n: 8.92, tol: 0.02, unit: "eV", why: r`$\alpha e^2/4\pi\epsilon_0d$.`, calc: "1.7476*e/(4*pi*eps0*0.282e-9)" },
      { q: r`At what distance is the Lennard-Jones potential lowest, in units of σ?`, n: 1.1225, tol: 0.01, why: r`$2^{1/6}$.`, calc: "2**(1/6)" },
      { q: r`Van der Waals attraction between two atoms falls as…`, o: [r`$1/r$`, r`$1/r^3$`, r`$1/r^6$`, r`$e^{-r}$`], a: 2, why: r`One fluctuating dipole ($1/r^3$) polarises the other, which acts back ($1/r^3$).` },
      { q: r`Steel has $E=200$ GPa and $\rho=7850\ \mathrm{kg/m^3}$. What is the speed of sound in a thin rod, in m/s?`, n: 5048, tol: 0.01, unit: "m/s", why: r`$\sqrt{E/\rho}$.`, calc: "sqrt(200e9/7850)" },
    ],
  },
  "lattice-vibrations-and-phonons": {
    needs: ["solid/reciprocal-lattice-and-diffraction", "mechanics/the-harmonic-oscillator"],
    simple: r`The atoms in a crystal are joined by springs. Tap one end and a wave runs through. Quantum physics says that such waves come in steps, like light. One step of sound is called a **phonon**.

If the crystal has two kinds of atoms, there are two kinds of wave. In one, neighbours move together: that is ordinary sound. In the other they move against each other. This second kind can be shaken directly by infrared light.

Phonons carry most of the heat in insulators. They trip up electrons in metals. And in some metals they even bind electrons into pairs, which gives superconductivity.`,
    deeper: { t: "Crystal momentum of a phonon", x: r`A phonon with wave vector $\vec q$ behaves as if it had momentum $\hbar\vec q$, but it carries none. Its real momentum is $m\sum_n\dot u_n$, which vanishes for any $\vec q\neq0$. What is conserved in collisions is $\hbar\vec q$ up to a reciprocal lattice vector: $\vec q_1+\vec q_2 = \vec q_3+\vec G$. Events with $\vec G\ne0$ (**Umklapp**) are the ones that can turn a flow of heat around. They need phonons with large $q$, which freeze out as $e^{-\Theta/bT}$, so clean crystals conduct heat superbly near 20 K.` },
    worked: { q: r`In a diatomic chain with masses $M>m$ and spring $K$, find the frequencies at $q=0$ and at the zone edge.`, s: [r`$q=0$: acoustic $\omega=0$; optical $\omega^2 = 2K\big(\tfrac1m+\tfrac1M\big)$.`, r`Zone edge: only one kind of atom moves in each mode.`, r`$\omega^2=2K/M$ (top of the acoustic branch) and $2K/m$ (bottom of the optical one).`], a: r`There is a gap between $\sqrt{2K/M}$ and $\sqrt{2K/m}$. For $m=M$ it closes and the chain is monatomic again.` },
    quiz: [
      { q: r`How many optical branches does diamond (2 atoms per cell) have?`, n: 3, tol: 0.001, why: r`$3p-3$ with $p=2$.`, calc: "3*2-3" },
      { q: r`What is the energy of a 10 THz phonon, in meV?`, n: 41.36, tol: 0.01, unit: "meV", why: r`$hf$.`, calc: "h*1e13/e*1000" },
      { q: r`How many phonons does a 10 THz mode hold on average at 300 K?`, n: 0.253, why: r`$1/(e^{hf/k_BT}-1)$.`, calc: "1/(exp(h*1e13/(kB*300))-1)" },
      { q: r`Which probe measures phonon energies across the whole zone?`, o: ["Visible light", "Slow neutrons", "Radio waves", "An electric meter"], a: 1, why: r`Their wavelength fits the lattice and their energy fits the phonons. (Hard X-rays with very fine resolution can do it as well.)` },
    ],
  },
  "thermal-properties-of-crystals": {
    needs: ["solid/lattice-vibrations-and-phonons"],
    simple: r`How much heat does it take to warm a gram of diamond by one degree? At room temperature, surprisingly little. When it is very cold, almost none.

Old physics could not explain this. Einstein could: the atoms can only take energy in steps, and when it is cold, there is not enough heat around for even one step. So most of the vibrations are asleep.

Peter Debye improved the picture. Long, slow waves need only tiny steps and never fall asleep. So the heat needed falls smoothly, as the cube of the temperature, and all simple crystals follow the same curve.`,
    deeper: { t: "Thermal expansion is a sign of asymmetry", x: r`In a perfectly harmonic crystal the average distance between atoms would not depend on temperature at all. Real bonds are steeper on the inside than on the outside, so hotter atoms spend more time further apart. Grüneisen put this into one number per mode, $\gamma = -d\ln\omega/d\ln V$, and found $\alpha_V = \gamma C_V/(BV)$. So expansion freezes out together with the heat capacity. Some materials, such as ZrW₂O₈, have soft modes with $\gamma<0$, where stiff units rock against each other, and they **shrink** when heated.` },
    worked: { q: r`Diamond has $\Theta_D=2230$ K. Estimate its molar heat capacity at 100 K and compare it with $3R$.`, s: [r`$T\ll\Theta_D$, so $C = \tfrac{12\pi^4}{5}R\,(T/\Theta_D)^3$.`, r`$(100/2230)^3 = 9.02\times10^{-5}$.`, r`$C = 233.8\times8.314\times9.02\times10^{-5}$.`], a: r`0.175 J/(mol K), only 0.7% of the classical 24.9.` },
    quiz: [
      { q: r`What is the classical (Dulong–Petit) molar heat capacity, in J/(mol K)?`, n: 24.94, tol: 0.01, unit: "J/(mol K)", why: r`$3R$.`, calc: "3*R" },
      { q: r`Cool a crystal at low temperature from 10 K to 5 K. By what factor does its lattice heat capacity fall?`, n: 8, tol: 0.005, why: r`$T^3$ law.`, calc: "8" },
      { q: r`Why does diamond conduct heat better than copper?`, o: ["It has more free electrons", "Its stiff bonds and light atoms make fast phonons with few Umklapp collisions", "It is transparent", "It is denser"], a: 1, why: r`About 2200 against 400 W/(m K) at room temperature.` },
      { q: r`What is copper's electronic heat capacity at 1 K, $\gamma T$ with $\gamma=0.695$, compared with its lattice part $233.8R(T/343)^3$? Give electronic/lattice.`, n: 14.4, tol: 0.04, why: r`In mJ: 0.695 against 0.048. Electrons win when it is cold.`, calc: "0.695e-3/(12*pi**4/5*R/343**3)" },
    ],
    story: { y: 1907, t: "Einstein's diamonds", x: r`Few people took Planck's quantum seriously in 1907. Albert Einstein, still at the patent office, applied it to something quite ordinary: the heat capacity of a solid. He compared his curve with old measurements on diamond and found a fair match. Walther Nernst, who had set out to measure heat capacities in the cold, was convinced, and helped bring Einstein to Berlin. This was the first quantum theory of matter.` },
  },
  semiconductors: {
    needs: ["solid/bloch-s-theorem-and-energy-bands"],
    simple: r`Pure silicon hardly conducts. But add one foreign atom in a million, and it conducts thousands of times better. No other kind of material can be tuned so easily. That is why the modern world is made of it.

The trick is called **doping**. Phosphorus has one electron more than silicon needs, and it sets it free. Boron has one too few, and leaves a hole that can move.

Light helps too. A photon with enough energy lifts an electron across the gap. Run this backwards, and electrons that fall into holes give off light. These are the solar cell and the LED.`,
    deeper: { t: "Direct and indirect gaps", x: r`A photon carries almost no momentum, so optical transitions are vertical in a band diagram. In GaAs the lowest conduction state sits right above the highest valence state (a **direct** gap), and light is absorbed and given off strongly. In silicon it sits at $k\approx0.85\cdot\tfrac{2\pi}a$, so a phonon must supply the momentum. A second-order process is needed, about $10^{4}$ to $10^5$ times slower. So silicon solar cells have to be 100 µm thick where GaAs needs 2 µm, and LEDs are made of GaN and its relatives.` },
    worked: { q: r`Estimate how strongly phosphorus holds its extra electron in silicon ($\epsilon=11.7$, $m^*\approx0.26\,m_e$).`, s: [r`It is a hydrogen atom in a medium: $E = 13.6\ \text{eV}\cdot\tfrac{m^*/m_e}{\epsilon^2}$.`, r`$= 13.6\times0.26/136.9$.`, r`Radius: $a_0\,\epsilon\,m_e/m^* = 0.0529\times45$ nm.`], a: r`26 meV (measured: 45 meV) and 2.4 nm, across many atoms. At room temperature $k_BT=26$ meV: nearly all donors have given up their electron.` },
    quiz: [
      { q: r`Silicon at 300 K has $n_i=1.0\times10^{10}\ \mathrm{cm^{-3}}$. With $10^{16}$ donors, how many holes per cm³ are left?`, n: 1e4, tol: 0.01, unit: r`$\mathrm{cm^{-3}}$`, why: r`$np=n_i^2$.`, calc: "1e20/1e16" },
      { q: r`What is the longest wavelength that silicon (gap 1.12 eV) absorbs, in nm?`, n: 1107, tol: 0.01, unit: "nm", why: r`$hc/E_g$: silicon is transparent in the infrared used by optical fibres.`, calc: "h*c/(1.12*e)*1e9" },
      { q: r`By what factor does $n_i$ of silicon grow from 300 K to 310 K (gap 1.12 eV, ignoring the $T^{3/2}$ factor)?`, n: 2.01, tol: 0.03, why: r`$e^{\frac{E_g}{2k_B}(\frac1{300}-\frac1{310})}$.`, calc: "exp(1.12*e/(2*kB)*(1/300-1/310))" },
      { q: r`Why are LEDs not made of silicon?`, o: ["It is too expensive", "Its gap is indirect", "It has no holes", "It melts"], a: 1, why: r`Electrons and holes have different crystal momentum, so light is given off very slowly.` },
    ],
  },
  "semiconductor-junctions-and-devices": {
    needs: ["solid/semiconductors"],
    simple: r`Put a piece of silicon with extra electrons next to a piece with extra holes. At the border the two find each other and cancel, and a thin empty zone appears with a built-in voltage. This is a **p–n junction**, the seed of all electronics.

Apply a voltage one way, and current flows easily. The other way, almost nothing. It is a one-way street: a **diode**.

Shine light on it and it makes electricity: a solar cell. Send current through it and it can shine: an LED. Add a third contact that opens and closes the street, and you have a **transistor**. A phone contains more than ten billion of them.`,
    deeper: { t: "Shockley and Queisser's limit", x: r`Why can a simple solar cell not beat about 33%? Two losses are unavoidable. Photons below the gap pass through. Photons above it lose their extra energy as heat within picoseconds. A small gap loses more in the second way, a large one more in the first. On top of that, a cell that absorbs must also radiate, which limits its voltage to well below $E_g/e$. The best gap is near 1.34 eV. Stacking cells with different gaps beats the limit: silicon with a perovskite layer has passed 34%, and six junctions under concentrated light have reached 47%.` },
    worked: { q: r`Find the built-in voltage and the width of the empty zone for silicon with $N_A=N_D=10^{16}\ \mathrm{cm^{-3}}$ at 300 K.`, s: [r`$V_{bi} = \tfrac{k_BT}e\ln\tfrac{N_AN_D}{n_i^2} = 0.02585\times\ln10^{12}$.`, r`$= 0.714$ V.`, r`$W = \sqrt{\tfrac{2\epsilon V_{bi}}{e}\big(\tfrac1{N_A}+\tfrac1{N_D}\big)}$ with $\epsilon=11.7\epsilon_0$.`], a: r`0.71 V and 0.43 µm. The field inside reaches $3\times10^6$ V/m.` },
    quiz: [
      { q: r`What is the built-in voltage for $N_A=N_D=10^{17}\ \mathrm{cm^{-3}}$ and $n_i=10^{10}$, in V?`, n: 0.833, tol: 0.01, unit: "V", why: r`$\tfrac{k_BT}{e}\ln10^{14}$.`, calc: "kB*300/e*ln(1e14)" },
      { q: r`By how many millivolts must you raise the voltage on an ideal diode for ten times the current (300 K)?`, n: 59.5, tol: 0.01, unit: "mV", why: r`$\tfrac{k_BT}e\ln10$.`, calc: "kB*300/e*ln(10)*1000" },
      { q: r`In a MOSFET the gate…`, o: ["injects electrons", "controls the channel by its electric field", "heats the channel", "emits light"], a: 1, why: r`No current flows through the gate, which is why chips can hold billions of them.` },
      { q: r`What gap does an LED need for blue light of 450 nm, in eV?`, n: 2.755, tol: 0.015, unit: "eV", why: r`$hc/\lambda$. Gallium nitride with some indium does it.`, calc: "h*c/450e-9/e" },
    ],
    story: { y: 1947, t: "Christmas present at Bell Labs", x: r`John Bardeen and Walter Brattain pressed two gold contacts, a hair's breadth apart, onto a piece of germanium with a spring made from a paper clip. On 23 December 1947 they showed it to the management: it made a voice louder. William Shockley, their boss, was furious that he was not part of it, and within weeks he invented a better version on his own. The three shared the Nobel Prize in 1956 and could no longer stand each other.` },
  },
  "dielectrics-optics-and-ferroelectrics": {
    needs: ["solid/lattice-vibrations-and-phonons", "solid/semiconductors"],
    simple: r`Glass does not conduct, but it still answers to electricity. Every atom stretches a little and becomes a tiny dipole. Together the dipoles weaken the field inside. This also slows light down, which is why lenses work.

What light does in a material depends on its colour. Some colours are swallowed because they make atoms or electrons swing in time. The others pass.

In a few crystals the dipoles line up by themselves and stay that way, like the magnets in iron. You can flip them with a voltage. Such **ferroelectrics** store data and make sonar and ultrasound work.`,
    deeper: { t: "Kramers and Kronig", x: r`A material cannot answer before it is asked. From causality alone it follows that the real and imaginary parts of $\epsilon(\omega)$ determine each other: $\epsilon'(\omega)-1 = \tfrac2\pi\,\mathcal P\!\int_0^\infty\tfrac{\omega'\epsilon''(\omega')}{\omega'^2-\omega^2}d\omega'$. So if you measure absorption at all frequencies, you know the refractive index without measuring it. Two consequences: no medium other than vacuum can have $\epsilon\ne1$ without absorbing somewhere, and $\int\omega\,\epsilon''d\omega = \tfrac\pi2\omega_p^2$ counts all the electrons (the f-sum rule).` },
    worked: { q: r`For NaCl $\epsilon(0)=5.9$, $\epsilon(\infty)=2.34$, and the transverse optical phonon lies at 4.9 THz. Where is the longitudinal one, and what happens in between?`, s: [r`Lyddane–Sachs–Teller: $\omega_{LO}/\omega_{TO} = \sqrt{\epsilon(0)/\epsilon(\infty)}$.`, r`$\sqrt{5.9/2.34} = 1.588$.`, r`$f_{LO} = 7.8$ THz.`], a: r`7.8 THz. Between 4.9 and 7.8 THz ε is negative and light cannot enter: salt reflects this infrared band almost completely ("Reststrahlen").` },
    quiz: [
      { q: r`What fraction of light does a surface with $n=1.5$ reflect at normal incidence, in %?`, n: 4, tol: 0.01, unit: "%", why: r`$\big(\tfrac{n-1}{n+1}\big)^2$.`, calc: "100*(0.5/2.5)**2" },
      { q: r`What is the exciton binding energy in GaAs ($\mu=0.058\,m_e$, $\epsilon=12.9$), in meV?`, n: 4.74, unit: "meV", why: r`$13.6\ \text{eV}\cdot\mu/\epsilon^2$.`, calc: "Ry*0.058/12.9**2*1000" },
      { q: r`In the Raman spectrum, anti-Stokes lines are weaker because…`, o: ["they have less energy", "they need a phonon that is already there", "detectors are worse in the blue", "they are forbidden"], a: 1, why: r`The ratio is $e^{-\hbar\omega/k_BT}$ (apart from a frequency factor), so it works as a thermometer.` },
      { q: r`A second-order ferroelectric transition shows up as…`, o: ["a jump in volume", "a dielectric constant that diverges as $1/|T-T_c|$", "zero resistance", "a new crystal colour"], a: 1, why: r`The Curie–Weiss law. A soft phonon goes to zero frequency.` },
    ],
    story: { y: 1928, t: "Raman looks at the sea", x: r`On a voyage across the Mediterranean, Chandrasekhara Venkata Raman wondered why the sea is so blue, and did not accept the usual answer that it mirrors the sky. Back in Calcutta he and K. S. Krishnan, with sunlight, filters and their own eyes, found that a tiny part of scattered light changes its colour. He was so sure of the Nobel Prize in 1930 that he booked his ship to Sweden in July. The prize was announced in November.` },
  },
  "surfaces-nanostructures-and-quantum-transport": {
    needs: ["solid/semiclassical-electron-dynamics", "mechanics/one-dimensional-problems"],
    simple: r`Make a wire thinner and thinner, and at some point its resistance stops changing smoothly. It moves in **steps**. The electrons fit through only in whole lanes, and each lane carries exactly the same current. Its size depends only on two constants of nature.

Make a tiny island for electrons, a **quantum dot**, and you can count them: one enters, the next must wait, because the first pushes it away. The island behaves like an artificial atom.

Dots made from chemistry glow in a pure colour that depends on their size. You may have some in your television.`,
    deeper: { t: "Where is the resistance of a perfect wire?", x: r`Landauer: $G = \tfrac{2e^2}h\sum_nT_n$. Even with every $T_n=1$, one open lane has $R = h/2e^2 = 12.9$ kΩ. But inside the lane nothing scatters, so where is the voltage lost? At the contacts. Many lanes in the wide leads must squeeze into a few in the wire, and electrons arrive out of equilibrium and settle down only in the leads. A four-terminal measurement, with probes that do not disturb, shows zero voltage drop along the wire itself (de Picciotto and colleagues, 2001). The heat is also given off in the contacts, not in the wire.` },
    worked: { q: r`A quantum dot has a capacitance of 100 aF. What is its charging energy, and below which temperature do you see single electrons?`, s: [r`$E_C = e^2/C$ to add one electron.`, r`$= 1.6\times10^{-19}/10^{-16}$ V $\times e = 1.6$ meV.`, r`We need $k_BT\ll E_C$: $1.6\ \text{meV}/k_B=18.6$ K.`], a: r`1.6 meV, so clear steps need about 2 K or less. For room temperature the dot must be smaller than about 5 nm.` },
    quiz: [
      { q: r`What is the conductance of one open lane with spin, in µS?`, n: 77.48, tol: 0.005, unit: "µS", why: r`$2e^2/h$.`, calc: "2*e**2/h*1e6" },
      { q: r`What is the von Klitzing constant $h/e^2$, in Ω?`, n: 25812.8, tol: 0.001, unit: "Ω", why: r`The resistance standard since 1990.`, calc: "h/e**2" },
      { q: r`What charging energy $e^2/C$ has a dot with $C=20$ aF, in meV?`, n: 8.01, tol: 0.01, unit: "meV", why: r`$1.602\times10^{-19}/2\times10^{-17}$ V.`, calc: "e/20e-18*1000" },
      { q: r`Smaller colloidal quantum dots glow…`, o: ["redder", "bluer", "in the same colour", "not at all"], a: 1, why: r`Confinement raises the energy as $1/R^2$.` },
    ],
    story: { y: 1980, t: "Two in the morning in Grenoble", x: r`Klaus von Klitzing was measuring silicon transistors in a strong magnet in Grenoble during the night of 4 to 5 February 1980. The Hall resistance showed flat steps, and he noticed that their height did not depend on the sample. He had only $h$ and $e$ in the formula. "It was clear that this was something fundamental." Since 2019 the kilogram, too, is defined with the help of this effect.` },
  },
  "defects-disorder-and-localization": {
    needs: ["solid/transport-and-the-boltzmann-equation"],
    simple: r`No crystal is perfect, and that is lucky. A missing atom, an extra half-plane, a foreign guest: such flaws give rubies their colour, make steel strong and make chips work.

Metals bend because of a line-shaped flaw that glides through, like a wrinkle moved across a carpet. It is much easier than shifting the entire carpet at once.

With enough disorder something new happens. The waves of the electrons bounce around until they cancel everywhere except at home. The electron is trapped, although there is no wall. A metal can become an insulator just by being messy.`,
    deeper: { t: "Scaling theory of localisation", x: r`Let $g$ be the conductance of a cube of side $L$ in units of $e^2/h$, and $\beta(g) = \tfrac{d\ln g}{d\ln L}$. For large $g$, Ohm's law gives $\beta = d-2$. For small $g$, $g\sim e^{-L/\xi}$ gives $\beta = \ln g$. Quantum interference lowers β by $\sim1/g$. So in one and two dimensions $\beta<0$ always, and every state is localised at large enough size. In three dimensions β changes sign: there is a true metal–insulator transition at a critical disorder. In two dimensions strong spin–orbit coupling reverses the sign of the correction and allows a metal.` },
    worked: { q: r`How many vacancies does copper have just below its melting point (1350 K), if one costs 1.2 eV?`, s: [r`$n/N = e^{-E/k_BT}$ (ignoring the change in vibrations).`, r`$k_BT = 0.1163$ eV, so $E/k_BT=10.3$.`, r`$e^{-10.3}$.`], a: r`About 3 in 100 000 sites. At room temperature it would be $10^{-20}$: practically none, unless they were frozen in.` },
    quiz: [
      { q: r`What fraction of sites is vacant for $E=1.2$ eV at 1350 K, in units of $10^{-5}$?`, n: 3.31, tol: 0.05, unit: r`$\times10^{-5}$`, why: r`$e^{-E/k_BT}$.`, calc: "exp(-1.2*e/(kB*1350))*1e5" },
      { q: r`Why is hammered copper harder than soft copper?`, o: ["It is denser", "Its many dislocations block each other", "It has fewer flaws", "It has oxidised"], a: 1, why: r`Heating (annealing) lets them vanish and makes the metal soft again.` },
      { q: r`In one dimension, any disorder…`, o: ["has no effect", "localises all electron states", "makes a superconductor", "opens a gap at once"], a: 1, why: r`At zero temperature and for long enough wires.` },
      { q: r`Glasses at low temperature have a heat capacity that goes as…`, o: [r`$T^3$`, r`$T$`, r`$e^{-1/T}$`, "constant"], a: 1, why: r`Groups of atoms tunnel between two positions, with a broad spread of energies.` },
    ],
    story: { y: 1958, t: "A paper few understood", x: r`Philip Anderson's paper "Absence of Diffusion in Certain Random Lattices" went against what everybody believed about electrons in dirty metals. It was hardly quoted for years. "Very few believed it at the time, and even fewer saw its importance," he said when he received the Nobel Prize in 1977, "among those who failed to fully understand it at first was certainly its author." The same effect has since been seen with light, sound, and cold atoms.` },
  },
} satisfies Record<string, Learn>;
