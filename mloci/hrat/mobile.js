import { Hra as h } from './js/hlavni.js';
import { Menu } from './js/menu.js';
import { english } from './js/jazyk.js';

const canvas = document.querySelector('#platno');
const fingers = new Map();
const active = () => h.bezi && !h.film && !Menu.otevreno();
function key(code) {
  for (const type of ['keydown', 'keyup'])
    window.dispatchEvent(new KeyboardEvent(type, {code, cancelable:true}));
}
window.mobileBack = () => {
  const button = document.querySelector('#menu [data-a=zpet]');
  if (boxMode) { clearInput(); return true; }
  if (button) button.click();
  else if (h.bezi || h.film) key('Escape');
  else return false;
  return true;
};
window.mobilePause = () => {
  clearInput();
  if (active() && !h.pauza) h.pauzaMenu();
};

const bar = document.createElement('div');
bar.id = 'touch';
for (const [label, action] of [
  [english ? 'Army' : 'Armáda', () => key('F2')],
  [english ? 'Hero' : 'Hrdina', () => key('F3')],
  ['×', () => h.mod ? h.zrusMod() : h.zvol([])]
]) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = action;
  bar.append(button);
}
document.body.append(bar);

function span() {
  const [a,b] = fingers.values();
  return Math.max(12, Math.hypot(a.x-b.x, a.y-b.y));
}
function gesture(e) {
  if (e.pointerType === 'mouse') return;
  // One-shot drag selection uses the same hit tests as desktop.
  if(boxMode && active()){
    if(e.type==='pointerup'||e.type==='pointercancel')setBox(false);
    return;
  }
  e.stopImmediatePropagation();
  const id = e.pointerId, x = e.clientX, y = e.clientY;
  if (!active()) { fingers.clear(); return; }
  if (e.type === 'pointerdown') {
    canvas.setPointerCapture(id);
    fingers.set(id, {x,y,start:performance.now(),drag:false});
    if (fingers.size > 1) for (const f of fingers.values()) f.drag = true;
    return;
  }
  const f = fingers.get(id);
  if (!f) return;
  if (e.type === 'pointermove') {
    const k = h.S.K;
    if (fingers.size > 1) {
      const old = span();
      Object.assign(f,{x,y});
      k.d *= old / span();
    } else if (f.drag || Math.hypot(x-f.x,y-f.y)>10) {
      pan(f,x,y);
      Object.assign(f,{x,y,drag:true});
    }
    return;
  }
  fingers.delete(id);
  if (e.type !== 'pointerup' || f.drag) return;
  const target = h.pod(x,y), ground = h.S.zeme(x,y);
  if (h.mod && h.mod.typ !== 'menuStavby') h.potvrdMod(ground,e);
  else if (!h.vyber.size || (target?.vl === h.ja && performance.now()-f.start < 450))
    { if (target || !h.vyberLozisko(ground)) h.zvol(target ? [target] : []); }
  else h.naZem(ground,e,target);
}
for (const type of ['pointerdown','pointermove','pointerup','pointercancel'])
  canvas.addEventListener(type,gesture,true);

// Physical mouse and keyboard can be connected or removed during a mission.
let previous = 0, middle = null, boxMode = false;
const mode = mouse => document.documentElement.classList.toggle('desktopInput', mouse);
const mods = mask => ({shiftKey:!!(mask&1),altKey:!!(mask&2),ctrlKey:!!(mask&4096)});
function clearInput(){
  previous=0; middle=null; fingers.clear();
  h.kl.clear(); h.mys.v=false; h.tahK=0; h.zac=h.box=null;
  setBox(false);
}
window.mlClear=clearInput;
addEventListener('blur',clearInput);
addEventListener('pointerdown', e=>{
  if(e.pointerType==='mouse') {
    mode(true);setBox(false);
  } else {
    mode(false);h.mys.v=false;
    if(fingers.size && h.zac) h.zac=h.box=null;
  }
},true);
addEventListener('pointermove', e=>{if(e.pointerType==='mouse')mode(true)},true);
window.mlMouse=(u,v,buttons,wheel,mask)=>{
  mode(true);
  const x=u*innerWidth,y=v*innerHeight, target=document.elementFromPoint(x,y);
  const right=(buttons&2)&&!(previous&2);
  previous=buttons;
  if(wheel && target){
    const scroller=target.closest('.mini,.stranka,#menu');
    if(scroller && !target.matches('.studio canvas'))scroller.scrollBy(0,-wheel*82);
    else target.dispatchEvent(new WheelEvent('wheel',{bubbles:true,deltaY:-wheel*100,clientX:x,clientY:y,...mods(mask)}));
  }
  if(!active()){middle=null;return;}
  if(right){
    h.zac=h.box=null;
    if(target===canvas){
      if(h.mod)h.zrusMod();
      else h.naZem(h.S.zeme(x,y),mods(mask),h.pod(x,y));
    }else if(target?.id==='mapka'){
      const rect=target.getBoundingClientRect(),size=h.W.s.mapa.m;
      h.naZem({x:(x-rect.left)*size/rect.width,z:(y-rect.top)*size/rect.height},mods(mask));
    }
  }
  if(buttons&4){
    if(middle){
      if(mask&2) h.S.K.u-=(x-middle.x)*.005;
      else pan(middle,x,y);
    }
    if(middle||target===canvas)middle={x,y};
  }else middle=null;
  Object.assign(h.mys,{x,y,v:!middle&&target===canvas});
};
function pan(f,x,y){
  h.sledovat=null;
  const k=h.S.K,v=k.d/innerHeight*1.15,dx=(f.x-x)*v,dz=(f.y-y)*v*1.2;
  k.x+=dx*Math.cos(k.u)+dz*Math.sin(k.u);
  k.z+=dz*Math.cos(k.u)-dx*Math.sin(k.u);
}
window.mlKey=(code,down,mask)=>{
  if(code==='Escape'&&!h.bezi&&!h.film){
    if(down)window.mobileBack();
    return;
  }
  window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,cancelable:true,...mods(mask)}));
};
addEventListener('keydown',e=>{
  if(!e.isTrusted || !active() || e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  if(e.code && e.code!=='Unidentified')return;
  const code=/^[a-z]$/i.test(e.key)?'Key'+e.key.toUpperCase():/^\d$/.test(e.key)?'Digit'+e.key:e.key;
  if(!code||code==='Unidentified')return;
  e.stopImmediatePropagation();
  window.dispatchEvent(new KeyboardEvent('keydown',{code,repeat:e.repeat,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,altKey:e.altKey,cancelable:true}));
},true);
addEventListener('keyup',e=>{
  if((!e.code||e.code==='Unidentified')&&e.key)
    h.kl.delete(/^[a-z]$/i.test(e.key)?'Key'+e.key.toUpperCase():/^\d$/.test(e.key)?'Digit'+e.key:e.key);
},true);
const boxButton=document.createElement('button');
boxButton.textContent=english?'Select':'Výběr';
bar.prepend(boxButton);
function setBox(on){
  boxMode=on;
  boxButton.setAttribute('aria-pressed',String(on));
}
boxButton.onclick=()=>{
  if(h.mod)h.zrusMod();
  setBox(!boxMode);
  if(boxMode)h.hlaska(english?'Drag a box around your units':'Táhni rámeček kolem jednotek');
};
bar.addEventListener('click',e=>{if(e.target!==boxButton)setBox(false)},true);

// A one-button mouse or touchpad can issue orders even if the device
// firmware uses secondary click exclusively for system navigation.
canvas.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button===0&&e.altKey&&active()){
    e.stopImmediatePropagation();
    if(h.mod)h.zrusMod();
    else h.naZem(h.S.zeme(e.clientX,e.clientY),e,h.pod(e.clientX,e.clientY));
  }
},true);
const help=new MutationObserver(()=>{
  const table=document.querySelector('#menu .nast + div .tabulka');
  if(!table||table.dataset.mobile)return;
  table.dataset.mobile='1';
  const lines=english?[
    ['Pan / rotate','Middle drag / Alt + middle drag'],
    ['Order with a touchpad','Alt + left click'],
    ['Touch selection','Select, then drag a box'],
    ['Move / zoom','Swipe / pinch']
  ]:[
    ['Posun / otočení','Táhni kolečkem / s klávesou Alt'],
    ['Povel na touchpadu','Alt + levé tlačítko'],
    ['Výběr prstem','Výběr a tažení rámečku'],
    ['Posun / přiblížení','Tažení / dva prsty']
  ];
  if(table.rows[table.rows.length-1]?.cells[1]?.textContent==='Enter')table.deleteRow(-1);
  for(const [a,b] of lines){
    const row=table.insertRow();
    row.insertCell().textContent=a;
    row.insertCell().textContent=b;
  }
});
help.observe(document.querySelector('#menu'),{childList:true});
