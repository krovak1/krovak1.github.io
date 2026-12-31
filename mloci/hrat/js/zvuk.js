// Zvuky, hudba a hlasy. Zvuky jsou nahrávky (viz ZDROJE.md), slábnou se vzdáleností od středu pohledu.
import { english, tr } from './jazyk.js';
import { nactiBanku, nahravka } from './hlasy.js';
import { KDO, HLAS_J, HLAS_ST } from './kampan.js';
const V = { vystrel: ['vystrel0'], kanon: ['kanon0', 'kanon1'], raketa: ['raketa0'], flak: ['flak'], laserM: ['laserM0', 'laserM1', 'laserM2'], laserV: ['laserV0', 'laserV1', 'laserV2'], plazma: ['plazma0', 'plazma1', 'plazma2'], paprsek: ['paprsek0', 'paprsek1', 'paprsek2'], fuze: ['fuze'], stab: ['stab'], vybuch: ['vybuch0', 'vybuch1', 'vybuch2', 'vybuchV2'], vybuchV: ['vybuchV0', 'vybuchV1', 'vybuchV3'], kov: ['kov0', 'kov1', 'kov2'], rana: ['rana0', 'rana1'], sliz: ['sliz0', 'sliz1'], sklo: ['sklo0', 'sklo1', 'sklo2'], krok: ['krok0', 'krok1', 'krok2'], chuze: ['chuze0', 'chuze1', 'chuze2'], kopani: ['kopani0', 'kopani1', 'kopani2'], poloz: ['poloz'], hotovo: ['hotovo'], potvrd: ['potvrd'], promena: ['promena'], stit: ['stit0', 'stit1'], alarm: ['alarm'], tryska: ['tryska'], vysilacka: ['vysilacka'], splouch: ['splouch'], dest: ['dest'], giantS: ['giantS'], giantZ: ['giantZ'], beastS: ['beastS'], shriekS: ['shriekS'], bruteZ: ['bruteZ'], klik: ['klik'], vyber: ['vyber'], chyba: ['chyba'], otevri: ['otevri'], stavba: ['stavba0', 'stavba1'] };
const HLASIT = { vystrel: .5, laserM: .3, laserV: .5, paprsek: .4, plazma: .35, fuze: .35, stab: .5, chuze: .5, kopani: .5, hrom: .6 }, MEZ = { vystrel: 5, vybuch: 6, laserM: 4, kov: 4, rana: 3, sliz: 3, raketa: 4, kanon: 5 }, NEJKR = { vystrel: .045, laserM: .05, kov: .07, rana: .08, paprsek: .06, vybuch: .05, sliz: .07, kopani: .15 };
const HUDBA = { titul: ['titul'], klid: ['klid1', 'klid2', 'klid3', 'klid4', 'klid5', 'klid6'], napeti: ['napeti1', 'napeti2', 'napeti3'], boj: ['boj1', 'boj2', 'boj3', 'boj4', 'boj5', 'boj6', 'boj7', 'boj8', 'boj9', 'boj10', 'boj11'] };
export const otisk = t => { let h = 0xcbf29ce484222325n; for (const b of new TextEncoder().encode(t)) { h ^= BigInt(b); h = h * 0x100000001b3n & 0xffffffffffffffffn; } return h.toString(16).padStart(16, '0'); };
const zn = n => (n < 0 ? '' : '+') + n; export const hlasP = h => [h[0] == 'V' ? 'cs-CZ-VlastaNeural' : 'cs-CZ-AntoninNeural', zn(h[1]) + 'Hz', zn(h[2]) + '%'], klic = (h, t) => otisk(hlasP(h).join('|') + '|' + t), hlasJ = (r, ro) => HLAS_J[r][ro] || HLAS_J[r]['*'] || ['A', 0, 0];
// Krátká odpověď přes vysílačku a konec vyprávění potřebují jinou délku ticha.
export const odmlka = t => /[.…]{2,}$|…$/.test(t) ? 550 : /[!?]$/.test(t) ? 155 : t.length < 26 ? 190 : 315;
export function projev(h, text) {
  const posun = /!$/.test(text) ? .035 : /\?$/.test(text) ? .012 : text.length > 95 ? -.025 : 0;
  return 1 + posun + (h[2] < -10 ? .045 : h[2] > 8 ? -.035 : 0);
}
export const Zvuk = {
  hl: { celk: .9, hudba: .5, zvuky: .8, rec: 1 }, buf: new Map(), hraje: new Map(), posl: new Map(), kam: null, nalada: null,
  nast(k, v) { this.hl[k] = v; if (!this.c) return; const t = this.c.currentTime; this.gC.gain.setTargetAtTime(this.hl.celk, t, .05); this.gH.gain.setTargetAtTime(this.hl.hudba * .75, t, .05); this.gZ.gain.setTargetAtTime(this.hl.zvuky, t, .05); this.gR.gain.setTargetAtTime(this.hl.rec * 1.25, t, .05); },
  probud() { if (this.c) { if (this.c.state == 'suspended') this.c.resume(); return; } const c = this.c = new AudioContext(); const g = () => c.createGain(); this.gC = g(); const k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 5; k.attack.value = .004; k.release.value = .2; this.gC.connect(k).connect(c.destination); this.gH = g(); this.gZ = g(); this.gR = g(); for (const x of [this.gH, this.gZ, this.gR]) x.connect(this.gC); const n = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate); for (let q = 0; q < 2; q++) { const d = n.getChannelData(q); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; } this.doz = c.createConvolver(); this.doz.buffer = n; const w = g(); w.gain.value = .16; this.doz.connect(w).connect(this.gZ); this.nast('celk', this.hl.celk); for (const l of new Set(Object.values(V).flat())) this.nacti(l); if (this.nalada) { const x = this.nalada; this.nalada = null; this.hudba(x); } },
  async nacti(n) { if (this.buf.has(n)) return this.buf.get(n); const p = fetch(`assets/zvuk/${n}.ogg`).then(r => r.arrayBuffer()).then(b => this.c.decodeAudioData(b)).then(b => { this.buf.set(n, b); return b; }).catch(() => null); this.buf.set(n, null); return p; },
  hraj(n, x = null, z = null, h = 1) { const c = this.c; if (!c || c.state != 'running' || !V[n]) return; let v = h * (HLASIT[n] ?? .7), pan = 0; if (x != null && this.kam) { const K = this.kam, dx = x - K.cx, dz = z - K.cz, d = Math.hypot(dx, dz) + K.cd * .55; v *= Math.min(1, (34 / Math.max(20, d)) ** 1.7); if (v < .012) return; pan = Math.max(-.8, Math.min(.8, (dx * Math.cos(K.cu) - dz * Math.sin(K.cu)) / 55)); } const t = c.currentTime; if (t - (this.posl.get(n) || 0) < (NEJKR[n] ?? .03)) return; const a = (this.hraje.get(n) || []).filter(e => e > t); if (a.length >= (MEZ[n] || 4)) return; const L = V[n], b = this.buf.get(L[Math.random() * L.length | 0]); if (!b) return; this.posl.set(n, t); const r = .9 + Math.random() * .2; a.push(t + Math.min(b.duration, 1.6) / r); this.hraje.set(n, a); const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.playbackRate.value = x == null ? 1 : r; g.gain.value = v; p.pan.value = pan; s.connect(g).connect(p); p.connect(this.gZ); if (/vybuch|kanon/.test(n)) p.connect(this.doz); s.start(); },
  okoli(n) { if (this.ok) { this.ok.pause(); this.ok = null; } if (!n || !this.c) return; const a = this.ok = new Audio(`assets/zvuk/${{ racci: 'more', reka: 'more', noc: 'vitr' }[n] || n}.ogg`); a.loop = true; const s = this.c.createMediaElementSource(a), g = this.c.createGain(); g.gain.value = .22; s.connect(g).connect(this.gZ); a.play().catch(() => { }); },
  hudba(nal) { if (this.nalada == nal) return; this.nalada = nal; if (!this.c) return; const L = HUDBA[nal].filter(x => x != this.skl), n = L[Math.random() * L.length | 0] || HUDBA[nal][0]; this.skl = n; const st = this.hu, t = this.c.currentTime; if (st) { st.g.gain.cancelScheduledValues(t); st.g.gain.setValueAtTime(st.g.gain.value, t); st.g.gain.linearRampToValueAtTime(0, t + 2.6); setTimeout(() => st.a.pause(), 2800); } const a = new Audio(`assets/hudba/${n}.ogg`), s = this.c.createMediaElementSource(a), g = this.c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (nal == 'boj' ? .8 : 3)); s.connect(g).connect(this.gH); a.onended = () => { if (this.hu?.a == a) { const x = this.nalada; this.nalada = null; this.hudba(x); } }; a.play().catch(() => { }); this.hu = { a, g }; },
  // ---------- hlasy: nahrávky z Edge TTS, bez nich český hlas systému, jinak zůstanou titulky
  async nactiHlasy() { this.sez = new Set(); this.loading = nactiBanku(this.sez); await this.loading; this.loading = null; const g = () => { this.sys = speechSynthesis?.getVoices().find(v => (english ? /^en/i : /^cs/i).test(v.lang)); }; try { g(); speechSynthesis.onvoiceschanged = g; } catch { } },
  retez(a, fx) {
    const c = this.c, s = c.createMediaElementSource(a);
    const filtr = c.createBiquadFilter();
    filtr.type = 'highpass';
    filtr.frequency.value = fx === 'radio' ? 270 : 75;
    if(a.typ){
      a.meter=c.createAnalyser();
      a.meter.fftSize=1024;
      a.samples=new Float32Array(a.meter.fftSize);
      s.connect(a.meter).connect(filtr);
    }else s.connect(filtr);
    const barva = c.createBiquadFilter();
    barva.type = 'peaking';
    barva.frequency.value = 2900;
    barva.gain.value = fx === 'radio' ? 2.5 : 1.2;
    filtr.connect(barva);
    const vystup = c.createDynamicsCompressor();
    vystup.threshold.value = -17;
    vystup.ratio.value = 2.3;
    vystup.attack.value = .012;
    vystup.release.value = .16;
    barva.connect(vystup);
    // Zachovat čisté souhlásky, zabarvit jen tichý odraz.
    if (fx === 'voda' || fx === 'stroj') {
      const odraz = c.createDelay(.1), sila = c.createGain(), tlum = c.createBiquadFilter();
      tlum.type = 'lowpass';
      tlum.frequency.value = fx === 'voda' ? 1700 : 3600;
      odraz.delayTime.value = fx === 'voda' ? .038 : .018;
      sila.gain.value = fx === 'voda' ? .21 : .13;
      barva.connect(tlum).connect(odraz).connect(sila).connect(vystup);
    }
    vystup.connect(this.gR);
  },
  async vypravej(index) {
    this.ticho();
    if (!this.c || !this.hl.rec || !this.hl.celk) return;
    this.hla?.pause();
    this.hlasStabu?.pause();
    return new Promise(ok => {
      const url = 'assets/kronika/' + (english ? 'en' : 'cs') + index + '.mp3';
      const r = this.rec = { ok };
      // Only give up on a stalled transfer, never on a long but playing line.
      const play = (retry, offset) => {
        const a = r.a = new Audio(url);
        const active = () => this.rec === r && r.a === a;
        const fail = () => {
          if (!active()) return;
          clearTimeout(r.timer);
          a.pause();
          if (retry) play(false, Math.max(offset, a.currentTime || 0));
          else this.ticho();
        };
        let progress = -1;
        a.ontimeupdate = () => {
          if (!active() || a.currentTime <= progress) return;
          progress = a.currentTime;
          clearTimeout(r.timer);
          r.timer = setTimeout(fail, 8000);
        };
        a.onerror = fail;
        a.onended = () => { if (active()) this.ticho(); };
        if (offset) a.currentTime = offset;
        this.retez(a);
        a.ontimeupdate();
        a.play().catch(fail);
      };
      this.ztlum(1);
      play(true, 0);
    });
  },
  rekni(h, text, fx) {
    this.ticho();
    this.hla?.pause();
    this.hlasStabu?.pause();
    return new Promise(ok => {
      const id = klic(h, text), r = this.rec = { ok };
      const kon = () => {
        if (this.rec !== r) return;
        this.rec = null;
        clearTimeout(r.timer);
        this.ztlum(0);
        ok();
      };
      const titulky = () => {
        if (this.rec !== r) return;
        clearTimeout(r.timer);
        r.timer = setTimeout(kon, 900 + tr(text).length * 58);
      };
      const system = () => {
        if (this.rec !== r || r.zaloha) return;
        r.zaloha = true;
        if (!this.sys || this.hl.rec <= .02) return titulky();
        const u = r.u = new SpeechSynthesisUtterance(tr(text));
        u.voice = this.sys;
        u.lang = english ? 'en-US' : 'cs-CZ';
        u.pitch = Math.max(.8, Math.min(1.18, 1 + h[1] / 120));
        u.rate = (1 + h[2] / 100) * projev(h, text);
        u.volume = Math.min(1, this.hl.rec * this.hl.celk);
        this.ztlum(1);
        u.onend = kon;
        u.onerror = titulky;
        speechSynthesis.speak(u);
      };
      const start = () => {
        if(this.rec !== r) return;
        if(!this.sez?.has(id) || !this.c) return system();
        const a = r.a = new Audio(nahravka(id));
        a.playbackRate = projev(h, text);
        a.preservesPitch = true;
        this.retez(a, fx);
        this.ztlum(1);
        a.onended = kon;
        a.onerror = system;
        a.play().catch(system);
      };
      const deadline = performance.now() + 4500;
      const wait = () => {
        if(this.rec !== r) return;
        if(!this.loading || this.sez?.has(id) || performance.now() >= deadline) return start();
        r.timer = setTimeout(wait, 80);
      };
      wait();
    });
  },
  ztlum(on) { if (!this.c) return; const t = this.c.currentTime; this.gH.gain.setTargetAtTime(this.hl.hudba * .75 * (on ? .42 : 1), t, .15); this.gZ.gain.setTargetAtTime(this.hl.zvuky * (on ? .6 : 1), t, .15); },
  ticho() { const r = this.rec; this.rec = null; if (r) { clearTimeout(r.timer); r.a?.pause(); if (r.u) speechSynthesis.cancel(); this.ztlum(0); r.ok(); } },
  hlaska(r, ro, text, typ) { if (this.rec || !this.c || !this.sez?.size) return; const h = hlasJ(r, ro), id = klic(h, text); if (!this.sez.has(id)) return; if (this.hla && !this.hla.ended && !this.hla.paused) return; const a = this.hla = new Audio(nahravka(id)); a.typ=typ; this.retez(a, { mloci: 'voda', zahr: 'stroj' }[r]); a.play().catch(() => { }); },
  stab(r, text) { const t = performance.now(); if (this.rec || !this.c || t - (this.tS || 0) < 1800) return; this.tS = t; const h = HLAS_ST[r], id = klic(h, text); if (this.sez?.has(id)) { this.hlasStabu?.pause(); const a = this.hlasStabu = new Audio(nahravka(id)); this.retez(a, { mloci: 'voda', zahr: 'stroj', lide: 'radio' }[r]); a.play().catch(() => { }); } },
};
