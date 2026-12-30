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

// Switch all five links together once GitHub has published the complete release.
async function vydani() {
 const response = await fetch('https://api.github.com/repos/krovak1/mloci/releases/tags/v1.4.2');
 if (!response.ok) return;
 const r = await response.json();
 if (r.draft || r.prerelease || r.tag_name !== 'v1.4.2') return;
 const links = [...document.querySelectorAll('#stahnout a[href*="/download/v1.4.0/"]')];
 const urls = links.map(a=>a.href.replaceAll('1.4.0','1.4.2'));
 if (urls.length !== 5 || !urls.every(url=>r.assets.some(a=>a.state==='uploaded' && a.browser_download_url===url))) return;
 links.forEach((a,i)=>a.href=urls[i]);
 document.querySelector('#stahnout .eyebrow').textContent='Ke stažení · 1.4.2';
}
vydani().catch(()=>{});
