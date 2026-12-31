// Vykreslení jednotek a budov: instancované díly, animace, kráčení s inverzní kinematikou, společný PBR materiál rasy.
import * as THREE from 'three';
import { Dil, LATKY, okluze, geometrie } from './stavebnice.js';
import { remaster } from './remaster.js';
import { MJ } from './jednotkyM.js';
import { MB } from './budovyM.js';
import { D } from '../sim/data.js';
export const U = { uCas: { value: 0 }, uPrach: { value: new THREE.Color('#8a7a5c') } };
const V3 = THREE.Vector3, M4 = THREE.Matrix4;
export function materialRasy(r, tex, bud = false) {
  const detail = tex(r + (bud ? '_base' : '_arm'));
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1 }), P = tex(r + '_p'), Q = tex(r + '_q'), hustota = { lide: .3, mloci: .34, zahr: .2 }[r];
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { tFine: { value: detail }, tP: { value: P }, tQ: { value: Q }, ...U });
    s.vertexShader = 'attribute vec4 aB,aM; attribute vec3 iT; attribute vec4 iS; varying vec3 vO,vON,vT; varying vec4 vB,vM,vS; varying mat3 vR; varying float vWY,vY0;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vO=position; vON=normal; vB=aB; vM=aM; vT=iT; vS=iS; vR=mat3(1.); vWY=position.y; vY0=0.;
      #ifdef USE_INSTANCING
      vR=mat3(instanceMatrix); float sk_=length(vR[0]); vR/=sk_; vO*=sk_; vec4 wq=instanceMatrix*vec4(position,1.); vWY=wq.y;
      #endif
      vR=mat3(viewMatrix)*vR;`);
    s.fragmentShader = `uniform sampler2D tP,tQ,tFine; uniform float uCas; uniform vec3 uPrach; varying vec3 vO,vON,vT; varying vec4 vB,vM,vS; varying mat3 vR; varying float vWY,vY0;
      vec3 gP,gN; float gAO,gDet,gZl; float hs(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\n` + s.fragmentShader
      .replace('#include <map_fragment>', `
      if(vS.x<900.){ float y=vS.x-vWY; if(y<0.) discard; }
      if(vS.w>.01){ if(mod(gl_FragCoord.x+gl_FragCoord.y,2.)<1.) discard; }
      { vec3 n0=normalize(vON), w=pow(abs(n0),vec3(6.)); w/=w.x+w.y+w.z; float h=${hustota.toFixed(3)}; vec2 ux=vO.zy*h, uy=vO.xz*h, uz=vO.xy*h;
        vec3 px=texture2D(tP,ux).rgb, py=texture2D(tP,uy).rgb, pz=texture2D(tP,uz).rgb; gP=px*w.x+py*w.y+pz*w.z;
        vec3 qx=texture2D(tQ,ux).rgb, qy=texture2D(tQ,uy).rgb, qz=texture2D(tQ,uz).rgb; float density=${bud ? '1.28' : '2.42'};
        vec4 ax=texture2D(tFine,ux*density),ay=texture2D(tFine,uy*density),az=texture2D(tFine,uz*density);
        vec4 grain=ax*w.x+ay*w.y+az*w.z;
        gP.r=mix(gP.r,.84,.38)*(.74+.57*grain.b);
        gP.g=mix(gP.g,grain.a,.34);
        gP.b*=.47;
        qx.xy=.5+(qx.xy-.5)*.51+(ax.xy-.5)*.84;
        qy.xy=.5+(qy.xy-.5)*.51+(ay.xy-.5)*.84;
        qz.xy=.5+(qz.xy-.5)*.51+(az.xy-.5)*.84;
        float tm=step(.501,vM.w); gDet=tm>.5?(vM.w-.502)*2.02:vM.w*2.02; gDet=clamp(gDet,0.,1.);
        vec2 a=(qx.xy*2.-1.)*gDet, b=(qy.xy*2.-1.)*gDet, c=(qz.xy*2.-1.)*gDet; gN=normalize(n0+vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z);
        gAO=mix(1.,qx.b*w.x+qy.b*w.y+qz.b*w.z,gDet)*vB.a; vec3 bz=vB.rgb*vB.rgb; bz=mix(bz,vT,tm); gP=mix(vec3(.9,vM.y,0.),gP,gDet); gZl=gP.b*gDet;
        diffuseColor.rgb=bz*gP.r*1.14;
        // Wet skin with an olive dorsal gradient, cooler blue steel and iridescent porcelain.
        ${r==='mloci' ? 'diffuseColor.rgb*=mix(vec3(.74,1.02,1.14),vec3(1.19,1.19,.84),smoothstep(-.4,.95,n0.y));' :
           r==='lide' ? 'diffuseColor.rgb*=mix(vec3(.72,.86,1.07),vec3(1.08,1.06,1.),smoothstep(-.7,.76,n0.y));' :
           'diffuseColor.rgb*=mix(vec3(.66,.62,1.08),vec3(1.12,1.03,1.),smoothstep(-.44,.95,n0.y));'}
        ${r == 'lide' ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.41,.39)*gP.r,gZl*.75);' : r == 'zahr' ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.46,.13),gZl);' : 'diffuseColor.rgb*=mix(1.,.55,gZl);'}
        float vy=vO.y+${r == 'mloci' ? '.0' : '.0'}; float pr=(1.-smoothstep(.0,1.25,vWY-vS.y))*(.35+.65*gP.g)*${r == 'zahr' ? '.35' : '.8'}; pr*=mix(.4,1.,smoothstep(-.3,.7,n0.y+.35)); diffuseColor.rgb=mix(diffuseColor.rgb,uPrach*gP.r,pr*.29*step(vM.z,.01));
        float sp=smoothstep(.15,.95,vS.z)*smoothstep(.35,.75,gP.g*.5+hs(floor(vO.xy*3.+vO.z*2.))*.35+vS.z*.35); if(vS.z<1.5) diffuseColor.rgb*=1.-.78*sp;
        diffuseColor.rgb*=mix(.46,1.,gAO);
        diffuseColor.rgb+=tm*.104*sqrt(max(vT,vec3(0.))); }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(vM.y,clamp(gP.g*vM.y*${r == 'zahr' ? '3.4' : r == 'mloci' ? '1.5' : '1.45'},.05,1.),gDet); ${r == 'lide' ? 'roughnessFactor=mix(roughnessFactor,.35,gZl*.7);' : r == 'zahr' ? 'roughnessFactor=mix(roughnessFactor,.22,gZl);' : ''}`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=vM.x; ${r == 'lide' ? 'metalnessFactor=mix(metalnessFactor,.9,gZl*.75);' : r == 'zahr' ? 'metalnessFactor=mix(metalnessFactor,1.,gZl);' : ''}`)
      .replace('#include <normal_fragment_maps>', 'normal=normalize(vR*gN); if(!gl_FrontFacing) normal=-normal;')
      .replace('#include <emissivemap_fragment>', `{ float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
        totalEmissiveRadiance+=rim*(vec3(.075,.105,.14)+vT*.105);
        float em=vM.z*6.375*.31; vec3 ec=vB.rgb*vB.rgb; ec*=ec*1.4+.12; { float nv=abs(dot(normal,normalize(vViewPosition))); em*=.35+1.05*nv*nv; } if(vS.z>1.5&&vS.z<2.5) em=0.; totalEmissiveRadiance+=ec*em*(.85+.15*sin(uCas*3.+vO.y*2.)); ${r == 'mloci' ? 'totalEmissiveRadiance+=vec3(.06,.9,.68)*gZl*.17*(.6+.4*sin(uCas*2.+vO.x*1.7+vO.z));' : ''}
        if(vS.x<900.){ float y=vS.x-vWY; totalEmissiveRadiance+=${r == 'lide' ? 'vec3(1.,.55,.15)' : r == 'mloci' ? 'vec3(.1,1.,.75)' : 'vec3(.65,.3,1.)'}*smoothstep(.35,0.,y)*3.; }
        if(vS.z>2.5){ diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.8,1.),.65); totalEmissiveRadiance+=vec3(.12,.25,.5); roughnessFactor=.12; }
        if(vS.w>.01) { vec3 g=vS.w>1.5?vec3(1.,.12,.06):vec3(.15,.9,.5); diffuseColor.rgb=g*.3; totalEmissiveRadiance+=g*.55; } }`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=mix(.25,1.,gAO);');
  }; m.customProgramCacheKey = () => 'rasa' + r; return m;
}
function sestavModel(typ, L, fn) {
  const dily = [], mod = { dily, nohy: null, k: 1 }, m = (an, o = {}) => { const d = new Dil(L, { an, ...o }); dily.push(d); return d; }; m.nohy = (L, o) => { mod.nohy = { L, ...o }; }; m.meritko = k => { mod.k = k; }; fn(m); remaster(typ,dily);
  // One scale for body, attached weapons, IK and the rendered health-bar anchor.
  // Leave the simulation radii and buildings unchanged.
  if (D[typ] && !D[typ].bud) mod.k *= .93;
  const kosti = new Set(), pro = dily.filter(d => d.an != 'kost' && !d.prazdny).map(d => { let s = d.stred || [0, 0, 0]; for (let r = d.rod; r; r = r.rod) s = s.map((v, i) => v + (r.stred?.[i] || 0)); return Object.assign(Object.create(d), { stred: s, P: d.P, N: d.N, puv: d }); }); okluze(pro, !D[typ]?.kl || D[typ].kl != 'vzduch'); for (const d of pro) d.puv.O = d.O; for (const d of dily) if (d.an == 'kost') okluze([d], false);
  const t = dily.find(d => d.an == 'telo'); mod.zvih = t?.zvih || 0; mod.vzn = t?.vzn || 0; for (const d of dily) if (!d.prazdny) d.geo = geometrie(d); let top = 0; for (const d of pro) for (let i = 1; i < d.P.length; i += 3) top = Math.max(top, (d.P[i] + d.stred[1]) * mod.k); mod.vyska = top; for (const d of dily) { d.tri = d.P.length / 9; d.P = d.N = d.C = d.A = d.D = d.O = null; } return mod;
}
const A = new V3(), B = new V3(), Cc = new V3(), X = new V3(), Y = new V3(), Z = new V3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), S1 = new V3(1, 1, 1), NAH = new V3(0, 1, 0);
export class Vojsko {
  constructor(scena, tex, o = {}) { this.scena = scena; this.mat = {}; this.tex = tex; this.mod = new Map(); this.st = new Map(); this.stin = o.stin !== false; this.g = new THREE.Group(); scena.add(this.g); this.cas = 0; this.dt = 0; }
  model(typ) {
    let m = this.mod.get(typ); if (m) return m; const r = D[typ].r, bud = D[typ].bud; m = sestavModel(typ, LATKY[r], (bud ? MB : MJ)[typ]); const key = r+(bud?'_base':'_arm'); this.mat[key] ||= materialRasy(r, this.tex,bud); m.dily = m.dily.filter(d => d.geo); for (const d of m.dily) this.sit(d, bud ? 8 : 16, this.mat[key]); this.mod.set(typ, m); return m;
  }
  sit(d, kap, mat) { const st = d.mesh, i = new THREE.InstancedMesh(d.geo, mat, kap); if (d.geo2) d.geo2.dispose(); const g = d.geo.clone(); d.geo2 = g; i.geometry = g; d.iT = new THREE.InstancedBufferAttribute(new Float32Array(kap * 3), 3); d.iS = new THREE.InstancedBufferAttribute(new Float32Array(kap * 4), 4); g.setAttribute('iT', d.iT); g.setAttribute('iS', d.iS); i.castShadow = this.stin; i.receiveShadow = true; i.frustumCulled = false; if (st) { i.instanceMatrix.array.set(st.instanceMatrix.array); d.iT.array.set(d.sT); d.iS.array.set(d.sS); this.g.remove(st); st.dispose(); } d.sT = d.iT.array; d.sS = d.iS.array; d.mesh = i; d.kap = kap; d.n = 0; i.count = 0; this.g.add(i); return i; }
  zacni(cas, dt) { this.cas = cas; this.dt = dt; for (const m of this.mod.values()) for (const d of m.dily) d.n = 0; }
  vloz(d, M, o) { if (d.n >= d.kap) { const n = d.n; this.sit(d, d.kap * 2, d.mesh.material); d.n = n; } const n = d.n++; M.toArray(d.mesh.instanceMatrix.array, n * 16); d.iT.array[n * 3] = o.t.r; d.iT.array[n * 3 + 1] = o.t.g; d.iT.array[n * 3 + 2] = o.t.b; const s = d.iS.array; s[n * 4] = o.rez ?? 999; s[n * 4 + 1] = o.y; s[n * 4 + 2] = o.zmr ? 3 : o.hurt || 0; s[n * 4 + 3] = o.duch || 0; }
  konec() { for (const m of this.mod.values()) for (const d of m.dily) { const i = d.mesh; i.count = d.n; i.visible = d.n > 0; if (d.n) { for (const a of [i.instanceMatrix, d.iT, d.iS]) { a.clearUpdateRanges(); a.addUpdateRange(0, d.n * a.itemSize); a.needsUpdate = true; } } } if (this.st.size > 1500) for (const [k, s] of this.st) if (this.cas - s.vid > 20) this.st.delete(k); }
  // o: {id, typ, x, y, z, h, v, t: barva, rez, hurt, zmr, duch, n: normála, zem(x,z), cil}
  kresli(o) {
    const m = this.model(o.typ), dt = this.dt, T = this.cas; let s = this.st.get(o.id); if (!s) this.st.set(o.id, s = { x: o.x, z: o.z, f: Math.random() * 6, ry: 0, vv: 0, str: [-9, -9, -9], noh: null, vid: T }); if (o.id < 0) { s.x = o.x; s.z = o.z; } s.vid = T;
    const ux = o.x - s.x, uz = o.z - s.z, ds = Math.min(3, Math.hypot(ux, uz)); s.x = o.x; s.z = o.z; const rych = dt > 0 ? ds / dt : 0; s.ry += (rych - s.ry) * Math.min(1, dt * 9); s.f += ds / m.k; let dv = 0; if (o.v != null) { dv = ((o.v - o.h) % 6.28318 + 9.42478) % 6.28318 - 3.14159; } s.vv += (((dv - s.vv) % 6.28318 + 9.42478) % 6.28318 - 3.14159) * Math.min(1, dt * 10);
    const Q = q1.setFromAxisAngle(NAH, o.h); if (o.n) { q2.setFromUnitVectors(NAH, o.n); Q.premultiply(q2); } if (D[o.typ].kl == 'vzduch') { s.nak = (s.nak || 0) + ((s.ry * .035) - (s.nak || 0)) * Math.min(1, dt * 3); q2.setFromAxisAngle(A.set(1, 0, 0), s.nak); Q.multiply(q2); }
    const druh = D[o.typ], rychlost = Math.min(1,s.ry*.32);
    let krok = 0;
    if (!druh.bud && !o.duch && o.hurt !== 2) {
      const turn = Math.sin(o.h - (s.lastH ?? o.h));
      s.lastH = o.h;
      s.bank = (s.bank || 0) + (Math.max(-.32,Math.min(.32,turn/Math.max(.016,dt)*.07))-(s.bank || 0))*Math.min(1,dt*6);
      const air = druh.kl === 'vzduch' || druh.kl === 'hover';
      const walk = !air && (o.typ==='hana' || druh.r0 < 1 || m.nohy);
      const phase = s.f*2.1;
      const breath = Math.sin(T*2.45+o.id);
      krok = air ? .105*breath : walk ? (.07*Math.abs(Math.sin(phase))*rychlost+.017*breath*(1-rychlost)) : 0;
      const roll = -s.bank * rychlost * (air ? 1 : .22) + (walk ? .044*Math.sin(phase)*rychlost : 0);
      Q.multiply(q2.setFromAxisAngle(A.set(0,0,1),roll));
      if(walk) Q.multiply(q2.setFromAxisAngle(A.set(1,0,0),.061*rychlost+.011*breath));
    }
    let by = o.y + krok + m.vzn + Math.sin(T * 1.9 + o.id) * m.zvih * (m.nohy ? .5 + Math.min(1, s.ry * .3) : 1); if (m.nohy && !(o.rez < 900)) by += this.nohy(m, s, o, ux, uz, dt); const Bm = this._B ||= new M4(); Bm.compose(A.set(o.x, by, o.z), Q, B.setScalar(m.k)); const pohyb = Math.min(1, s.ry * .45);
    for (const d of m.dily) { if (d.an == 'kost') continue; const M = d.M ||= new M4(), R = d.rod ? d.rod.M : Bm, st = d.stred || [0, 0, 0]; let ox = 0, oy = 0, oz = 0; e1.set(0, 0, 0); switch (d.an) {
      case 'vez': case 'trup': e1.y = s.vv; break; case 'koleno': e1.x = Math.max(0,Math.cos(s.f*2.1+d.f))*.68*pohyb; break; case 'noha': e1.x = -Math.sin(s.f * 2.1 + d.f) * d.a * pohyb; oy = Math.max(0, Math.cos(s.f * 2.1 + d.f)) * .1 * pohyb; break; case 'kolo': e1.x = s.f * m.k / d.r; break;
      case 'zpet': case 'hlava': { const t = T - s.str[d.i || 0], k = t < 2 ? Math.exp(-t * 6) * Math.min(1, t * 30) : 0; oz = -(d.sila || 0) * k * (d.an == 'hlava' ? -2 : 1); if (d.an == 'hlava') e1.y = s.vv * .5; else if (!d.rod && d.sila < 0) e1.y = Math.sin(t * 9) * k * .8; break; } case 'klepeto': { const t = T - s.str[0], k = t < .6 ? Math.sin(Math.min(1, t / .5) * Math.PI) : 0; e1.y = d.s * (.15 * Math.sin(T * 1.4 + o.id + d.s) - k * .6); oz = k * .4; break; }
      case 'rotor': { const r = T * d.v * (d.strelba ? (T - s.str[1] < .6 ? 1 : 0) : 1) * (o.duch || o.rez < 900 ? 0 : 1) + o.id; if (d.os == 'x') e1.x = r; else if (d.os == 'z') e1.z = r; else e1.y = r; break; } case 'kyv': { const k = Math.sin(T * d.v + (d.f || 0) + o.id) * d.a; if (d.os == 'y') e1.y = k; else if (d.os == 'posun') oy = k; else { e1.x = k; e1.z = k * .6; } break; }
      case 'ocas': e1.y = Math.sin(T*d.v*.48+s.f*.85+o.id)*d.a*(.46+.76*pohyb) - (s.bank||0)*.62; break; case 'kridlo': e1.z = Math.sin(T * d.v + (d.f || 0) + o.id) * d.a * d.s; break; }
      if(o.zlom && !d.rod){
        const seed=o.id+m.dily.indexOf(d)*1.71;
        const f=Math.max(0,o.zlom-.16-.16*Math.sin(seed))**2;
        e1.z+=f*Math.cos(seed)*.82; e1.x+=f*Math.sin(seed)*.67;
        oy-=f*(.65+Math.abs(st[1]))*.7;
        ox+=Math.sin(seed)*f*.86;
      }
      M.compose(A.set(st[0] + ox, st[1] + oy, st[2] + oz), q2.setFromEuler(e1), S1); M.premultiply(R); this.vloz(d, M, o); }
  }
  strelil(id, i) { const s = this.st.get(id); if (s) s.str[Math.min(2, i)] = this.cas; }
  nohy(m, s, o, ux, uz, dt) { // nohy drží na zemi, dokud se tělo neposune, pak překročí
    const N = m.nohy, k = m.k, sh = Math.sin(o.h), ch = Math.cos(o.h), zem = o.zem || (() => o.y), L = N.L; const sv = (x, z, v) => v.set(o.x + (x * ch + z * sh) * k, 0, o.z + (-x * sh + z * ch) * k); if (!s.noh || Math.hypot(s.noh[0].x - o.x, s.noh[0].z - o.z) > 30) s.noh = L.map(l => { sv(l.d[0], l.d[1], A); return { x: A.x, z: A.z, y: zem(A.x, A.z), t: 1 }; }); const vx = dt ? ux / dt : 0, vz = dt ? uz / dt : 0; let vs = 0, py = 0; s.noh.forEach(n => { if (n.t < 1) vs++; }); const max = Math.max(1, Math.floor(L.length / N.sk));
    L.forEach((l, i) => { const n = s.noh[i]; sv(l.d[0], l.d[1], A); if (n.t >= 1) { const d = Math.hypot(A.x - n.x, A.z - n.z); const pr = s.ry > .3 ? N.krok * .42 : N.krok * .16; if (d > pr * k && vs < max && (s.posl !== i || L.length < 2 || d > N.krok * k)) { n.t = 0; n.ox = n.x; n.oy = n.y; n.oz = n.z; vs++; s.posl = i; } } if (n.t < 1) { const tr = Math.max(.24, Math.min(.75, N.krok * .55 / Math.max(1, s.ry / k) / N.sk * 1.6)); n.t = Math.min(1, n.t + dt / tr); const cx = A.x + vx * tr * .55, cz = A.z + vz * tr * .55, q = n.t * n.t * (3 - 2 * n.t); n.x = n.ox + (cx - n.ox) * q; n.z = n.oz + (cz - n.oz) * q; const g = zem(n.x, n.z); n.y = n.oy + (g - n.oy) * q + Math.sin(n.t * Math.PI) * N.zved * k; if (n.t >= 1) { n.y = g; this.dosl?.(o, n); } } else n.y = zem(n.x, n.z); py += Math.min(n.y, zem(n.x, n.z) + .1) / L.length; });
    const po = s.py = s.py == null ? py - o.y : s.py + (py - o.y - s.py) * Math.min(1, dt * 4);
    L.forEach((l, i) => { const n = s.noh[i]; sv(l.k[0], l.k[2], A); A.y = o.y + po + m.vzn + l.k[1] * k; B.set(n.x, n.y + (l.kotnik || 0) * k, n.z); const a = l.l[0] * k, b = l.l[1] * k; X.subVectors(B, A); let d = X.length(); X.divideScalar(d || 1); const D2 = Math.min(d, (a + b) * .999), ca = Math.max(-1, Math.min(1, (a * a + D2 * D2 - b * b) / (2 * a * D2))), sa = Math.sqrt(1 - ca * ca); if (l.dopredu) Y.set(sh, .15, ch); else Y.set(A.x - o.x + (B.x - A.x) * .3, Math.max(1.5, l.k[1] * k * .8), A.z - o.z + (B.z - A.z) * .3); Y.addScaledVector(X, -Y.dot(X)).normalize(); Cc.copy(A).addScaledVector(X, a * ca).addScaledVector(Y, a * sa); this.kost(l.g[0], A, Cc, Y, k, o); this.kost(l.g[1], Cc, B, Y, k, o); if (l.g[2]) { const M = l.g[2].M ||= new M4(); q2.setFromAxisAngle(NAH, o.h); e1.set(n.t < 1 ? Math.sin(n.t * 6.28) * .35 : 0, 0, 0); q2.multiply(new THREE.Quaternion().setFromEuler(e1)); M.compose(Z.set(n.x, n.y, n.z), q2, X.setScalar(k)); this.vloz(l.g[2], M, o); } }); return po;
  }
  kost(d, a, b, nah, k, o) { const z = this._z ||= new V3(), x = this._x ||= new V3(), y = this._y ||= new V3(), M = d.M ||= new M4(); z.subVectors(b, a).normalize(); x.crossVectors(nah, z).normalize(); y.crossVectors(z, x); M.makeBasis(x.multiplyScalar(k), y.multiplyScalar(k), z.multiplyScalar(k)); M.setPosition(a); this.vloz(d, M, o); }
}
