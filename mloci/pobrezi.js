const $=s=>document.querySelector(s), toggle=$('#toggle');
function menu(open){toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
$('#links').onclick=()=>menu(false);
const viewer=$('#viewer'), shots=[...document.querySelectorAll('.shots a')];
let index=0;
function show(i){
 index=(i+shots.length)%shots.length;
 const a=shots[index],img=viewer.querySelector('img');
 img.src=a.href;img.alt=a.firstElementChild.alt;
 viewer.querySelector('span').textContent=a.textContent;
 if(!viewer.open)viewer.showModal();
}
shots.forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(i)});
if(viewer){
 $('.close').onclick=()=>viewer.close();
 $('#viewer div button').onclick=()=>show(index-1);
 $('#viewer button:last-child').onclick=()=>show(index+1);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(viewer?.open&&e.key==='ArrowLeft')show(index-1);
 if(viewer?.open&&e.key==='ArrowRight')show(index+1);
});
const scenes=[...document.querySelectorAll('.strip button')];
scenes.forEach(b=>b.onclick=()=>{
 scenes.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
 $('#scene').src=b.firstElementChild.src;
 $('#scene').alt=b.textContent;
});

const samples=document.querySelectorAll('.narration audio, .news audio');
for(const audio of samples) audio.onplay=()=>{
 for(const other of samples) if(other!==audio) other.pause();
};
