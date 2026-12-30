// Matematika, která dá na všech počítačích přesně stejné výsledky (nutné pro hru po síti).
export const PI = 3.141592653589793, PI2 = PI * 2;
export const dl = (x, z) => Math.sqrt(x * x + z * z);
export const uhelD = (a, b) => { let d = (b - a) % PI2; if (d > PI) d -= PI2; if (d < -PI) d += PI2; return d; };
export function sin(x) { x %= PI2; if (x > PI) x -= PI2; else if (x < -PI) x += PI2; if (x > PI / 2) x = PI - x; else if (x < -PI / 2) x = -PI - x; const q = x * x; return x * (1 + q * (-1 / 6 + q * (1 / 120 + q * (-1 / 5040 + q / 362880)))); }
export const cos = x => sin(x + PI / 2);
export function atan2(y, x) { const ax = Math.abs(x), ay = Math.abs(y); if (ax + ay < 1e-12) return 0; const s = ax > ay ? ay / ax : ax / ay, q = s * s; let r = s * (.99997726 + q * (-.33262347 + q * (.19354346 + q * (-.11643287 + q * (.05265332 - q * .01172120))))); if (ay > ax) r = PI / 2 - r; if (x < 0) r = PI - r; return y < 0 ? -r : r; }
export const nahoda = s => { let a = s | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const ss = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
export function sumFn(seed) { // hodnotový šum 0..1
  const h = (x, z) => { let n = Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(seed, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const z1 = (x, z) => { const i = Math.floor(x), j = Math.floor(z); let f = x - i, g = z - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = h(i, j), b = h(i + 1, j), c = h(i, j + 1), d = h(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
  return (x, z, o = 3) => { let s = 0, w = .5, c = 0; for (let k = 0; k < o; k++) { s += z1(x, z) * w; c += w; w *= .5; x = x * 2.03 + 17.1; z = z * 2.03 + 9.7; } return s / c; };
}
