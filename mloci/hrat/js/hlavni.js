import { zasoby } from './sim/mapa.js';
// Hlavní smyčka, ovládání myší a klávesnicí, spouštění her, ukládání.
import { Svet } from './sim/svet.js';
import { D, role, MOC, TPS, POLE as C } from './sim/data.js';
import { tr } from './jazyk.js';
import { strih } from './film.js';
import { zalozMisi, napoj } from './sim/mise.js';
import { MISE, HLASKY, STAB } from './kampan.js';
import { MISTA } from './mista.js';
import { Scena, KVALITY } from './gfx/scena.js';
import { Hud, KL } from './hud.js';
import { Menu } from './menu.js';
import { Zvuk } from './zvuk.js';
import { Sit } from './sit.js';
import * as Uloz from './uloz.js';
const $ = s => document.querySelector(s), DT = 1 / TPS;
const GPU = (() => { try { const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'), n = g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER); g.getExtension('WEBGL_lose_context')?.loseContext(); return n; } catch { return ''; } })();
export const N = { kval: /swiftshader|llvmpipe|softpipe|basic render/i.test(GPU) ? 'nizka' : /intel|radeon\(tm\) graphics|vega \d\b/i.test(GPU) && !/arc/i.test(GPU) ? 'stredni' : 'vysoka', filmy: true, posun: 1, okraj: 1, hp: 0, jm: 'Hráč', celk: .9, hudba: .5, zvuky: .8, rec: 1, ...Uloz.cti('nastaveni', {}) };
export const Hra = {
  get sipky() { return N.ovladani === 'sipky'; },
  S: null, W: null, H: null, bezi: false, vyber: new Set(), skup: {}, mod: null, mys: { x: innerWidth / 2, y: innerHeight / 2, v: false }, kl: new Set(), pend: [], znacky: [],
  scena() { if (!this.S || this.S.kvN != N.kval) { if (this.S) { location.reload(); return this.S; } this.S = new Scena($('#platno'), N.kval, Zvuk); this.S.kvN = N.kval; } return this.S; },
  async spust(W, ja, o = {}) {
    this.stop(); Menu.zavri(); const el = $('#nacitani'), m = W.s.mise ? MISE.find(m => m.id == W.s.mise.id) : null, P = MISTA[W.s.mapa.misto]; el.hidden = false; $('#nacN').textContent = m ? m.cas : P.stat; $('#nacT').textContent = m ? m.n : P.n; Object.assign(this, { W, ja, o, lozId: null, vyber: new Set(), skup: {}, mod: null, pend: [], znacky: [], acc: 0, tahy: [], tahN: 0, rychl: 1, pauza: false, konecU: false, posUd: null, bojT: -99, hudT: 0, autoT: 0 }); if (W.s.mise && !W.mise) napoj(W); document.body.dataset.rasa = W.s.hr[ja].rasa; const S = this.scena(); S.vse = 0; try { await S.nacti(W, ja, async (t, p) => { $('#nacS').textContent = t; $('#nacP').style.width = p * 100 + '%'; await new Promise(r => setTimeout(r, 20)); }); } catch (e) { console.error(e); $('#nacS').textContent = 'Nepodařilo se spustit: ' + e.message; return; }
    Zvuk.kam = S.K; this.hud = new Hud(this); el.hidden = true; $('#hud').hidden = false; Zvuk.hudba('klid'); Zvuk.okoli(P.zv); this.bezi = true; this.posl = performance.now(); W.ud.forEach(u => this.udalost(u)); W.ud.length = 0; for (const c of W.s.mise?.cile || []) if (!c.st) void 0; if (o.lan) { Sit.posli({ t: 'nacteno' }); } S.pred(); S.po(); this.fps = 60; if (!this.smycka) { this.smycka = 1; requestAnimationFrame(t => this.snimek(t)); }
  },
  stop() { this.skladOd = 0; this.kl.clear(); this.mys.v = false; this.film?.konec(true); this.bezi = false; this.hud?.zavri(); this.hud = null; Zvuk.okoli(null); $('#vrstva').getContext('2d').clearRect(0, 0, 9999, 9999); },
  // ---------- smyčka
  snimek(t) { requestAnimationFrame(t => this.snimek(t)); if (!this.bezi) return; const dt = Math.min(.1, (t - this.posl) / 1000); this.posl = t; if (dt <= 0) return; try { this.krokuj(dt); } catch (e) { console.error(e); this.hlaska('Chyba: ' + e.message, 1); } },
  krokuj(dt) {
    if (this.film) return this.film.snimek(dt);
    const W = this.W; this.fps += (1 / Math.max(.001, dt) - this.fps) * .05; if (this.o.lan) { const z = this.tahy.length; if (!this.pauza) this.acc += dt * (z > 6 ? 3 : z > 3 ? 1.35 : z > 1 ? 1.05 : .97); while (this.acc >= DT) { if (this.pul) { this.pul = 0; this.tik(null); this.acc -= DT; } else if (this.tahy.length) { const T = this.tahy.shift(); this.tik(T.L); this.pul = 1; this.acc -= DT; Sit.posli(T.n % 15 == 0 ? { t: 'a', n: T.n, s: W.soucet() } : { t: 'a', n: T.n }); } else { this.acc = Math.min(this.acc, DT); break; } } }
    else if (!this.pauza) { this.acc += dt * this.rychl; let n = 0; while (!this.film && this.acc >= DT && n++ < 6) { const p = this.pend; this.pend = []; this.tik(p); this.acc -= DT; } if (n > 5) this.acc = 0; this.autoT += dt; if (this.autoT > 120 && !W.s.konec) { this.autoT = 0; this.uloz('auto', 'Automaticky uloženo', 1); } }
    if (this.film) return this.film.snimek(dt);
    this.kamera(dt); const S = this.S, v = this.vybrane(); for (const e of v) this.krouzek(e);
    const loz = W.s.loz.get(this.lozId);
    if (loz && (loz.k || loz.dr === 'm') && S.videt(loz.x,loz.z))
      S.ef.kruh(loz.x,Math.max(0,S.kr.sim(loz.x,loz.z)),loz.dr==='m'?3:1.55,loz.dr==='m'?[.6,1,.4]:[1,.7,.2],.95,0); if (this.nad && !this.vyber.has(this.nad.id) && W.s.e.has(this.nad.id)) this.krouzek(this.nad, .45); for (const z of this.znacky) S.ef.kruh(z.x, S.kr.sim(z.x, z.z), z.z, 5 + Math.sin(performance.now() / 300) * .4, z.barva == 2 ? [1, .25, .12] : [1, .8, .2], .8, 1); this.duch(); S.kresliVse(this.pauza ? 0.0001 : dt, this.o.lan ? Math.min(1, this.acc / DT) : this.pauza ? 1 : Math.min(1, this.acc / DT), this.ui ||= {}); this.vrstva(); this.hudT += dt; if (this.hudT > .12) { this.hudT = 0; this.hud?.krok(); this.podKurzorem(); const boj = W.s.tik - this.bojT < 11 * TPS, nn = boj ? 'boj' : W.s.tik - this.bojT < 45 * TPS ? 'napeti' : 'klid'; if (nn != Zvuk.nalada && (nn == 'boj' || performance.now() - (this.zmH || 0) > 24000)) { this.zmH = performance.now(); Zvuk.hudba(nn); } }
    if (!this.skT || performance.now() - this.skT > 4000) { this.skT = performance.now(); if (this.fps < 26 && S.skala > .62) { S.skala -= .12; S.velikost(); } else if (this.fps > 57 && S.skala < 1) { S.skala = Math.min(1, S.skala + .06); S.velikost(); } }
  },
  tik(p) { const S = this.S, W = this.W; S.pred(); W.krok(p); if (W.mise && W.s.tik % 5 == 0) W.mise.krok(); // Při dokončení úkolu mohou ve stejném tiku promluvit i osvobozené jednotky.
    const film = W.mise && W.ud.find(u => u.film);
    for (const u of W.ud) {
      if (!film || u.t !== 'rec') this.udalost(u);
    }
    if (film) this.udalost({ ...film, R: W.ud.filter(u => u.t === 'rec').flatMap(u => u.R) });
    S.po(); W.ud.length = 0; for (const i of this.vyber) if (!W.s.e.has(i)) this.vyber.delete(i); },
  prikaz(p) { this.povelCas=performance.now()/1000; p.h = this.ja; if (this.o.lan) Sit.posli({ t: 'p', p }); else this.pend.push(p); },
  udalost(u) {
    const s = this.W.s, ja = this.ja, r = s.hr[ja].rasa; switch (u.t) {
      case 'hlaska': if (u.vl == ja) { this.hlaska(u.text, 1); Zvuk.hraj('chyba'); if (/krakatitu/.test(u.text)) Zvuk.stab(r, STAB.malo_k); else if (/metanu$/.test(u.text) && /Málo/.test(u.text)) Zvuk.stab(r, STAB.malo_m); } break; case 'strop': if (u.vl == ja && performance.now() >= (this.skladOd ?? 0)) { this.skladOd = performance.now() + 60000; this.hlaska(`Chybí místa, postav ${D[role[r].zas].n}`, 1); Zvuk.stab(r, STAB.strop); } break;
      case 'vystrel': { const e = s.e.get(u.id), c = s.e.get(u.cil); if (e?.vl == ja || c?.vl == ja) this.bojT = s.tik; break; } case 'utok': if (u.vl == ja) { this.posUd = u; this.hud?.ping.push({ x: u.x, z: u.z, t: performance.now() / 1000, T: 5, c: '#ff5a3c' }); const K = this.S.K; if (Math.hypot(K.x - u.x, K.z - u.z) > 38) { Zvuk.stab(r, u.bud ? STAB.zaklad : STAB.utok); this.hlaska(u.bud ? 'Útok na základnu' : 'Jsme pod útokem', 1); } } else if (s.hr[u.vl].tym == s.hr[ja].tym && s.hr[u.vl].ai) Zvuk.stab(r, STAB.spojenec); break;
      case 'hotovo': if (u.vl == ja) { this.posUd = s.e.get(u.id); Zvuk.stab(r, STAB.hotovo); } break; case 'vyrobeno': if (u.vl == ja) { this.posUd = s.e.get(u.id); this.rekni(u.typ, 'v', .5); } break; case 'vyzkum': if (u.vl == ja) { Zvuk.stab(r, u.u == 'stup' ? STAB.stupen : STAB.vyzkum); this.hlaska(u.u == 'stup' ? 'Základna má vyšší stupeň' : 'Výzkum dokončen'); } break;
      case 'moc': if (s.hr[u.vl].tym != s.hr[ja].tym) { const m = MOC[s.hr[u.vl].rasa][u.n]; if (m.sup || this.S.videt(u.x, u.z)) { this.hlaska(`Nepřítel použil: ${m.n}`, 1); this.hud?.ping.push({ x: u.x, z: u.z, t: performance.now() / 1000, T: 8, c: '#ff3020' }); Zvuk.stab(r, STAB.sup_nep); } } break; case 'padl': if (u.vl != ja) { this.hlaska(`${s.hr[u.vl].jm || 'Hráč'} byl poražen`); if (s.hr[u.vl].tym != s.hr[ja].tym) Zvuk.stab(r, STAB.padl); } break;
      case 'rec':
        if (N.filmy && u.film && s.mise && !this.o.lan && !this.film && !this.hud?.mluvi && !s.konec)
          strih(this, u.R, u.film === 'uvod');
        else if (this.film) this.film.fronta.push(...u.R);
        else this.hud?.rec(u.R);
        break;
      case 'cil': if (u.nove) { this.hlaska('Nový úkol: ' + u.text); Zvuk.hraj('otevri'); } else { this.hlaska((u.st == 1 ? 'Splněno: ' : 'Nesplněno: ') + u.text, u.st == 2); Zvuk.hraj(u.st == 1 ? 'potvrd' : 'chyba'); } break; case 'znacka': this.znacky = this.znacky.filter(z => Math.hypot(z.x - u.x, z.z - u.z) > 3); this.znacky.push({ x: u.x, z: u.z, barva: u.barva, t: s.tik }); if (this.znacky.length > 6) this.znacky.shift(); this.hud?.ping.push({ x: u.x, z: u.z, t: performance.now() / 1000, T: 6, c: '#ffd84a' }); break; case 'kamera': this.S.K.x = u.x; this.S.K.z = u.z; break; case 'hrozba': this.hud?.ping.push({ x: u.x, z: u.z, t: performance.now() / 1000, T: 5, c: '#ff5a3c' }); break;
      case 'konec': this.konec(u); break; } },
  konec(u) { if (this.konecU) return; this.konecU = true; const s = this.W.s, ok = u.tym == s.hr[this.ja].tym, m = s.mise; if (m && ok) { const K = Uloz.cti('kampan', { hot: {} }); K.hot[m.id] = Math.max(K.hot[m.id] ?? 0, m.obt); Uloz.pis('kampan', K); } Zvuk.stab(s.hr[this.ja].rasa, ok ? STAB.vyhra : STAB.prohra); this.film?.konec(true); this.S.vse = 1; setTimeout(() => { if (this.bezi && this.W.s === s) {
      this.pauza = !this.o.lan;
      const vysledek = () => Menu.vysledek(this, ok, u.proc);
      if (N.filmy && ok && m?.id === 'm18' && !this.o.lan) strih(this, [], false, vysledek);
      else vysledek();
    } }, 2600); },
  hlaska(t, zle) { const el = $('#hlasky'); if (el.lastChild?.textContent == t) el.lastChild.remove(); const p = document.createElement('p'); p.textContent = t; if (zle) p.className = 'zle'; el.append(p); while (el.children.length > 3) el.firstChild.remove(); setTimeout(() => p.remove(), 3200); },
  rekni(typ, k, sance = 1) { if (Math.random() > sance) return; const d = D[typ], L = HLASKY[d.r]?.[d.role]?.[k]; if (L) Zvuk.hlaska(d.r, d.role, L[Math.random() * L.length | 0],typ); },
  // ---------- výběr
  vybrane() { const r = []; for (const i of this.vyber) { const e = this.W.s.e.get(i); if (e) r.push(e); } return r.sort((a, b) => this.vaha(b) - this.vaha(a) || a.typ.localeCompare(b.typ) || a.id - b.id); }, vaha(e) { const d = D[e.typ]; return d.bud ? 0 : d.role == 'hrdina' ? 9 : d.role == 'titan' ? 8 : d.role == 'delnik' ? 1 : 2 + d.pop * .5; },
  podskupina() { const V = this.vybrane(), T = [...new Set(V.map(e => e.typ))]; if (!T.includes(this.pods)) this.pods = T[0]; return this.pods; }, dalsiPods() { const T = [...new Set(this.vybrane().map(e => e.typ))]; this.pods = T[(T.indexOf(this.pods) + 1) % T.length]; },
  vyberLozisko(p) {
    const l = p && this.lozPod(p);
    if (!l || !this.S.videt(l.x,l.z)) return false;
    const vrt = this.W.s.e.get(l.bud);
    this.zvol(vrt ? [vrt] : []);
    if (!vrt) this.lozId = l.id;
    return true;
  },
  zvol(L, pridat) { this.lozId = null; if (!pridat) { this.vyber = new Set(); this.pods = null; } for (const e of L.slice(0, 120)) { if (pridat && this.vyber.has(e.id) && L.length == 1) this.vyber.delete(e.id); else this.vyber.add(e.id); } this.zrusMod(); if (L.length) { const e = this.vybrane()[0]; if (e?.vl == this.ja) { Zvuk.hraj('vyber'); if (!D[e.typ].bud) this.rekni(e.typ, 'v'); } } },
  obrP(e) { const S = this.S, d = D[e.typ], p = S.poz.get(e.id) || e, a = Math.min(1, this.acc / DT), x = p.x + (e.x - p.x) * a, z = p.z + (e.z - p.z) * a, y = S.misto({ ...e, x, z }); return { ...S.naObr(x, y + S.hl2(e) * .8, z), w: S.naObr(x, y, z) }; },
  polomer(e) { const d = D[e.typ]; return d.bud ? d.s * 1.15 : Math.max(1, d.r0 * 1.25); },
  pod(mx, my, jen) { const S = this.S; let n = null, m = 1e9; for (const e of this.W.s.e.values()) { if (jen && !jen(e)) continue; if (e.vl !== this.ja && !S.videt(e.x, e.z)) continue; const o = this.obrP(e); if (o.z > 1) continue; const r = this.polomer(e) * innerHeight / (S.K.cd * .72) * .8 + 6, d = Math.min(Math.hypot(o.x - mx, o.y - my), Math.hypot(o.w.x - mx, o.w.y - my)) / r; if (d < 1 && d + (D[e.typ].bud ? .6 : 0) < m) { m = d + (D[e.typ].bud ? .6 : 0); n = e; } } return n; },
  lozPod(p) { let n = null, m = 3; for (const l of this.W.s.loz.values()) if (l.k > 0 || l.dr == 'm') { const d = Math.hypot(l.x - p.x, l.z - p.z); if (d < m) { m = d; n = l; } } return n; },
  podKurzorem() { if (!this.mys.v) return; this.nad = this.pod(this.mys.x, this.mys.y); const c = $('#platno'), V = this.nad, nep = V && this.W.s.hr[V.vl].tym != this.S.tym; c.style.cursor = this.mod && this.mod.typ != 'menuStavby' ? 'crosshair' : nep && this.vyber.size ? 'crosshair' : V ? 'pointer' : 'default'; },
  krouzek(e, a = .95) { const S = this.S, s = this.W.s, d = D[e.typ], p = S.poz.get(e.id) || e, k = Math.min(1, this.acc / DT), x = p.x + (e.x - p.x) * k, z = p.z + (e.z - p.z) * k, y = Math.max(0, S.kr.sim(x, z)), n = d.bud ? null : { x: (S.kr.sim(x - 1, z) - S.kr.sim(x + 1, z)) * .5, y: 1, z: (S.kr.sim(x, z - 1) - S.kr.sim(x, z + 1)) * .5 }; S.ef.kruh(x, y, z, this.polomer(e) * (d.bud ? 1.1 : 1), e.vl == this.ja ? [.25, 1, .4] : s.hr[e.vl].tym == S.tym ? [.95, .85, .2] : [1, .22, .14], a, 0, n); },
  // ---------- povely
  nastavMod(m) { this.mod = m; }, zrusMod() { this.mod = null; this.S.oblast(null); if (this.ui) this.ui.duch = null; }, stavej(typ) { this.mod = { typ: 'stavba', typ2: typ }; },
  zvolMoc(i) { const z = this.W.mocStav(this.ja, i), P = this.W.s.hr[this.ja]; if (z) return this.hlaska(z, 1); if (P.moc[i] > this.W.s.tik) return this.hlaska('Ještě není připraveno', 1); const m = MOC[P.rasa][i]; if (m.typ == 'presun' && !this.moje().length) return this.hlaska('Nejdřív vyber jednotky k přesunu', 1); this.mod = { typ: 'moc', n: i, r: m.r, del: m.del, a: this.mod?.a || 0 }; },
  moje() { return this.vybrane().filter(e => e.vl == this.ja && !D[e.typ].bud); },
  duch() { const m = this.mod, S = this.S, u = this.ui ||= {}; u.duch = null; if (!m || m.typ == 'menuStavby') { S.oblast(null); return; } const p = S.zeme(this.mys.x, this.mys.y); if (!p) return; if (m.typ == 'stavba') { const g = this.mrizka(m.typ2, p); m.p = g; const z = this.W.muzeStavet(m.typ2, this.ja, g.x, g.z); m.zle = z; u.duch = { typ: m.typ2, ...g, zle: !!z }; const d = D[m.typ2]; if (d.pole || d.z.length) S.oblast({ x: g.x, z: g.z, r: d.pole || d.z[0].dos, c: '#b98cff' }); else S.oblast(null); if (d.r == 'zahr' && !d.pole) for (const e of this.W.s.e.values()) if (e.vl == this.ja && D[e.typ].pole) S.ef.kruh(e.x, S.kr.sim(e.x, e.z), e.z, D[e.typ].pole, [.7, .4, 1], .6, 1); } else if (m.typ == 'moc' || m.typ == 'schop') { const e = m.typ == 'schop' ? this.W.s.e.get(m.id) : null; if (m.del && this.kl.has('KeyR')) m.a += .04; S.oblast({ x: p.x, z: p.z, r: m.r, del: m.del, a: m.a, c: '#ffb060' }); if (e) S.ef.kruh(e.x, S.kr.sim(e.x, e.z), e.z, D[e.typ].sch[m.n].dos, [1, .75, .3], .5, 1); } else S.oblast(null); },
  mrizka(typ, p) { const d = D[typ]; if (d.role == 'tez') { const l = this.W.vrtU(p.x, p.z); if (l) return { x: l.x, z: l.z }; } const [i, j] = this.W.roh(typ, p.x, p.z); return { x: (i + d.s / 2) * C, z: (j + d.s / 2) * C }; },
  potvrdMod(p, ev) { const m = this.mod, q = ev?.shiftKey; if (!m || !p) return; const V = this.moje(), j = V.map(e => e.id); if (m.typ == 'stavba') { const g = this.mrizka(m.typ2, p), z = this.W.muzeStavet(m.typ2, this.ja, g.x, g.z); if (z) { this.hlaska(z, 1); Zvuk.hraj('chyba'); return; } this.prikaz({ c: 'stavej', j, typ: m.typ2, x: g.x, z: g.z, q }); Zvuk.hraj('poloz'); if (V[0]) this.rekni(V[0].typ, 'r', .6); if (!q) this.zrusMod(); return; } if (m.typ == 'moc') this.prikaz({ c: 'moc', n: m.n, x: p.x, z: p.z, a: m.a, j }); else if (m.typ == 'schop') this.prikaz({ c: 'schop', j: [m.id], n: m.n, x: p.x, z: p.z, q }); else { const e = p.e || (ev && ev.target == $('#platno') ? this.pod(ev.clientX, ev.clientY) : null); if (m.typ == 'utok') { if (e && !this.vyber.has(e.id)) this.prikaz({ c: 'utok', j, id: e.id, q }); else this.prikaz({ c: 'utokjdi', j, x: p.x, z: p.z, q }); if (V[0]) this.rekni(V[0].typ, 'u', .7); this.znak(p, [1, .25, .15]); } else if (m.typ == 'hlidka') { this.prikaz({ c: 'hlidka', j, x: p.x, z: p.z, q }); this.znak(p, [.3, .7, 1]); } else if (m.typ == 'oprav') { if (e) this.prikaz({ c: 'oprav', j, id: e.id, q }); } else if (m.typ == 'jdi') { this.naZem(p, ev); } } if (!q) this.zrusMod(); },
  znak(p, c) { const S = this.S; S.ef.ohen.dej({ x: p.x, y: S.kr.vys(p.x, p.z) + .6, z: p.z, vx: 0, vy: 0, vz: 0, t: 0, T: .45, s0: 2, s1: .3, c: c.map(v => v * 3), d: 4, r: 0 }); },
  naZem(p, ev, e = null) { // pravé tlačítko: chytrý povel podle cíle
    const V = this.vybrane().filter(e => e.vl == this.ja); if (!V.length || !p) return; const j = V.map(e => e.id), q = ev?.shiftKey, s = this.W.s, del = V.filter(e => D[e.typ].role == 'delnik'), l = this.lozPod(p), P = s.hr[this.ja]; const rek = k => { const u = V.find(e => !D[e.typ].bud); if (u) this.rekni(u.typ, k, .7); };
    if (e && this.vyber.has(e.id) && V.length == 1) e = null; if (e && this.W.nepr(this.ja, e.vl)) { this.prikaz({ c: 'utok', j, id: e.id, q }); this.znak(e, [1, .2, .1]); rek('u'); return; } if (del.length || V.every(e => D[e.typ].bud)) { if (e && e.vl == this.ja && D[e.typ].role == 'tez') { this.prikaz({ c: 'tez', j, id: e.id, q }); this.znak(p, [.5, 1, .3]); rek('r'); return; } if (l && (l.dr == 'k' || l.bud)) { this.prikaz({ c: 'tez', j, id: l.id, q }); this.znak(l, [1, .7, .2]); const jini = V.filter(e => !D[e.typ].bud && D[e.typ].role != 'delnik').map(e => e.id); if (jini.length) this.prikaz({ c: 'jdi', j: jini, x: p.x, z: p.z, q }); rek('r'); return; } if (e && del.length && P.rasa == 'lide' && s.hr[e.vl].tym == P.tym && (D[e.typ].bud || D[e.typ].tag.includes('mech')) && (e.hp < e.mh || e.hot < 1)) { this.prikaz({ c: 'oprav', j: del.map(e => e.id), id: e.id, q }); rek('r'); return; } } if (e && s.hr[e.vl].tym == P.tym && !D[e.typ].bud) { this.prikaz({ c: 'nasled', j, id: e.id, q }); this.znak(e, [.3, 1, .4]); rek('r'); return; } this.prikaz({ c: 'jdi', j, x: p.x, z: p.z, q }); this.znak(p, [.25, 1, .4]); rek('r');
  },
  necinny() { const L = [...this.W.s.e.values()].filter(e => e.vl == this.ja && D[e.typ].role == 'delnik' && !e.fr.length); if (!L.length) return; this.nI = ((this.nI ?? -1) + 1) % L.length; const e = L[this.nI]; this.zvol([e]); this.S.K.x = e.x; this.S.K.z = e.z; },
  // ---------- kamera
  kamera(dt) {
    if (Menu.otevreno() || this.film || !document.hasFocus() ||
        document.activeElement?.matches('input, textarea, select, [contenteditable=true]')) return;
    const K = this.S.K, k = this.kl, m = this.mys;
    if (k.has('Insert')) K.u += dt * 1.6;
    if (k.has('Delete')) K.u -= dt * 1.6;
    let dx = Number(k.has(this.sipky ? 'ArrowRight' : 'KeyD')) - Number(k.has(this.sipky ? 'ArrowLeft' : 'KeyA'));
    let dz = Number(k.has(this.sipky ? 'ArrowDown' : 'KeyS')) - Number(k.has(this.sipky ? 'ArrowUp' : 'KeyW'));
    // Klávesnice má přednost, aby kurzor u kraje neměnil směr ani rychlost.
    if (!dx && !dz && N.okraj && m.v && !this.zac && !this.box && !this.tahK) {
      const pas = Math.max(14, Math.min(32, Math.round(Math.min(innerWidth, innerHeight) * .025)));
      const osa = (x, delka) => {
        const blizkost = 1 - Math.min(x, delka - x) / pas;
        if (blizkost <= 0) return 0;
        return (x < delka / 2 ? -1 : 1) * Math.min(1, .2 + blizkost);
      };
      dx = osa(m.x, innerWidth);
      dz = osa(m.y, innerHeight);
    }
    if (dx || dz) {
      const v = K.d * 1.05 * N.posun * dt / Math.max(1, Math.hypot(dx, dz));
      const c = Math.cos(K.u), s = Math.sin(K.u);
      K.x += (dx * c + dz * s) * v;
      K.z += (-dx * s + dz * c) * v;
      this.sledovat = null;
    }
    if (this.sledovat) {
      const e = this.W.s.e.get(this.sledovat);
      if (e) { K.x = e.x; K.z = e.z; }
    }
  },
  // ---------- 2D vrstva: ukazatele zdraví, výběrový rámeček, srazy
  vrstva() { const c = $('#vrstva'), x = c.getContext('2d'), dp = Math.min(2, devicePixelRatio); if (c.width != innerWidth * dp || c.height != innerHeight * dp) { c.width = innerWidth * dp; c.height = innerHeight * dp; } x.setTransform(dp, 0, 0, dp, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight); const S = this.S, s = this.W.s, alt = this.kl.has('AltLeft') || N.hp; for (const e of s.e.values()) { const vy = this.vyber.has(e.id), d = D[e.typ], zr = e.hp < e.mh * .995 || e.st < e.ms * .98 || e.hot < 1; if (!vy && !(alt || zr && s.tik - e.posl < 90 || e.hot < 1 || this.nad === e)) continue; if (e.vl !== this.ja && !S.videt(e.x, e.z) || e.uv) continue; const p = S.poz.get(e.id) || e, k = Math.min(1, this.acc / DT), X = p.x + (e.x - p.x) * k, Z = p.z + (e.z - p.z) * k, m = S.v.mod.get(e.typ), o = S.naObr(X, S.misto({ ...e, x: X, z: Z }) + (m?.vyska || 2) + .5, Z); if (o.z > 1 || o.x < -50 || o.y < -20 || o.x > innerWidth + 50 || o.y > innerHeight) continue; const w = Math.max(24, this.polomer(e) * innerHeight / (S.K.cd * .72) * .95), h = 5, l = o.x - w / 2, y = o.y - 6, q = e.hp / e.mh; x.fillStyle = 'rgba(0,0,0,.72)'; x.fillRect(l - 1, y - 1, w + 2, h + 2 + (e.ms ? 4 : 0)); x.fillStyle = s.hr[e.vl].tym != S.tym ? (q > .5 ? '#f0624a' : '#ff9a7a') : q > .6 ? '#6fdc7c' : q > .3 ? '#f0c23c' : '#f0624a'; x.fillRect(l, y, w * q, h); if (e.ms) { x.fillStyle = '#8fb6ff'; x.fillRect(l, y + h + 1, w * Math.min(1, e.st / e.ms), 3); } if (e.hot < 1) { x.fillStyle = '#ffd08a'; x.fillRect(l, y - 4, w * e.hot, 3); } if (e.jmeno) { x.font = '700 16px As'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText(tr(e.jmeno), o.x, y - 8); } if (vy && this.skC?.[e.id]) { x.font = '700 14px As'; x.fillStyle = '#ffd08a'; x.textAlign = 'left'; x.fillText(this.skC[e.id], l + w + 3, y + 6); } }
    for (const i of this.vyber) { const e = s.e.get(i); if (e?.ral && e.vl == this.ja) { const a = S.naObr(e.x, S.kr.sim(e.x, e.z) + 1, e.z), b = S.naObr(e.ral.x, S.kr.sim(e.ral.x, e.ral.z) + .3, e.ral.z); if (a.z < 1 && b.z < 1) { x.strokeStyle = 'rgba(120,255,140,.7)'; x.lineWidth = 2; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); x.setLineDash([]); x.fillStyle = '#7dff90'; x.beginPath(); x.arc(b.x, b.y, 5, 0, 7); x.fill(); } } } if (this.box) { const b = this.box; x.strokeStyle = '#8dffa0'; x.fillStyle = 'rgba(110,255,140,.1)'; x.lineWidth = 1.5; x.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0); x.strokeRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0); } if (this.ceka?.length) { x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(innerWidth / 2 - 190, 70, 380, 40); x.fillStyle = '#ffd08a'; x.font = '700 18px As'; x.textAlign = 'center'; x.fillText(tr('Čeká se na:') + ' ' + this.ceka.join(', '), innerWidth / 2, 96); } if (this.pauza && !Menu.otevreno()) { x.fillStyle = '#ffd08a'; x.font = '700 30px Al'; x.textAlign = 'center'; x.fillText(tr('Pauza'), innerWidth / 2, 120); } },
  pauzaMenu() { this.kl.clear(); this.mys.v = false; if (!this.o.lan) this.pauza = true; Menu.pauza(this); }, zpet() { Menu.zavri(); if (!this.o.lan) this.pauza = false; this.posl = performance.now(); },
  uloz(slot, text, tise) { if (this.o.lan) return Promise.resolve(); const s = this.W.s, m = s.mise ? MISE.find(m => m.id == s.mise.id).n : MISTA[s.mapa.misto].n; return Uloz.uloz(slot, { stav: s, ja: this.ja, kdy: Date.now(), n: m, cas: s.tik / TPS, kam: { x: this.S.K.x, z: this.S.K.z } }).then(() => { if (!tise) this.hlaska(text || 'Hra uložena'); }).catch(e => this.hlaska('Uložení se nepovedlo: ' + e.message, 1)); },
  async nacti(slot) { const u = await Uloz.nacti(slot); if (!u) return this.hlaska('Pozice je prázdná', 1); const W = new Svet({ stav: u.stav }); await this.spust(W, u.ja); Object.assign(this.S.K, u.kam); },
  mise(id, obt, rasa) { return this.spust(zalozMisi(id, obt, rasa, zasoby(N)), 0); },
  bitka(L, ja = 0, o = {}) { const hr = L.sloty.map((s, i) => ({ ...s, i })).filter(s => s.typ == 'hrac' || s.typ == 'ai'), W = new Svet({ mapa: { seed: L.seed, misto: L.misto, hracu: hr.length, vel: L.vel, sdilet: L.sdilet !== false, kapacity: L.kapacity }, k: L.k || 400, m: L.m || 100, hraci: hr.map(s => ({ start: [...hr].sort((a,b)=>a.tym-b.tym).indexOf(s), rasa: s.rasa, tym: s.tym, barva: s.barva, ai: s.typ == 'ai' ? s.ob : null, jm: s.jm || 'Počítač' })) }); this.mapSlot = Object.fromEntries(hr.map((s, i) => [s.i, i])); return this.spust(W, hr.findIndex(s => s.i == ja), o); },
};
// ---------- vstupy
const pl = $('#platno'); addEventListener('contextmenu', e => e.preventDefault()); addEventListener('pointerdown', () => Zvuk.probud(), true); addEventListener('keydown', () => Zvuk.probud(), true); addEventListener('resize', () => Hra.S?.velikost()); document.addEventListener('mouseleave', () => Hra.mys.v = false); addEventListener('blur', () => { Hra.kl.clear(); Hra.mys.v = false; Hra.zac = Hra.box = null; Hra.tahK = 0; });
addEventListener('pointermove', e => { const m = Hra.mys; if (Hra.tahK) { const K = Hra.S.K, v = K.d / innerHeight * 1.15, dx = -(e.clientX - m.x) * v, dz = -(e.clientY - m.y) * v * 1.2, c = Math.cos(K.u), s = Math.sin(K.u); if (e.altKey) K.u -= (e.clientX - m.x) * .005; else { K.x += dx * c + dz * s; K.z += -dx * s + dz * c; } } m.x = e.clientX; m.y = e.clientY; m.v = e.pointerType === 'mouse' && Hra.bezi && !Hra.film && !Menu.otevreno(); if (Hra.zac && (Math.abs(e.clientX - Hra.zac.x) > 5 || Math.abs(e.clientY - Hra.zac.y) > 5)) Hra.box = { x0: Math.min(Hra.zac.x, e.clientX), y0: Math.min(Hra.zac.y, e.clientY), x1: Math.max(Hra.zac.x, e.clientX), y1: Math.max(Hra.zac.y, e.clientY) }; });
pl.addEventListener('pointerdown', e => { if (!Hra.bezi) return; document.activeElement?.blur?.(); pl.setPointerCapture(e.pointerId); if (e.button == 1) { Hra.tahK = 1; e.preventDefault(); return; } if (e.button == 2) { if (Hra.mod) { Hra.zrusMod(); return; } Hra.naZem(Hra.S.zeme(e.clientX, e.clientY), e, Hra.pod(e.clientX, e.clientY)); return; } if (Hra.mod && Hra.mod.typ != 'menuStavby') { Hra.potvrdMod(Hra.S.zeme(e.clientX, e.clientY), e); return; } Hra.zac = { x: e.clientX, y: e.clientY }; });
pl.addEventListener('pointerup', e => { if (e.button == 1) { Hra.tahK = 0; return; } if (e.button || !Hra.zac || !Hra.bezi) return; const b = Hra.box, H = Hra, s = H.W.s; H.zac = H.box = null; if (b) { let L = [...s.e.values()].filter(q => q.vl == H.ja).filter(q => { const o = H.obrP(q); return o.z < 1 && [o, o.w].some(o => o.x > b.x0 && o.x < b.x1 && o.y > b.y0 && o.y < b.y1); }); const J = L.filter(q => !D[q.typ].bud), B = J.filter(q => D[q.typ].role != 'delnik'); H.zvol(B.length ? B : J.length ? J : L.slice(0, 12), e.shiftKey); return; } const q = H.pod(e.clientX, e.clientY), t = performance.now(); if (q && (t - (H.klT || 0) < 320 && H.klE == q.typ || e.ctrlKey) && q.vl == H.ja) H.zvol([...s.e.values()].filter(o => { if (o.vl != H.ja || o.typ != q.typ) return false; const p = H.obrP(o); return p.z < 1 && p.x > 0 && p.y > 0 && p.x < innerWidth && p.y < innerHeight; }), e.shiftKey); else if (q || e.shiftKey || !H.vyberLozisko(H.S.zeme(e.clientX,e.clientY))) H.zvol(q ? [q] : [], e.shiftKey); H.klT = t; H.klE = q?.typ; }); pl.addEventListener('pointercancel', () => { Hra.zac = Hra.box = null; Hra.tahK = 0; });
addEventListener('wheel', e => { if (Hra.film || !Hra.bezi || Menu.otevreno() || e.target.closest?.('.stranka')) return; Hra.S.K.d *= Math.exp(Math.sign(e.deltaY) * .11); }, { passive: true });
addEventListener('keydown', e => {
  if (Hra.film) {
    if (e.code === 'Escape' || e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) e.code === 'Escape' ? Hra.film.konec() : Hra.film.dalsi();
    }
    return;
  }
  if (!Hra.bezi || e.target.matches?.('input, textarea, select, [contenteditable=true]')) return;
  const H = Hra;
  if (e.code === 'KeyA' && (H.sipky || e.altKey) && !e.ctrlKey && !e.metaKey && !Menu.otevreno()) {
    e.preventDefault();
    if (!e.repeat && H.vybrane().some(q => q.vl === H.ja && D[q.typ].z.length)) H.nastavMod({ typ: 'utok' });
    return;
  }
  if (/^(Key[WASD]|Arrow(Up|Left|Down|Right))$/.test(e.code)) {
    if (e.code.startsWith('Arrow') !== H.sipky) return;
    if (!Menu.otevreno() && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      H.kl.add(e.code);
    }
    return;
  }
  H.kl.add(e.code); if (e.code == 'Escape' || e.code == 'F10') { e.preventDefault(); if (Menu.otevreno()) { if (!H.konecU) H.zpet(); } else if (H.mod) H.zrusMod(); else H.pauzaMenu(); return; } if (Menu.otevreno()) return; if (['Space', 'Tab', 'AltLeft'].includes(e.code) || /^F[1-9]$/.test(e.code)) e.preventDefault(); if (e.repeat) return; const c = /^Digit(\d)$/.exec(e.code); if (c) { const n = c[1]; if (e.ctrlKey || e.metaKey || e.shiftKey) { e.preventDefault(); if (e.shiftKey && H.skup[n]) for (const i of H.vyber) H.skup[n].add(i); else H.skup[n] = new Set(H.vyber); H.skC = {}; for (const k in H.skup) for (const i of H.skup[k]) H.skC[i] = k; } else if (H.skup[n]) { const L = [...H.skup[n]].map(i => H.W.s.e.get(i)).filter(Boolean); if (L.length) { const t = performance.now(); H.zvol(L); if (t - (H.skT2 || 0) < 350 && H.skN == n) { H.S.K.x = L.reduce((a, e) => a + e.x, 0) / L.length; H.S.K.z = L.reduce((a, e) => a + e.z, 0) / L.length; } H.skT2 = t; H.skN = n; } } return; }
  if (e.ctrlKey || e.metaKey) return; if (/^F[5-7]$/.test(e.code)) { H.zvolMoc(+e.code[1] - 5); return; } switch (e.code) { case 'Tab': H.dalsiPods(); return; case 'F1': H.necinny(); return; case 'F2': H.zvol([...H.W.s.e.values()].filter(q => q.vl == H.ja && !D[q.typ].bud && D[q.typ].role != 'delnik')); return; case 'F3': { const h = [...H.W.s.e.values()].find(q => q.vl == H.ja && D[q.typ].role == 'hrdina'); if (h) { H.zvol([h]); H.S.K.x = h.x; H.S.K.z = h.z; } return; } case 'F9': if (!H.o.lan) H.uloz('rychle'); return; case 'Space': { const u = H.posUd; if (u) { H.S.K.x = u.x; H.S.K.z = u.z; } return; } case 'Home': { const h = [...H.W.s.e.values()].find(q => q.vl == H.ja && D[q.typ].role == 'hq'); if (h) { H.S.K.x = h.x; H.S.K.z = h.z; } return; } case 'Backspace': H.S.K.u = 0; return; case 'Pause': case 'KeyP': if (H.o.lan) Sit.posli({ t: 'pauza', on: !H.pauza }); else H.pauza = !H.pauza; return; case 'NumpadAdd': case 'Equal': if (!H.o.lan) { H.rychl = Math.min(3, H.rychl + .5); H.hlaska('Rychlost ' + H.rychl + '×'); } return; case 'NumpadSubtract': case 'Minus': if (!H.o.lan) { H.rychl = Math.max(.5, H.rychl - .5); H.hlaska('Rychlost ' + H.rychl + '×'); } return; case 'Enter': if (H.o.lan) { const i = document.createElement('input'); i.type = 'text'; i.maxLength = 200; i.setAttribute('aria-label', 'Zpráva'); i.onkeydown = q => { q.stopPropagation(); if (q.key == 'Enter') { if (i.value.trim()) Sit.posli({ t: 'pokec', text: i.value }); i.remove(); } if (q.key == 'Escape') i.remove(); }; i.onblur = () => i.remove(); $('#pokec').append(i); i.focus(); } return; }
  if (H.mod?.typ == 'moc' && e.code == 'KeyR') return; const i = KL.indexOf(e.code); if (i >= 0) { H.hud?.karta(); H.hud?.stiskni(i, e); }
}); addEventListener('keyup', e => Hra.kl.delete(e.code));
// ---------- síť
Object.assign(Sit.na, { start: z => { Hra.bitka(z.lobby, Sit.ja, { lan: 1 }); }, k: z => { Hra.tahy?.push({ n: z.n, L: z.L.map(p => ({ ...p, h: Hra.mapSlot[p.h] })) }); }, cekam: z => { Hra.ceka = z.jm; }, pauza: z => { Hra.pauza = z.on; Hra.hlaska(z.on ? `${z.jm} zastavil hru` : 'Pokračujeme'); }, pokec: z => { const h = Hra.W?.s.hr[Hra.mapSlot?.[z.slot]]; if (Hra.hud) Hra.hud.pokec(z.od, z.text, h?.barva); else Menu.pokec(z.od, z.text); }, odesel: z => Hra.hlaska(`${z.jm} odešel, hraje za něj počítač`), rozpad: () => Hra.hlaska('Hry se rozešly, výsledek nemusí u všech souhlasit', 1), konec: () => { if (Hra.bezi && Hra.o.lan && !Hra.konecU) { Hra.hlaska('Spojení s hostitelem se ztratilo', 1); Menu.vysledek(Hra, false, 'Spojení s hostitelem se ztratilo.'); } else if (!Hra.bezi) Menu.odpojeno?.(); }, chyba: z => { Hra.hlaska(z.text, 1); Menu.odpojeno?.(z.text); } });
for (const k of ['celk', 'hudba', 'zvuky', 'rec']) Zvuk.hl[k] = N[k]; Zvuk.nactiHlasy(); Zvuk.hudba('titul'); Menu.start(Hra, N); window.Hra = Hra; window.KVALITY = KVALITY; { let po; try { po = sessionStorage.getItem('mloci-po'); sessionStorage.removeItem('mloci-po'); } catch { } if (po) Hra.nacti(po); }
