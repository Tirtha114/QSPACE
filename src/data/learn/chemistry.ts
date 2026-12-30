import type { Learn } from "../learn-types";
const r = String.raw;
export default {
  "atomic-structure": {
    needs: ["mechanics/atoms-and-solids"],
    simple: r`Every atom is a tiny heavy nucleus with electrons around it, arranged in shells. The inner ones are held tightly, and the outermost loosely. Almost all of chemistry is done by the outermost.

The inner electrons hide part of the nucleus from the outer ones. So an outer electron of sodium feels hardly more than one proton, and is easily given away. In chlorine the hiding works less well, and it is eager to take one more. That is why the two make salt.

In very heavy atoms the inner electrons move so fast that Einstein's relativity matters. It makes gold yellow and mercury liquid.`,
    deeper: { t: "Why gold is yellow", x: r`In gold the 1s electrons move at $Z\alpha c\approx0.58\,c$. Their mass grows, and the orbitals with weight near the nucleus (s, and a little less p) shrink by about 20%. This screens the 5d orbitals better, so they move **up**, and 6s moves down. The gap 5d → 6s falls from about 4 eV to about 2.4 eV, and blue light is absorbed. Silver, with small relativistic effects, absorbs only in the ultraviolet and looks white. The same shift makes mercury's 6s² pair so inert that its atoms hardly bind: calculations without relativity give a melting point about 105 K too high.` },
    worked: { q: r`Use Moseley's law $\sqrt{f}\propto(Z-1)$ to find the Kα energy of copper ($Z=29$).`, s: [r`$E = 13.6\ \text{eV}\,(Z-1)^2\big(1-\tfrac14\big)$.`, r`$= 10.2\times28^2$ eV.`], a: r`8.0 keV. The measured value is 8.05 keV.` },
    quiz: [
      { q: r`What is the Kα energy of molybdenum ($Z=42$) by Moseley's law, in keV?`, n: 17.15, tol: 0.02, unit: "keV", why: r`$10.2\ \text{eV}\times41^2$. Measured: 17.4.`, calc: "Ry*0.75*41**2/1000" },
      { q: r`At what fraction of the speed of light do the 1s electrons of gold ($Z=79$) move, roughly?`, n: 0.577, tol: 0.02, why: r`$Z\alpha$.`, calc: "79*alpha" },
      { q: r`Which term is the ground state of carbon (2p²)?`, o: [r`$^1S$`, r`$^1D$`, r`$^3P$`, r`$^3S$`], a: 2, why: r`Hund: largest spin first, then largest $L$.` },
      { q: r`Slater's rules give $Z_{\rm eff}=2.2$ for sodium's 3s electron. How many of the 10 inner electrons' charges are effective in screening?`, n: 8.8, tol: 0.005, why: r`$11-2.2$: $8\times0.85+2\times1$.`, calc: "11-2.2" },
    ],
    story: { y: 1913, t: "Moseley puts the elements in order", x: r`Henry Moseley, 25 years old, measured the X-rays of one element after another and found a straight line: each step was one more charge in the nucleus. At last there was a reason for the order of the elements, and he could say exactly which were missing: numbers 43, 61, 72 and 75. In 1915 he was killed by a sniper at Gallipoli. Robert Millikan wrote that his death alone would make the war one of the most hideous crimes in history.` },
  },
  "the-many-electron-problem": {
    needs: ["chemistry/atomic-structure", "mechanics/the-variational-principle"],
    simple: r`We know the exact equation for every molecule and every material. It fits on one line. The trouble is that nobody can solve it.

One electron is easy. Two are hard. For each further one, the work does not add up but **multiplies**. To store the wave of a simple iron atom exactly, you would need more memory than there are atoms in the universe.

So chemists use clever short cuts. The first: nuclei are thousands of times heavier than electrons, so let them stand still while you work out what the electrons do. Then move them a little and do it again.`,
    deeper: { t: "Two exact handles", x: r`**Virial theorem:** for Coulomb forces, at equilibrium, $2\langle T\rangle=-\langle V\rangle$, so $E=-\langle T\rangle$. When a bond forms, the total energy falls, so the kinetic energy must **rise** in the end. This surprises many who learnt that delocalisation lowers it (it does, at first, when the atoms approach). **Hellmann–Feynman:** $\tfrac{dE}{d\lambda} = \langle\tfrac{\partial H}{\partial\lambda}\rangle$. So forces on nuclei are pure electrostatics, once you know the density. Feynman proved it in his bachelor's thesis, at 21.` },
    worked: { q: r`How much memory would a table of the wavefunction of the oxygen atom need, with only 10 grid points per coordinate?`, s: [r`8 electrons, 3 coordinates each: 24 dimensions.`, r`$10^{24}$ numbers, 8 bytes each.`, r`A hard disk holds $10^{13}$ bytes and weighs 0.5 kg.`], a: r`$8\times10^{24}$ bytes: a mountain of disks weighing 400 million tonnes, for a single light atom on a very coarse grid.` },
    quiz: [
      { q: r`By what factor is a proton heavier than an electron?`, n: 1836, tol: 0.005, why: r`This is why the Born–Oppenheimer approximation works.`, calc: "mp/me" },
      { q: r`At equilibrium a molecule has total energy $E=-76.4$ hartree (water). What is its kinetic energy, in hartree?`, n: 76.4, tol: 0.005, unit: "hartree", why: r`Virial theorem: $\langle T\rangle=-E$.`, calc: "76.4" },
      { q: r`The exchange–correlation hole around an electron contains exactly how much charge (in units of $e$, as missing electrons)?`, n: 1, tol: 0.001, why: r`An electron does not meet itself.`, calc: "1" },
      { q: r`The Born–Oppenheimer approximation fails when…`, o: ["the molecule is large", "two electronic levels come very close", "it is cold", "the bonds are strong"], a: 1, why: r`At such conical intersections a molecule changes level without light. Vision begins like this.` },
    ],
    story: { y: 1929, t: "Dirac's famous sentence", x: r`"The underlying physical laws necessary for the mathematical theory of a large part of physics and the whole of chemistry are thus completely known," wrote Paul Dirac in 1929, "and the difficulty is only that the exact application of these laws leads to equations much too complicated to be soluble." Less often quoted is what follows: that one should therefore look for good approximate methods. Walter Kohn and John Pople received the Nobel Prize for two of them.` },
  },
  "hartree-fock-theory": {
    needs: ["chemistry/the-many-electron-problem", "mechanics/identical-particles"],
    simple: r`Suppose each electron does not feel the others one by one, but only the **average** of where they are, like a driver who sees the traffic but no single car.

Then the problem splits into many simple ones, one per electron. But the average depends on the answer. So you guess, solve, improve the average, solve again, and go round until nothing changes.

Pauli's rule is built in from the start. The result already has 99% of the energy right. The missing 1% sounds small, but it is just as large as the energy of a chemical bond. The rest of this part is about that one percent.`,
    deeper: { t: "Koopmans' theorem", x: r`If you remove an electron from orbital $k$ and leave the others as they are, the energy changes by exactly $-\varepsilon_k$. So orbital energies are approximate ionisation energies. Two errors are made. The remaining electrons would relax, which lowers the ion's energy. And the ion has less correlation energy, since it has one electron fewer. These work in opposite directions and largely cancel. For water: $-\varepsilon=13.9$ eV against 12.6 measured. For electron **affinities** the two errors add up, and the empty orbitals are of little use.` },
    worked: { q: r`Write out the Slater determinant for two electrons in $\phi_a\alpha$ and $\phi_a\beta$, and show that it is a singlet.`, s: [r`$\Psi = \tfrac1{\sqrt2}\big[\phi_a(1)\alpha(1)\phi_a(2)\beta(2)-\phi_a(2)\alpha(2)\phi_a(1)\beta(1)\big]$.`, r`Take the common spatial part out: $\phi_a(1)\phi_a(2)$.`, r`What is left is $\tfrac1{\sqrt2}[\alpha(1)\beta(2)-\beta(1)\alpha(2)]$.`], a: r`A symmetric spatial part times the singlet spin function: antisymmetric in total.` },
    quiz: [
      { q: r`How many two-electron integrals are there for 100 basis functions, roughly, in millions (use $N^4/8$)?`, n: 12.5, tol: 0.01, unit: "million", why: r`This steep growth is what makes calculations expensive.`, calc: "100**4/8/1e6" },
      { q: r`Exact helium energy: $-2.9037$ hartree. Hartree–Fock: $-2.8617$. What is the correlation energy, in eV?`, n: -1.143, tol: 0.01, unit: "eV", why: r`$-0.0420\times27.211$.`, calc: "(-2.9037+2.8617)*2*Ry" },
      { q: r`Why does restricted Hartree–Fock fail when you pull H₂ apart?`, o: ["The basis is too small", "It keeps half of the ionic state H⁺H⁻", "The electrons lose spin", "The nuclei move"], a: 1, why: r`Both electrons are forced into one spread-out orbital.` },
      { q: r`Exchange acts between electrons with…`, o: ["opposite spin", "equal spin", "any spin", "zero spin"], a: 1, why: r`They avoid each other because of antisymmetry.` },
    ],
    story: { y: 1928, t: "Hartree and his father", x: r`Douglas Hartree worked out the self-consistent field with a hand-cranked calculator, and with his father William, a retired banker who enjoyed sums. One atom took weeks. Vladimir Fock and John Slater pointed out in 1930 that the method ignored Pauli's exchange. Hartree later built a machine for differential equations out of Meccano toy parts for about twenty pounds. It worked to two percent.` },
  },
  "molecular-orbitals": {
    needs: ["chemistry/atomic-structure", "mechanics/the-variational-principle"],
    simple: r`Bring two hydrogen atoms together. Their electron waves overlap. If they add up, there is more electron cloud between the nuclei, and it glues them together. If they cancel, there is a gap between them, and the atoms are pushed apart.

So two atomic waves always make two molecular ones: a low one that binds and a high one that does the opposite. Fill them from the bottom. If more electrons bind than unbind, the molecule holds.

This explains why there is H₂ but no He₂, why nitrogen is so sluggish, and why liquid oxygen sticks to a magnet. It even explains the smell of benzene's relatives: rings with six shared electrons are especially stable.`,
    deeper: { t: "Orbital symmetry decides reactions", x: r`In 1965 Woodward and Hoffmann saw that the phase pattern of the highest occupied orbital controls ring closures. Butadiene's HOMO has opposite signs at its two ends on the same side. To make a bond with matching phases, both ends must turn in the **same** sense: conrotatory. Light lifts an electron to the next orbital, whose pattern is different, and the ends turn in opposite senses. With $4n+2$ electrons the rules are swapped. So you can predict the shape of the product from the number of electrons and whether you use heat or light. No calculation needed.` },
    worked: { q: r`Find the Hückel energies of benzene and its delocalisation energy.`, s: [r`$E_k = \alpha+2\beta\cos\tfrac{2\pi k}6$: $\alpha+2\beta$, $\alpha+\beta$ (twice), $\alpha-\beta$ (twice), $\alpha-2\beta$.`, r`Six electrons: $2(\alpha+2\beta)+4(\alpha+\beta) = 6\alpha+8\beta$.`, r`Three separate double bonds: $6(\alpha+\beta) = 6\alpha+6\beta$.`], a: r`$2\beta$ extra stability, about 150 kJ/mol: benzene's famous reluctance to react.` },
    quiz: [
      { q: r`What is the bond order of O₂?`, n: 2, tol: 0.001, why: r`$(8-4)/2$ for the valence shell. Its two last electrons sit in different π* orbitals with parallel spins, so it is magnetic.`, calc: "(8-4)/2" },
      { q: r`And of N₂?`, n: 3, tol: 0.001, why: r`$(8-2)/2$: the strongest bond between two equal atoms.`, calc: "(8-2)/2" },
      { q: r`Which ring is aromatic by Hückel's rule?`, o: ["4 π electrons", "8 π electrons", "6 π electrons", "12 π electrons"], a: 2, why: r`$4n+2$.` },
      { q: r`What is the largest eigenvalue $x=(E-\alpha)/\beta$ of butadiene in Hückel theory?`, n: 1.618, tol: 0.01, why: r`$2\cos36^\circ$, the golden ratio.`, calc: "2*cos(pi/5)" },
    ],
    story: { y: 1931, t: "Hückel, ignored by chemists", x: r`Erich Hückel was a physicist who learnt his chemistry from his brother Walter. In 1931 he explained why benzene is so stable, with mathematics that chemists could not read and results that physicists did not care about. For twenty years hardly anybody noticed. The simple rule "4n+2", which every student knows today, was first stated in this form by William von Doering, two decades later.` },
  },
  "chemical-bonding": {
    needs: ["chemistry/molecular-orbitals"],
    simple: r`Why is a water molecule bent, methane a pyramid and carbon dioxide a straight rod? Electron pairs around an atom keep as far from each other as they can. Two make a line, three a triangle, four a tetrahedron.

If one of two partners pulls the electrons more strongly, the bond is lopsided: one end slightly negative, the other slightly positive. Water is like this, and so its molecules cling together. Without that clinging, water would boil at −80 °C and there would be no life.

Even atoms with no charge at all attract each other faintly. A gecko walks up a wall with this force. In the lab you can put molecules together and see what shape they take.`,
    deeper: { t: "Three centres, two electrons", x: r`Diborane B₂H₆ has 12 valence electrons for 8 links, which is too few for normal bonds. The two bridging hydrogens each join two boron atoms with **one** pair. Three orbitals (one on each B, one on H) make three combinations, and only the lowest, at $\alpha+\sqrt2\beta$ in a Hückel model without B–B contact, is filled. So a pair is shared by three atoms. The mirror image, three centres with **four** electrons, fills the nonbonding level as well and describes XeF₂, I₃⁻ and SF₆ without any need for d orbitals.` },
    worked: { q: r`HCl has a bond length of 127 pm and a dipole moment of 1.08 D. How ionic is the bond?`, s: [r`One electron charge at 127 pm: $1.602\times10^{-19}\times1.27\times10^{-10} = 2.03\times10^{-29}$ C m.`, r`1 D $=3.336\times10^{-30}$ C m, so that is 6.10 D.`, r`$1.08/6.10$.`], a: r`About 18% ionic.` },
    quiz: [
      { q: r`What is the ideal tetrahedral angle, in degrees?`, n: 109.47, tol: 0.003, unit: "°", why: r`$\arccos(-\tfrac13)$.`, calc: "acos(-1/3)*180/pi" },
      { q: r`NaCl gas molecules have 9.0 D at 236 pm. How ionic are they, in %?`, n: 79.4, tol: 0.02, unit: "%", why: r`$9.0/11.3$.`, calc: "100*9.0*3.33564e-30/(e*236e-12)" },
      { q: r`Which molecule has no dipole moment, although its bonds are polar?`, o: ["H₂O", "NH₃", "CO₂", "HF"], a: 2, why: r`It is straight, and the two sides cancel.` },
      { q: r`Pauling's electronegativity difference: $\Delta\chi=\sqrt{\Delta/96.5}$ with Δ in kJ/mol. What is it for $\Delta=268$ (HF)?`, n: 1.666, tol: 0.03, why: r`The largest among the hydrogen halides.`, calc: "sqrt(268/96.485)" },
    ],
    story: { y: 1931, t: "Pauling folds a sheet of paper", x: r`One evening in December 1930 Linus Pauling saw how to simplify the maths of the carbon atom, and worked through the night: four equal bonds that point to the corners of a tetrahedron came out. His book *The Nature of the Chemical Bond* taught a generation. Years later, in bed with a cold, he drew a protein chain on a strip of paper and folded it. When it fitted, he had found the alpha helix. He is the only person with two unshared Nobel Prizes.` },
  },
  "electron-correlation-methods": {
    needs: ["chemistry/hartree-fock-theory", "mechanics/time-independent-perturbation-theory"],
    simple: r`The average picture misses something: electrons dodge one another. When one is on the left, the other tends to be on the right. This dance, called **correlation**, lowers the energy a little. But chemistry lives on that little.

To include it, you mix in other arrangements, where one or two electrons sit in higher orbitals. Mixing in all of them would be exact, and impossible beyond a few electrons. So the skill lies in choosing.

One recipe is so good that it is called the gold standard. It gets reaction energies right to within the error of the best experiments. The price: double the size of the molecule, and it takes over a hundred times longer.`,
    deeper: { t: "Why the exponential matters", x: r`Take two helium atoms far apart. Configuration interaction with double excitations (CID) allows a double on A **or** on B, but not both at once, which would be a quadruple. So $E(A{\cdots}B)\ne E(A)+E(B)$: the method is not size-consistent and gets worse as systems grow. Coupled cluster writes $\Psi = e^{\hat T}\Phi_0$. With $\hat T=\hat T_A+\hat T_B$ the exponential factorises, $e^{\hat T_A}e^{\hat T_B}$, and the products $\tfrac12\hat T_2^2$ bring in the simultaneous doubles for free. That is worth giving up the variational bound.` },
    worked: { q: r`A two-state model for H₂: the determinants $\sigma_g^2$ and $\sigma_u^2$ lie 0.8 hartree apart and are coupled by $K=0.18$. Find the correlation energy and the weight of the second one.`, s: [r`$E = \tfrac\Delta2-\sqrt{\tfrac{\Delta^2}4+K^2} = 0.4-\sqrt{0.16+0.0324}$.`, r`$=-0.0386$ hartree.`, r`$c = E/K = -0.2146$, weight $\tfrac{c^2}{1+c^2}$.`], a: r`$-0.039$ hartree ($-1.05$ eV) with a weight of only 4.4%. When the bond is stretched, $\Delta\to0$ and the weight goes to 50%: static correlation.` },
    quiz: [
      { q: r`The cost of CCSD(T) grows as $N^7$. How much longer does a molecule twice as large take?`, n: 128, tol: 0.001, why: r`$2^7$.`, calc: "2**7" },
      { q: r`How many hartree is "chemical accuracy", 1 kcal/mol, in units of $10^{-3}$?`, n: 1.594, tol: 0.01, unit: r`$\times10^{-3}$ hartree`, why: r`1 hartree is 627.5 kcal/mol.`, calc: "1000/627.5095" },
      { q: r`Correlation energies converge with the basis size as $X^{-3}$. $E_3=-0.30$ and $E_4=-0.32$. What is the limit?`, n: -0.3346, tol: 0.01, why: r`$\tfrac{64E_4-27E_3}{64-27}$.`, calc: "(64*-0.32-27*-0.30)/37" },
      { q: r`Which method is exact within a given basis?`, o: ["MP2", "CCSD(T)", "Full CI", "Hartree–Fock"], a: 2, why: r`And its cost grows factorially.` },
    ],
  },
  "density-functional-theory": {
    needs: ["chemistry/hartree-fock-theory", "chemistry/the-many-electron-problem"],
    simple: r`The full wave of all electrons is hopelessly complicated. But where the electrons are, on average, is a simple picture in three-dimensional space: the **density**. In 1964 it was proved that this simple picture contains everything. From the density alone, all properties follow in principle.

It is as if you could work out what every person in a city is thinking just from a map of how crowded each street is.

There is a catch: nobody knows the exact rule. But there are very good guesses. With them, computers calculate drugs, batteries and the inside of planets every day. This is the most used method in all of science.`,
    deeper: { t: "The derivative discontinuity", x: r`For fractional electron number the exact energy is a set of straight lines between integers, so its slope $\mu=\partial E/\partial N$ jumps at each integer. The true gap is $E_g = \varepsilon^{KS}_{\rm LUMO}-\varepsilon^{KS}_{\rm HOMO}+\Delta_{xc}$, where $\Delta_{xc}$ is the jump of the exchange–correlation potential. Local functionals are smooth, so $\Delta_{xc}=0$, and they also bend the straight lines (delocalisation error). Hence silicon gets 0.6 eV in place of 1.17, and germanium comes out as a metal. A share of exact exchange, as in HSE06, straightens the lines.` },
    worked: { q: r`Compute the exchange energy per electron in a uniform gas with $r_s=2$ bohr (close to aluminium).`, s: [r`$\varepsilon_x = -\tfrac34\big(\tfrac3\pi\big)^{1/3}n^{1/3}$ hartree.`, r`With $n=\tfrac{3}{4\pi r_s^3}$ this is $-0.4582/r_s$.`], a: r`$-0.229$ hartree $=-6.2$ eV. Correlation adds only $-0.045$ hartree.` },
    quiz: [
      { q: r`What is $\varepsilon_x$ for $r_s=4$ bohr (sodium), in eV?`, n: -3.117, tol: 0.01, unit: "eV", why: r`$-0.4582/4$ hartree.`, calc: "-0.458165/4*2*Ry" },
      { q: r`On how many variables does the density of 100 electrons depend?`, n: 3, tol: 0.001, why: r`The wavefunction depends on 300.`, calc: "3" },
      { q: r`The Kohn–Sham electrons are…`, o: ["real electrons", "imagined non-interacting ones with the same density", "electron pairs", "positrons"], a: 1, why: r`This gives most of the kinetic energy exactly.` },
      { q: r`What is missing in a simple PBE calculation of two noble-gas atoms far apart?`, o: ["Exchange", "Van der Waals attraction", "Kinetic energy", "Nuclear charge"], a: 1, why: r`It is non-local. Corrections such as D3 or vdW-DF add it.` },
    ],
    story: { y: 1964, t: "Two pages in Paris", x: r`Walter Kohn spent a sabbatical in Paris and asked himself whether the density might determine everything. The proof, worked out with Pierre Hohenberg, takes only a few lines and uses nothing but the variational principle. A year later, with Lu Jeu Sham, he turned it into a practical method. Kohn had fled Vienna as a boy on a children's transport and lost his parents in the Holocaust. In 1998 the physicist received the Nobel Prize for chemistry.` },
  },
  "pseudopotentials-and-basis-sets": {
    needs: ["chemistry/density-functional-theory", "solid/reciprocal-lattice-and-diffraction"],
    simple: r`A computer cannot store a smooth wave. It stores a list of numbers: how much of this shape, how much of that. The shapes you allow are the **basis**. Choose well, and a short list is enough.

For molecules one takes hills centred on the atoms, for crystals regular waves.

Close to the nucleus the true wave wiggles wildly, which would need a huge list. But there nothing chemical ever happens. So one replaces nucleus and inner electrons by a soft, smooth stand-in that looks the same from outside. This is a **pseudopotential**. It saves an enormous amount of work and loses almost nothing.`,
    deeper: { t: "Norm conservation", x: r`Hamann, Schlüter and Chiang (1979) demanded that the pseudo wave equals the true one beyond a radius $r_c$ **and** that the charge inside $r_c$ is the same. The second condition does more than keep charges right. The identity $-\tfrac12\,\tfrac{\partial}{\partial\varepsilon}\tfrac{\partial\ln\phi}{\partial r}\Big|_{r_c} = \tfrac{1}{\phi^2(r_c)r_c^2}\int_0^{r_c}\phi^2r^2dr$ says that then the scattering is right at first order **around** the reference energy too. So the same potential works in an atom, a molecule or a metal. Vanderbilt's ultrasoft potentials and the PAW method relax the condition and put the missing charge back separately.` },
    worked: { q: r`A plane-wave calculation uses a cutoff of 400 eV in a cubic cell with $a=1$ nm. How many plane waves does it need?`, s: [r`$G_{\max} = \sqrt{2mE}/\hbar = 5.12\sqrt{400}\ \mathrm{nm^{-1}} = 102\ \mathrm{nm^{-1}}$.`, r`Each plane wave takes $(2\pi/a)^3 = 248\ \mathrm{nm^{-3}}$.`, r`$N = \tfrac{4\pi}{3}G_{\max}^3/248$.`], a: r`About 18 000. The number grows as $E^{3/2}$ and with the volume, empty space included.` },
    quiz: [
      { q: r`The cutoff is raised from 300 to 600 eV. By what factor does the number of plane waves grow?`, n: 2.828, tol: 0.01, why: r`$2^{3/2}$.`, calc: "2**1.5" },
      { q: r`What is $G_{\max}$ for 500 eV, in nm⁻¹?`, n: 114.6, tol: 0.01, unit: r`$\mathrm{nm^{-1}}$`, why: r`$\sqrt{2mE}/\hbar$.`, calc: "sqrt(2*me*500*e)/hbar/1e9" },
      { q: r`Why do quantum chemists use Gaussians although true atomic orbitals have a cusp?`, o: ["They are exact", "Products of Gaussians are Gaussians, so the integrals are easy", "They need no computer", "They describe metals"], a: 1, why: r`Boys saw this in 1950. Several Gaussians are combined to imitate one orbital.` },
      { q: r`A metal needs many k-points because…`, o: ["it is heavy", "occupations jump at the Fermi surface", "it has no gap in its spectrum of phonons", "it is cubic"], a: 1, why: r`Smearing the step a little helps too.` },
    ],
  },
  "excited-states-gw-and-tddft": {
    needs: ["chemistry/density-functional-theory", "solid/electron-interactions-and-screening"],
    simple: r`The usual methods are made for the ground state: everything at rest. But colour, sunlight and seeing are about **excited** states, where light has lifted an electron.

There are two different questions. How much energy does it take to pull an electron right out, or to put an extra one in? And: what light does the material absorb? In the second case the electron stays inside, close to the hole it left, and the two attract. So the answers are not the same.

In thin sheets and in molecules this attraction is strong. It decides how solar cells, screens and leaves work.`,
    deeper: { t: "What GW does", x: r`The self-energy $\Sigma = iGW$ looks like exchange, but with the **screened** interaction $W=\epsilon^{-1}v$ in place of the bare one. In a solid the other electrons react to the added one and take over much of the work. The correction to a Kohn–Sham level is $\varepsilon^{QP} = \varepsilon^{KS}+Z\langle\Sigma(\varepsilon^{KS})-V_{xc}\rangle$ with $Z\approx0.8$. For silicon the gap goes from 0.6 to about 1.2 eV, close to the measured 1.17. The cost is one or two powers of $N$ above ordinary DFT.` },
    worked: { q: r`A monolayer has a quasiparticle gap of 2.5 eV and an exciton binding energy of 0.5 eV. Which colour does it absorb first, and what does photoemission measure?`, s: [r`Optical gap = quasiparticle gap − binding energy = 2.0 eV.`, r`$\lambda = 1240/2.0$ nm.`, r`Photoemission takes an electron out and leaves the hole alone.`], a: r`620 nm (orange-red), while photoemission with inverse photoemission gives 2.5 eV.` },
    quiz: [
      { q: r`At what wavelength (nm) does a material with an optical gap of 1.9 eV start to absorb?`, n: 652.5, tol: 0.01, unit: "nm", why: r`$hc/E$.`, calc: "h*c/(1.9*e)*1e9" },
      { q: r`The exciton binding energy is the difference between…`, o: ["two orbitals", "the quasiparticle gap and the optical gap", "the ionisation energy and the affinity", "HOMO and LUMO"], a: 1, why: r`GW gives the first, the Bethe–Salpeter equation the second.` },
      { q: r`Why does ordinary TDDFT fail for charge-transfer excitations?`, o: ["It has no electrons", "Local functionals miss the $-1/R$ attraction between electron and hole", "It is too slow", "It needs k-points"], a: 1, why: r`Range-separated hybrid functionals repair this.` },
      { q: r`A quasiparticle weight of $Z=0.8$ means that…`, o: ["80% of electrons are missing", "80% of the spectral weight is in the sharp peak", "the mass is 0.8", "the gap is 0.8 eV"], a: 1, why: r`The rest sits in broad features such as plasmon satellites.` },
    ],
  },
  "forces-dynamics-and-response": {
    needs: ["chemistry/density-functional-theory", "solid/lattice-vibrations-and-phonons"],
    simple: r`Once you can calculate the energy of an arrangement of atoms, you can also calculate the forces. Then you let the atoms go and watch: step by step, a millionth of a billionth of a second at a time, a film of atoms in motion.

In this way you see water freeze, metals melt and drugs dock onto proteins, on a screen. You can also look into the centre of the Earth, where no drill will ever go.

The films are short. A billion steps make only a millionth of a second. So today people train neural networks on the exact forces, and they are thousands of times faster.`,
    deeper: { t: "Free energy is not an average", x: r`$F=-k_BT\ln Z$ cannot be read off a simulation, since it depends on all of phase space, not on the places the system happens to visit. **Thermodynamic integration** gets around it: connect your system to one you know, such as an ideal crystal of springs, by $U_\lambda = (1-\lambda)U_0+\lambda U_1$. Then $F_1-F_0 = \int_0^1\langle U_1-U_0\rangle_\lambda\,d\lambda$, and each integrand is an ordinary average. In this way Alfè, Gillan and Price computed the melting point of iron at the pressure of the Earth's inner core, about 6400 K, from first principles.` },
    worked: { q: r`What time step does a simulation of water need, if the O–H stretch lies at 3700 cm⁻¹?`, s: [r`$f = c\tilde\nu = 3\times10^{10}\times3700 = 1.11\times10^{14}$ Hz.`, r`Period: 9.0 fs.`, r`You need roughly 15 to 20 steps per period.`], a: r`About 0.5 fs. With deuterium the period is longer by $\sqrt2$, or one freezes these bonds and takes 2 fs.` },
    quiz: [
      { q: r`What is the period of a 3700 cm⁻¹ vibration, in fs?`, n: 9.015, tol: 0.01, unit: "fs", why: r`$1/(c\tilde\nu)$.`, calc: "1/(c*100*3700)*1e15" },
      { q: r`How many steps of 1 fs make one microsecond, in units of $10^9$?`, n: 1, tol: 0.001, unit: r`$\times10^9$`, why: r`Many proteins need milliseconds to fold.`, calc: "1e-6/1e-15/1e9" },
      { q: r`An imaginary phonon frequency means that…`, o: ["the calculation crashed", "the structure is not at a minimum and wants to distort", "the crystal is a superconductor", "it is too cold"], a: 1, why: r`$\omega^2<0$: the energy falls in this direction.` },
      { q: r`What average kinetic energy does an atom have at 300 K, in meV?`, n: 38.8, tol: 0.01, unit: "meV", why: r`$\tfrac32k_BT$.`, calc: "1.5*kB*300/e*1000" },
    ],
    story: { y: 1985, t: "Car and Parrinello save a step", x: r`Molecular dynamics with quantum forces seemed hopeless: at every step you would have to solve the electrons anew. Roberto Car and Michele Parrinello in Trieste had an idea that sounded wrong. Give the orbitals an artificial mass and let them **swing along** with the atoms. If that mass is small enough, they stay close to the ground state by themselves. The paper is one of the most quoted in physics, and it opened the way to water, enzymes and planets inside a computer.` },
  },
  "wannier-functions-and-polarization": {
    needs: ["solid/nearly-free-electrons-and-tight-binding", "materials/berry-phase-and-band-topology"],
    simple: r`Electrons in a crystal can be described as waves that run through all of it. Or you can sort the same waves differently and get little clouds, one for each bond. Both describe exactly the same thing, like a chord and its single notes.

The cloud picture is close to what chemists have always drawn: bonds and lone pairs.

It also solves an old riddle. How much is a crystal electrically polarised? For decades the textbook answer depended on where you cut the cell, so it was nonsense. Only the **change** makes sense: how far the clouds move when you bend or heat the crystal. This is exactly what your lighter's spark uses.`,
    deeper: { t: "Polarisation as a Berry phase", x: r`King-Smith and Vanderbilt (1993): $P = \dfrac{e}{2\pi}\sum_n\int_{BZ}i\langle u_{nk}|\partial_ku_{nk}\rangle\,dk$ in one dimension, equal to $-e\sum_n\bar x_n/a$ with the Wannier centres $\bar x_n$. A gauge change moves a centre by a whole cell, so $P$ is defined only up to $e$ (in three dimensions $e\vec R/\Omega$): a **lattice** of values. Differences along a path that keeps the gap open are unique. At a surface the bound charge is $P$ modulo this quantum. If inversion symmetry forces $P\equiv-P$, then $P=0$ or $\tfrac12$, which is the topological index of the SSH chain.` },
    worked: { q: r`In BaTiO₃ ($a=0.40$ nm) the polarisation is 0.26 C/m². By how much would a single electron per cell have to move to give this? What is the polarisation quantum?`, s: [r`$P = e\,d/a^3$, so $d = Pa^3/e$.`, r`$= 0.26\times6.4\times10^{-29}/1.6\times10^{-19}$ m.`, r`Quantum: $e/a^2 = 1.6\times10^{-19}/1.6\times10^{-19}$ C/m².`], a: r`0.10 nm for one electron, and a quantum of 1.0 C/m². The ions move only a few picometres: their dynamic (Born) charges are much larger than the nominal ones.` },
    quiz: [
      { q: r`What is the polarisation quantum $e/a^2$ for $a=0.4$ nm, in C/m²?`, n: 1.001, tol: 0.01, unit: r`$\mathrm{C/m^2}$`, why: r`Much larger than most measured polarisations, so the right branch is easy to pick.`, calc: "e/(0.4e-9)**2" },
      { q: r`What can an experiment measure?`, o: ["The absolute polarisation of a bulk crystal", "Changes of the polarisation", "The Wannier functions themselves", "The gauge"], a: 1, why: r`For example the current while a ferroelectric is switched.` },
      { q: r`Maximally localised Wannier functions exist with exponential decay when…`, o: ["the crystal is a metal", "the total Chern number of the bands is zero", "there is a magnetic field", "the cell is cubic"], a: 1, why: r`A nonzero Chern number is an obstruction: topology forbids localised orbitals.` },
      { q: r`How many Wannier functions per cell describe the four valence bands of silicon?`, n: 4, tol: 0.001, why: r`One σ bond orbital for each of the four bonds.`, calc: "4" },
    ],
  },
  "computational-chemistry": {
    needs: ["chemistry/electron-correlation-methods", "chemistry/forces-dynamics-and-response"],
    simple: r`Think of a molecule as a hiker in a landscape. The valleys are stable molecules. To get from one valley to another, a reaction must climb over a pass. The higher the pass, the slower the reaction.

A catalyst does not lift the hiker. It digs a tunnel, or shows a lower pass.

The computer maps this landscape. It finds valleys and passes, and tells you how fast a reaction goes, sometimes before anybody has mixed the chemicals. A small mistake in the height of the pass matters a lot: 6 kilojoules too much, and the speed is wrong by a factor of ten.`,
    deeper: { t: "Marcus's inverted region", x: r`For electron transfer the solvent must rearrange. With reorganisation energy λ and driving force $-\Delta G^\circ$, two equal parabolas cross at $\Delta G^\ddagger = \dfrac{(\lambda+\Delta G^\circ)^2}{4\lambda}$. At first a stronger drive makes the reaction faster. It is fastest at $-\Delta G^\circ=\lambda$. Beyond that it gets **slower** again. Marcus predicted this in 1960, and nobody believed it, until Miller and Closs showed it in 1984 with donor and acceptor held at a fixed distance. Photosynthesis uses it: the wasteful way back is strongly downhill and therefore slow.` },
    worked: { q: r`A reaction has a barrier of $\Delta G^\ddagger=80$ kJ/mol at 298 K. What is its rate, and how much does a catalyst that lowers the barrier by 20 kJ/mol help?`, s: [r`Eyring: $k = \tfrac{k_BT}he^{-\Delta G^\ddagger/RT}$ with $k_BT/h=6.21\times10^{12}\ \mathrm{s^{-1}}$.`, r`$80000/(8.314\times298)=32.3$, so $k = 0.059\ \mathrm{s^{-1}}$.`, r`Catalyst: $e^{20000/2478}$.`], a: r`A half-life of 12 s, and with the catalyst 3200 times faster.` },
    quiz: [
      { q: r`What is $k_BT/h$ at 298 K, in $10^{12}\ \mathrm{s^{-1}}$?`, n: 6.209, tol: 0.01, unit: r`$\times10^{12}\ \mathrm{s^{-1}}$`, why: r`The universal attempt rate of Eyring's theory.`, calc: "kB*298/h/1e12" },
      { q: r`An error of how many kJ/mol in the barrier changes the rate by a factor of 10 at 298 K?`, n: 5.705, tol: 0.01, unit: "kJ/mol", why: r`$RT\ln10$.`, calc: "R*298*ln(10)/1000" },
      { q: r`A transition state is a point where the energy is…`, o: ["lowest in all directions", "highest in all directions", "highest along one direction and lowest along the others", "zero"], a: 2, why: r`A saddle, with exactly one imaginary frequency.` },
      { q: r`Marcus theory: $\lambda=1$ eV and $\Delta G^\circ=-0.6$ eV. What is the barrier, in eV?`, n: 0.04, tol: 0.01, unit: "eV", why: r`$(1-0.6)^2/4$.`, calc: "0.16/4" },
      { q: r`HCl vibrates at 2991 cm⁻¹ and DCl at about 2145. What is the ratio expected from the reduced masses (H 1.008, D 2.014, Cl 34.97)?`, n: 1.395, tol: 0.01, why: r`$\sqrt{\mu_D/\mu_H}$.`, calc: "sqrt((2.014*34.97/36.984)/(1.008*34.97/35.978))" },
    ],
    story: { y: 2013, t: "Chemistry leaves the test tube", x: r`In the 1970s Martin Karplus, Michael Levitt and Arieh Warshel mixed two worlds. The few atoms where a reaction happens get quantum mechanics. The thousands around them get simple springs and charges. Their first enzyme calculation, in 1976, was barely noticed. In 2013 they shared the Nobel Prize. "Today the computer is just as important a tool for chemists as the test tube," the committee wrote.` },
  },
} satisfies Record<string, Learn>;
