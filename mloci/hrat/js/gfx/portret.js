import * as T from 'three';
import { D } from '../sim/data.js';

// Local landmarks in each 362px tile: pupils, eye line, mouth centre and half-width.
export const atlas = {
 lide: {
  zenista:[140,231,130,187,222,34], strelec:[139,230,136,186,234,37],
  raketnik:[139,232,137,186,235,38], medik:[139,229,144,186,239,37],
  krahujec:[144,238,135,192,240,38], zizka:[145,235,129,190,228,31],
  vlk:[145,235,139,191,240,38], vitkov:[150,238,130,190,228,31],
  kane:[143,233,131,189,233,37], orel:[137,226,125,184,229,36],
  golem:[141,231,108,186,202,36], hana:[132,225,138,182,239,34]
 },
 mloci: {
  kopac:[106,265,149,182,216,74], bojovnik:[105,262,118,184,173,85],
  harpunar:[108,261,141,184,284,42], jikernacka:[99,271,147,185,204,82],
  uhor:[152,281,142,221,287,40], krab:[71,294,34,182,190,46],
  bahnik:[85,289,140,183,213,94], trubac:[113,248,112,180,154,89],
  rejnok:[69,297,168,181,203,74], meduza:[100,255,96,180,175,70],
  leviatan:[98,281,104,181,191,80], andrias:[112,272,114,188,153,87]
 },
 zahr: {
  pecka:[185,185,165],trn:[123,243,154],zabka:[57,312,124],rosa:[181,181,141],
  vosa:[116,250,146],kosa:[151,217,146],sprcha:[152,218,199],konev:[181,181,150],
  vcela:[110,253,162],cmelak:[124,243,150],sekac:[150,219,135],stepnice:[139,232,149]
 }
};
function tile(id) {
 const race=D[id].r, sheet=atlas[race], i=Object.keys(sheet).indexOf(id);
 return {race,i,x:i%4,y:Math.floor(i/4),url:'assets/portrety/'+race+'.webp'};
}
export function still(id){
 const {url,x,y}=tile(id);
 return '<div class="por spoj" style="background-image:url('+url+');background-size:400% 300%;background-position:'+x*100/3+'% '+y*50+'%"></div>';
}

// Relief surface in camera space. Rotate around the neck, leaving the background fixed.
const vertexShader=`
uniform vec4 motion;
uniform vec3 eyes, mouth;
uniform float kind, voice, flex;
varying vec2 pixel;
void main(){
 pixel=vec2(uv.x,1.-uv.y)*362.;
 vec2 p=position.xy;
 vec2 q=vec2((pixel.x-mouth.x)/130.,(pixel.y-eyes.z)/155.);
 float head=1.-smoothstep(.77,1.34,length(q));
 float depth=head*(.18+.28*sqrt(max(0.,1.-dot(q,q))));
 vec2 nose=vec2(q.x*4.,(q.y-.31)*4.5);
 depth+=.105*exp(-dot(nose,nose));
 vec3 v=vec3(p,depth);
 float yaw=motion.x*head, pitch=motion.y*head;
 v.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*v.xz;
 v.yz=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*v.yz;
 float roll=motion.z*head;
 v.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*v.xy;
 float edge=1.-smoothstep(.80,1.,max(abs(p.x),abs(p.y)));
 v.y+=motion.w*edge;
 float jaw=smoothstep(mouth.y-2.,mouth.y+10.,pixel.y)*(1.-smoothstep(mouth.y+20.,mouth.y+95.,pixel.y));
 float centre=1.-smoothstep(.38,1.65,abs(pixel.x-mouth.x)/mouth.z);
 v.y-=voice*jaw*centre*(kind==0.?.044:.077);
 float side=smoothstep(.35,.76,abs(p.x))*edge;
 if(kind==1.){
   v.y+=side*flex*.055;
   v.x+=side*sign(p.x)*flex*.023;
 }else if(kind==2.){
   v.x+=side*sign(p.x)*(.014*flex+.035*voice);
   v.y+=side*motion.y*.28;
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`;
const fragmentShader=`
uniform sampler2D photo;
uniform vec2 tileOffset;
uniform vec3 eyes,mouth;
uniform float blink,kind,voice,flex;
varying vec2 pixel;
vec3 sampleAt(vec2 p){
 vec2 uv=(tileOffset+clamp(p,vec2(5.),vec2(357.))/362.)/vec2(4.,3.);
 return texture2D(photo,vec2(uv.x,1.-uv.y)).rgb;
}
void main(){
 vec2 p=pixel;
 float dx=min(abs(p.x-eyes.x),abs(p.x-eyes.y));
 vec2 eye=vec2(dx,p.y-eyes.z);
 float lens=length(eye/(kind==0.?vec2(22.,9.):vec2(19.,21.)));
 vec3 c=sampleAt(p);
 if(blink>0. && lens<1.12){
   float mask=1.-smoothstep(.82,1.12,lens);
   float lid=eyes.z+(kind==0.?9.:20.)*(blink*2.-1.+.18*pow(dx/22.,2.));
   vec3 skin=sampleAt(vec2(p.x,eyes.z-(kind==0.?11.:24.)+eye.y*.16));
   skin*=.84+.16*smoothstep(0.,5.,abs(p.y-lid));
   c=mix(c,skin,mask*(1.-smoothstep(lid-1.,lid+1.,p.y)));
 }
 if(kind==0. && voice>.03){
   float x=(p.x-mouth.x)/mouth.z;
   float gap=max(0.,1.-x*x)*voice*6.;
   float y=p.y-mouth.y;
   if(gap>.1 && y>=-1. && y<gap+1.)
     c=mix(c,vec3(.039,.012,.014),smoothstep(-1.,1.,y)*(1.-smoothstep(gap-1.,gap+1.,y)));
 }
 if(kind==2.){
   float light=(.15+.12*flex+voice*1.1)*exp(-lens*lens*.22);
   c+=light*(c+vec3(.12,.05,.22));
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;
const uniform=value=>({value});
export class Portret {
 constructor(){
  this.gl=new T.WebGLRenderer({antialias:false});
  this.gl.setSize(236,236,false);
  this.scene=new T.Scene();
  this.cam=new T.OrthographicCamera(-.96,.96,.96,-.96,.01,6);
  this.cam.position.z=3;
  this.maps=new Map();
  this.u={photo:uniform(null),tileOffset:uniform(new T.Vector2()),eyes:uniform(new T.Vector3()),
   mouth:uniform(new T.Vector3()),motion:uniform(new T.Vector4()),blink:uniform(0),
   kind:uniform(0),voice:uniform(0),flex:uniform(0)};
  this.face=new T.Mesh(new T.PlaneGeometry(2,2,80,96),
   new T.ShaderMaterial({uniforms:this.u,vertexShader,fragmentShader}));
  this.scene.add(this.face);
 }
 select(slot,id,color){
  const {race,i,x,y,url}=tile(id), u=this.u;
  this.id=id;this.color=color;this.time=-1;this.phase=i*.83;
  slot.style.borderColor=color;
  if(!this.maps.has(race)){
   const map=new T.TextureLoader().load(url);
   map.colorSpace=T.SRGBColorSpace;
   map.generateMipmaps=false;map.minFilter=T.LinearFilter;
   this.maps.set(race,map);
  }
  u.photo.value=this.maps.get(race);
  u.tileOffset.value.set(x,y);
  const [a,b,h,m=181,n=226,w=60]=atlas[race][id];
  u.eyes.value.set(a,b,h);u.mouth.value.set(m,n,w);
  u.kind.value=race==='lide'?0:race==='mloci'?1:2;
  this.blinks=race==='lide'||['kopac','bojovnik','jikernacka','bahnik','trubac','andrias'].includes(id);
  u.voice.value=0;
 }
 draw(slot,id,color,audio,command){
  if(this.id!==id||this.color!==color||this.gl.domElement.parentNode!==slot)this.select(slot,id,color);
  const t=performance.now()/1000,u=this.u;
  if(!u.photo.value.image || t-this.time<.04)return;
  this.time=t;
  const phase=t+this.phase, dt=t-command;
  const nod=dt>=0&&dt<.52?Math.sin(dt*6.04):0;
  let volume=0;
  if(audio && !audio.paused && !audio.ended && audio.meter){
   audio.meter.getFloatTimeDomainData(audio.samples);
   let energy=0;
   for(const v of audio.samples)energy+=v*v;
   volume=Math.min(1,Math.sqrt(energy/audio.samples.length)*8);
  }
  u.voice.value+=(volume-u.voice.value)*(volume > u.voice.value ? .84 : .56);
  u.motion.value.set(.103*Math.sin(phase*1.13)+.037*Math.sin(t*2.7),
   .034*Math.cos(phase*1.66)+.155*nod,.026*Math.sin(phase*1.5),.016*Math.sin(phase*2.4));
  u.flex.value=Math.sin(phase*2.8)+.52*u.voice.value;
  const cycle=phase%(3.7+.3*Math.sin(this.phase));
  u.blink.value=this.blinks?Math.max(0,1-Math.abs(cycle-.13)/.12):0;
  this.gl.render(this.scene,this.cam);
  if(this.gl.domElement.parentNode!==slot)slot.replaceChildren(this.gl.domElement);
 }
 dispose(){
  for(const tex of this.maps.values())tex.dispose();
  this.face.geometry.dispose();this.face.material.dispose();
  this.gl.dispose();this.gl.forceContextLoss();
 }
}
