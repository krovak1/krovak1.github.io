import { EN } from './en.js';
import { cti, pis } from './uloz.js';

// Only presentation changes. Events, saved games, network commands and voice IDs
// always use the original strings, so a save can be opened in either language.
export const english = typeof document !== 'undefined' && cti('jazyk', {}).code === 'en';
export function prepni() {
  const code = english ? 'cs' : 'en';
  pis('jazyk', { code });
  if (cti('jazyk', {}).code === code) location.reload();
}

const exact = s => Object.hasOwn(EN, s) ? EN[s] : s;
export function translate(s) {
  if (!s || !/[a-zA-ZÀ-ž]/.test(s)) return s;
  if (Object.hasOwn(EN,s)) return EN[s];
  if (s.startsWith('Verze ') && s.includes('ZDROJE.md'))
    return 'Version ' + s.split(' ')[1] + ' Inspired by Karel Čapek. See ZDROJE.md for music, textures and sound credits.';
  const terrain = '. Krajina se pokaždé vygeneruje nová.';
  if (s.endsWith(terrain)) return exact(s.slice(0,-terrain.length)) + '. New terrain is generated for every battle.';
  if (s.endsWith(' Titán unese jen jeden modul.')) return exact(s.split(' Titán unese')[0]) + ' A titan can carry only one module.';
  if (s.includes('   /   ')) return s.split('   /   ').map(exact).join('   /   ');
  if (/^I{1,3}\. /.test(s)) return s.replace(/^(I{1,3}\. )(.+)$/,(_,n,t)=>n+exact(t));
  if (/^Zbývá .+ metanu$/.test(s)) return 'Methane remaining: ' + exact(s.slice(6,-7));
  if (s.startsWith(': ')) return ': ' + exact(s.slice(2));
  if (s.includes(': ')) {
    const i = s.indexOf(': ');
    const prefix = s.slice(0,i);
    return (EN[prefix + ':'] || (exact(prefix) + ':')) + ' ' + translate(s.slice(i+2));
  }
  if (s.includes('. ')) {
    const i = s.indexOf('. ');
    if (Object.hasOwn(EN,s.slice(0,i))) return exact(s.slice(0,i)) + '. ' + exact(s.slice(i+2));
  }
  return s.replace(/^Kampaň \((\d+) z (\d+)\)$/, 'Campaign ($1 of $2)')
    .replace(/^Vyžaduje (\d+)\. stupeň( základny)?$/, 'Requires tier $1')
    .replace(/^Odemkne se na úrovni /, 'Unlocks at level ')
    .replace(/^(Tým|Pozice|Rychlost|Zbývá|úroveň|Staví se,|Chybí místa, postav) (.+)$/, (_,a,b)=>exact(a)+' '+exact(b))
    .replace(/^(\d+) bez práce$/, '$1 idle')
    .replace(/^(\d+\. )(.+)$/, (_,n,t)=>n+exact(t))
    .replace(/^(.+?)(, \d+:\d+|: \d+:\d+| \d+\/\d+| [IVX]+| \(\d+\))$/, (_,t,n)=>exact(t)+n)
    .replace(/ padl v boji\.$/, ' fell in battle.')
    .replace(/ byl poražen$/, ' was defeated')
    .replace(/ zastavil hru$/, ' paused the game')
    .replace(/ odešel, hraje za něj počítač$/, ' left. The computer took over.')
    .replace(/^Je venku verze (.+), stáhnout$/, 'Download version $1')
    .replace(/^Stahuje se /,'Downloading ');
}
export const tr = s => english ? translate(s) : s;

// UI panels are rebuilt from templates. Translate newly inserted text nodes only,
// never HTML, player input, network chat or simulation data.
if (english) {
  document.documentElement.lang = 'en';
  document.title = 'Mloci · War a Century Later';
  const attributes = ['aria-label','title','placeholder'];
  function localize(node) {
    if (node.nodeType === 3) {
      const t = node.data.trim(), v = translate(t);
      if (t !== v) node.data = node.data.replace(t, () => v);
      return;
    }
    if (node.nodeType !== 1 || node.matches('script,style,#lpok,#pokec,[translate=no]')) return;
    for (const key of attributes) if (node.hasAttribute(key)) {
      const original = node.getAttribute(key), v = translate(original);
      if (v !== original) node.setAttribute(key,v);
    }
    for (const child of node.childNodes) localize(child);
  }
  new MutationObserver(records => {
    for (const r of records) {
      if (r.target.closest?.('#lpok,#pokec,[translate=no]')) continue;
      if (r.type === 'attributes') localize(r.target);
      else for (const node of r.addedNodes) localize(node);
    }
  }).observe(document.body,{subtree:true,childList:true,attributeFilter:attributes});
}
