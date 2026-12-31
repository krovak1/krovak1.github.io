import * as T from 'three';
import {Dil,LATKY} from './stavebnice.js';
import {head} from './pesak.js';
import {D} from '../sim/data.js';

// One reusable, low resolution camera for the currently selected unit.
export class Portret {
 constructor(){
  const gl=this.gl=new T.WebGLRenderer({alpha:true,antialias:true});
  gl.setSize(196,216,false);
  const scene=this.scene=new T.Scene();
  this.cam=new T.OrthographicCamera(-.224,.224,.247,-.247,.01,4);
  this.cam.position.z=2;
  scene.add(new T.HemisphereLight(0xfff6e8,0x8097cb,1.6));
  for(const [x,y,z,c] of [[-2,3,4,0xffe6c2],[2,1,-2,0x65ceff]]){
   const l=new T.DirectionalLight(c,2);l.position.set(x,y,z);scene.add(l);
  }
  this.mat=new T.MeshStandardMaterial({vertexColors:true});
  this.time=-1;
 }
 add(d,parent=this.scene){
  const g=new T.BufferGeometry();
  for(const [k,v] of [['position',d.P],['normal',d.N],['color',d.C]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));
  const mesh=new T.Mesh(g,this.mat);
  parent.add(mesh);return mesh;
 }
 clear(){
  this.root?.traverse(o=>o.geometry?.dispose());
  this.root?.removeFromParent();
 }
 select(id,color){
  this.clear();
  this.id=id;this.color=color;
  const {r,role}=D[id],hero=role==='hrdina';
  const root=this.root=new T.Group();this.scene.add(root);
  const L={...LATKY[r],x:[...new T.Color(color).toArray(),.3,.5,0,0,.4]};
  const t=new Dil(L),h=new Dil(L),j=new Dil(L);
  const badge=Object.keys(D).filter(k=>D[k].r===r&&!D[k].bud).indexOf(id);
  const orb=(d,m,x,y,z,w,a,b)=>d.kou(1,[x,y,z],m,{s:[w,a,b],n:12});
  orb(t,'x',0,-.268,-.035,.312,.13,.16);
  if(r==='lide'){
   const pilot=!['hana','strelec','medik','raketnik','zenista'].includes(id);
   head(h,hero,id==='medik',id==='zenista',id==='raketnik'||pilot);
   for(let i=1;i<h.P.length;i+=3)h.P[i]-=1.727;
   if(pilot)h.kv(.18,.022,.021,[0,.068,.208],'x');
   if(hero)orb(t,'bord',0,-.211,.018,.137,.038,.128);
   else t.kv(.11,.018,.016,[0,-.2,.094],id==='medik'?'c':'x');
   orb(j,'rty',0,-.085,.18,.025,.004,.004);
  }else if(r==='mloci'){
   orb(t,'k',0,-.15,0,.14,.134,.112);
   orb(h,'k',0,0,0,.187,.116,.174);
   orb(h,'k',0,-.019,.087,.164,.063,.149);
   orb(j,'b',0,-.073,.092,.153,.045,.134);
   for(const s of [-1,1]){
    orb(h,'z',s*.119,.07,.07,.053,.054,.047);
    orb(h,'g',s*.116,.073,.11,.015,.037,.014);
    orb(h,'t',s*.036,.008,.221,.008,.006,.008);
    for(let i=0;i<3;i++)h.had([[s*.134,.032-i*.042,0],[s*.202,.076-i*.045,-.045],[s*.218,.114-i*.052,-.08]],[.018,.012,.002],hero?'z':'o',{n:6,k:4});
   }
  }else{
   t.val(.064,.056,.16,[0,-.156,0],'s');
   orb(h,'p',0,.014,0,.119,.172,.12);
   orb(h,'g',0,.015,.055,.111,.117,.091);
   orb(j,'e',0,.018,.148,.086,.013,.012);
   for(const s of [-1,1]){
    h.had([[s*.054,-.114,.011],[s*.133,.013,.02],[s*.153,.136,-.014],[s*.129,.207,-.064]],[.019,.036,.018,.002],'z',{n:8});
    orb(h,'x',s*.138,.034,.054,.014,.038,.018);
   }
  }
  for(let i=0;i<1+badge%3;i++)t.kv(.052,.009,.01,[.139,-.19-.015*i,.079],'x');
  this.add(t,root);
  this.face=this.add(h,root);this.jaw=this.add(j,this.face);
  this.time=-1;
 }
 draw(slot,id,color,talking,command){
  if(this.id!==id||this.color!==color)this.select(id,color);
  if(this.gl.domElement.parentNode!==slot)slot.replaceChildren(this.gl.domElement);
  const t=performance.now()/1000;
  if(t-this.time<.06)return;
  this.time=t;
  const nod=Math.max(0,1-(t-command)*2);
  this.face.rotation.set(.04*Math.sin(t*2.7)+.21*Math.sin(nod*Math.PI),-.19+.24*Math.sin(t*1.3)+.048*Math.sin(t*4.4),.036*Math.cos(t*1.9));
  this.root.position.y=.006*Math.sin(t*2.8);
  this.jaw.position.y=talking?-.014*Math.abs(Math.sin(t*16)):0;
  this.gl.render(this.scene,this.cam);
 }
 dispose(){this.clear();this.mat.dispose();this.gl.dispose();this.gl.forceContextLoss();}
}
