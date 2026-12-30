// Klient LAN hry. V balíčku server spouští Electron, v prohlížeči ho podává node server/lan.js.
import { VERZE } from './verze.js';
export const Sit = {
  ws: null, na: {}, async dostupna() { if (window.aplikace?.lan) return true; try { return (await fetch('/lan/hry')).ok; } catch { return false; } },
  async hry() { try { if (window.aplikace?.lan) return await window.aplikace.lanHry(); return (await (await fetch('/lan/hry')).json()).hry; } catch { return []; } },
  async mistni() { if (window.aplikace?.lan) return '127.0.0.1:' + await window.aplikace.lanStart(); return location.host; },
  pripoj(adresa) { this.odpoj(); if (!/:\d+$/.test(adresa)) adresa += ':27960'; return new Promise((ok, zle) => { let w; try { w = new WebSocket('ws://' + adresa); } catch { return zle(new Error('Neplatná adresa')); } const t = setTimeout(() => { w.close(); zle(new Error('Počítač neodpovídá')); }, 6000); w.onopen = () => { clearTimeout(t); this.ws = w; ok(); }; w.onerror = () => { clearTimeout(t); zle(new Error('Nepodařilo se připojit')); }; w.onmessage = e => { const z = JSON.parse(e.data); this.na[z.t]?.(z); }; w.onclose = () => { if (this.ws == w) { this.ws = null; this.na.konec?.(); } }; }); },
  posli(o) { if (this.ws?.readyState == 1) this.ws.send(JSON.stringify(o)); },
  zaloz(jm, lobby) { this.posli({ t: 'zaloz', jm, lobby: { ...lobby, verze: VERZE } }); }, pridej(jm) { this.posli({ t: 'pridej', jm, verze: VERZE }); }, odpoj() { const w = this.ws; this.ws = null; w?.close(); },
};
