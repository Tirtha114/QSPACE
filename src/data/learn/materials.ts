import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "berry-phase-and-band-topology": {
    needs: ["mechanics/adiabatic-theorem-and-berry-phase", "solid/bloch-s-theorem-and-energy-bands"],
    simple: r`A coffee cup and a doughnut are the same to a topologist: each has one hole, and you can knead one into the other. You cannot knead a ball into either. The number of holes is a whole number, and small changes cannot alter it.

The same is true of the electron waves in some crystals. They have a hidden whole number, a kind of **winding**, that does not care about dirt or small flaws.

Where a wound-up material meets an ordinary one, the number has to change, and it can only do so if the gap closes there. So such a crystal must have special conducting states at its edge. They cannot be scratched off.`,
    deeper: { t: "Bulk and boundary in the SSH chain", x: r`$H(k) = \begin{pmatrix}0&v+we^{-ik}\\v+we^{ik}&0\end{pmatrix}$. The vector $(v+w\cos k,\,w\sin k)$ runs round a circle of radius $w$ centred at $v$. It winds round the origin once if $w>v$ and never if $w<v$. For $w>v$ an open chain has a zero-energy state at each end with amplitudes $\psi_n\propto(-v/w)^n$. Check: at site $n$, $v\psi_n+w\psi_{n+1}=0$. The state sits on one sublattice only, and any disorder that respects the sublattice symmetry leaves its energy at exactly zero.` },
    worked: { q: r`An SSH chain has $v=0.4$ eV and $w=1$ eV. Find the bulk gap and how far the edge state reaches.`, s: [r`$E = \pm|v+we^{ik}|$, smallest at $k=\pi$: $|w-v|$.`, r`Gap $=2|w-v|$.`, r`$|\psi_n|^2\propto(0.4)^{2n} = e^{-2n\ln(w/v)}$.`], a: r`A gap of 1.2 eV, and the amplitude falls by $1/e$ within $1/\ln2.5=1.1$ cells: the state hugs the end.` },
    quiz: [
      { q: r`What is the bulk gap of an SSH chain with $v=0.7$ and $w=1$?`, n: 0.6, tol: 0.01, why: r`$2|w-v|$.`, calc: "2*0.3" },
      { q: r`A topological number can only change when…`, o: ["the temperature changes", "the energy gap closes", "impurities are added", "the crystal is bent"], a: 1, why: r`As long as the gap stays open, an integer cannot change bit by bit.` },
      { q: r`What is the Chern number of an ordinary insulator that can be smoothly turned into separate atoms?`, n: 0, tol: 0.001, why: r`It is trivial and has no protected edge states.`, calc: "0" },
      { q: r`Thouless's pump moves how many electrons per cycle if the Chern number is 1?`, n: 1, tol: 0.001, why: r`Exactly one, whatever the details. Cold atoms have shown it.`, calc: "1" },
    ],
    story: { y: 2016, t: "Buns at the Nobel ceremony", x: r`When the Nobel Prize for topology in matter was announced, Thors Hans Hansson of the committee pulled a cinnamon bun, a bagel and a pretzel from a paper bag, on live television. "I brought my lunch," he said. The bun has no hole, the bagel one and the pretzel two, and nothing in between is possible. David Thouless, Duncan Haldane and Michael Kosterlitz shared the prize.` },
  },
  "quantum-hall-effects": {
    needs: ["mechanics/charged-particles-and-spin-in-fields", "materials/berry-phase-and-band-topology"],
    simple: r`Take a thin layer of electrons, make it very cold, and put it into a strong magnet. Now measure the voltage across it. You would expect a value that changes smoothly. You find a staircase with perfectly flat steps.

The height of the steps does not depend on the sample, its size or its dirt. It is always the same constant of nature divided by a whole number, right to ten digits. This is how the unit of electrical resistance is kept.

If the sample is very clean, extra steps appear at **fractions** such as one third. There the electrons team up, and the disturbances of this team carry a third of an electron's charge.`,
    deeper: { t: "Laughlin's wavefunction", x: r`At filling $\nu=1/m$: $\Psi = \prod_{i<j}(z_i-z_j)^m\,e^{-\sum|z_i|^2/4\ell^2}$. For odd $m$ it is antisymmetric. It keeps the electrons apart very well, since it vanishes as the $m$-th power when two of them meet. $|\Psi|^2$ is the Boltzmann weight of a classical plasma, and that plasma's neutrality fixes the density at $\nu=1/m$. Insert one flux quantum and you push out a charge $e/m$: the quasihole. Shot-noise measurements in 1997 saw $e/3$ directly, and two quasiholes exchange with a phase of $\pi/m$.` },
    worked: { q: r`A GaAs sample has $3\times10^{11}$ electrons per cm². At which field is $\nu=2$, at which $\tfrac13$, and what is $R_{xy}$ there?`, s: [r`$\nu = nh/eB$, so $B = nh/e\nu$.`, r`$nh/e = 3\times10^{15}\times4.136\times10^{-15} = 12.4$ T.`, r`$R_{xy} = \dfrac{h}{\nu e^2} = \dfrac{25813}{\nu}\ \Omega$.`], a: r`6.2 T with 12.9 kΩ, and 37.2 T with 77.4 kΩ.` },
    quiz: [
      { q: r`What is $R_{xy}$ on the plateau $\nu=4$, in Ω?`, n: 6453.2, tol: 0.002, unit: "Ω", why: r`$h/4e^2$.`, calc: "h/e**2/4" },
      { q: r`What is the magnetic length at 10 T, in nm?`, n: 8.11, tol: 0.01, unit: "nm", why: r`$\sqrt{\hbar/eB}$, the same for all materials.`, calc: "sqrt(hbar/(e*10))*1e9" },
      { q: r`Why does the effect need some disorder?`, o: ["Disorder creates electrons", "Localised states hold the Fermi level between the Landau levels", "It cools the sample", "It is not needed"], a: 1, why: r`Without it the plateaus would shrink to points.` },
      { q: r`In graphene the plateaus appear at $\nu=\pm2,\pm6,\pm10,\dots$ because…`, o: ["electrons pair up", "there is a half-filled level at zero energy, with fourfold degeneracy", "the field is weaker", "the holes are missing"], a: 1, why: r`$\nu=4(n+\tfrac12)$: the Berry phase π of Dirac electrons.` },
    ],
    story: { y: 1982, t: "One third", x: r`Dan Tsui and Horst Störmer were looking for a crystal of electrons in an extremely clean sample that Arthur Gossard had grown. Instead a step appeared where none should be. Tsui measured the distance on the chart recorder with his fingers and joked: "Quarks!" He was not far off: the step belonged to charges of one third. Robert Laughlin explained it within a year with a wavefunction that he had, essentially, guessed.` },
  },
  "topological-materials": {
    needs: ["materials/berry-phase-and-band-topology", "materials/quantum-hall-effects"],
    simple: r`Imagine a block that does not conduct inside, while its surface always does. Saw it in half, and the new surfaces conduct as well. This is a **topological insulator**.

On its surface, the direction in which an electron runs is locked to its spin. Those going right have spin up, those going left spin down. To turn back, an electron would have to flip its spin, and ordinary dirt cannot do that. So traffic flows without head-on collisions.

In other crystals the electrons behave as if they had no mass, like particles once dreamt up for high-energy physics. Some of these patterns were known in theory for decades before anybody found them in a lump of metal.`,
    deeper: { t: "The parity test for ℤ₂", x: r`With inversion symmetry, Fu and Kane reduced the topological test to multiplication. Take the momenta that equal their own negative (4 in two dimensions, 8 in three). At each, multiply the parities $\xi_{2n}$ of the occupied Kramers pairs to get $\delta_i=\pm1$. Then $(-1)^{\nu} = \prod_i\delta_i$. An odd number of band inversions gives $\nu=1$. In Bi₂Se₃ spin–orbit coupling swaps a Bi and a Se p level at Γ only: one inversion, one Dirac cone per surface, seen by photoemission in 2009. A systematic search with rules of this type has marked a good quarter of all known crystals as topological in some way.` },
    worked: { q: r`The surface of Bi₂Se₃ has $E=\hbar v_Fk$ with $v_F=5\times10^5$ m/s. How far above the Dirac point does the Fermi level lie for $k_F=0.05\ \text{Å}^{-1}$, and what is the electron density?`, s: [r`$E = 6.58\times10^{-16}\ \text{eV s}\times5\times10^5\times5\times10^8$.`, r`One spin state per $k$: $n=k_F^2/4\pi$.`], a: r`0.16 eV and $2.0\times10^{12}\ \mathrm{cm^{-2}}$. In ordinary two-dimensional metals there would be twice as many, since both spins are present.` },
    quiz: [
      { q: r`How far above the Dirac point (in eV) is the level for $v_F=5\times10^5$ m/s and $k=0.1\ \text{Å}^{-1}$?`, n: 0.329, tol: 0.02, unit: "eV", why: r`$\hbar v_Fk$.`, calc: "hbar*5e5*1e9/e" },
      { q: r`What protects the surface states of a topological insulator?`, o: ["Low temperature", "Time-reversal symmetry", "A magnetic field", "High purity"], a: 1, why: r`Magnetic impurities or a magnetic coating can open a gap.` },
      { q: r`The conductance of a quantum spin Hall sample with two terminals is, in units of $e^2/h$:`, n: 2, tol: 0.005, why: r`One channel on each edge.`, calc: "2" },
      { q: r`Weyl points always come in pairs because…`, o: ["crystals have two atoms", "the total Berry charge in the Brillouin zone must be zero", "electrons pair up", "of Pauli's rule"], a: 1, why: r`The Nielsen–Ninomiya theorem. Their surface states form open Fermi arcs.` },
    ],
    story: { y: 2006, t: "From a formula to a chip in a year", x: r`Andrei Bernevig, Taylor Hughes and Shou-Cheng Zhang predicted that a sandwich of mercury telluride thicker than 6.3 nanometres would be a new kind of insulator. Laurens Molenkamp's group in Würzburg was one of the few in the world that could grow it. In 2007 they measured thick and thin samples. The thin ones insulated. The thick ones conducted along the edges, with exactly the predicted value.` },
  },
  "graphene-and-two-dimensional-materials": {
    needs: ["solid/nearly-free-electrons-and-tight-binding", "mechanics/the-dirac-equation"],
    simple: r`Pencil lead is a stack of carbon sheets, each one atom thick. In 2004 two physicists in Manchester peeled off a single sheet with ordinary sticky tape. It is called **graphene**: thinner than anything else, stronger than steel, and a superb conductor.

Its electrons behave like light: as if they had no mass. They pass straight through walls that would stop ordinary electrons.

Now there is a whole box of such sheets, and you can stack them like bricks. If you lay two sheets of graphene on top of each other with a twist of just 1.1 degrees, they suddenly superconduct.`,
    deeper: { t: "The magic angle", x: r`Two sheets turned by θ make a moiré pattern with period $L = a/2\sin(\theta/2)$. The two Dirac cones are shifted by $k_\theta = \tfrac{8\pi}{3a}\sin\tfrac\theta2$ and coupled with strength $w\approx0.11$ eV. The only number that counts is $\alpha = w/\hbar v_Fk_\theta$. In lowest order the velocity becomes $v^* = v_F\dfrac{1-3\alpha^2}{1+6\alpha^2}$. It vanishes at $\alpha=1/\sqrt3$, that is $\theta\approx1.05^\circ$ (Bistritzer and MacDonald, 2011). Then the bands are only about 10 meV wide, less than the repulsion between electrons, and correlated insulators and superconductivity appear.` },
    worked: { q: r`What is the moiré period at $1.1^\circ$ ($a=0.246$ nm), and how many electrons per cm² fill four states per moiré cell?`, s: [r`$L = 0.246/(2\sin0.55^\circ) = 12.8$ nm.`, r`Cell area: $\tfrac{\sqrt3}2L^2 = 142\ \mathrm{nm^2}$.`, r`$4/142\ \mathrm{nm^{-2}}$.`], a: r`12.8 nm and $2.8\times10^{12}\ \mathrm{cm^{-2}}$, a density that a simple gate voltage can reach.` },
    quiz: [
      { q: r`What is the moiré period at $2^\circ$, in nm ($a=0.246$ nm)?`, n: 7.05, tol: 0.02, unit: "nm", why: r`$a/2\sin(\theta/2)$.`, calc: "0.246/(2*sin(pi/180))" },
      { q: r`What fraction of white light does a single graphene sheet absorb, in %?`, n: 2.29, tol: 0.02, unit: "%", why: r`$\pi\alpha$: the fine-structure constant, visible to the naked eye.`, calc: "100*pi*alpha" },
      { q: r`An electron in graphene meets a high barrier head-on. It…`, o: ["is fully reflected", "passes with certainty", "is absorbed", "splits in two"], a: 1, why: r`Klein tunnelling: turning back would require flipping the pseudospin.` },
      { q: r`MoS₂ shines brightly as a single layer but not as a bulk crystal because…`, o: ["the layer is hotter", "its gap changes from indirect to direct", "it contains fewer atoms", "it becomes a metal"], a: 1, why: r`With one layer, the band edges line up at the K points.` },
    ],
    story: { y: 2004, t: "Friday-night experiments", x: r`Andre Geim keeps some time each week for silly ideas. One of them had made a frog fly. Another was to make graphite as thin as possible. A student had polished it with expensive tools and failed. Then someone pointed out that people who use tunnelling microscopes clean graphite with sticky tape and throw the tape away. Geim and Konstantin Novoselov looked in the bin. In 2010 Geim became the first person to hold both a Nobel and an Ig Nobel Prize.` },
  },
  "strongly-correlated-systems": {
    needs: ["solid/bloch-s-theorem-and-energy-bands", "solid/electron-interactions-and-screening"],
    simple: r`Some materials ought to conduct, by all the usual rules, and do not. The reason is that each electron is stuck in a traffic jam. Every place has one car, and moving on would mean parking two in one place, which costs too much.

Such **Mott insulators** are the starting point for some of the strangest matter we know. Take away a few cars, and suddenly everything flows, sometimes with no resistance at all.

Theory has a hard time here, because you cannot treat the electrons one by one. Even the biggest computers can only follow a few dozen exactly. So physicists build models out of cold atoms and light, and let nature do the sum.`,
    deeper: { t: "Three peaks: dynamical mean-field theory", x: r`DMFT replaces the lattice by a single site in a bath that must describe the site's own surroundings, a mean field that depends on **time**. It is exact in infinite dimensions. For half filling and growing $U$ the spectrum shows two broad humps at $\pm U/2$ (the Hubbard bands), and between them a quasiparticle peak that gets narrower, with weight $Z$. The electrons get heavier, $m^*/m=1/Z$, until the peak vanishes at $U_{c2}$: the Mott transition. This is what is seen in V₂O₃. In DMFT the site is an Anderson impurity, so the middle peak is a self-made Kondo resonance.` },
    worked: { q: r`Two sites, two electrons, hopping $t$, repulsion $U$. Find the lowest energy and its limit for $U\gg t$.`, s: [r`The singlet states are $|s\rangle$ (one electron on each site) and $|d\rangle$ (both on one, symmetric).`, r`$H = \begin{pmatrix}0&-2t\\-2t&U\end{pmatrix}$.`, r`$E = \tfrac U2-\sqrt{\tfrac{U^2}4+4t^2}$.`], a: r`For $U\gg t$: $E\approx-4t^2/U$, while the triplet stays at 0. So the magnetic coupling is $J=4t^2/U$.` },
    quiz: [
      { q: r`What is the lowest energy of the dimer for $U=8$, $t=1$?`, n: -0.4721, tol: 0.01, why: r`$4-\sqrt{16+4}$. The formula $-4t^2/U$ gives $-0.5$.`, calc: "4-sqrt(20)" },
      { q: r`NiO has an odd number of electrons in a band, and still insulates because…`, o: ["it is impure", "the repulsion on one atom is larger than the band width", "it is cold", "it is a superconductor"], a: 1, why: r`A Mott (more exactly, charge-transfer) insulator.` },
      { q: r`The Kondo effect makes the resistance of gold with a little iron…`, o: ["vanish", "rise again when it is cooled", "independent of temperature", "negative"], a: 1, why: r`The magnetic atom and the electrons bind into a singlet, which scatters strongly.` },
      { q: r`The electrons in heavy-fermion compounds behave as if they had what mass?`, o: ["That of a free electron", "Less than a tenth of it", "100 to 1000 times as much", "Zero"], a: 2, why: r`Seen in a huge linear heat capacity, as in CeCu₆ or UPt₃.` },
    ],
    story: { y: 1964, t: "Kondo's logarithm", x: r`For thirty years nobody knew why the resistance of some metals has a minimum: it should fall steadily when the metal gets colder. Jun Kondo plotted the data and saw that the minimum depends on tiny traces of iron. His calculation gave a term $\ln T$, which fitted beautifully, and which then goes to infinity at $T=0$. To repair this took another ten years and Kenneth Wilson. Single atoms with a Kondo cloud were first seen in a tunnelling microscope in 1998.` },
  },
  "phase-transitions-and-critical-phenomena": {
    needs: ["qft/the-renormalization-group", "magnetism/ferromagnetism"],
    simple: r`Ice melts, water boils, iron loses its magnetism. At such points matter changes its character, although its atoms stay the same.

Close to certain critical points something odd happens. Fluctuations of every size appear, from a few atoms up to what you can see. Clear liquid turns milky. And very different things, a fluid and a magnet, begin to behave in **exactly** the same way, right down to the numbers.

Only two things count then: how many dimensions the world has, and what symmetry is broken. Everything else is forgotten. In the lab you can blur a magnet step by step and see it happen.`,
    deeper: { t: "The Kosterlitz–Thouless transition", x: r`In two dimensions a continuous symmetry cannot be broken at $T>0$, yet there is a transition. A single vortex costs energy $\pi J\ln(L/a)$ and has entropy $2k_B\ln(L/a)$. So its free energy changes sign at $k_BT_{KT}=\pi J/2$. Below it vortices exist only in bound pairs, and correlations fall off as a power law. Above it they come apart. The superfluid stiffness does not fall smoothly to zero but jumps by a universal amount, $\rho_s(T_{KT}) = \tfrac{2m^2k_BT_{KT}}{\pi\hbar^2}$. Bishop and Reppy confirmed this in helium films in 1978.` },
    worked: { q: r`Minimise the Landau free energy $f = a(T-T_c)m^2+bm^4$ and find how $m$ and the heat capacity behave.`, s: [r`$\partial f/\partial m = 2a(T-T_c)m+4bm^3=0$.`, r`$m^2 = \tfrac{a}{2b}(T_c-T)$ below $T_c$.`, r`$f = -\tfrac{a^2}{4b}(T-T_c)^2$, and $C=-T\,\partial^2f/\partial T^2$.`], a: r`$m\propto(T_c-T)^{1/2}$, and $C$ jumps by $\tfrac{a^2}{2b}T_c$ at $T_c$.` },
    quiz: [
      { q: r`What is the critical exponent β of the three-dimensional Ising class, to two digits?`, n: 0.326, tol: 0.02, why: r`Fluids and uniaxial magnets share it: 0.3264.`, calc: "0.3264" },
      { q: r`What is $T_c$ of the square Ising lattice, in units of $J/k_B$?`, n: 2.269, tol: 0.005, why: r`$2/\ln(1+\sqrt2)$ (Onsager 1944).`, calc: "2/ln(1+sqrt(2))" },
      { q: r`At a critical point the correlation length…`, o: ["is zero", "becomes infinite", "equals the lattice constant", "does not exist"], a: 1, why: r`So no length scale is special, and the system looks the same at every zoom.` },
      { q: r`Which transition breaks no symmetry in the usual sense?`, o: ["Iron at 1043 K", "Kosterlitz–Thouless", "Freezing of water", "Superconductivity in lead"], a: 1, why: r`It is a matter of topology: vortices unbind.` },
    ],
    story: { y: 1869, t: "The liquid that turned milky", x: r`Thomas Andrews in Belfast heated carbon dioxide under pressure and saw the line between liquid and gas grow faint and vanish at 31 °C. Above this there was no difference any more. At the critical point itself the clear fluid turned milky white. Smoluchowski and Einstein explained why: the density fluctuates on the scale of the wavelength of light. The same theory explains the blue of the sky.` },
  },
  "electron-phonon-coupling-polarons-and-charge-density-waves": {
    needs: ["solid/lattice-vibrations-and-phonons", "solid/nearly-free-electrons-and-tight-binding"],
    simple: r`An electron in a crystal is not alone. It pulls the nearby atoms a little toward itself and drags this dent along, like a bowling ball rolling over a mattress. Electron and dent together are called a **polaron**. It is heavier than the electron alone, and sometimes so heavy that it hardly moves.

In a row of atoms something surprising happens. The atoms move together in pairs, **by themselves**. This costs a little energy, but opens a gap that saves the electrons more. So a chain that ought to be a metal becomes an insulator.

The electrons then form a wave of charge that is frozen in the crystal. With a voltage you can tear it loose, and it slides along as a whole.`,
    deeper: { t: "Peierls: always unstable", x: r`A chain with filling $k_F$ is distorted with wave vector $2k_F$ and amplitude $u$. The gap is $2\Delta\propto u$. The elastic cost is $\tfrac12Ku^2$ per atom. The gain of the electrons is $-\tfrac12D(E_F)\Delta^2\ln\tfrac{W}{\Delta}$. For small $u$ the logarithm always wins, for **any** stiffness $K$. The result has the BCS form: $\Delta\approx2W'e^{-1/\lambda}$ and $2\Delta/k_BT_P=3.53$ in mean field. Fluctuations lower the real transition to about a quarter of that. The softening of the phonon at $2k_F$ on the way there, the giant Kohn anomaly, has been seen with neutrons in KCP and in blue bronze.` },
    worked: { q: r`Polyacetylene has a gap of 1.5 eV and soliton states in the middle of the gap. What light do they absorb, and what charge and spin does a soliton have?`, s: [r`From the valence band to mid-gap is half of the gap.`, r`A neutral soliton has one electron in the mid-gap state: spin ½, charge 0.`, r`Take the electron away: charge $+e$, spin 0.`], a: r`Absorption near 0.75 eV (interactions shift it), and "spin without charge or charge without spin", confirmed by doping experiments.` },
    quiz: [
      { q: r`A half-filled chain distorts with which period, in units of the atomic spacing?`, n: 2, tol: 0.001, why: r`$2k_F=\pi/a$: the atoms pair up.`, calc: "2" },
      { q: r`The Fröhlich coupling of GaAs is $\alpha=0.068$. How much heavier does the polaron make the electron, in %?`, n: 1.13, unit: "%", why: r`$m^*/m\approx1+\alpha/6$.`, calc: "100*0.068/6" },
      { q: r`A charge density wave starts to slide when…`, o: ["it is cooled", "the electric field exceeds a threshold", "light falls on it", "never"], a: 1, why: r`Impurities pin it until then. The current then carries a narrow-band "singing" noise.` },
      { q: r`The Jahn–Teller theorem says that a molecule with an orbitally degenerate ground state…`, o: ["is a magnet", "distorts and lifts the degeneracy", "is a metal", "cannot exist"], a: 1, why: r`Straight molecules are the exception. It shapes LaMnO₃ and Cu²⁺ complexes.` },
    ],
    story: { y: 1977, t: "A spoonful too much", x: r`In Hideki Shirakawa's lab in Tokyo, a visiting student misread the recipe and put in a thousand times too much catalyst. In place of black powder there was a silvery film. Alan MacDiarmid saw it over a cup of tea and invited Shirakawa to Philadelphia. With Alan Heeger they treated the film with iodine, and its conductivity rose ten-million-fold. A plastic that conducts like a metal: the screens of many phones today have grown out of it.` },
  },
} satisfies Record<string, Learn>;
