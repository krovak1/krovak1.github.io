// Náhodná mapa z místa světa: schodovitý terén s rampami, voda, spravedlivé starty, ložiska, porost.
import { MISTA } from '../mista.js';
import { POLE as C } from './data.js';
import { nahoda, sumFn, ss, sin, cos, PI2, dl } from './mat.js';
export const VELIKOSTI = { mala: 96, stredni: 128, velka: 160, obri: 192, xl: 256, xxl: 288, maxi: 320 };
export const VOLNO = 0, VODA = 1, SRAZ = 2, PLNO = 3;
export const LIMITY = { krystal: [5000,10000,20000,50000,100000], vrt: [15000,30000,60000,150000,300000] };
export function zasoby(o = {}) {
  const valid = k => LIMITY[k].includes(o?.[k]) ? o[k] : LIMITY[k][0];
  return { krystal: valid('krystal'), vrt: valid('vrt') };
}

export function vytvorMapu({ seed, misto, hracu = 2, vel = 128, asym = false, kapacity }) {
  const {krystal, vrt} = zasoby(kapacity);
  for (const c of misto) seed = Math.imul(seed, 31) + c.charCodeAt(0) | 0; const M = MISTA[misto], G = M.gen, N = vel, V = N + 1, R = nahoda(seed), q = 1 / C, m = N * C;
  const f1 = sumFn(seed), f2 = sumFn(seed + 101), f3 = sumFn(seed + 202), f4 = sumFn(seed + 303);
  const k = asym ? 1 : Math.max(2, hracu), ot = Array.from({ length: k }, (_, i) => [cos(PI2 * i / k), sin(PI2 * i / k)]), zes = Math.sqrt(k);
  const sym = (f, s, o) => (x, z) => { let a = 0; for (const [c, d] of ot) a += f((x * c - z * d) * s + 50, (x * d + z * c) * s + 50, o) - .5; return .5 + a / k * zes * 1.05; };
  const vel1 = sym(f1, 1 / 62, 3), ramp = sym(f2, 1 / 30, 2), vod = sym(f3, 1 / 74, 2), jem = sym(f4, 1 / 14, 3);
  const h = new Float32Array(V * V), pul = m / 2, r0 = m * (hracu == 2 ? .375 : .37), a0 = R() * PI2;
  const starty = []; for (let i = 0; i < hracu; i++) { const a = a0 + PI2 * i / hracu; const lim = pul - 26; let x = cos(a) * r0 * 1.12, z = sin(a) * r0 * 1.12; x = Math.max(-lim, Math.min(lim, x)); z = Math.max(-lim, Math.min(lim, z)); starty.push({ x: x + pul, z: z + pul }); }
  const L = G.hory > .7 ? 3 : 2, A1 = [], A2 = [];
  for (let j = 6; j < V - 6; j += 3) for (let i = 6; i < V - 6; i += 3) { A1.push(vel1(i * C - pul, j * C - pul)); A2.push(vod(i * C - pul, j * C - pul)); } A1.sort((a, b) => a - b); A2.sort((a, b) => a - b); // prahy podle plochy, ať má místo pokaždé svůj ráz
  const kv = (A, p) => A[Math.max(0, Math.min(A.length - 1, Math.floor(p * A.length)))], plH = .16 + G.hory * .5, prahV = kv(A2, 1 - G.voda * .52), rozV = (kv(A2, .95) - kv(A2, .05)) * .1, P = Array.from({ length: L + 1 }, (_, i) => kv(A1, 1 - plH * [1, .52, .2, .04][i]));
  for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
    const x = i * C - pul, z = j * C - pul, v0 = vel1(x, z), e = v0 < P[0] ? 0 : v0 >= P[L] ? L : (() => { let l = 0; while (v0 >= P[l + 1]) l++; return l + (v0 - P[l]) / (P[l + 1] - P[l] + 1e-9); })(), l = Math.min(L, Math.floor(e)), fr = e - Math.floor(e), ra = ss(.46, .62, ramp(x, z));
    let y = 1.6 + (l >= L ? L : l + ra * fr + (1 - ra) * ss(.8, 1, fr)) * G.stup * .9;
    y += (jem(x, z) - .5) * 1.15; const w = vod(x, z); if (G.voda > 0) { const t = ss(prahV, prahV + rozV, w); y = y * (1 - t) + (-2.6) * t; }
    // Separate the two shores with a flooded ring, leaving radial crossings.
    const radius = dl(x,z) / pul;
    if (misto === 'kontinent' && Math.abs(radius-.49)<.05 && Math.abs(sin((Math.atan2(z,x)-a0)*hracu))>.26) y = -2.6;
    if (misto === 'afrika' && radius < .095) y = -2;
    if (misto === 'sibir' && Math.abs(radius-.5)<.018 && Math.abs(sin((Math.atan2(z,x)-a0)*hracu))>.18) y = -1.6;
    const okraj = Math.min(i, j, N - i, N - j); if (okraj < 5) y += (5 - okraj) * 1.5; h[j * V + i] = y;
  }
  const zarovnej = (x, z, r, r2, y) => { const i0 = Math.max(0, Math.floor((x - r2) * q)), i1 = Math.min(N, Math.ceil((x + r2) * q)), j0 = Math.max(0, Math.floor((z - r2) * q)), j1 = Math.min(N, Math.ceil((z + r2) * q)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = dl(i * C - x, j * C - z), t = 1 - ss(r, r2, d), a = j * V + i; h[a] = h[a] * (1 - t) + y * t; } };
  const vysV = (x, z) => { x = Math.max(0, Math.min(N - .001, x * q)); z = Math.max(0, Math.min(N - .001, z * q)); const i = Math.floor(x), j = Math.floor(z), a = j * V + i, f = x - i, g = z - j; return (h[a] * (1 - f) + h[a + 1] * f) * (1 - g) + (h[a + V] * (1 - f) + h[a + V + 1] * f) * g; };
  const stred = starty.map(s => Math.max(1.8, Math.min(1.6 + G.stup * .9 * L, vysV(s.x, s.z)))); const ys = asym ? null : stred.reduce((a, b) => a + b, 0) / hracu; starty.forEach((s, i) => zarovnej(s.x, s.z, 24, 38, ys ?? stred[i]));
  // expanze: přirozená u každého startu a další mezi nimi, vždy souměrně
  const exp = [], pridejExp = (dx, dz, boh) => { for (const [c, d] of ot) { const x = dx * c - dz * d + pul, z = dx * d + dz * c + pul; if (Math.min(x, z, m - x, m - z) < 17) continue; if ([...starty, ...exp].some(s => dl(s.x - x, s.z - z) < 39)) continue; exp.push({ x, z, boh }); if (asym) break; } };
  for (let p = 0; p < 90 && exp.length < k * (vel >= 128 ? 3 : 2); p++) { const s = starty[0], a = R() * PI2, d = p < 30 && exp.length < k ? 44 + R() * 10 : 50 + R() * m * .5; pridejExp(s.x - pul + cos(a) * d, s.z - pul + sin(a) * d, exp.length < k ? 1 : 1.25); }
  for (const e of exp) zarovnej(e.x, e.z, 14, 24, Math.max(1.8, vysV(e.x, e.z)));
  const ter = new Uint8Array(N * N), cesta = new Uint8Array(N * N);
  const terPol = (i, j) => { const a = j * V + i, p = h[a], b = h[a + 1], c = h[a + V], d = h[a + V + 1], hi = Math.max(p, b, c, d), lo = Math.min(p, b, c, d); return i < 2 || j < 2 || i > N - 3 || j > N - 3 ? SRAZ : hi - lo > 1.75 ? SRAZ : (p + b + c + d) * .25 < -.35 ? VODA : VOLNO; };
  const prepocti = () => { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) ter[j * N + i] = terPol(i, j); }; prepocti();
  const kom = () => { const K = new Int16Array(N * N).fill(-1); let n = 0; const Q = new Int32Array(N * N); for (let s = 0; s < N * N; s++) { if (K[s] >= 0 || ter[s]) continue; let a = 0, b = 0; Q[b++] = s; K[s] = n; while (a < b) { const c = Q[a++]; for (const o of [1, -1, N, -N]) { const d = c + o; if (d >= 0 && d < N * N && K[d] < 0 && !ter[d]) { K[d] = n; Q[b++] = d; } } } n++; } return K; };
  const pc = (x, z) => Math.min(N - 1, Math.floor(z * q)) * N + Math.min(N - 1, Math.floor(x * q));
  // A* s cenou za převýšení; po trase se terén uhladí do průchozí rampy nebo brodu
  function prokopej(a, b) {
    const s = pc(a.x, a.z), t = pc(b.x, b.z), g = new Float64Array(N * N).fill(1e18), od = new Int32Array(N * N).fill(-1), H = [[0, s]]; g[s] = 0;
    const vloz = e => { H.push(e); let i = H.length - 1; while (i) { const p = i - 1 >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, vem = () => { const r = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break; [H[i], H[c]] = [H[c], H[i]]; i = c; } } return r; };
    while (H.length) { const [f, c] = vem(); if (c == t) break; if (f > g[c] + 1e-9) continue; const i = c % N, j = (c - i) / N; for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { const ni = i + di, nj = j + dj; if (!di && !dj || ni < 4 || nj < 4 || ni > N - 5 || nj > N - 5) continue; const d = nj * N + ni, w = (di && dj ? 1.414 : 1) * (1 + (ter[d] == SRAZ ? 7 : ter[d] == VODA ? 4 : 0) + f2(ni * .13, nj * .13, 2) * .8), v = g[c] + w; if (v < g[d]) { g[d] = v; od[d] = c; vloz([v, d]); } } }
    const P = []; for (let c = t; c >= 0; c = od[c]) P.push(c); if (P.length < 2) return; let Y = P.map(c => Math.max(.55, vysV((c % N + .5) * C, (Math.floor(c / N) + .5) * C)));
    for (let it = 0; it < 26; it++) Y = Y.map((y, i) => i < 3 || i > Y.length - 4 ? y : (Y[i - 1] + y * 2 + Y[i + 1]) / 4); for (let it = 0; it < 4; it++) { for (let i = 1; i < Y.length; i++) Y[i] = Math.min(Y[i], Y[i - 1] + 1.05); for (let i = Y.length - 2; i >= 0; i--) Y[i] = Math.min(Y[i], Y[i + 1] + 1.05); }
    const W = new Float32Array(V * V), S = new Float32Array(V * V); P.forEach((c, n) => { const ci = c % N + .5, cj = Math.floor(c / N) + .5; for (let j = Math.max(0, Math.floor(cj - 6)); j <= Math.min(N, cj + 6); j++) for (let i = Math.max(0, Math.floor(ci - 6)); i <= Math.min(N, ci + 6); i++) { const d = dl(i - ci, j - cj); if (d < 5.6) { const w = 1 - ss(0, 5.6, d) + .0001; W[j * V + i] += w * w * w; S[j * V + i] += w * w * w * Y[n]; const v = 1 - ss(2.6, 5.4, d); MX[j * V + i] = Math.max(MX[j * V + i], v); } } });
    for (let i = 0; i < V * V; i++) if (W[i]) { const v = MX[i]; h[i] = h[i] * (1 - v) + S[i] / W[i] * v; MX[i] = 0; } P.forEach(c => { for (let dj = -2; dj < 3; dj++) for (let di = -2; di < 3; di++) cesta[Math.max(0, Math.min(N * N - 1, c + dj * N + di))] = 1; }); prepocti();
  }
  const MX = new Float32Array(V * V);
  for (let i = 0; i < hracu; i++) { const b = hracu == 1 ? exp[0] : starty[(i + 1) % hracu]; if (b && (hracu > 2 || i == 0)) prokopej(starty[i], b); if (hracu > 3 && i < hracu / 2) prokopej(starty[i], starty[(i + (hracu >> 1)) % hracu]); }
  for (const e of exp) { const K = kom(), kd = pc(e.x, e.z), o = [...starty].sort((a, b) => dl(a.x - e.x, a.z - e.z) - dl(b.x - e.x, b.z - e.z))[0]; if (K[kd] != K[pc(o.x, o.z)] || K[kd] < 0) prokopej(e, o); else { cesta[kd] = 1; } }
  for (const s of starty) { const K = kom(); if (K[pc(s.x, s.z)] != K[pc(starty[0].x, starty[0].z)]) prokopej(s, starty[0]); }
  // ložiska: oblouk krystalů za základnou a jeden až dva vývěry metanu; střed ložiska je na mřížce
  const loziska = [], vrty = [], dekor = [], obs = new Uint8Array(N * N), zab = (x, z, r) => { for (let j = Math.floor((z - r) * q); j <= (z + r) * q; j++) for (let i = Math.floor((x - r) * q); i <= (x + r) * q; i++) if (i >= 0 && j >= 0 && i < N && j < N && dl((i + .5) * C - x, (j + .5) * C - z) < r + 1) obs[j * N + i] = 1; };
  const pole = (x, z, vrtu) => { const a = sin(1) && dirKe(x, z); for (let i = 0; i < 8; i++) { const u = a + (i - 3.5) * .235, d = 14 + (i % 2) * 2.2; loziska.push({ x: (Math.floor((x + cos(u) * d) * q) + .5) * C, z: (Math.floor((z + sin(u) * d) * q) + .5) * C, k: krystal }); } for (let v = 0; v < vrtu; v++) { const u = a + (v ? -1.5 : 1.5), d = 14.5; vrty.push({ x: (Math.floor((x + cos(u) * d) * q) + .5) * C, z: (Math.floor((z + sin(u) * d) * q) + .5) * C, k: vrt }); } };
  const dirKe = (x, z) => { let dx = x - pul, dz = z - pul; const l = dl(dx, dz) || 1; dx /= l; dz /= l; let b = 0, bs = -1e9; for (let i = 0; i < 16; i++) { const a = i * PI2 / 16, X = x + cos(a) * 15, Z = z + sin(a) * 15; let s = (cos(a) * dx + sin(a) * dz) * 3; for (let j = -4; j < 5; j++) { const c = pc(x + cos(a + j * .22) * 15, z + sin(a + j * .22) * 15); if (ter[c]) s -= 2.2; if (cesta[c]) s -= .5; } if (Math.min(X, Z, m - X, m - Z) < 7) s -= 9; if (s > bs) { bs = s; b = a; } } return b; };
  for (const s of starty) { s.a = 0; pole(s.x, s.z, 2); zab(s.x, s.z, 22); } for (const e of exp) { pole(e.x, e.z, 1); zab(e.x, e.z, 18); }
  for (const L of [loziska, vrty]) for (const l of L) { const r = L == vrty ? 3 : 1; zarovnej(l.x, l.z, r + 1.2, r + 4, Math.max(1.3, vysV(l.x, l.z))); } prepocti();
  for (const e of [...starty, ...exp]) { const K = kom(); if (K[pc(e.x, e.z)] != K[pc(starty[0].x, starty[0].z)]) prokopej(e, starty[0]); }
  // památka: velká na volné rovné ploše
  const pam = []; const chci = asym ? 3 : k; for (let p = 0; p < 260 && pam.length < chci; p++) { const x = 24 + R() * (m - 48), z = 24 + R() * (m - 48); let ok = 1; const r = 9; for (let j = Math.floor((z - r) * q); ok && j <= (z + r) * q; j++) for (let i = Math.floor((x - r) * q); i <= (x + r) * q; i++) { const c = j * N + i; if (obs[c] || cesta[c] || ter[c] == VODA || Math.abs(vysV(i * C, j * C) - vysV(x, z)) > 2.6) { ok = 0; break; } } if (!ok) continue; const Y = Math.max(1.5, vysV(x, z)); zarovnej(x, z, r, r + 5, Y); zab(x, z, r + 3); pam.push({ x, z, r: 7.5, a: Math.floor(R() * 4) * PI2 / 4, i: pam.length }); } prepocti();
  for (const p of pam) for (let j = Math.floor((p.z - p.r) * q); j <= (p.z + p.r) * q; j++) for (let i = Math.floor((p.x - p.r) * q); i <= (p.x + p.r) * q; i++) if (dl((i + .5) * C - p.x, (j + .5) * C - p.z) < p.r) ter[j * N + i] = PLNO;
  const strom = { smrk: 1, listnac: 1, palma: 1, prales: 1, baobab: 1, sakura: 1, cypris: 1, balvan2: 1, mrtvy: 1, aloe: 1, kaktus: 1, led: 1 };
  for (let j = 3; j < N - 3; j++) for (let i = 3; i < N - 3; i++) { const c = j * N + i; if (obs[c] || cesta[c] || ter[c] == PLNO) continue; const x = (i + .2 + R() * .6) * C, z = (j + .2 + R() * .6) * C, hu = f4(i * .085 + 9, j * .085 + 4, 3), ok = Math.min(i, j, N - i, N - j) < 7 ? .3 : 0, P = ss(.52 - G.les * .1 - ok, .74 - G.les * .12 - ok, hu) * (.1 + G.les * .5) + .008; const w = ter[c] == VODA; if (R() > P * (w ? .15 : 1)) continue; const t = M.ros[Math.floor(R() * M.ros.length)]; if (w && t != 'koral' && t != 'led' && t != 'kamen') continue; if (ter[c] == SRAZ && t != 'kamen' && t != 'balvan2' && R() < .6) continue; const blok = strom[t] && !ter[c]; dekor.push({ t, x, z, s: .75 + R() * .6, a: R() * PI2 }); if (blok) ter[c] = PLNO; }
  // porost nesmí uzavřít cestu: k odříznutému místu se proseká průsek
  const jePam = c => pam.some(p => dl((c % N + .5) * C - p.x, (Math.floor(c / N) + .5) * C - p.z) < p.r); for (const e of [...starty, ...exp]) {
    const z0 = pc(starty[0].x, starty[0].z), cil = pc(e.x, e.z), od = new Int32Array(N * N).fill(-2), Q = [[z0], []]; od[z0] = -1; let n = 0;
    while (Q[0].length || Q[1].length) { if (!Q[0].length) { Q[0] = Q[1]; Q[1] = []; continue; } const c = Q[0].pop(); if (c == cil) break; for (const o of [1, -1, N, -N]) { const d = c + o; if (od[d] != -2 || ter[d] == SRAZ || ter[d] == VODA || ter[d] == PLNO && jePam(d)) continue; od[d] = c; Q[ter[d] == PLNO ? 1 : 0].push(d); } }
    if (od[cil] != -2) for (let c = cil; c >= 0; c = od[c]) if (ter[c] == PLNO) for (const o of [0, 1, -1, N, -N, N + 1, N - 1]) if (ter[c + o] == PLNO && !jePam(c + o)) { ter[c + o] = VOLNO; n = 1; } }
  for (let i = dekor.length - 1; i >= 0; i--) { const o = dekor[i], c = pc(o.x, o.z); if (strom[o.t] && ter[c] == VOLNO) dekor.splice(i, 1); }
  return { N, m, h, ter, starty, exp, loziska, vrty, dekor, pam, cesta, misto, seed };
}
