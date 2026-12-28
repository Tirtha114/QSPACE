---
title: "Crystal Lattices and Symmetry"
key: "Crystal Lattices and Symmetry"
part: "solid"
order: 2
summary: "Bravais lattices and primitive cells, lattices with a basis and the common crystal structures, Miller indices, why only 1-, 2-, 3-, 4- and 6-fold rotations are allowed, the counting of symmetry groups, and quasicrystals."
plain: "In a crystal the same arrangement of atoms repeats endlessly, like wallpaper in three dimensions. The repeating pattern is described by a lattice of points plus a small group of atoms attached to each point. Only a handful of lattice types are possible, and symmetry restricts the allowed rotations to two-, three-, four- and six-fold. Knowing the lattice is the first step to knowing how electrons and vibrations move through the solid."
refs: ["N. W. Ashcroft and N. D. Mermin, *Solid State Physics* (Harcourt, 1976), ch. 4 and 7", "C. Kittel, *Introduction to Solid State Physics*, 8th ed. (Wiley, 2005), ch. 1", "R. M. Martin, *Electronic Structure: Basic Theory and Practical Methods*, 2nd ed. (Cambridge, 2020), ch. 4"]
labs: ["crystal_lab"]
minutes: 7
classic: "https://quantum-research-workbench-vsrbvhvdzj3qee6axjhb5w.streamlit.app/?t=crystal-lattices-and-symmetry"
---
## Bravais lattices

A **Bravais lattice** is an infinite array of points that looks exactly the same from every one of its points. Every such lattice is the set of vectors

$$
\mathbf R = n_1\mathbf a_1 + n_2\mathbf a_2 + n_3\mathbf a_3,\qquad n_1, n_2, n_3 \text{ any integers},
$$

built from three **primitive vectors** $\mathbf a_1, \mathbf a_2, \mathbf a_3$ (not all in one plane). The choice of primitive vectors isn't unique.

A **primitive cell** holds exactly one lattice point and fills space when copied by all the lattice translations. Its volume is

$$
v = |\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)| = \frac1n,
$$

where $n$ is the number of lattice points per volume. The **Wigner–Seitz cell**, the region closer to one lattice point than to any other, is a primitive cell with the full symmetry of the lattice.

**The cubic family** (cube side $a$):
- **Simple cubic (sc):** $\mathbf a_i$ along the three cube edges, length $a$. Each point has 6 nearest neighbours.
- **Body-centred cubic (bcc):** an extra point at the cube centre. Primitive vectors $\mathbf a_1 = \frac a2(-\hat x + \hat y + \hat z)$ and its cyclic permutations. 8 nearest neighbours at distance $\frac{\sqrt3}2a$. Examples: Na, K, Fe, Cr, W.
- **Face-centred cubic (fcc):** extra points at the centre of each face. $\mathbf a_1 = \frac a2(\hat y + \hat z)$, $\mathbf a_2 = \frac a2(\hat z + \hat x)$, $\mathbf a_3 = \frac a2(\hat x + \hat y)$. 12 nearest neighbours at $a/\sqrt2$. Examples: Cu, Ag, Au, Al, Ni, Pb.

The conventional cubic cell contains 1, 2 and 4 lattice points respectively.

## Real structures: a lattice plus a basis

A **crystal structure** = a Bravais lattice + a **basis**: a small group of atoms at positions $\mathbf d_j$ attached to every lattice point.

- **Diamond** (C, Si, Ge, grey Sn): fcc with a two-atom basis at $0$ and $\frac a4(1,1,1)$. Each atom has 4 neighbours at the corners of a tetrahedron. Only 34% of space is filled by touching spheres: **covalent bonds**, not packing, decide this structure.
- **Zincblende** (GaAs, InSb, ZnS): diamond with the two basis sites occupied by different atoms.
- **Hexagonal close-packed** (Mg, Zn, Co, Ti): a hexagonal lattice with a two-atom basis, ideal height-to-width ratio $c/a = \sqrt{8/3}\approx1.633$. Stacking layers of spheres ABAB… gives hcp; ABCABC… gives fcc. Both fill $\pi/\sqrt{18}\approx74\%$ of space, the densest possible (Kepler's conjecture, proved by Hales).
- **Sodium chloride** (NaCl, MgO): fcc with Na at $0$ and Cl at $\frac a2(1,0,0)$: two interleaved fcc lattices, each ion with 6 neighbours of the other kind.
- **Caesium chloride** (CsCl, β-brass): simple cubic with Cs at $0$ and Cl at the cube centre, 8 neighbours.
- **Perovskite** ABO$_3$ (SrTiO$_3$, BaTiO$_3$): the family behind many ferroelectrics, multiferroics and the parents of cuprate superconductors.

**Packing fractions** for touching hard spheres: sc 0.52, bcc 0.68, fcc/hcp 0.74, diamond 0.34. Some materials can't decide: silicon carbide has over 200 different stacking sequences ("polytypes") with almost the same energy.

## Labelling planes and directions

**Miller indices** $(hkl)$ label a family of parallel lattice planes:
1. find where one plane cuts the three axes, in units of the lattice constants;
2. take the reciprocals;
3. scale to the smallest whole numbers.

*Example.* A plane cutting the axes at $1, 2, \infty$ (parallel to $z$) has reciprocals $1, \frac12, 0$, so it is the $(210)$ plane.

Notation: directions $[uvw]$; all planes equivalent by symmetry $\{hkl\}$; equivalent directions $\langle uvw\rangle$. In a cubic crystal the direction $[hkl]$ is perpendicular to the plane $(hkl)$, and the spacing between planes is

$$
d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}} .
$$

The general statement uses the reciprocal lattice of the next chapter: planes $(hkl)$ are perpendicular to $\mathbf K = h\mathbf b_1 + k\mathbf b_2 + l\mathbf b_3$ and spaced by $2\pi/|\mathbf K|$.

## Symmetry: what rotations are allowed

Besides translations, a crystal may look the same after rotations, reflections, inversion ($\mathbf r\to-\mathbf r$), and combinations of these with fractional translations (**screw axes**, **glide planes**).

**Only 1-, 2-, 3-, 4- and 6-fold rotations are possible.** Here is the proof. A rotation that maps the lattice onto itself sends each primitive vector to a whole-number combination of primitive vectors, so in the lattice basis its matrix has **integer** entries, and its trace (sum of diagonal entries) is an integer. In ordinary Cartesian coordinates the same rotation by angle $\theta$ has trace $1 + 2\cos\theta$. The trace doesn't depend on the basis, so

$$
2\cos\theta\in\{-2, -1, 0, 1, 2\}\quad\Rightarrow\quad\theta = 360°, 180°, 120°, 90°, 60° .
$$

That is, 1-, 2-, 3-, 4- or 6-fold. **Five-fold symmetry can't tile space periodically**, just as you can't tile a floor with regular pentagons.

**The full classification.**
- **2D:** 5 Bravais lattices, 10 point groups, 17 wallpaper groups (all found in the Alhambra).
- **3D:** 7 crystal systems (triclinic, monoclinic, orthorhombic, tetragonal, trigonal, hexagonal, cubic), 14 Bravais lattices, 32 point groups, **230 space groups**. Including spin as an extra variable, 1651 magnetic space groups.

**Symmetry has consequences.** It fixes how many independent elastic constants a crystal has (3 for cubic, 21 for the least symmetric), whether it can be piezoelectric or ferroelectric (only crystals without an inversion centre), which energy bands must touch at special points, and which topological invariants a band structure can carry ([*Topological Materials*](/materials/topological-materials/)).

## Quasicrystals, glasses and seeing atoms

**Quasicrystals.** In 1982 Shechtman saw sharp diffraction spots with **ten-fold** symmetry in a rapidly cooled aluminium–manganese alloy: impossible for a periodic crystal. Quasicrystals are **ordered but not periodic**, like a Penrose tiling. Their diffraction is sharp because the structure is a slice through a periodic lattice in a higher dimension. The discovery (Nobel Prize 2011) made crystallographers redefine a crystal as any solid with an essentially discrete diffraction pattern.

**Amorphous solids** (window glass, amorphous silicon) have order between neighbours but none at long range. Their structure is described by the **radial distribution function** $g(r)$: the density of atoms at distance $r$ from a typical atom.

**Seeing atoms directly.** Scanning tunnelling microscopes image surface atoms; aberration-corrected electron microscopes resolve columns of atoms better than 0.5 Å apart; atom-probe tomography reconstructs individual atom positions in three dimensions.

<div class="takeaways">
<h6>Key takeaways</h6>

1. Bravais lattice $\mathbf R=\sum n_i\mathbf a_i$; a crystal is a lattice plus a basis of atoms.
2. sc (6 neighbours), bcc (8), fcc (12); diamond, zincblende, hcp, NaCl, CsCl and perovskite are lattices with a basis.
3. Miller indices $(hkl)$; cubic plane spacing $a/\sqrt{h^2+k^2+l^2}$.
4. Only 1-, 2-, 3-, 4-, 6-fold rotations: the trace of an integer matrix must be an integer.
5. 7 systems, 14 Bravais lattices, 32 point groups, 230 space groups; quasicrystals are ordered but aperiodic.

</div>
