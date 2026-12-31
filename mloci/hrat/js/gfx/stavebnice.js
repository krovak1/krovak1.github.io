// Stavebnice modelů: zkosené pláty, válce, rotační tělesa, hadice, čepele. Každý vrchol nese barvu, kov, drsnost, záři a podíl barvy hráče.
import * as THREE from 'three';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// klíč: [barva, kov, drsnost, záře, barva hráče, síla povrchové textury]
const T = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...lin(v[0]), ...v.slice(1)]]));
export const LATKY = {
  lide: T({ vlasy:['#45261e',0,.82,0,0,.1], rty:['#914d46',0,.65,0,0,0], kuze:['#edb499',0,.7,0,0,0], sat:['#20344b',.06,.73,0,0,.35], bord:['#93243b',.05,.72,0,0,.3], o: ['#748361', .3, .62, 0, 0, 1], t: ['#374552', .65, .5, 0, 0, 1], s: ['#9a9c9c', .92, .38, 0, 0, .8], x: ['#ffffff', .25, .5, 0, 1, .9], g: ['#174158', .1, .06, 0, 0, 0], e: ['#ffae55', 0, .5, 5, 0, 0], r: ['#6fd0ff', 0, .5, 5, 0, 0], b: ['#a19d92', 0, .9, 0, 0, 1], k: ['#c4946f', 0, .6, 0, 0, 0], l: ['#59593f', 0, .92, 0, 0, .25], p: ['#1b1b1a', 0, .85, 0, 0, .4], c: ['#c8482e', .2, .6, 0, 0, .8], w: ['#d7d8d2', .15, .6, 0, 0, .9], y: ['#d2a531', .2, .55, 0, 0, .9] }),
  mloci: T({ k: ['#2e6965', 0, .32, 0, 0, 1], b: ['#a6b990', 0, .4, 0, 0, .8], c: ['#7f6a4e', .05, .45, 0, 0, 1], m: ['#a87b3c', .95, .36, 0, 0, .5], t: ['#1a2624', .2, .4, 0, 0, .8], x: ['#ffffff', .1, .38, 0, 1, .9], e: ['#4fffd2', 0, .4, 4.5, 0, 0], z: ['#ffc552', 0, .4, 5, 0, 0], o: ['#dd795a', 0, .55, 0, 0, .9], s: ['#6b5c50', .75, .6, 0, 0, 1], g: ['#07201f', .1, .05, 0, 0, 0], w: ['#d8ceb4', 0, .5, 0, 0, .4] }),
  zahr: T({ p: ['#fff4dc', .02, .22, 0, 0, 1], z: ['#e2ae53', 1, .24, 0, 0, .3], t: ['#38334c', .5, .35, 0, 0, .6], x: ['#ffffff', .05, .22, 0, 1, .9], e: ['#b46cff', 0, .4, 5, 0, 0], f: ['#ff86cf', 0, .4, 4, 0, 0], s: ['#8d889d', .85, .3, 0, 0, .6], g: ['#160c24', .2, .04, 0, 0, 0] }),
};
const V = (x, y, z) => new THREE.Vector3(x, y, z), E = new THREE.Euler(), Q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), S1 = V(1, 1, 1);
export class Dil { // jeden pohyblivý díl
  constructor(L, o = {}) { this.L = L; Object.assign(this, o); this.P = []; this.N = []; this.C = []; this.A = []; this.D = []; }
  // tr: seznam trojúhelníků [[p,p,p,n,n,n]...] v místních souřadnicích
  pridej(tr, pos, lat, o = {}) {
    const m = this.L[lat] || this.L.t, r = o.r || [0, 0, 0]; M4.compose(V(...pos), Q.setFromEuler(E.set(...r, o.por || 'YXZ')), S1); const p = V(), n = V(), NM = new THREE.Matrix3().getNormalMatrix(M4);
    for (const zr of o.m ? [1, -1] : [1]) for (const t of tr) for (const i of zr > 0 ? [0, 1, 2] : [0, 2, 1]) { p.copy(t[i]).applyMatrix4(M4); n.copy(t[i + 3]).applyMatrix3(NM).normalize(); this.P.push(p.x * zr, p.y, p.z); this.N.push(n.x * zr, n.y, n.z); this.C.push(m[0], m[1], m[2]); this.A.push(m[3], m[4], m[5], m[6]); this.D.push(m[7]); } return this;
  }
  // zkosený kvádr; z: zúžení horní strany [x,z], sk: posun vršku [x,z]
  kv(w, h, d, pos, lat, o = {}) { const b = Math.min(o.b ?? Math.min(w, h, d) * .14, Math.min(w, h, d) * .49), X = w / 2, Y = h / 2, Z = d / 2, z = o.z || [1, 1], sk = o.sk || [0, 0], f = (x, y, q) => { const t = (y + Y) / h; return V(x * (1 + (z[0] - 1) * t) + sk[0] * t, y, q * (1 + (z[1] - 1) * t) + sk[1] * t); }, tr = [], pl = L => { const n = V().crossVectors(L[1].clone().sub(L[0]), L[2].clone().sub(L[0])).normalize(); for (let i = 1; i < L.length - 1; i++) tr.push([L[0], L[i], L[i + 1], n, n, n]); };
    const S = [1, -1]; for (const s of S) { const a = b * s; let L = [f(X * s, -Y + b, -Z + b), f(X * s, Y - b, -Z + b), f(X * s, Y - b, Z - b), f(X * s, -Y + b, Z - b)]; pl(s > 0 ? L : L.reverse()); L = [f(-X + b, Y * s, -Z + b), f(-X + b, Y * s, Z - b), f(X - b, Y * s, Z - b), f(X - b, Y * s, -Z + b)]; pl(s > 0 ? L : L.reverse()); L = [f(-X + b, -Y + b, Z * s), f(X - b, -Y + b, Z * s), f(X - b, Y - b, Z * s), f(-X + b, Y - b, Z * s)]; pl(s > 0 ? L : L.reverse()); }
    for (const s of S) for (const t of S) { const k = s * t > 0; let L = [f(s * X, -Y + b, t * (Z - b)), f(s * X, Y - b, t * (Z - b)), f(s * (X - b), Y - b, t * Z), f(s * (X - b), -Y + b, t * Z)]; pl(k ? L : L.reverse()); L = [f(s * X, t * (Y - b), -Z + b), f(s * (X - b), t * Y, -Z + b), f(s * (X - b), t * Y, Z - b), f(s * X, t * (Y - b), Z - b)]; pl(k ? L : L.reverse()); L = [f(-X + b, s * Y, t * (Z - b)), f(-X + b, s * (Y - b), t * Z), f(X - b, s * (Y - b), t * Z), f(X - b, s * Y, t * (Z - b))]; pl(k ? L : L.reverse()); for (const u of S) { let R = [f(s * X, t * (Y - b), u * (Z - b)), f(s * (X - b), t * Y, u * (Z - b)), f(s * (X - b), t * (Y - b), u * Z)]; pl(s * t * u > 0 ? R : R.reverse()); } }
    return this.pridej(tr, pos, lat, o); }
  // rotační těleso z profilu [[r,y],...]; ostré hrany tam, kde se směr láme
  rot(pr, pos, lat, o = {}) { const n = o.n || 14, tr = [], nr = pr.slice(1).map((p, i) => { const dx = p[0] - pr[i][0], dy = p[1] - pr[i][1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; }), uh = o.uhel ?? .75; const nv = (i, k) => { const a = nr[i], b = nr[i + (k ? 1 : -1)]; if (!b || a[0] * b[0] + a[1] * b[1] < uh) return a; return [a[0] + b[0], a[1] + b[1]]; };
    for (let i = 0; i < pr.length - 1; i++) { const A = pr[i], B = pr[i + 1], na = nv(i, 0), nb = nv(i, 1); for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2, b = (j + 1) / n * Math.PI * 2, f = (p, u) => V(Math.sin(u) * p[0], p[1], Math.cos(u) * p[0]), g = (q, u) => V(Math.sin(u) * q[0], q[1], Math.cos(u) * q[0]).normalize(); if (o.hran) { const u = (a + b) / 2; if (A[0]) tr.push([f(A, a), f(A, b), f(B, b), g(nr[i], u), g(nr[i], u), g(nr[i], u)]); if (B[0]) tr.push([f(A, a), f(B, b), f(B, a), g(nr[i], u), g(nr[i], u), g(nr[i], u)]); continue; } if (A[0]) tr.push([f(A, a), f(A, b), f(B, b), g(na, a), g(na, b), g(nb, b)]); if (B[0]) tr.push([f(A, a), f(B, b), f(B, a), g(na, a), g(nb, b), g(nb, a)]); } } return this.pridej(tr, pos, lat, o); }
  val(r0, r1, h, pos, lat, o = {}) { const b = o.b ?? Math.min(r0, r1, h) * .16, Y = h / 2; return this.rot([[0, -Y], [Math.max(0, r0 - b), -Y], [r0, -Y + b], [r1, Y - b], [Math.max(0, r1 - b), Y], [0, Y]], pos, lat, o); }
  kou(r, pos, lat, o = {}) { const n = (o.n || 14) + (r>.32?4:r>.15?2:0), m = o.k || Math.ceil(n * .6), s = o.s || [1, 1, 1], pr = [], a0 = o.od || 0, a1 = o.do ?? 1; for (let i = 0; i <= m; i++) { const u = Math.PI * (a0 + (a1 - a0) * i / m); pr.push([Math.max(0, Math.sin(u) * r), -Math.cos(u) * r]); } const d = new Dil(this.L); d.rot(pr, [0, 0, 0], lat, { n, uhel: .2 }); const tr = []; for (let i = 0; i < d.P.length; i += 9) { const v = [], w = []; for (let k = 0; k < 3; k++) { v.push(V(d.P[i + k * 3] * s[0], d.P[i + k * 3 + 1] * s[1], d.P[i + k * 3 + 2] * s[2])); w.push(V(d.N[i + k * 3] / s[0], d.N[i + k * 3 + 1] / s[1], d.N[i + k * 3 + 2] / s[2]).normalize()); } tr.push([...v, ...w]); } return this.pridej(tr, pos, lat, o); }
  // hadice, chapadlo, roh: body a poloměry
  had(b, r, lat, o = {}) { const n = o.n || 8, k = o.k || Math.max(6, b.length * 4), c = new THREE.CatmullRomCurve3(b.map(p => V(...p))), R = Array.isArray(r) ? r : [r, r], tr = [], rad = t => { const x = t * (R.length - 1), i = Math.min(R.length - 2, Math.floor(x)); return R[i] + (R[i + 1] - R[i]) * (x - i); }, F = c.computeFrenetFrames(k, false), ks = []; for (let i = 0; i <= k; i++) { const p = c.getPoint(i / k), q = []; for (let j = 0; j <= n; j++) { const a = -j / n * Math.PI * 2, d = F.normals[i].clone().multiplyScalar(Math.cos(a) * (o.pl || 1)).addScaledVector(F.binormals[i], Math.sin(a)); q.push([p.clone().addScaledVector(d, rad(i / k)), d.normalize()]); } ks.push(q); } for (let i = 0; i < k; i++) for (let j = 0; j < n; j++) { const A = ks[i][j], B = ks[i][j + 1], C = ks[i + 1][j + 1], D = ks[i + 1][j]; tr.push([A[0], B[0], C[0], A[1], B[1], C[1]], [A[0], C[0], D[0], A[1], C[1], D[1]]); } for (const [i, s] of [[0, -1], [k, 1]]) { const n2 = F.tangents[i].clone().multiplyScalar(s), c0 = c.getPoint(i / k); for (let j = 0; j < n; j++) { const a = ks[i][j][0], b2 = ks[i][j + 1][0]; tr.push(s > 0 ? [c0, a, b2, n2, n2, n2] : [c0, b2, a, n2, n2, n2]); } } return this.pridej(tr, [0, 0, 0], lat, o); }
  // čepel, ploutev, okvětní lístek: obrys v rovině xy, tloušťka v z, zploštělé hrany
  des(ob, tl, pos, lat, o = {}) { const pt = ob.map(p => new THREE.Vector2(...p)); if (THREE.ShapeUtils.area(pt) < 0) pt.reverse(); const I = THREE.ShapeUtils.triangulateShape(pt, []), tr = [], b = o.b ?? tl * .4, c = pt.reduce((a, p) => a.add(p), new THREE.Vector2()).divideScalar(pt.length), oh = o.oh || 0, mx = Math.max(...pt.map(p => Math.abs(p.y))) || 1, z = p => oh * (p.y / mx) ** 2, U = pt.map(p => { const d = p.clone().sub(c), l = d.length(); return p.clone().sub(d.multiplyScalar(Math.min(.8, b * 2 / l))); }), F = (p, s) => V(p.x, p.y, s * tl / 2 + z(p)), pl = (a, b, c) => { const n = V().crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize(); tr.push([a, b, c, n, n, n]); }; for (const [i, j, k] of I) { pl(F(U[i], 1), F(U[j], 1), F(U[k], 1)); pl(F(U[i], -1), F(U[k], -1), F(U[j], -1)); } pt.forEach((p, i) => { const q = pt[(i + 1) % pt.length], a = V(p.x, p.y, z(p)), b2 = V(q.x, q.y, z(q)), u = F(U[i], 1), v = F(U[(i + 1) % pt.length], 1), w = F(U[i], -1), x = F(U[(i + 1) % pt.length], -1); pl(a, b2, v); pl(a, v, u); pl(a, x, b2); pl(a, w, x); }); return this.pridej(tr, pos, lat, o); }
  get prazdny() { return !this.P.length; }
}
// okluze z hrubé mřížky: kouty ztmavnou, vršky zůstanou světlé
export function okluze(dily, zem = true) {
  let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; const W = dily.map(d => { const o = d.stred || [0, 0, 0], P = new Float32Array(d.P.length); for (let i = 0; i < P.length; i++) { P[i] = d.P[i] + o[i % 3]; const k = i % 3; a[k] = Math.min(a[k], P[i]); b[k] = Math.max(b[k], P[i]); } return P; }); if (!W.length) return; const R = Math.max(b[0] - a[0], b[1] - a[1], b[2] - a[2]), G = 44, s = R / (G - 6), o = a.map(v => v - 3 * s), H = new Uint8Array(G * G * G), ix = (x, y, z) => (((z - o[2]) / s | 0) * G + ((y - o[1]) / s | 0)) * G + ((x - o[0]) / s | 0);
  for (const P of W) for (let i = 0; i < P.length; i += 9) { const l = Math.max(Math.hypot(P[i] - P[i + 3], P[i + 1] - P[i + 4], P[i + 2] - P[i + 5]), Math.hypot(P[i] - P[i + 6], P[i + 1] - P[i + 7], P[i + 2] - P[i + 8])), n = Math.min(14, Math.ceil(l / s * 1.2) + 1); for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const p = u / n, q = v / n, w = 1 - p - q; H[ix(P[i] * w + P[i + 3] * p + P[i + 6] * q, P[i + 1] * w + P[i + 4] * p + P[i + 7] * q, P[i + 2] * w + P[i + 5] * p + P[i + 8] * q)] = 1; } }
  const Sm = []; for (let i = 0; i < 18; i++) { const y = 1 - (i + .5) / 9, r = Math.sqrt(1 - y * y), f = i * 2.39996; Sm.push([Math.cos(f) * r, y, Math.sin(f) * r]); }
  dily.forEach((d, k) => { const P = W[k], N = d.N; d.O = new Float32Array(P.length / 3); const mem = new Map(); for (let i = 0; i < P.length; i += 3) { const kl = (P[i] * 40 | 0) + ',' + (P[i + 1] * 40 | 0) + ',' + (P[i + 2] * 40 | 0) + ',' + (N[i] * 4 | 0) + (N[i + 1] * 4 | 0) + (N[i + 2] * 4 | 0); let v = mem.get(kl); if (v == null) { let z = 0, c = 0; for (const q of Sm) { const co = q[0] * N[i] + q[1] * N[i + 1] + q[2] * N[i + 2]; if (co < .12) continue; c += co; for (let t = 0; t < 7; t++) { const l = s * (1.7 + t * 1.5), x = P[i] + N[i] * s * .7 + q[0] * l, y = P[i + 1] + N[i + 1] * s * .7 + q[1] * l, Z = P[i + 2] + N[i + 2] * s * .7 + q[2] * l; if (zem && y < 0) { z += co * (1 - t / 9); break; } if (x <= o[0] || y <= o[1] || Z <= o[2] || x >= o[0] + s * (G - 1) || y >= o[1] + s * (G - 1) || Z >= o[2] + s * (G - 1)) break; if (H[ix(x, y, Z)]) { z += co * (1 - t / 9); break; } } } v = Math.max(.12, 1 - z / c * .95); mem.set(kl, v); } d.O[i / 3] = v; } });
}
export function geometrie(d) { const g = new THREE.BufferGeometry(), n = d.P.length / 3, c = new Uint8Array(n * 4), m = new Float32Array(n * 4), D = new Uint8Array(n * 4); g.setAttribute('position', new THREE.Float32BufferAttribute(d.P, 3)); const N = new Int8Array(n * 4); for (let i = 0; i < n; i++) { N[i * 4] = d.N[i * 3] * 127; N[i * 4 + 1] = d.N[i * 3 + 1] * 127; N[i * 4 + 2] = d.N[i * 3 + 2] * 127; for (let k = 0; k < 3; k++) c[i * 4 + k] = Math.min(255, Math.sqrt(d.C[i * 3 + k]) * 255); c[i * 4 + 3] = (d.O ? d.O[i] : 1) * 255; D[i * 4] = d.A[i * 4] * 255; D[i * 4 + 1] = d.A[i * 4 + 1] * 255; D[i * 4 + 2] = d.A[i * 4 + 2] * 40; D[i * 4 + 3] = (d.A[i * 4 + 3] > .5 ? 128 : 0) + d.D[i] * 127; } g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aB', new THREE.BufferAttribute(c, 4, true)); g.setAttribute('aM', new THREE.BufferAttribute(D, 4, true)); return weld(g); }

// Share vertices only when position, normal, AO and all material flags match.
// This preserves hard edges while reducing mobile vertex and shadow work.
function weld(g) {
  const attrs = Object.values(g.attributes), p = g.attributes.position.array;
  const n = p.length/3, index = new Uint32Array(n);
  const bytes = attrs.slice(1).map(a => new Uint32Array(a.array.buffer));
  const table = new Int32Array(2 ** Math.ceil(Math.log2(n*2)));
  let count = 0;
  for(let i=0;i<n;i++) {
    const x=p[3*i],y=p[3*i+1],z=p[3*i+2];
    let hash=Math.imul(x*1e5|0,73856093)^Math.imul(y*1e5|0,19349663)^Math.imul(z*1e5|0,83492791)^bytes[0][i];
    for(;;hash++){
      const slot=hash & (table.length-1), j=table[slot]-1;
      if(j<0){
        table[slot]=count+1;
        p[3*count]=x; p[3*count+1]=y; p[3*count+2]=z;
        for(const a of bytes) a[count]=a[i];
        index[i]=count++;
        break;
      }
      if(p[3*j]===x && p[3*j+1]===y && p[3*j+2]===z &&
        bytes[0][j]===bytes[0][i] && bytes[1][j]===bytes[1][i] && bytes[2][j]===bytes[2][i]){
        index[i]=j;
        break;
      }
    }
  }
  for(const a of attrs){a.array=a.array.slice(0,count*a.itemSize);a.count=count;}
  g.setIndex(new THREE.BufferAttribute(count<65535?new Uint16Array(index):index,1));
  return g;
}
