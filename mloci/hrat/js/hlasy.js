import { english } from './jazyk.js';
const odkazy = new Map();
export const nahravka = id => odkazy.get(id);
export async function nactiBanku() {
  const root = english ? 'assets/english' : 'assets/dabing';
  const index = await fetch(`${root}/index.json`).then(r=>r.json()).catch(()=>[]);
  await Promise.all(index.map(async (b,i) => {
    try {
      const r = await fetch(`${root}/${i}.bin`);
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
