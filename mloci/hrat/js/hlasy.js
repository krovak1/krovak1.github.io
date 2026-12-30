import { english } from './jazyk.js';
const odkazy = new Map();
export const nahravka = id => english ? odkazy.get(id) : `assets/dabing/${id}.mp3`;
export async function nactiBanku() {
  if (!english) return new Set(await fetch('assets/dabing/seznam.json').then(r=>r.json()).catch(()=>[]));
  const index = await fetch('assets/english/index.json').then(r=>r.json()).catch(()=>[]);
  await Promise.all(index.map(async (b,i) => {
    try {
      const r = await fetch(`assets/english/${i}.bin`);
      if (!r.ok) return;
      const data = await r.blob();
      if (data.size !== b.bytes) return;
      for (const [id,start,end] of b.lines) {
        odkazy.set(id, URL.createObjectURL(data.slice(start,end,'audio/mpeg')));
      }
    } catch { /* Missing audio falls back to system speech or subtitles. */ }
  }));
  return new Set(odkazy.keys());
}
