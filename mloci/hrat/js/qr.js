import qrcode from '../vendor/qrcode.js';
import { english } from './jazyk.js';

export function nakresli(canvas, text) {
  const qr = qrcode(0, text.length < 180 ? 'Q' : 'M');
  qr.addData(text, 'Byte');
  qr.make();
  const n = qr.getModuleCount(), size = Math.max(4, Math.floor(850 / (n + 8)));
  canvas.width = canvas.height = size * (n + 8);
  const c = canvas.getContext('2d');
  c.fillStyle = '#fff';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.fillStyle = '#04121a';
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(qr.isDark(y,x))
    c.fillRect((x+4)*size,(y+4)*size,size,size);
}

export function pozvanky(adresy) {
  const box=document.querySelector('#lanqr');
  if(!box)return;
  for(const adr of new Set(adresy || [])){
    if(!/^(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}:\d{1,5}$/.test(adr))continue;
    const d=document.createElement('details'), label=document.createElement('summary');
    label.textContent='QR · '+adr;
    const img=document.createElement('canvas');
    img.style.cssText='width:min(270px,75vw);display:block;margin:10px auto;image-rendering:pixelated';
    d.style.cssText='cursor:pointer;color:#ffda91;padding:6px';
    d.ontoggle=()=>{if(d.open)nakresli(img,'http://'+adr+'/#lan')};
    d.append(label,img,english?'Scan with a phone on this Wi-Fi and choose Connect.':'Na stejné Wi-Fi načti kód fotoaparátem a zvol Připojit.');
    box.append(d);
  }
}
