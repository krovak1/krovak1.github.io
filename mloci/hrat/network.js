import { display,scan } from './pozvanka.js';
import { Room } from './room.js';
import { Sit } from './js/sit.js';
import { Hra, N } from './js/hlavni.js';
import { Menu } from './js/menu.js';
import { VERZE } from './js/verze.js';
import { english } from './js/jazyk.js';
import { pis } from './js/uloz.js';
const tr=(a,b)=>english?b:a;
const $=s=>document.querySelector(s);
const peers=new Set();
let room,guest;
function end(pc){
  if(!peers.delete(pc))return;
  pc.close();
  if(pc===guest){guest=null;Sit.na.konec?.()}
  else if(room&&pc.slot>0)room.disconnect(pc.slot);
}
function stop(){
  const old=room; room=guest=null;
  old?.stop();
  for(const pc of peers)end(pc);
  $('#signal')?.close();
}
function consume(z){
  if(z.t==='lobby'||z.t==='start'){
    const L=z.lobby;
    if(!Array.isArray(L?.sloty)||L.sloty.length>6||L.verze!==VERZE||
       !L.sloty.every(s=>/^#[0-9a-f]{6}$/i.test(s.barva)&&['lide','mloci','zahr'].includes(s.rasa)))return;
  }
  if(Object.hasOwn(Sit.na,z.t))Sit.na[z.t](z);
}
function wire(pc,ch,host,name){
  pc.ch=ch;
  const send=z=>{if(ch.readyState==='open')ch.send(JSON.stringify(z))};
  ch.onopen=()=>{
    if(!peers.has(pc)||pc.connected)return;
    if(!host){guest=pc;Menu.cekej();send({t:'pridej',verze:VERZE,jm:name})}
    pc.connected=true;
    if(pc.dialog?.open)pc.dialog.close();
  };
  if(ch.readyState==='open')queueMicrotask(ch.onopen);
  ch.onclose=()=>end(pc);
  ch.onmessage=e=>{
    if(!peers.has(pc)||typeof e.data!=='string'||e.data.length>262144)return;
    try{
      const z=JSON.parse(e.data);
      if(!host){consume(z);return}
      if(!room)return;
      if(pc.slot==null&&z.t==='pridej')pc.slot=room.join(z.jm,z.verze,send,()=>end(pc));
      else if(pc.slot>0)room.message(pc.slot,z);
    }catch{end(pc)}
  };
}
async function gather(pc,description){
  await pc.setLocalDescription(description);
  if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
    const timer=setTimeout(resolve,4500);
    pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);resolve()}};
  });
  const sdp=pc.localDescription.sdp;
  if(!sdp.includes('a=candidate:'))throw Error(tr('Prohlížeč nenabídl síťové spojení. Zkus jiný prohlížeč nebo místní server.','No network candidates. Try another browser or a LAN server.'));
  return 'MLOCI-'+btoa(sdp);
}
function readCode(str,type){
  try{
    const code=str.trim().replace(/\s/g,'');
    if(!code.startsWith('MLOCI-')||code.length>32000)throw Error();
    const sdp=atob(code.slice(6));
    if(!sdp.includes('m=application ')||!sdp.includes('a=candidate:')||/^m=(audio|video)/m.test(sdp)||
       sdp.split(/\r?\n/).some(s=>s.startsWith('a=candidate:')&&!s.includes(' typ host')))throw Error();
    return {type,sdp};
  }catch{throw Error(tr('Zkopíruj celý kód z druhého zařízení.','Copy the entire code from the other device.'))}
}
function invite(host,name){
  const dlg=document.createElement('dialog');dlg.id='signal';dlg.className='lanbox';
  const ask=host?tr('Odpověď od spoluhráče','Other player’s answer'):tr('Pozvánka od hostitele','Host invitation');
  const give=host?tr('Pošli spoluhráči pozvánku','Send the invitation to the other player'):tr('Pošli odpověď hostiteli','Send your answer to the host');
  const input=`<label>${ask}<textarea id="codeIn" maxlength="32000" spellcheck="false" placeholder="MLOCI-…"></textarea></label>
    <button type="button" class="tl" id="scanQR">${tr('Načíst QR z fotky','Read QR from photo')}</button>
    <input id="fromQR" type="file" accept="image/*" hidden>
    <button class="tl hl" id="accept">${host?tr('Spojit','Connect'):tr('Vytvořit odpověď','Create answer')}</button>`;
  const output=`<div id="share" hidden><label>${give}<textarea id="codeOut" readonly></textarea></label>
    <button class="tl" id="copy">${tr('Kopírovat kód','Copy code')}</button>
    <details><summary>${tr('Zobrazit QR kód','Show QR code')}</summary><div id="qrOut"></div></details></div>`;
  dlg.innerHTML=`<button class="tl exit">${tr('Zavřít','Close')}</button><h2>${host?tr('Pozvat hráče','Invite player'):tr('Přijmout pozvánku','Accept invitation')}</h2>
  <p>${tr('Kódy sdílej jen se spoluhráčem. Mohou obsahovat místní síťové adresy. Toto okno nech otevřené do spojení.','Share codes only with your teammate. They may include local network addresses. Leave this window open until connected.')}</p>
  ${host?output+input:input+output}<output aria-live="polite"></output>`;
  document.body.append(dlg);dlg.showModal();
  const status=msg=>dlg.querySelector('output').textContent=msg;
  dlg.querySelector('.exit').onclick=()=>dlg.close();
  if(!window.RTCPeerConnection){dlg.onclose=()=>dlg.remove();status(tr('Tento prohlížeč nepodporuje WebRTC.','WebRTC unavailable.'));return}
  const pc=new RTCPeerConnection({iceServers:[]});
  peers.add(pc);pc.dialog=dlg;
  dlg.onclose=()=>{if(!pc.connected)end(pc);dlg.remove()};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){
    if(dlg.open)status(tr('Spojení selhalo. Zkontroluj síť, zavři okno a vytvoř novou pozvánku.','Check your LAN and create a fresh invitation.'));
    end(pc);
  }};
  const box=$('#codeOut'),accept=$('#accept');
  const file=dlg.querySelector('#fromQR');
  $('#scanQR').onclick=()=>file.click();
  file.onchange=()=>{scan(file.files[0],dlg.querySelector('#codeIn'),status);file.value=''};
  function share(code){
    display(dlg.querySelector('#qrOut'),code);
    box.value=code;dlg.querySelector('#share').hidden=false;
    status(host?'':tr('Čekám na potvrzení hostitelem…','Waiting for host…'));
  }
  $('#copy').onclick=async e=>{
    box.select();
    try{await navigator.clipboard.writeText(box.value);e.target.textContent=tr('Zkopírováno','Copied')}
    catch{status(tr('Zkopíruj označený text ručně.','Copy the selected text manually.'))}
  };
  if(host){
    wire(pc,pc.createDataChannel('mloci'),true,name);
    status(tr('Připravuji pozvánku…','Preparing invitation…'));
    pc.createOffer().then(o=>gather(pc,o)).then(share).catch(e=>status(e.message));
  }else pc.ondatachannel=e=>wire(pc,e.channel,false,name);
  accept.onclick=async()=>{
    accept.disabled=true;
    try{
      await pc.setRemoteDescription(readCode($('#codeIn').value,host?'answer':'offer'));
      if(host)status(tr('Spojuji…','Connecting…'));
      else share(await gather(pc,await pc.createAnswer()));
    }catch(e){accept.disabled=false;status(e.message)}
  };
}
function desktop(){
  const parts=$('#ip').value.trim().split(':');
  const ip=parts[0],port=parts[1]||'27960';
  if(parts.length>2||!/^\d{1,5}$/.test(port)||+port<1||+port>65535||
    !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.)/.test(ip)||
    ip.split('.').length!==4||!ip.split('.').every(x=>/^(0|[1-9]\d{0,2})$/.test(x)&&+x<256)){
    $('#lanError').textContent=tr('Zadej místní IP adresu a port.','Enter the local IP address and port.');return;
  }
  location.assign('http://'+ip+':'+port+'/');
}
export function network(){
  Sit.odpoj=stop;
  Sit.posli=z=>{
    if(room)room.message(0,z);
    else if(guest?.ch.readyState==='open')guest.ch.send(JSON.stringify(z));
  };
  document.addEventListener('click',e=>{if(e.target.id==='invite'&&room)invite(true,N.jm)});
  Menu.sit=async()=>{
    stop();
    $('#menu').innerHTML=`<section class="lanbox stranka">
      <button class="tl exit" data-a="zpet">${tr('Zpět','Back')}</button>
      <h2>${tr('Hra po síti','LAN game')}</h2>
      <label>${tr('Tvé jméno','Your name')}<input type="text" id="nick" maxlength="24"></label>
      <h3>${tr('Dva prohlížeče, jedna síť','Browsers on the same network')}</h3>
      <p>${tr('Hostitel založí hru a v předsálí vybere Pozvat hráče. Spoluhráč vloží pozvánku, vytvoří odpověď a pošle ji zpátky. Hostitel ji potvrdí tlačítkem Spojit.','Create a game, then choose Invite player. Your teammate pastes the invitation here and sends an answer back. The host pastes the answer and clicks Connect.')}</p>
      <button id="host" class="tl hl">${tr('Založit hru','Host game')}</button>
      <button id="join" class="tl">${tr('Přijmout pozvánku','Accept invitation')}</button>
      <details><summary>${tr('Připojit se k počítačové verzi přes IP','Join a desktop host by IP')}</summary>
      <p>${tr('Zadej adresu z předsálí hostitele. Otevřeš jeho místní web přes HTTP. Tam vyber Hra po síti a připoj se k jeho hře. Použij jen vlastní důvěryhodnou síť.','Enter the address shown in the host lobby. On the local HTTP page open LAN game and join the match. Only use a trusted network.')}</p>
      <input id="ip" aria-label="IP" placeholder="192.168.1.20:27960"><button class="tl" id="pc">${tr('Otevřít místní hru','Open local game')}</button></details>
      <output id="lanError"></output></section>`;
    $('#nick').value=N.jm;
    const name=()=>{N.jm=$('#nick').value.trim()||tr('Hráč','Player');pis('nastaveni',N);return N.jm};
    $('[data-a=zpet]').onclick=()=>Menu.hlavni();
    $('#host').onclick=()=>{
      const jm=name();Menu.cekej();
      room=new Room(Menu.vychozi(),jm,VERZE,z=>consume(JSON.parse(JSON.stringify(z))));
    };
    $('#join').onclick=()=>invite(false,name());
    $('#pc').onclick=desktop;
  };
}
