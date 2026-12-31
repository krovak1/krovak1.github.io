// Detail passes run once in bind pose, before AO, instancing and animation.
const pi = Math.PI, half = pi/2, pair = {m:1}, fine = {m:1,n:7,k:5};
const ring = (t,x,y,z,r,w,l,angle=0,n=20) =>
  t.rot([[r-w,-w*.5],[r,-w*.5],[r+w,0],[r,w*.5],[r-w,w*.5],[r-w,-w*.5]],
    [x,y,z],l,{r:[angle,0,0],n});
const arc = (t,p,w,l,mirror=true) => t.had(p,w,l,{n:6,k:Math.max(4,p.length*2),m:mirror});
function radial(n,fn,offset=0){
  for(let i=0;i<n;i++){
    const a=offset+i*2*pi/n;
    fn(Math.sin(a),Math.cos(a),a,i);
  }
}
function infantry(t,id,parts){
  const color={medik:'w',zenista:'y',strelec:'o',raketnik:'t'}[id];
  // Reinforced helmet, gasket, cheek guards, comms and breathing apparatus.
  t.kou(.262,[0,2.025,-.025],color,{n:20,od:.51,s:[1.05,.94,1.08]})
   .kv(.16,.047,.39,[0,2.239,-.018],'t',{z:[.7,.73]})
   .kv(.093,.056,.17,[0,2.196,.157],'x',{r:[.5,0,0]})
   .val(.093,.092,.084,[.247,1.985,-.026],'t',{m:1,r:[0,0,half],n:12})
   .val(.061,.059,.02,[.292,1.985,-.026],'s',{m:1,r:[0,0,half],n:10})
   .kv(.404,.134,.126,[0,2.001,.176],'t',{b:.04})
   .kv(.355,.099,.098,[0,2.004,.212],'g',{b:.03,z:[1.08,.96]})
   .kv(.267,.018,.012,[0,2.026,.262],'r')
   .kv(.21,.16,.135,[0,1.875,.146],'t',{z:[1.22,1],b:.043})
   .val(.055,.048,.095,[.117,1.881,.186],'s',{m:1,r:[half,.41,0],n:9});
  for(let i=0;i<3;i++) t.kv(.1,.013,.018,[0,1.844+.028*i,.215],'p');
  arc(t,[[.243,1.954,0],[.21,1.883,.1],[.12,1.84,.17]],.025,'p');
  t.kv(.57,.36,.086,[0,1.497,.292],color,{z:[.76,.97],b:.035})
   .kv(.105,.38,.082,[.239,1.515,.253],'l',{m:1,r:[0,0,.19]})
   .kv(.29,.089,.055,[.464,1.647,.198],'t',pair)
   .kv(.184,.036,.033,[.464,1.647,.229],color,pair)
   .kv(.16,.106,.045,[0,1.125,.229],'t')
   .kv(.082,.055,.024,[0,1.125,.257],'s');
  for(let i=-1;i<=1;i++) t.kv(.14,.155,.083,[i*.16,1.294,.282],'l')
    .kv(.137,.047,.042,[i*.16,1.337,.327],'t');
  if(id==='medik')t.kv(.176,.05,.02,[0,1.54,.34],'c').kv(.05,.178,.024,[0,1.54,.34],'c');
  else for(let j=0;j<2;j++) t.kv(.133,.033,.019,[.056,1.55+j*.061,.34],'x',{m:1,r:[0,0,.35]});
  const arms=parts.find(d=>d.an==='zpet');
  arms.kou(.139,[.512,1.344,.1],'o',{m:1,n:11,s:[.97,1.17,1]});
  if(id==='strelec'){
    arms.kv(.142,.153,.371,[.12,1.419,.624],'t')
        .val(.066,.06,.231,[.12,1.57,.395],'t',{r:[half,0,0],n:12})
        .val(.042,.041,.018,[.12,1.57,.513],'r',{r:[half,0,0],n:10})
        .val(.054,.058,.163,[.12,1.42,1.048],'t',{r:[half,0,0],n:12});
    for(let i=0;i<5;i++)arms.kv(.155,.051,.028,[.12,1.443,.502+i*.057],'s');
  }
  for(const leg of parts.filter(p=>p.an==='noha')){
    leg.kv(.214,.194,.119,[.024*Math.sign(leg.stred[0]),-.466,.155],color,{b:.04,z:[.81,1]})
       .kv(.184,.24,.084,[0,-.681,.098],'t',{z:[1.12,1]})
       .kv(.239,.042,.41,[0,-.949,.067],'t')
       .kv(.235,.095,.15,[0,-.887,.211],'t',{b:.037});
  }
}
function alliance(t,id,parts){
  if(['strelec','medik','raketnik','zenista'].includes(id)) return infantry(t,id,parts);
  if(id==='hana'||id==='golem'){
    const giant=id==='golem', s=giant?3.5:1, b=giant?parts.find(p=>p.an==='trup'):t;
    const y=giant?2.36:2.84,z=giant?1.88:.738;
    for(let i=0;i<3;i++) b.kv(.33*s,.094*s,.122*s,[.32*s,y+(.095-i*.125)*s,z],'t',{m:1,r:[0,.12,.19]});
    b.kv(.26*s,.34*s,.15*s,[0,y,z],'s',{z:[1.35,1]}).kv(.162*s,.186*s,.05*s,[0,y,z+.08*s],'g')
     .kv(.117*s,.05*s,.023*s,[0,y+.024*s,z+.11*s],'r');
    return;
  }
  if(id==='kane'||id==='orel'){
    const jet=id==='orel',y=jet?.62:.36,z=jet?2.6:1.45,w=jet?.41:.54,h=jet?.315:.475;
    for(const f of [-.38,.26]) arc(t,[[0,y+h,z+f],[w*.77,y+h*.68,z+f],[w,y-.06,z+f]],.04,'t');
    arc(t,[[0,y,z+.87],[0,y+h,z+.1],[0,y+h*.45,z-.77]],.04,'s',false);
    t.kv(.19,.13,.4,[jet?6.24:1.73,jet?.18:.12,jet?-2.54:-.15],'t',pair)
     .kv(.124,.08,.105,[jet?6.24:1.73,jet?.18:.12,jet?-2.34:.052],'r',pair);
    if(jet){
      t.des([[1,1.23],[4.83,-1.34],[4.48,-1.67],[1.39,-.27]],.056,[0,.262,0],'t',{m:1,r:[half,0,0]})
       .des([[1.1,1],[4.35,-1.21],[3.86,-1.16],[1.58,-.16]],.073,[0,.271,0],'x',{m:1,r:[half,0,0]});
      for(let j=0;j<4;j++)t.kv(.76,.051,.087,[1.461,.321,-1.63-j*.227],'t',pair);
    }else{
      t.kou(.26,[0,-.264,2.184],'t',{n:14})
       .val(.128,.113,.153,[0,-.244,2.392],'r',{r:[half,0,0],n:10});
      for(let j=0;j<5;j++)t.kv(.18,.37,.056,[.453,1.09,-.682+.143*j],'p',pair);
    }
    return;
  }
  if(id==='zizka'){
    const turret=parts.find(p=>p.an==='vez'),gun=parts.find(p=>p.an==='zpet');
    for(let j=0;j<4;j++)turret.kv(.42,.39,.39,[.975,.531,.638-.432*j],j===2?'x':'o',{m:1,r:[0,-.085,.27],b:.038})
      .kv(.142,.052,.303,[.92,.749,.638-.432*j],'t',pair);
    ring(turret,.5,.972,-.3,.274,.038,'s');
    for(let j=0;j<3;j++)gun.val(.159,.158,.068,[0,.46,1.71+j*.185],'t',{r:[half,0,0],n:12});
    gun.val(.123,.125,.042,[0,.46,4.413],'p',{n:12,r:[half,0,0]});
  }
  const [x,y,z,n]=({vlk:[.8,.99,1.94,3],zizka:[1.54,1.3,2.17,6],krahujec:[1.32,1.18,1.87,5],vitkov:[1.5,1.24,2.39,7]})[id];
  if(id==='vlk'){
    t.kv(1.62,.26,.23,[0,.64,1.987],'t').kv(.92,.33,.13,[0,.91,1.944],'p');
    for(let j=-3;j<=3;j++) t.kv(.051,.29,.042,[j*.113,.91,2.019],'s');
    arc(t,[[.76,1.16,.65],[.63,1.79,.45],[.63,1.79,-.67],[.76,1.16,-.8]],.048,'t');
  }else{
    for(let i=0;i<n;i++){
      const dz=(i+.5)*z*1.84/n-z*.97;
      t.kv(.39,.5,z*1.76/n,[x,y-.233,dz],i===1?'x':'o',{m:1,b:.054,z:[.8,.93]})
       .kv(.064,.12,.22,[x+.186,y-.169,dz],'t',pair)
       .kv(.061,.031,.13,[x+.22,y-.16,dz],'s',pair);
    }
    for(let j=0;j<6;j++) t.kv(.61,.052,.045,[.74,y+.03,-z*.83+j*.089],'t',pair);
  }
  t.kv(.362,.225,.245,[x*.79,y-.072,z],'t',pair)
   .val(.081,.074,.061,[x*.79,y-.065,z+.121],'r',{m:1,n:10,r:[half,0,0]});
  arc(t,[[x*.79-.16,y-.11,z+.11],[x*.79-.14,y+.085,z+.131],[x*.79+.146,y+.085,z+.131],[x*.79+.162,y-.11,z+.11]],.023,'s');
}
function newt(t,id,parts){
  if(['kopac','bojovnik','harpunar','jikernacka','andrias'].includes(id)){
    // Broad, flattened snout with a continuous mouth and paired sensory pits.
    t.kou(.32,[0,1.542,.788],'k',{s:[1.26,.55,.91],n:18})
     .kou(.27,[0,1.435,.81],'b',{s:[1.35,.38,.94],n:16})
     .kou(.031,[.132,1.614,1.034],'g',fine)
     .kou(.123,[.355,1.727,.737],'z',{m:1,n:14})
     .kou(.082,[.394,1.737,.818],'g',{m:1,n:12,s:[.84,1,.75]})
     .kou(.025,[.384,1.774,.875],'w',fine);
    arc(t,[[0,1.467,1.077],[.245,1.463,1.005],[.397,1.492,.819],[.46,1.54,.68]],.017,'t');
    arc(t,[[.184,1.732,.742],[.308,1.846,.682],[.445,1.801,.604],[.466,1.659,.47]],[.018,.068,.071,.016],'k');
    for(let i=0;i<4;i++){
      const y=1.54-i*.058;
      arc(t,[[.419,y,.408],[.568,y+.124,.305],[.749,y+.24-i*.093,.128],[.88,y+.28-i*.16,-.036]],[.049,.064,.043,.004],i===0?'x':'o');
      t.kou(.027,[.43-.02*i,1.556+i*.028,.813+i*.044],'e',fine);
      t.kou(.073,[.28,1.309-i*.111,-.184-i*.075],'m',fine);
    }
    const tail=parts.find(p=>p.an==='ocas');
    for(let i=0;i<5;i++)tail.des([[-.17,0],[-.1,.16],[.09,.235],[.14,0]],.04,
      [0,-.024-i*.048,-.18-i*.234],i===0?'x':'k',{r:[0,half,0]});
    return;
  }
  const [x,y,z,size,count]=({
    uhor:[.29,1.035,.52,.33,5],krab:[1.26,2.18,.87,1.42,5],bahnik:[.76,1.76,.24,.85,4],
    trubac:[1,1.71,.56,1,6],rejnok:[.6,.234,.94,.61,4],meduza:[1.65,1.17,.61,1.55,5],
    leviatan:[2.35,10.66,3.54,3.18,7]
  })[id];
  const shell=['krab','trubac'].includes(id);
  for(let i=0;i<count;i++){
    const f=i/(count-1),q=z-f*size*1.56, X=x*(.92+.13*Math.sin(f*pi)),Y=y+size*(.115*Math.sin(f*pi)-.09*f);
    t.kou(size*.286,[X,Y,q],shell?'c':'k',{m:1,n:10,s:[1.13,.53,.9],r:[.14,.28,-.43]})
     .kou(size*.062,[X+.23*size,Y+.026*size,q+.05*size],i%3?'e':'x',fine);
    if(shell||id==='leviatan')arc(t,[[X,Y,q],[X+.231*size,Y+.19*size,q-.076*size],[X+.364*size,Y+.286*size,q-.253*size]],[.147*size,.09*size,.002],shell?'m':'b');
  }
  if(id==='rejnok')for(const wing of parts.filter(p=>p.an==='kridlo')){
    for(let j=0;j<4;j++)arc(wing,[[.036*wing.s,.063,.87-j*.408],[.764*wing.s,.113,.61-j*.36],[(2.72-j*.432)*wing.s,.074,-.39-j*.065]],[.071,.046,.006],j===0?'m':'b',false);
  }
  if(id==='meduza')radial(12,(x,z)=>arc(t,[[0,1.75,0],[1.45*x,1.43,1.45*z],[2.25*x,.67,2.25*z],[2.373*x,0,2.373*z]],.046,'e',false));
}
function gardener(t,id){
  const [y,z,r,n,tilt]=({
    pecka:[.57,0,.49,4,.34],trn:[1.36,0,.32,3,.54],zabka:[1,-.12,.65,4,.73],
    rosa:[1.08,0,.41,5,.28],vosa:[.73,-.1,.42,3,1.1],kosa:[2.91,0,1.03,4,.65],
    sprcha:[.9,0,1,6,.46],konev:[1.42,-.4,1.16,4,.66],vcela:[.09,.77,.39,3,1.22],
    cmelak:[.02,-.32,1.78,4,1.16],sekac:[13.39,0,1.78,6,.92],stepnice:[2.07,0,.52,5,.48]
  })[id];
  // Gilded petal blades, each with a separate inlay and a bright seed.
  for(let i=0;i<n;i++){
    const f=i/(n-1), X=r*(.69+.38*f),Y=y+r*(.26-.36*f),Z=z+r*(.55-f);
    const rot=[-tilt-.28*f,.24,-.56-.55*f],pos=[X,Y,Z];
    t.des([[0,0],[.29*r,.4*r],[.18*r,1.16*r],[-.12*r,.42*r]],.102*r,pos,'z',{m:1,r:rot})
     .des([[.02*r,.096*r],[.24*r,.39*r],[.17*r,.99*r],[-.066*r,.42*r]],.128*r,pos,i===1?'x':'p',{m:1,r:rot})
     .kou(.146*r,pos,'t',{m:1,n:9}).kou(.091*r,[X+.063*r,Y+.092*r,Z+.04*r],'f',fine);
  }
  if(id==='trn'||id==='stepnice'){
    const s=id==='trn'?1:1.55,h=id==='trn'?2:3.3;
    arc(t,[[.025*s,h+.1*s,.302*s],[.166*s,h+.168*s,.207*s],[.224*s,h+.301*s,-.056*s],[.167*s,h+.476*s,-.187*s]],[.018*s,.058*s,.033*s,.003],'z');
    t.kou(.041*s,[0,h+.153*s,.289*s],'f',{n:9});
  }else{
    ring(t,0,y+.045*r,z,1.062*r,.045*r,'z');
    ring(t,0,y-.106*r,z,1.035*r,.027*r,'e');
  }
}
const size={hq:4.88,zas:1.85,tez:2.79,kas:3.87,tov:3.89,vyz:2.83,let:3.9,vez:1.69,vez2:2.75,sup:3.88};
function outpost(t,id,R){
  const rect=!['vez','vez2'].includes(id);
  if(id==='hq'){
    for(let j=0;j<6;j++) t.kv(.089,.83,.143,[-3.094+.759*j,5.407,.658],'t');
    t.kv(4.31,.221,.72,[-1.2,5.934,.55],'t')
     .kv(4.08,.094,.36,[-1.2,4.966,.622],'s')
     .val(.748,.631,.164,[-2.526,6.446,-1.629],'t',{n:18});
    ring(t,-2.526,6.562,-1.629,.582,.084,'s');
    for(let j=0;j<6;j++)t.kv(.082,.083,1.027,[-2.912+j*.153,6.573,-1.629],'t');
    arc(t,[[-3.44,6.43,.28],[-3.44,6.83,.28],[.96,6.83,.28],[.96,6.43,.28]],.049,'s',false);
    for(let j=0;j<5;j++) t.kv(.058,.49,.058,[-3.27+j,.0+6.574,.28],'s');
  }
  if(rect){
    for(const s of [-1,1]){
      t.kv(.36,.34,2*R-.4,[R-.19,.34,0],'t',pair)
       .kv(.18,.062,2*R-.51,[R-.19,.528,0],'s',pair)
       .kv(.65,.69,.66,[R-.37,.491,s*(R-.37)],'o',{m:1,b:.09,z:[.81,.81]})
       .kv(.49,.121,.46,[R-.37,.852,s*(R-.37)],'t',pair)
       .kv(.32,.08,.28,[R-.37,.939,s*(R-.37)],'e',pair);
    }
    for(let i=0;i<4;i++) t.kv(.18,.026,.55,[R-1.11+.18*i,.317,R-.48],i%2?'p':'y',{m:1,r:[0,-.34,0]});
  }
  if(['hq','kas','tov'].includes(id)){
    const [x,y,z,back]=({hq:[3.92,3.8,2.4,-3.96],kas:[3.28,3.42,-.14,-3.28],tov:[3.4,4.64,2,-3.41]})[id];
    for(let i=0;i<=4;i++){
      const Z=back+(z-back)*i/4;
      t.kv(.347,y-.53,.328,[x,y*.5+.27,Z],'t',{m:1,z:[.73,.9]})
       .kv(.36,.58,.41,[x,.917,Z],'o',pair)
       .kv(.086,.38,.16,[x+.157,y-.55,Z],i===0?'y':'x',pair);
    }
    t.kv(.22,.23,z-back+.4,[x,y-.134,(z+back)/2],'s',pair)
     .kv(.33,.86,.29,[x-.6,y+.37,back+.4],'t',pair)
     .val(.065,.024,id==='hq'?2.15:1.32,[x-.6,y+(id==='hq'?1.81:1.34),back+.4],'s',{m:1,n:8})
     .kv(.91,.42,1.31,[x-.79,y+.151,back+1.49],'t',pair);
    for(let i=0;i<7;i++)t.kv(.76,.083,.086,[x-.79,y+.39,back+.97+i*.17],'s',pair);
    arc(t,[[x+.2,.4,back+.53],[x+.23,y-.22,back+.53],[x-.2,y+.16,back+.53],[x-.61,y+.21,back+.53]],.09,'y');
  }else if(id==='zas'){
    for(let i=-1;i<=1;i++) t.kv(3.21,.074,.127,[0,.78+i*.23,.87],'t');
  }else if(id==='let'){
    radial(12,(x,z,a)=>t.kv(.29,.057,.12,[-.9+x*2.52,.68,.9+z*2.52],'r',{r:[0,a,0]}));
  }else{
    const r=({tez:2.51,vyz:2.34,vez:1.58,vez2:2.63,sup:2.88})[id],h=({tez:.68,vyz:1.82,vez:.84,vez2:1.01,sup:1.54})[id];
    radial(id==='sup'?12:8,(x,z,a,i)=>{
      t.kv(.51,h,.4,[x*r,h*.51+.1,z*r],'t',{r:[0,a,0],z:[.7,.73]})
       .kv(.26,.17,.13,[x*(r+.18),h*.68+.13,z*(r+.18)],i%2?'y':'r',{r:[0,a,0]});
    });
    ring(t,0,h*.55,0,r,.067,'s',0,24);
  }
}
function reef(t,id,r){
  const [n,h,inner]=({hq:[14,4.6,.53],zas:[7,1.34,.57],tez:[11,.84,.72],kas:[11,2.52,.61],
    tov:[13,3.08,.63],vyz:[9,.65,.76],let:[12,1.42,.71],vez:[7,1.81,.46],vez2:[9,2.21,.54],sup:[12,1.31,.63]})[id];
  radial(n,(x,z,a,i)=>{
    if(z>.72 && ['kas','tov','hq'].includes(id))return;
    const X=x*r,Z=z*r,k=.92+.082*Math.cos(a*3);
    arc(t,[[X,.06,Z],[X*.94,h*.27,Z*.94],[X*.83,h*.59,Z*.83],[X*inner,h*k,Z*inner]],
      [.047*r,.074*r,.061*r,.011*r],i%3?'c':'m',false);
    const s=.067*r;
    for(let j=0;j<3;j++){
      const y=h*(.19+j*.135),u=1-.044*j;
      t.kou(s,[X*u,y,Z*u],'t',{n:8,s:[1,.86,1]})
       .kou(.71*s,[X*(u+.041),y+.024*r,Z*(u+.041)],j===0?'z':'e',{n:8});
    }
    if(i%2===0)arc(t,[[X*.91,h*.14,Z*.91],[X*.976,h*.45,Z*.976],[X*.931,h*.64+.33,Z*.931]],[.12,.091,.006],'o',false);
  },pi/n);
  ring(t,0,.19,0,r*.979,.057,'m',0,32);
}
function sanctuary(t,id,r){
  const [n,h]=({hq:[12,2.44],zas:[5,1.14],tez:[7,1.28],kas:[8,1.68],tov:[10,1.96],vyz:[9,1.63],
    let:[12,.78],vez:[5,1.14],vez2:[6,1.54],sup:[9,2.17]})[id];
  ring(t,0,.31,0,r*.998,.057,'z',0,36);
  ring(t,0,.43,0,r*.971,.036,'e',0,36);
  radial(n,(x,z,a,i)=>{
    const l=h*(i%2?.72:1),R=r*.91;
    const p=[R*x,.36,R*z],rot=[-.34,a,.21];
    t.des([[-.146*r,0],[.103*r,0],[.11*r,l*.49],[0,l],[-.124*r,l*.32]],.054*r,p,'z',{r:rot})
     .des([[-.119*r,.034],[.082*r,.034],[.084*r,l*.49],[0,l*.91],[-.096*r,l*.32]],.067*r,p,'p',{r:rot})
     .kou(r*.051,[R*x*1.03,.54,R*z*1.03],'g',{n:8})
     .kou(r*.036,[R*x*1.056,.582,R*z*1.056],i%2?'e':'f',{n:8});
  },pi/n);
}
export function remaster(id,parts){
  const t=parts.find(p=>p.an==='telo'),[race,kind]=id.split('_');
  if (t?.pesak) return;
  if(kind) return ({lide:outpost,mloci:reef,zahr:sanctuary})[race](t,kind,size[kind]);
  if(['zenista','strelec','medik','raketnik','vlk','zizka','krahujec','vitkov','kane','orel','golem','hana'].includes(id)) alliance(t,id,parts);
  else if(['kopac','bojovnik','harpunar','jikernacka','andrias','krab','uhor','bahnik','trubac','rejnok','meduza','leviatan'].includes(id)) newt(t,id,parts);
  else gardener(t,id);
}
