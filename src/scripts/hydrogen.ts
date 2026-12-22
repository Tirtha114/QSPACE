// Hydrogen atom: exact radial functions, real spherical harmonics, energies and spectral lines.
// Atomic units throughout: lengths in Bohr radii a0, energies in eV where stated.

export const R_H = 1.0967758e7; // Rydberg constant for hydrogen (nucleus free to move), 1/m
export const RYDBERG_EV = 1.239841984e-6 * R_H; // the same constant as an energy, hc·R_H = 13.598 eV, so energies and wavelengths agree

/** An energy as text, with a proper minus sign. */
export const fmtEV = (e: number, digits = 2) => `${e.toFixed(digits).replace("-", "−")} eV`;

function factorial(n: number): number {
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

/** Generalised Laguerre polynomial L_k^alpha(x) by the three-term recurrence. */
export function laguerre(k: number, alpha: number, x: number): number {
  if (k === 0) return 1;
  let prev = 1;
  let cur = 1 + alpha - x;
  for (let j = 1; j < k; j++) {
    const next = ((2 * j + 1 + alpha - x) * cur - (j + alpha) * prev) / (j + 1);
    prev = cur;
    cur = next;
  }
  return cur;
}

/** Normalised radial function R_nl(r), with r in Bohr radii, so that ∫ r² R² dr = 1. */
export function radial(n: number, l: number): (r: number) => number {
  const norm = Math.sqrt((2 / n) ** 3 * factorial(n - l - 1) / (2 * n * factorial(n + l)));
  return (r: number) => {
    const rho = (2 * r) / n;
    return norm * Math.exp(-rho / 2) * rho ** l * laguerre(n - l - 1, 2 * l + 1, rho);
  };
}

/** Associated Legendre P_l^m(x) for m >= 0 (without the Condon–Shortley sign, so p_x points along +x). */
export function legendre(l: number, m: number, x: number): number {
  let pmm = 1;
  const s = Math.sqrt(Math.max(0, 1 - x * x));
  for (let i = 1; i <= m; i++) pmm *= (2 * i - 1) * s;
  if (l === m) return pmm;
  let pmm1 = x * (2 * m + 1) * pmm;
  if (l === m + 1) return pmm1;
  let pll = 0;
  for (let ll = m + 2; ll <= l; ll++) {
    pll = (x * (2 * ll - 1) * pmm1 - (ll + m - 1) * pmm) / (ll - m);
    pmm = pmm1;
    pmm1 = pll;
  }
  return pll;
}

/** Real spherical harmonic Y_lm evaluated at a direction given in Cartesian form (x, y, z, r). */
export function realY(l: number, m: number): (x: number, y: number, z: number, r: number) => number {
  const am = Math.abs(m);
  const N = Math.sqrt(((2 * l + 1) / (4 * Math.PI)) * factorial(l - am) / factorial(l + am));
  const k = m === 0 ? N : Math.SQRT2 * N;
  return (x, y, z, r) => {
    if (r === 0) return l === 0 ? N : 0;
    const ct = z / r;
    const p = legendre(l, am, ct);
    if (m === 0) return k * p;
    const phi = Math.atan2(y, x);
    return k * p * (m > 0 ? Math.cos(am * phi) : Math.sin(am * phi));
  };
}

/** ψ_nlm(x, y, z) for the real orbital. */
export function orbital(n: number, l: number, m: number): (x: number, y: number, z: number) => number {
  const R = radial(n, l);
  const Y = realY(l, m);
  return (x, y, z) => {
    const r = Math.sqrt(x * x + y * y + z * z);
    return R(r) * Y(x, y, z, r);
  };
}

export const energyEV = (n: number) => -RYDBERG_EV / (n * n);
export const LETTERS = ["s", "p", "d", "f", "g"];

const SUB: Record<string, string> = {
  "1,0": "z", "1,1": "x", "1,-1": "y",
  "2,0": "z²", "2,1": "xz", "2,-1": "yz", "2,2": "x²−y²", "2,-2": "xy",
  "3,0": "z³", "3,1": "xz²", "3,-1": "yz²", "3,2": "z(x²−y²)", "3,-2": "xyz", "3,3": "x(x²−3y²)", "3,-3": "y(3x²−y²)",
};

/** Chemistry label for a real orbital, e.g. 3d with subscript xz. */
export function orbitalLabel(n: number, l: number, m: number): { head: string; sub: string } {
  return { head: `${n}${LETTERS[l]}`, sub: l === 0 ? "" : SUB[`${l},${m}`] ?? `m=${m}` };
}

/** Radius inside which a fraction `frac` of the radial probability lies. */
export function radiusContaining(n: number, l: number, frac: number): number {
  const R = radial(n, l);
  const dr = 0.01;
  let acc = 0;
  for (let r = dr / 2; r < 200; r += dr) {
    acc += r * r * R(r) ** 2 * dr;
    if (acc >= frac) return r;
  }
  return 200;
}

/** Cumulative radial distribution table for sampling r from P(r) = r² R². */
export function radialCDF(n: number, l: number, rmax: number, bins = 4000): { r: Float64Array; c: Float64Array } {
  const R = radial(n, l);
  const r = new Float64Array(bins + 1);
  const c = new Float64Array(bins + 1);
  const dr = rmax / bins;
  for (let i = 1; i <= bins; i++) {
    const rm = (i - 0.5) * dr;
    r[i] = i * dr;
    c[i] = c[i - 1] + rm * rm * R(rm) ** 2 * dr;
  }
  const tot = c[bins];
  for (let i = 0; i <= bins; i++) c[i] /= tot;
  return { r, c };
}

/** Wavelength of the n_i → n_f line, in nm. */
export const lineNm = (ni: number, nf: number) => 1e9 / (R_H * (1 / (nf * nf) - 1 / (ni * ni)));

export const SERIES: Record<number, string> = {
  1: "Lyman · ultraviolet", 2: "Balmer · visible", 3: "Paschen · infrared", 4: "Brackett · infrared",
  5: "Pfund · infrared", 6: "Humphreys · infrared",
};

/** Approximate sRGB colour of a wavelength (nm); outside the visible range returns null. */
export function wavelengthRGB(nm: number): [number, number, number] | null {
  if (nm < 380 || nm > 750) return null;
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
  else { r = 1; }
  // fade at the edges of vision
  let f = 1;
  if (nm < 420) f = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm > 700) f = 0.3 + (0.7 * (750 - nm)) / 50;
  return [Math.round(255 * r * f), Math.round(255 * g * f), Math.round(255 * b * f)];
}
