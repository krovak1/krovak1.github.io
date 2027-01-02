// Browser host for Mloci 1.4.0. Same two simulation ticks per turn as server/lan.js.
const step=133;
export class Room {
  constructor(lobby,name,version,receive){
    const L=this.L=structuredClone(lobby);
    L.jm=name; L.verze=version;
    Object.assign(L.sloty[0],{jm:name,typ:'hrac'});
    L.sloty[1].typ='volno';
    this.players=new Map([[0,{send:receive,ack:0}]]);
    this.commands=[];this.n=0;this.checks=new Map();
    this.sync();
  }
  all(z){for(const p of this.players.values())p.send(z)}
  sync(){
    for(const [ja,p] of this.players)p.send({t:'lobby',lobby:this.L,ja,host:ja===0});
  }
  join(jm,verze,send,close){
    const i=this.L.sloty.findIndex(s=>s.typ==='volno');
    if(i<1||this.L.bezi||verze!==this.L.verze){
      send({t:'chyba',text:'Hra již začala, je plná nebo má jinou verzi.'});return -1;
    }
    Object.assign(this.L.sloty[i],{jm:String(jm).slice(0,24),typ:'hrac',hotov:false});
    this.players.set(i,{send,close,ack:0});this.sync();return i;
  }
  disconnect(i){
    const p=this.players.get(i);
    if(!p||i===0)return;
    this.players.delete(i);p.close();
    const s=this.L.sloty[i];
    if(!this.L.bezi){Object.assign(s,{typ:'volno',jm:'',hotov:false});this.sync();return}
    this.commands.push({c:'ai',h:i});
    this.all({t:'odesel',jm:s.jm,slot:i});this.ready();
  }
  ready(){
    const jm=[...this.players].filter(([,p])=>!p.loaded).map(([i])=>this.L.sloty[i].jm);
    this.all({t:'cekam',jm});
    if(!jm.length&&!this.timer)this.timer=setInterval(()=>this.tick(),step);
  }
  tick(){
    if(this.paused)return;
    const slow=[...this.players].filter(([,p])=>this.n-p.ack>14);
    if(slow.length){
      if(!this.wait)this.all({t:'cekam',jm:slow.map(([i])=>this.L.sloty[i].jm)});
      this.wait ||= Date.now();
      if(Date.now()-this.wait>45000)for(const [i] of slow)this.disconnect(i);
      return;
    }
    if(this.wait){this.wait=0;this.all({t:'cekam',jm:[]})}
    this.all({t:'k',n:this.n++,L:this.commands.splice(0)});
  }
  message(i,z){
    const L=this.L,p=this.players.get(i);
    if(!p||!z)return;
    const jm=L.sloty[i].jm;
    if(z.t==='pokec')return this.all({t:z.t,slot:i,od:jm,text:String(z.text).slice(0,200)});
    if(!L.bezi){
      if(z.t==='slot'&&z.s){
        const j=i||z.i,s=L.sloty[j],a=z.s;
        if(!s)return;
        if(!i&&j&&['volno','ai','zavreno'].includes(a.typ)){
          this.disconnect(j);s.typ=a.typ;
        }
        if(!i&&Number.isInteger(a.ob))s.ob=a.ob;
        if(['lide','mloci','zahr'].includes(a.rasa))s.rasa=a.rasa;
        if(/^#[a-f0-9]{6}$/i.test(a.barva))s.barva=a.barva;
        if(Number.isInteger(a.tym)&&a.tym>=0&&a.tym<6)s.tym=a.tym;
        if(typeof a.hotov==='boolean')s.hotov=a.hotov;
        this.sync();
      }
      if(!i&&z.t==='nast'){const m=z.lobby;
        for(const key of ['misto','nazevMista','vel','seed','k','m','mod','sdilet'])
          if(m[key]!==undefined)L[key]=m[key];
        if(Array.isArray(m.sloty))L.sloty.forEach((s,j)=>{
          const a=m.sloty[j];
          if(!a)return;
          if(Number.isInteger(a.tym))s.tym=a.tym;
          if(s.typ!=='hrac' && a.typ==='ai')s.typ='ai';
        });this.sync()}
      if(!i&&z.t==='start'&&L.sloty.every((s,j)=>!j||s.typ!=='hrac'||s.hotov)){
        L.bezi=true;this.all({t:'start',lobby:L});
      }
      return;
    }
    if(z.t==='nacteno'){p.loaded=true;this.ready()}
    if(z.t==='p'&&z.p&&z.p.c!=='ai'&&this.commands.length<300)this.commands.push({...z.p,h:i,vynut:undefined});
    if(z.t==='pauza'){this.paused=!!z.on;this.all({t:'pauza',on:this.paused,jm})}
    if(z.t==='a'&&Number.isInteger(z.n)&&z.n>=p.ack&&z.n<this.n){
      p.ack=z.n;
      if(z.s===undefined)return;
      if(this.checks.has(z.n)&&this.checks.get(z.n)!==z.s&&!this.desync){
        this.desync=true;this.all({t:'rozpad',n:z.n});
      }
      this.checks.set(z.n,z.s);
      if(this.checks.size>30)this.checks.delete(this.checks.keys().next().value);
    }
  }
  stop(){clearInterval(this.timer);const peers=[...this.players.values()];this.players.clear();for(const p of peers)p.close?.()}
}
