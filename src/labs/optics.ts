// Colours of real light: the hue of a wavelength, and of a glowing body.
const g = (x: number, m: number, a: number, b: number) => Math.exp(-0.5 * ((x - m) / (x < m ? a : b)) ** 2);
/** CIE 1931 colour matching functions (fits of Wyman, Sloan and Shirley, 2013); λ in nm. */
export const cie = (l: number): [number, number, number] => [1.056 * g(l, 599.8, 37.9, 31) + 0.362 * g(l, 442, 16, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2), 0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1), 1.217 * g(l, 437, 11.8, 36) + 0.681 * g(l, 459, 26, 13.8)];
const gam = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
/** XYZ → sRGB, scaled so that the brightest channel is `top`; colours outside the screen's range are pulled in. */
export function rgb([X, Y, Z]: [number, number, number], top = 1): [number, number, number] {
  let c = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
  const lo = Math.min(...c); if (lo < 0) c = c.map((v) => v - lo); const hi = Math.max(...c, 1e-9);
  return c.map((v) => gam(Math.max(0, Math.min(1, (v / hi) * top)))) as [number, number, number];
}
export const css = (c: number[]) => `rgb(${c.map((v) => Math.round(255 * v)).join(",")})`;
export const hex = (c: number[]) => (Math.round(c[0] * 255) << 16) | (Math.round(c[1] * 255) << 8) | Math.round(c[2] * 255);
/** The colour of a pure wavelength; dark outside the visible range. */
export const waveRGB = (nm: number): [number, number, number] => { const c = cie(nm), s = c[0] + c[1] + c[2]; return s < 0.012 ? [0.16, 0.12, 0.2] : rgb(c, Math.min(1, 0.35 + s)); };
/** Planck's law per wavelength (arbitrary units); λ in nm, T in K. */
export const planck = (nm: number, T: number) => 1e14 / nm ** 5 / Math.expm1(1.438777e7 / (nm * T));
/** The colour of a black body at temperature T. */
export function bodyRGB(T: number): [number, number, number] { const s = [0, 0, 0]; for (let l = 380; l <= 780; l += 5) { const c = cie(l), p = planck(l, T); for (let i = 0; i < 3; i++) s[i] += c[i] * p; } return rgb(s as [number, number, number]); }
