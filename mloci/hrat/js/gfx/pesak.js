import {Vector3} from 'three';
const H=Math.PI/2;
// Elliptical sections [height, half width, half depth, forward offset, lateral offset].
function shell(d,mat,rows,n=14){
 const points=rows.map(([y,w,b,z=0,x=0])=>Array.from({length:n},(_,i)=>{
   const a=4*H*i/n;
   return new Vector3(x+w*Math.sin(a),y,z+b*Math.cos(a));
 }));
 const normals=points.map((ring,j)=>ring.map((v,i)=>{
   const dx=ring[(i+1)%n].clone().sub(ring[(i+n-1)%n]);
   const dy=points[Math.min(j+1,rows.length-1)][i].clone().sub(points[Math.max(0,j-1)][i]);
   return dx.cross(dy).normalize();
 }));
 const faces=[];
 for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
   const k=(i+1)%n;
   for(const f of [[[j-1,i],[j-1,k],[j,i]],[[j,i],[j-1,k],[j,k]]])
    faces.push([...f.map(([a,b])=>points[a][b]),...f.map(([a,b])=>normals[a][b])]);
 }
 d.pridej(faces,[0,0,0],mat);
}
const oval=(d,m,x,y,z,w,h,b,tilt=0,n=9)=>d.kou(1,[x,y,z],m,{s:[w,h,b],r:[0,0,tilt],n:n-4,k:Math.max(4,Math.round(n*.6))});
const line=(d,m,p,r,n=7)=>d.had(p,r,m,{n,k:p.length*2});
export function head(t,capt,med,eng,rock){
 const skin=capt||med?'kuze':'k', cap=eng?'y':med?'w':'o';
 line(t,skin,[[0,1.48,0],[0,1.68,.057]],[.082,.069]);
 shell(t,skin,[[1.58,.018,.02,.146],[1.594,.049,.051,.125],[1.625,capt?.078:.092,.095,.082],[1.69,.105,.118,.062],[1.73,.107,.116,.059],[1.79,.105,.116,.054],[1.84,.084,.093,.05],[1.862,.025,.04,.05]],20);
 for(const s of [-1,1]){
  oval(t,skin,s*.104,1.681,.045,.02,.038,.019);
  oval(t,'w',s*.043,1.713,.167,.022,.008,.006,s*.065);
  oval(t,'p',s*.042,1.713,.172,.008,.008,.004);
  line(t,'vlasy',[[s*.018,1.733,.178],[s*.049,1.74,.168],[s*.076,1.733,.145]],[.004,.006,.002],5);
 }
 line(t,skin,[[0,1.723,.172],[0,1.68,.191],[0,1.672,.178]],[.009,.015,.013]);
 line(t,capt?'rty':'vlasy',[[-.03,1.646,.173],[0,1.644,.18],[.03,1.646,.173]],[.002,.005,.002]);
 oval(t,'vlasy',0,1.755,.004,.117,.127,.106,0,14);
 if(capt){
  oval(t,'vlasy',0,1.69,-.105,.075,.075,.078);
  for(const s of [-1,1])line(t,'vlasy',[[s*.05,1.83,.12],[s*.103,1.764,.104],[s*.105,1.69,.092]],[.042,.022,.004]);
  oval(t,'p',0,1.813,.049,.134,.034,.151);
  oval(t,'bord',-.023,1.848,.04,.164,.066,.164,.198,18);
  t.val(.027,.027,.014,[.046,1.845,.195],'y',{r:[H,0,0]});
  line(t,'p',[[-.117,1.687,.04],[-.125,1.63,.127],[-.054,1.632,.196]],.006);
  oval(t,'p',-.054,1.632,.196,.019,.011,.01);
 }else{
  t.kou(.157,[0,1.75,.038],cap,{n:12,od:.43,s:[1,.94,1.15]});
  oval(t,cap,0,1.77,.16,.137,.018,.094);
  if(!med)for(const s of [-1,1])oval(t,'g',s*.052,1.715,.167,.061,.033,.027,s*.1);
  if(rock)oval(t,'t',0,1.647,.151,.093,.062,.059);
 }
 for(const s of [-1,1])oval(t,'t',s*.119,1.69,.033,.025,.052,.044);
}
function leg(m,s,fabric,capt){
 const thigh=m('noha',{stred:[s*.112,.962,0],f:s>0?0:Math.PI,a:.48});
 shell(thigh,fabric,[[-.486,.06,.065,.044,.024*s],[-.39,.082,.084,.036,.023*s],[-.21,.102,.107,0,.017*s],[-.1,.107,.116,-.014],[.044,.086,.093,-.012]],11);
 const shin=m('koleno',{rod:thigh,stred:[s*.024,-.454,.044],f:thigh.f});
 shell(shin,fabric,[[-.422,.063,.071,-.056],[-.316,.064,.071,-.052],[-.17,.085,.097,-.038],[-.075,.079,.087,-.014],[.031,.066,.067]],10);
 thigh.val(.103,.107,.041,[.019*s,-.257,.018],'t',{n:10});
 thigh.kv(.072,.144,.115,[s*.104,-.209,.011],fabric,{b:.023});
 oval(shin,'t',0,0,.06,.079,.095,.055);
 oval(shin,'p',0,-.444,.006,.081,.064,.153);
 shin.val(.075,.078,.164,[0,-.356,-.047],'p',{n:9});
 if(capt){
  line(shin,'sat',[[s*.014,-.027,.084],[s*.027,-.17,.064],[s*.019,-.318,.032]],[.071,.058,.035]);
  line(thigh,'s',[[s*.102,-.05,-.012],[s*.119,-.422,.042]],.018);
  line(shin,'t',[[s*.09,0,0],[s*.078,-.37,-.05]],.023);
  oval(shin,'y',s*.092,0,.018,.017,.041,.046);
 }
}
function equipment(m,id,fabric){
 const r=m('zpet',{sila:.026});
 const rocket=id==='raketnik',tool=id==='zenista',aid=id==='medik',capt=id==='hana';
 // +Z is forward. The shooter's right shoulder is on the -X side.
 const x=rocket?-.233:-.145, y=rocket?1.64:aid?1.205:tool?1.26:1.482;
 const forward=rocket?.517:aid?.46:tool?.486:.565;
 const rear=[x,y-(rocket?.178:.112),.286], front=[x+.009,y-(rocket?.132:.065),forward];
 const barrel=(z,len,radius,mat,dy=0)=>r.val(radius,radius,len,[x,y+dy,z],mat,{n:10,r:[H,0,0]});
 if(rocket){
  barrel(.124,1.05,.094,'o');
  for(const z of [-.39,-.27,.28,.59])barrel(z,.053,.106,'t');
  barrel(.663,.058,.099,'p');barrel(.696,.011,.078,'c');
  barrel(.354,.2,.031,'g',.117);
 }else if(aid){
  r.kv(.19,.178,.335,[x,y,.391],'w',{b:.033});
  r.kv(.012,.116,.036,[x-.097,y,.383],'c').kv(.013,.036,.116,[x-.097,y,.383],'c');
  line(r,'p',[[x,y+.082,.296],[x,y+.136,.315],[x,y+.136,.471],[x,y+.082,.493]],.012);
 }else{
  if(!tool)r.kv(.076,.097,.192,[x,y-.012,.166],'t',{b:.018}).kv(.086,.126,.033,[x,y-.018,.076],'p');
  r.kv(.085,.108,.323,[x,y,.364],tool?'y':'t',{b:.014});
  barrel(.56,.28,.035,'p');barrel(.715,.154,.021,'s');
  if(tool)barrel(.778,.12,.038,'y');
  else{
   barrel(.826,.089,.031,'t');barrel(.876,.012,.02,'p');
   r.kv(.06,.172,.074,[x,y-.116,.379],'p',{r:[-.2,0,0]});
   barrel(.346,.157,.028,'p',.087);barrel(.429,.009,.023,'g',.087);
   for(let j=0;j<4;j++)barrel(.542+j*.029,.01,.043,capt?'y':'o');
  }
 }
 if(!aid)r.kv(.044,.144,.052,[x,rear[1]+.037,.29],'p',{r:[-.16,0,0]});
 for(const s of [-1,1]){
  const shoulder=[s*.211,1.451,-.01], elbow=s<0?[-.318,1.17,.063]:[.166,1.225,.316], hand=s<0?rear:front;
  if(tool||aid)elbow[1]-=.147;
  const wrist=hand.map((v,i)=>.8*v+.2*elbow[i]);
  line(r,fabric,[shoulder,elbow.map((v,i)=>(v+shoulder[i])/2),elbow],[.092,.089,.065],10);
  if(capt){
   line(r,'t',[[s*.303,1.434,-.006],[elbow[0]+s*.056,elbow[1],elbow[2]],wrist],[.032,.04,.021]);
   oval(r,'y',elbow[0]+s*.071,elbow[1],elbow[2],.013,.036,.034);
  }
  oval(r,'t',...elbow,.073,.075,.073);
  line(r,fabric,[elbow,wrist,hand],[.073,.056,.042],9);
  oval(r,'p',...hand,.053,.062,.061);
  for(let i=0;i<4;i++){
   const [a,b,c]=hand;
   const q=s<0?[a-.028,b+.036-i*.023,c+.029]:[a-.035,b+.025,c-.034+i*.023];
   oval(r,'t',...q,.024,s<0?.012:.035,s<0?.03:.012,0,7);
  }
  oval(r,'p',hand[0]+.035,hand[1]+.038,hand[2]-.016,.022,.021,.047,.35);
 }
}
export function pesak(m,id){
 const capt=id==='hana',med=id==='medik',eng=id==='zenista',rock=id==='raketnik';
 const t=m('telo',{pesak:true}),cloth=capt?'sat':'l',vest=capt?'t':med?'w':'o';
 m.meritko(capt?1.44:1.14);
 shell(t,cloth,[[.876,.107,.079],[.945,.207,.134],[1.04,.189,.132],[1.16,capt?.146:.173,.112],[1.32,.206,.139],[1.454,.244,.134],[1.508,.194,.099],[1.54,.076,.068]]);
 shell(t,vest,[[1.111,.165,.135],[1.194,.184,.146],[1.36,.222,.175,.012],[1.454,.208,.152],[1.516,.109,.114]]);
 shell(t,'p',[[1.008,.204,.149],[1.085,.195,.144]]);
 t.kv(.095,.059,.02,[0,1.047,.149],'s');
 for(const s of [-1,1]){
  leg(m,s,cloth,capt);
  line(t,'t',[[s*.113,1.122,.107],[s*.14,1.383,.129],[s*.145,1.506,.055],[s*.139,1.51,-.08],[s*.12,1.225,-.155]],.024);
  t.kv(.09,.115,.056,[s*.136,1.073,.121],cloth,{b:.015,r:[0,s*.46,0]});
  oval(t,vest,s*.238,1.44,-.009,.095,.102,.107,s*.28);
  oval(t,'x',s*.262,1.453,-.009,.08,.063,.109,s*.28);
  line(t,'p',[[s*.108,1.38,.137],[s*.105,1.31,.132],[s*.111,1.18,.114]],.012);
  for(let j=0;j<3;j++)t.kv(.078,.024,.021,[s*.113,1.293-j*.042,.134],cloth,{r:[0,s*.49,0]});
  if(capt){
   line(t,'t',[[s*.095,1.028,-.106],[s*.125,1.23,-.163],[s*.151,1.473,-.145],[s*.244,1.534,-.09],[s*.315,1.448,-.018]],.034);
   line(t,'s',[[s*.13,1.09,-.151],[s*.157,1.392,-.174]],.016);
   t.val(.064,.064,.046,[s*.32,1.448,-.014],'t',{r:[0,0,H]});
   t.val(.039,.039,.049,[s*.333,1.448,-.014],'y',{r:[0,0,H]});
   t.val(.024,.024,.052,[s*.334,1.448,-.014],'g',{r:[0,0,H]});
   line(t,'t',[[s*.146,1.07,-.046],[s*.207,.956,-.021],[s*.224,.855,-.011]],.03);
  }
  if(capt)for(let j=0;j<2;j++)oval(t,'y',s*.248,1.505-j*.022,.069,.042,.008,.014);
 }
 if(med)t.kv(.118,.038,.019,[0,1.363,.188],'c').kv(.038,.119,.021,[0,1.363,.188],'c');
 if(capt){
  t.kv(.18,.356,.099,[0,1.306,-.191],'t',{b:.046});
  for(let j=0;j<5;j++)t.kv(.12,.027,.02,[0,1.206+j*.047,-.244],j===4?'r':'s');
  line(t,'bord',[[-.108,1.537,-.055],[-.103,1.507,.082],[0,1.456,.161],[.104,1.507,.082],[.108,1.537,-.055]],.036);
  t.val(.033,.033,.016,[.067,1.401,.186],'y',{r:[H,0,0]});
 }else{
  t.kv(.301,.386,.168,[0,1.292,-.209],eng?'y':cloth,{b:.049});
  for(const s of [-1,1])t.val(.048,.048,.282,[s*.108,1.302,-.281],eng?'s':vest);
 }
 head(t,capt,med,eng,rock);
 equipment(m,id,cloth);
}
