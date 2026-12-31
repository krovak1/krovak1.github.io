import { english } from './jazyk.js';
const odkazy = new Map();
export const nahravka = id => odkazy.get(id);

async function load(url, read) {
  for(let i=0;i<2;i++){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try {
      const r=await fetch(url,{signal:controller.signal,cache:i?'reload':'default'});
      if(!r.ok) throw Error(String(r.status));
      return await read(r);
    } catch (e) {
      if(i) console.warn('Dabing',url,e);
    } finally { clearTimeout(timeout); }
  }
}

export async function nactiBanku(ready=new Set()) {
  const root = english ? 'assets/english' : 'assets/dabing';
  const index = await load(root+'/index.json',async r=>{
    const v=await r.json();
    if(!Array.isArray(v)||!v.length)throw Error('index');
    return v;
  });
  await Promise.all((index||[]).map(async (b,i) => {
    const data=await load(root+'/'+i+'.bin',async r=>{
      const v=await r.blob();
      if(v.size!==b.bytes)throw Error('size');
      return v;
    });
    if(!data)return;
    for(const [id,start,end] of b.lines){
      if(!odkazy.has(id))odkazy.set(id,URL.createObjectURL(data.slice(start,end,'audio/mpeg')));
      ready.add(id);
    }
  }));
  return ready;
}
