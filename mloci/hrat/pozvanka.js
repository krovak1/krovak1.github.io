import { nakresli } from './js/qr.js';
import { english } from './js/jazyk.js';
const tr=(a,b)=>english?b:a;
const prefix='MLOCI14:';
export async function encode(code){
  if(!globalThis.CompressionStream)return code;
  const stream=new Blob([atob(code.slice(6))]).stream().pipeThrough(new CompressionStream('deflate'));
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  return prefix+btoa(String.fromCharCode(...bytes));
}
export async function decode(data){
  if(data.startsWith('MLOCI-'))return data;
  if(!data.startsWith(prefix)||data.length>3000)throw Error();
  const bytes=Uint8Array.from(atob(data.slice(prefix.length)),c=>c.charCodeAt(0));
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  const chunks=[];
  let size=0;
  const reader=stream.getReader();
  while(true){
    const {value,done}=await reader.read();
    if(done)break;
    if((size+=value.length)>23500){await reader.cancel();throw Error()}
    chunks.push(value);
  }
  return 'MLOCI-'+btoa(await new Blob(chunks).text());
}
export async function display(holder,code){
  const img=document.createElement('canvas');
  img.setAttribute('aria-label',tr('Síťový QR kód','LAN QR code'));
  try{
    nakresli(img,await encode(code));
    holder.replaceChildren(img);
  }catch{holder.textContent=tr('Pro tuto pozvánku použij textový kód.','Please use the text code for this invitation.')}
}
export async function scan(file,box,status){
  if(!file)return;
  status(tr('Načítám QR…','Reading QR…'));
  try{
    if(file.size>25000000)throw Error();
    await import('./vendor/jsQR.js');
    const bitmap=await createImageBitmap(file);
    const scale=Math.min(1,1750/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');
    const w=canvas.width=Math.round(bitmap.width*scale),h=canvas.height=Math.round(bitmap.height*scale);
    const ctx=canvas.getContext('2d');
    ctx.drawImage(bitmap,0,0,w,h);
    bitmap.close();
    const qr=globalThis.jsQR(ctx.getImageData(0,0,w,h).data,w,h,{inversionAttempts:'dontInvert'});
    box.value=await decode(qr.data);
    status(tr('QR načten. Potvrď spojení nebo vytvoř odpověď.','QR loaded. Connect or create an answer.'));
  }catch{status(tr('QR nelze přečíst. Vyfoť celý kód zpříma nebo vlož text.','Could not read the QR. Try a straight-on photo or paste the text.'))}
}
