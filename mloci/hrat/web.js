import './mobile.js';
import { Menu } from './js/menu.js';
import { Hra, N } from './js/hlavni.js';
import { english } from './js/jazyk.js';
import { network } from './network.js';
const tools=document.createElement('div');
tools.id='tools';
tools.innerHTML=`<a href="../">← ${english?'Website':'Web hry'}</a>`;
if(document.fullscreenEnabled){
 const b=document.createElement('button');
 b.textContent=english?'Fullscreen':'Celá obrazovka';
 b.onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()};
 document.addEventListener('fullscreenchange',()=>b.textContent=document.fullscreenElement?(english?'Window':'Do okna'):(english?'Fullscreen':'Celá obrazovka'));
 tools.append(b);
}
const tip=document.createElement('div');tip.id='rotate';
tip.textContent=english?'Rotate your device to landscape':'Pro pohodlné ovládání otoč telefon na šířku';
document.body.append(tools,tip);
if(!matchMedia('(pointer:coarse)').matches) document.documentElement.classList.add('desktopInput');
else { try { if(!localStorage.getItem('mloci-nastaveni')) N.kval='stredni'; } catch {} }
network();
if(location.hash==='#lan')Menu.sit();
if(location.hash==='#galerie')document.querySelector('[data-a=modely]')?.click();
if(location.hash==='#kampan')Menu.kampan();
if(location.hash==='#galerie'){
 const id=new URLSearchParams(location.search).get('model');
 const {D}=await import('./js/sim/data.js');
 if(Object.hasOwn(D,id)){
  document.querySelector('.rody [data-r="'+D[id].r+'"]')?.click();
  document.querySelector('.mini [data-id="'+id+'"]')?.click();
 }
}
