import { english } from './jazyk.js';
import { prolog, epilog } from './kronika.js';
import { MISE, KDO } from './kampan.js';
import { MISTA } from './mista.js';
import { Zvuk, odmlka } from './zvuk.js';

// Němé mezititulky. Trojí klepnutí přechází z lodního deníku do mločí školy a nakonec do paměti stroje.
export const DENIK = {
  m1: ['Staniční deník', '03.17. Někdo třikrát zaklepal. Došel jsem ke dveřím. Teprve tam mi došlo, že to šlo z podlahy.'],
  m2: ['Úschovna zavazadel', 'V posledním kufru z ostrova tikaly opravené hodinky. Na víčku přibyly tři důlky.'],
  m3: ['Idin zápisník', 'Položila jsem hodinky na první vzorek. Ručičky se zastavily. Zevnitř kamene se ozvalo zaklepání.'],
  m4: ['Záznam ze sondy', 'Dva údery rychle za sebou. Třetí až po chvíli. Technik tu mezeru vystřihl. Prý tam nic nebylo.'],
  m5: ['Hanin dopis domů', 'Mami, v krabici po pradědovi býval lístek z biografu. Podívej se, prosím, co je na rubu.'],
  m6: ['Odpověď z Prahy', 'Je tam dědovým písmem „Dvakrát krátce, pak jednou. Počkat.“ A pod tím dětskou rukou „Jak dlouho?“'],
  m7: ['Andriasův slabikář', 'První slovo, které mě naučili v akváriu, bylo „ještě“. Klepal jsem na sklo. Oni mi házeli ryby.'],
  m8: ['Andriasův slabikář', 'U kanálu se mě Mů ptala, jak se řekne „dost“. Znal jsem to v sedmi jazycích. Rukama jsem to neuměl.'],
  m9: ['Zápis z jednání', 'Oba králové zaklepali na stůl na znamení, že chtějí mluvit. Stenograf zapsal jednomyslný souhlas.'],
  m10: ['Andriasův slabikář', 'Ve sklepě prý mají i školní sešit z Hamburku. Vzpomínám si přesně, kde jsem udělal první chybu.'],
  m11: ['Opravený úkol', 'Učitel mi škrtl mezeru mezi údery. „Zbytečné ticho.“ Pak dal můj zápis přečíst stroji.'],
  m12: ['Andriasův slabikář', 'Až se ozve ta žena, nechám ji domluvit. I kdybych měl zadržet dech. To mi ostatně docela jde.'],
  m13: ['Paměť Štěpnice', 'V záznamu číslo osm je vada. Po dvou úderech mám volno. Poprvé za jedenáct světů.'],
  m14: ['Paměť Štěpnice', 'Z poslední kádě někdo zaklepal. Zastavila jsem. Mládě chtělo vědět, jestli už jsme tam. Za minutu zase.'],
  m15: ['Paměť Štěpnice', 'Přehrála jsem si tu minutu znovu. Pak ještě stokrát. Pokaždé jsem se těšila, až se zeptá znovu.'],
  m16: ['Idin zápisník', 'Klíč má tři kontakty. Štěpnice mi nedovolí spojit je napevno. Prý bych tím někomu skočila do řeči.'],
  m17: ['Hanin dopis domů', 'Mami, už vím, kdo se ptal, jak dlouho má čekat. Poznala jsem svoje obrácené otazníky.'],
  m18: ['Staniční deník', '03.17. Dnes jsem zaklepal já. Sedím na podlaze, vařím kávu a čekám. Mám čas.']
};

export function strih(h, repliky, uvod, poEpilogu = null) {
  const W = h.W, m = MISE.find(q => q.id === W.s.mise.id), K = h.S.K;
  const puvodni = { ...K }, klid = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('section');
  el.id = 'film';
  el.innerHTML = `<header><small></small><strong></strong></header>
    <footer><div aria-live="polite"><b></b><p></p></div>
    <nav><span></span><button class="tl">Dál · mezerník</button><button class="tl">Přeskočit · Esc</button></nav></footer>`;
  document.body.append(el);
  document.body.classList.add('promitani');
  el.querySelector('small').textContent = [m.cas, MISTA[m.misto].n].join('   /   ');
  el.querySelector('strong').textContent = m.n;
  const [dal, pryc] = el.querySelectorAll('button');
  const radky = uvod ? [[null, DENIK[m.id][1]], ...repliky] : repliky;
  const vlastni = W.mise.L(0), hrdina = W.mise.hrd() || vlastni[0] || K;
  const zakladna = W.mise.L(0, 'hq')[0] || vlastni.at(-1) || hrdina;
  const kniha = poEpilogu ? epilog : uvod && m.id === 'm1' ? prolog : [];
  const vse = h.S.vse, M = W.mise;
  const body = kniha.length ? {
    ostrov: { x: W.s.mapa.m / 2, z: W.s.mapa.m / 2 },
    stanice: M.b(0), mlok: M.L(1)[0], pobrezi: M.e(1),
    hana: hrdina, oddil: vlastni[1], spojenci: M.L(2)[0]
  } : {};
  const hlavicka = el.querySelector('small'), titul = el.querySelector('strong');
  const cas = hlavicka.textContent, nazev = titul.textContent;
  let i = -1 - kniha.length, timer, zacatek, zaber, ozveny = [];
  function ztis() {
    clearTimeout(timer);
    ozveny.forEach(clearTimeout);
    ozveny = [];
  }
  function konec(rusim = false) {
    if (h.film !== film) return;
    h.film = null;
    ztis();
    h.S.vse = vse;
    Zvuk.ticho();
    Object.assign(K, puvodni);
    el.remove();
    document.body.classList.remove('promitani');
    h.posl = performance.now();
    if (!rusim && poEpilogu) return poEpilogu();
    if (!rusim && film.fronta.length) h.hud.rec(film.fronta);
  }
  function dalsi() {
    if (h.film !== film) return;
    ztis();
    Zvuk.ticho();
    i++;
    if (i < 0) {
      const n = kniha.length + i;
      zaber = kniha[n];
      const [sec, , , efekt, cs, en, veta, line] = zaber;
      h.S.vse = 1;
      zacatek = performance.now();
      hlavicka.textContent = poEpilogu ? (english ? 'Epilogue' : 'Epilog') : (english ? 'Prologue' : 'Prolog');
      titul.textContent = english ? en : cs;
      el.querySelector('b').textContent = '';
      el.querySelector('p').textContent = english ? line : veta;
      el.querySelector('span').textContent = (n + 1) + ' / ' + kniha.length;
      if (!klid) el.animate([{backgroundColor:'#02090d'}, {backgroundColor:'transparent'}], 850);
      Zvuk.hraj(efekt, null, null, .42);
      if ((poEpilogu && n === 2) || (!poEpilogu && n === 5)) {
        ozveny = [1800,2150,3800].map(t => setTimeout(() => Zvuk.hraj('kov',null,null,.52),t));
      }
      const clip = n + (poEpilogu ? prolog.length : 0), index = i;
      const next = () => { if (h.film === film && index === i) dalsi(); };
      // Keep the full shot on mute, allow slow downloads a bounded grace period.
      timer = setTimeout(next, (sec + 5) * 1000);
      Zvuk.vypravej(clip).then(() => {
        if (h.film !== film || index !== i) return;
        clearTimeout(timer);
        timer = setTimeout(next, Math.max(420, sec * 1000 - (performance.now() - zacatek)));
      });
      return;
    }
    if (poEpilogu || i === radky.length) return konec();
    if (zaber) {
      zaber = null;
      h.S.vse = vse;
      hlavicka.textContent = cas;
      titul.textContent = nazev;
    }
    const [kdo, veta] = radky[i], osoba = KDO[kdo], index = i;
    el.querySelector('b').textContent = osoba?.n || DENIK[m.id][0];
    el.querySelector('p').textContent = veta;
    el.querySelector('span').textContent = (i + 1) + ' / ' + radky.length;
    zacatek = performance.now();
    if (!osoba) {
      timer = setTimeout(dalsi, 1250 + veta.length * 52);
      return;
    }
    Zvuk.rekni(osoba.h, veta, osoba.fx).then(() => {
      if (h.film === film && index === i) timer = setTimeout(dalsi, odmlka(veta));
    });
  }
  const film = h.film = {
    dalsi, konec, fronta: [],
    snimek(dt) {
      if (zaber) {
        const [sec, cil, dist] = zaber;
        const p = body[cil] || zakladna;
        const f = klid ? .5 : Math.min(1, (performance.now() - zacatek) / (1000 * sec));
        const t = f * f * (3 - 2 * f);
        const u = Math.atan2(p.x - body.ostrov.x, p.z - body.ostrov.z) + i * .72 + (t - .5) * .85;
        const d = dist * (i % 2 ? .82 + t * .32 : 1.16 - t * .32);
        Object.assign(K, { x:p.x, cx:p.x, z:p.z, cz:p.z, u, cu:u, d, cd:d, cy:Math.max(0,h.S.kr.sim(p.x,p.z)) });
        h.S.kresliVse(dt, 1, {});
        return;
      }
      const t = klid ? .5 : 1 - Math.exp(-(performance.now() - zacatek) / 8500);
      const detail = (i + Number(!uvod)) % 2, bod = detail ? hrdina : zakladna;
      const d = detail ? 19 - 6 * t : 43 - 14 * t;
      const u = Math.atan2(bod.x - W.s.mapa.m / 2, bod.z - W.s.mapa.m / 2) + (detail ? -.65 + t : .55 - t);
      Object.assign(K, { x: bod.x, cx: bod.x, z: bod.z, cz: bod.z, u, cu: u, d, cd: d, cy: Math.max(0, h.S.kr.sim(bod.x, bod.z)) });
      h.S.kresliVse(dt, 1, {});
    }
  };
  dal.onclick = dalsi;
  pryc.onclick = () => konec();
  h.kl.clear();
  h.zac = h.box = h.tahK = null;
  dalsi();
}
