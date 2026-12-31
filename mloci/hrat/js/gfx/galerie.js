import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { D,RASY } from '../sim/data.js';
import { tr,english } from '../jazyk.js';
import { Vojsko } from './vojsko.js';

// Reuse combat geometry and material code. Only one model is resident.
// Render on demand so the gallery can sit idle on battery.
export function galerie(el,back){
  el.innerHTML=`<section class="atelier"><aside>
    <div class="rody"></div><div class="mini"></div></aside>
    <div class="studio"><canvas></canvas><header><div><small></small><h2></h2></div>
    <button class="tl" data-a="zpet">${english?'Back':'Zpět'}</button></header>
    <footer><span>${english?'Drag to rotate':'Tažením otočíš model'}</span>
    <button class="tl">−</button><button class="tl">+</button></footer></div></section>`;
  const $=q=>el.querySelector(q), canvas=$('canvas'), s=new T.Scene(), camera=new T.PerspectiveCamera(29,1,.05,480);
  const ren=new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  ren.setPixelRatio(Math.min(1.65,devicePixelRatio));
  ren.toneMapping=T.ACESFilmicToneMapping;
  ren.toneMappingExposure=1.1;
  const light=(color,p,x,y,z)=>{
    const l=new T.DirectionalLight(color,p);
    l.position.set(x,y,z);s.add(l);
  };
  light('#ffe6c1',3.3,-4,6,4);
  light('#8fdfff',3,2,3,-4);
  light('#b6c8ff',1.25,4,0,2);
  s.add(new T.HemisphereLight('#cfebff','#d7a278',.64));
  let az=.62,alt=.36,zoom=1,dist=1,frame=0,closed=false,env;
  const center=new T.Vector3(),cache=new Map(),loader=new T.TextureLoader();
  function draw(){
    if(closed||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      if(ren.domElement.width!==Math.floor(w*ren.getPixelRatio())||ren.domElement.height!==Math.floor(h*ren.getPixelRatio()))
        ren.setSize(w,h,false);
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
      const d=dist/zoom/Math.min(1,camera.aspect);
      camera.position.set(Math.sin(az)*Math.cos(alt),Math.sin(alt),Math.cos(az)*Math.cos(alt)).multiplyScalar(d).add(center);
      camera.lookAt(center);ren.render(s,camera);
    });
  }
  new HDRLoader().load('assets/sky/den.hdr',hdr=>{
    if(!closed){
      const gen=new T.PMREMGenerator(ren);
      env=gen.fromEquirectangular(hdr);s.environment=env.texture;s.environmentIntensity=.69;
      gen.dispose();draw();
    }
    hdr.dispose();
  });
  const V=new Vojsko(s,n=>{
    if(!cache.has(n)){
      const tex=loader.load('assets/tex/'+n+'.webp',draw);
      tex.wrapS=tex.wrapT=T.RepeatWrapping;
      tex.anisotropy=4;cache.set(n,tex);
    }
    return cache.get(n);
  },{stin:false});
  function clear(){
    for(const m of V.mod.values())for(const p of m.dily){
      p.mesh.dispose();p.geo.dispose();p.geo2.dispose();
    }
    V.g.clear();V.mod.clear();V.st.clear();
  }
  function select(id){
    clear();
    const d=D[id],color={lide:'#378cec',mloci:'#27b69d',zahr:'#b04ad8'}[d.r];
    $('.atelier').style.setProperty('--tone',color);
    $('.studio h2').textContent=tr(d.n);
    $('.studio small').textContent=tr(RASY[d.r].n)+'   /   '+(d.bud?(english?'Building':'Budova'):(english?'Unit':'Jednotka'));
    for(const btn of el.querySelectorAll('.mini button'))btn.setAttribute('aria-pressed',btn.dataset.id===id);
    const team=new T.Color(color);
    for(let i=0;i<10;i++){
      V.zacni(2+i*.05,.05);
      V.kresli({id:1,typ:id,x:0,y:0,z:0,h:0,v:0,t:team});V.konec();
    }
    const bounds=new T.Box3(),matrix=new T.Matrix4();
    for(const p of V.mod.get(id).dily){
      p.geo.computeBoundingBox();
      for(let j=0;j<p.n;j++){
        p.mesh.getMatrixAt(j,matrix);
        bounds.union(p.geo.boundingBox.clone().applyMatrix4(matrix));
      }
    }
    bounds.getCenter(center);
    const size=bounds.getSize(new T.Vector3());
    dist=Math.max(size.y,Math.hypot(size.x,size.z)*.82)*2.65;
    az=.64;alt=d.bud?.51:.31;zoom=['hana','medik','raketnik','strelec','zenista'].includes(id) ? .82 : 1;draw();
  }
  function race(r){
    $('.mini').replaceChildren();
    for(const b of el.querySelectorAll('.rody button'))b.setAttribute('aria-pressed',b.dataset.r===r);
    const ids=Object.keys(D).filter(k=>D[k].r===r);
    for(const id of ids){
      const b=document.createElement('button');
      b.dataset.id=id;b.title=tr(D[id].n);
      b.innerHTML=`<img draggable="false" alt="${b.title}" src="assets/ikony/${id}.webp">`;
      b.onclick=()=>select(id);$('.mini').append(b);
    }
    $('.mini').scrollTop=0;select(ids[0]);
  }
  for(const [key,r] of Object.entries(RASY)){
    const b=document.createElement('button');
    b.dataset.r=key;b.textContent=tr(r.n);b.onclick=()=>race(key);$('.rody').append(b);
  }
  const pointers=new Map();
  const scale=f=>{zoom=T.MathUtils.clamp(zoom*f,.6,3);draw()};
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
  canvas.onpointermove=e=>{
    const last=pointers.get(e.pointerId);
    if(!last)return;
    pointers.set(e.pointerId,e);
    if(pointers.size===2){
      const other=[...pointers.values()].find(x=>x!==e);
      const span=p=>Math.max(8,Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY));
      scale(span(e)/span(last));return;
    }
    az-=(e.clientX-last.clientX)*.012;
    alt=T.MathUtils.clamp(alt+(e.clientY-last.clientY)*.009,-1.34,1.49);
    draw();
  };
  canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
  canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.0015))};
  el.querySelectorAll('.studio footer button').forEach((b,i)=>b.onclick=()=>scale(i?1.22:1/1.22));
  const observer=new ResizeObserver(draw);observer.observe(canvas);
  function close(){
    closed=true;observer.disconnect();cancelAnimationFrame(frame);clear();
    removeEventListener('keydown',escape);
    for(const tex of cache.values())tex.dispose();
    for(const m of Object.values(V.mat))m.dispose();
    env?.dispose();ren.dispose();ren.forceContextLoss();back();
  }
  function escape(e){if(e.code==='Escape')close()}
  addEventListener('keydown',escape);
  $('[data-a=zpet]').onclick=close;
  race('lide');
}
