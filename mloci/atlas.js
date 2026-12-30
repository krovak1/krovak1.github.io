import {D,RASY} from './hrat/js/sim/data.js';
const grid=document.querySelector('#atlas');
for(const [id,d] of Object.entries(D)){
 const card=document.createElement('article');
 card.dataset.r=d.r;
 card.innerHTML=`<a href="hrat/?model=${id}#galerie"><img loading="lazy" src="hrat/assets/ikony/${id}.webp" alt=""><small>${RASY[d.r].n} · ${d.bud?'Budova':'Jednotka'}</small><h3>${d.n} ↗</h3></a><p>${d.p||''}</p><small>Životy ${d.hp} · Krakatit ${d.c[0]} · Metan ${d.c[1]}</small>`;
 grid.append(card);
}
const tabs=document.querySelectorAll('.filters button');
for(const b of tabs)b.onclick=()=>{
 for(const t of tabs)t.setAttribute('aria-pressed',String(t===b));
 for(const card of grid.children)card.hidden=!!b.value&&card.dataset.r!==b.value;
};
