// Stroj na mise: spouště, úkoly, rozhovory, vlny. Stav je v s.mise, takže se ukládá s hrou.
import { Svet } from './svet.js';
import { D, JED, BUD, role, TPS, POLE as C, MOC } from './data.js';
import { dl, sin, cos, atan2, PI2 } from './mat.js';
import { MISE } from '../kampan.js';
export const OBT = [{ n: 'Příběh', vl: .5, ai: -1, k: 1.4 }, { n: 'Normální', vl: .85, ai: 0, k: 1 }, { n: 'Válečník', vl: 1.35, ai: 1, k: .9 }];
export function zalozMisi(id, obt = 1, rasa = null, kapacity) {
  const d = MISE.find(m => m.id == id), O = OBT[obt], hr = d.hraci.map((h, i) => ({ ...h, rasa: i == 0 && rasa ? rasa : h.rasa, ai: i && h.ai != null ? Math.max(0, Math.min(3, h.ai + O.ai)) : null, barva: h.barva, k: i ? h.k : Math.round((h.k ?? 400) * O.k), m: h.m ?? 100 })), W = new Svet({ mapa: { hracu: 2, vel: 128, ...d.mapa, kapacity }, hraci: hr, bezZakladen: true, rezim: 'mise' });
  W.s.mise = { id, obt, rasa, cile: [], hot: {}, p: {}, t0: 0 }; const M = napoj(W); d.start(M); for (let i = 0; i < 3; i++) W.krok(); M.krok(); W.videni(); return W;
}
export function napoj(W) { const M = new Mise(W); W.mise = M; return M; }
class Mise {
  constructor(W) { this.W = W; this.s = W.s; this.d = MISE.find(m => m.id == W.s.mise.id); this.O = OBT[W.s.mise.obt]; const S = W.s.mapa; this.b = i => typeof i == 'object' ? i : S.starty[i]; this.e = i => S.exp[i % S.exp.length]; this.pam = i => S.pam[i % S.pam.length]; }
  get p() { return this.s.mise.p; } get cas() { return this.s.tik / TPS; } get ja() { return this.s.hr[0]; }
  r(vl, ro) { if (ro == 'letec' && !role.lide.letec) ro = 'let'; return role[this.s.hr[vl].rasa][ro] || ro; }
  // ---------- stavění scény
  baze(vl, kde, del = 6, stavby = [], o = {}) { const B = this.b(kde), h = this.W.zakladna(vl, B.x, B.z, del); this.stavby(vl, B, stavby, o); return h; }
  stavby(vl, kde, L, o = {}) { const W = this.W, B = this.b(kde), ven = [], pr = this.s.vid[this.s.hr[vl].tym], z = pr.slice(); pr.fill(2); if (this.s.hr[vl].rasa == 'mloci') for (let i = 0; i < 9; i++) for (const e of W.s.e.values()) if (e.mk < D[e.typ].mok) { e.mk++; W.mokrad(e); } for (const ro of L) { const typ = this.r(vl, ro), a0 = atan2(this.s.mapa.m / 2 - B.x, this.s.mapa.m / 2 - B.z); if (ro == 'tez') { const l = [...this.s.loz.values()].filter(l => l.dr == 'm' && !l.bud).sort((a, b) => dl(a.x - B.x, a.z - B.z) - dl(b.x - B.x, b.z - B.z))[0]; if (l) ven.push(W.postav(typ, vl, l.x, l.z, 1)); continue; } let hot = null; for (let k = 0; k < 160 && !hot; k++) { const ve = ro == 'vez' || ro == 'vez2', a = ve ? a0 + (W.rnd() - .5) * 2.4 : W.rnd() * PI2, q = (o.min ?? (ve ? 13 : 8)) + W.rnd() * (6 + k * .16), x = B.x + sin(a) * q, zz = B.z + cos(a) * q; if (W.muzeStavet(typ, vl, x, zz) && !(k > 60 && o.vol && this.volno(typ, x, zz))) continue; let bl = 0; for (const l of this.s.loz.values()) if (dl(l.x - x, l.z - zz) < 6.5) bl = 1; for (const e of this.s.e.values()) if (D[e.typ].bud && Math.max(Math.abs(e.x - x), Math.abs(e.z - zz)) < (D[e.typ].s + BUD[typ].s) * C / 2 + 1.5) bl = 1; if (!bl) hot = W.postav(typ, vl, x, zz, 1); } if (hot) { ven.push(hot); if (hot.mk) for (let i = 0; i < 9 && hot.mk; i++) W.mokrad(hot); } } pr.set(z); return ven; }
  volno(typ, x, z) { const d = BUD[typ], [i, j] = this.W.roh(typ, x, z), N = this.W.N; for (let b = 0; b < d.s; b++) for (let a = 0; a < d.s; a++) { const X = i + a, Z = j + b; if (X < 3 || Z < 3 || X >= N - 3 || Z >= N - 3 || this.W.blok[Z * N + X] || this.s.mapa.ter[Z * N + X]) return false; } return true; }
  budova(vl, ro, x, z, o = {}) { const typ = this.r(vl, ro); for (let k = 0; k < 200; k++) { const a = k * 2.4, q = Math.sqrt(k) * 1.3, X = x + cos(a) * q, Z = z + sin(a) * q; if (this.volno(typ, X, Z)) { const e = this.W.postav(typ, vl, X, Z, 1); if (o.hp) { e.mh = Math.round(e.mh * o.hp); e.hp = e.mh; } Object.assign(e, o.dej || {}); return e; } } return null; }
  vojsko(vl, kde, L, o = {}) { const B = this.b(kde), r = []; let k = 0; for (const t in L) for (let i = 0; i < L[t]; i++) { const a = k * 2.4, q = 1.5 * Math.sqrt(k++ + 1) * (o.roz || 1), e = this.W.jednotka(this.r(vl, t), vl, B.x + cos(a) * q, B.z + sin(a) * q, { h: atan2(this.s.mapa.m / 2 - B.x, this.s.mapa.m / 2 - B.z) }); e.hx = e.x; e.hz = e.z; if (o.zdarma) { e.pop = 0; } if (o.hp) { e.mh = Math.round(e.mh * o.hp); e.hp = e.mh; if (e.ms) e.ms = e.st = Math.round(e.ms * o.hp); } if (o.vazba) e.vazba = 1; if (o.jmeno) e.jmeno = o.jmeno; r.push(e); } return r; }
  utok(L, kam) { const B = this.b(kam), po = {}; for (const e of L) (po[e.vl] ||= []).push(e.id); for (const v in po) this.W.prikaz({ h: +v, c: 'utokjdi', j: po[v], x: B.x, z: B.z }); }
  jdi(L, kam) { const B = this.b(kam); if (L.length) this.W.prikaz({ h: L[0].vl, c: 'jdi', j: L.map(e => e.id), x: B.x, z: B.z }); }
  vlna(vl, odkud, kam, L, vet = 1) { const S = {}; for (const t in L) { const n = L[t] * this.O.vl * vet; const c = n < 1 ? (n > .45 ? 1 : 0) : Math.round(n); if (c) S[t] = c; } const V = this.vojsko(vl, odkud, S, { zdarma: 1, vazba: 1 }); this.utok(V, kam ?? this.cilHrace()); return V; }
  // opakované vlny: {vl, od:[...], od_s, kazdych, L: n => sestava, do_s, kam}
  vlny(kl, o) { const p = this.p[kl] ||= { n: 0, t: o.od_s }; if (this.cas >= p.t && this.cas < (o.do_s ?? 1e9)) { p.t = this.cas + (typeof o.kazdych == 'function' ? o.kazdych(p.n) : o.kazdych); p.n++; const od = o.od[p.n % o.od.length]; const V = this.vlna(o.vl, od, o.kam, o.L(p.n)); this.ud({ t: 'hrozba', x: this.b(od).x, z: this.b(od).z }); return V; } return null; }
  cilHrace() { let n = null; for (const e of this.s.e.values()) if (this.s.hr[e.vl].tym == 0 && !this.s.hr[e.vl].neutr) { if (D[e.typ].role == 'hq') return { x: e.x, z: e.z }; n ||= e; } return n ? { x: n.x, z: n.z } : { x: this.s.mapa.m / 2, z: this.s.mapa.m / 2 }; }
  // ---------- dotazy
  L(vl, f = null) { const r = []; for (const e of this.s.e.values()) if (e.vl == vl && (!f || (typeof f == 'string' ? D[e.typ].role == f : f(e)))) r.push(e); return r; }
  n(vl, ro, hotove = 1) { return this.L(vl, e => D[e.typ].role == ro && (!D[e.typ].bud || !hotove || e.hot >= 1)).length; }
  bud(vl) { return this.L(vl, e => D[e.typ].bud).length; }
  zije(e) { return e && this.s.e.has(typeof e == 'object' ? e.id : e); }
  hrd() { return this.L(0, 'hrdina')[0]; }
  u(kde, r = 9, vl = 0) { const B = this.b(kde); for (const e of this.s.e.values()) if (e.vl == vl && !D[e.typ].bud && dl(e.x - B.x, e.z - B.z) < r) return e; return null; }
  cisto(kde, r) { const B = this.b(kde); for (const e of this.s.e.values()) if (this.s.hr[e.vl].tym != 0 && !this.s.hr[e.vl].neutr && dl(e.x - B.x, e.z - B.z) < r) return false; return true; }
  prevod(L, vl) { for (const e of L) { e.vl = vl; e.fr = []; e.cil = 0; e.vazba = 0; e.hx = e.x; e.hz = e.z; } this.W.obnovStaty(vl); this.W.videni(); }
  // ---------- úkoly, řeč, konec
  ud(o) { this.W.ud.push(o); }
  cil(id, text, o = {}) { if (this.s.mise.cile.some(c => c.id == id)) return; this.s.mise.cile.push({ id, text, st: 0, ...o }); this.ud({ t: 'cil', id, text, nove: 1 }); }
  hotov(id) { const c = this.s.mise.cile.find(c => c.id == id); if (c && !c.st) { c.st = 1; this.ud({ t: 'cil', id, text: c.text, st: 1 }); if (c.odm) { this.ja.k += c.odm; } return true; } return false; }
  selhal(id) { const c = this.s.mise.cile.find(c => c.id == id); if (c && !c.st) { c.st = 2; this.ud({ t: 'cil', id, text: c.text, st: 2 }); } }
  poc(id, a, b) { const c = this.s.mise.cile.find(c => c.id == id); if (c) { c.a = a; c.b = b; } }
  je(id) { return this.s.mise.cile.find(c => c.id == id)?.st == 1; } ma(id) { return this.s.mise.cile.some(c => c.id == id); }
  odpocet(text, do_s) { this.s.mise.odp = text ? { text, do: do_s } : null; }
  uvod(R) { this.ud({ t: 'rec', R, film: 'uvod' }); }
  predel(R) { this.ud({ t: 'rec', R, film: 'predel' }); }
  rec(R) { this.ud({ t: 'rec', R }); } znacka(kde, t = 1) { const B = this.b(kde); this.ud({ t: 'znacka', x: B.x, z: B.z, barva: t }); } kamera(kde) { const B = this.b(kde); this.ud({ t: 'kamera', x: B.x, z: B.z }); }
  odhal(kde, r = 18, t = 12) { const B = this.b(kde); this.W.odhal(0, B.x, B.z, r, t); }
  moc(vl, typ, x, z, a = 0) { const n = MOC[this.s.hr[vl].rasa].findIndex(m => m.typ == typ); this.s.hr[vl].moc[n] = 0; this.W.prikaz({ h: vl, c: 'moc', n, x, z, a, vynut: 1 }); }
  vyhra() { if (this.s.konec) return; this.s.konec = { tym: 0 }; this.ud({ t: 'konec', tym: 0 }); } prohra(proc) { if (this.s.konec) return; this.s.konec = { tym: 1, proc }; this.ud({ t: 'konec', tym: 1, proc }); }
  krok() { const m = this.s.mise; if (this.s.konec) return; if (this.d.hrdina && !m.p.bezHrd && !this.hrd()) { this.prohra((this.d.hrdina == 1 ? 'Hrdina' : this.d.hrdina) + ' padl v boji.'); return; } if (m.p.maBazi && !this.bud(0)) { this.prohra('Přišel jsi o všechny budovy.'); return; } if (!m.p.maBazi && this.bud(0)) m.p.maBazi = 1; if (!this.L(0).length) { this.prohra('Nezůstal nikdo, kdo by bojoval.'); return; } this.d.ud.forEach(([kdyz, co, opak], i) => { if (this.s.konec || m.hot[i] && !opak) return; const ano = typeof kdyz == 'number' ? this.cas >= kdyz : kdyz(this); if (ano) { m.hot[i] = 1; co(this); } }); }
}
