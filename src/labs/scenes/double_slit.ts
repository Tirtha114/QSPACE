// The double slit: a source, a plate with one or two slits, and a screen that collects one dot at a time.
// The wave between them is the real sum over the slits, computed on the graphics card from the lab's own numbers.
import { THREE, mat, v3, type Bench } from "../bench";

export interface S { lam: number; d: number; w: number; both: boolean; Y: number | null; ys: number[]; I: number[] }
const K = 0.36, L1 = 10, L2 = 30, X0 = -7.4, H = 1.25;     // lab units → bench units, source–plate–screen distances, source position, beam height

export function build(b: Bench, s0: S) {
  b.table(26, 14); b.view(-0.62, 0.52, 17.5, [0, 0.7, 0]);
  const xp = X0 + L1 * K, xs = X0 + (L1 + L2) * K;
  // source
  b.cyl(0.62, 1.7, mat.steel(), [X0 - 1.15, H, 0], undefined, "x"); b.cyl(0.78, 0.16, mat.dark(), [X0 - 0.35, H, 0], undefined, "x"); b.cyl(0.34, 0.5, mat.brass(), [X0 - 0.15, H, 0], undefined, "x", 0.12);
  b.post(X0 - 1.6, 0, H - 0.55); b.post(X0 - 0.8, 0, H - 0.55); b.cable([X0 - 2, H, 0], [X0 - 3, 0.05, -2.4], 0.3);
  b.halo([X0 + 0.12, H, 0], 0x7fd0ff, 1.5);
  // plate: three pieces whose edges move, and a shutter
  const metal = mat.dark(), piece = () => b.box(0.14, 2.3, 1, metal, [xp, 1.2, 0], undefined, 0.02), pl = [piece(), piece(), piece()], shut = b.box(0.08, 2.1, 1, mat.paint(0xb63f4d), [xp + 0.16, 1.2, 0], undefined, 0.02);
  for (const z of [-5.05, 5.05]) b.box(0.4, 2.6, 0.22, mat.black(), [xp, 1.3, z]);
  b.box(0.42, 0.16, 10.3, mat.black(), [xp, 0.08, 0]);
  // screen
  const film = b.film(10.1, 2.3, 1100, "#03100c"); film.obj.position.set(xs, 1.35, 0); film.obj.rotation.y = -Math.PI / 2; b.add(film.obj);
  b.box(0.16, 2.6, 10.5, mat.black(), [xs + 0.1, 1.33, 0]); for (const z of [-4.4, 4.4]) b.post(xs + 0.3, z, 1);
  const pin = b.group(); b.rod([0, 0, 0], [0, 0.55, 0], 0.03, mat.glow(0xff5a6e, 1.4), pin); b.ball(0.1, mat.glow(0xff5a6e, 1.6), [0, 0.6, 0], pin); pin.position.set(xs - 0.02, 2.52, 0);
  // the wave
  const N = 14, wave = new THREE.ShaderMaterial({
    uniforms: { k: { value: 1 }, t: { value: 0 }, d: { value: 3 }, w: { value: 0.5 }, two: { value: 1 }, col: { value: new THREE.Color(0x49b4ff) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: "varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float k,t,d,w,two;uniform vec3 col;varying vec2 p;
      void main(){float a=0.,c=0.;
        if(p.x<${L1.toFixed(1)}){float r=length(p);a=cos(k*r-t);c=sin(k*r-t);float e=.85*smoothstep(0.,1.2,r)/(1.+.05*r);a*=e;c*=e;}
        else{for(int s=0;s<2;s++){if(s==1&&two<.5)break;float o=s==0?d*.5:-d*.5;for(int i=0;i<${N};i++){float q=o+w*((float(i)+.5)/${N}.-.5);float r1=length(vec2(${L1.toFixed(1)},q)),r=length(vec2(p.x-${L1.toFixed(1)},p.y-q));float f=k*(r1+r)-t,g=1./sqrt(1.+r*.35);a+=cos(f)*g;c+=sin(f)*g;}}
          a/=${N}.;c/=${N}.;a*=1.15;c*=1.15;}
        float I=a*a+c*c,edge=smoothstep(14.,11.,abs(p.y));float v=(.10+.9*smoothstep(-.3,1.,a/(sqrt(I)+.001)))*I*.62*edge;
        gl_FragColor=vec4(col*v+vec3(.6,.8,1.)*v*v*.35,v);
        #include <colorspace_fragment>
      }` });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(L1 + L2, 28, 1, 1).translate((L1 + L2) / 2, 0, 0), wave); sheet.rotation.x = -Math.PI / 2; sheet.scale.setScalar(K); sheet.position.set(X0, H, 0); b.add(sheet);
  const m = b.meter([xs - 3.2, 0, -6], 0.35, "Hits on the screen", 2.6, 1.5);
  b.tag([X0 - 1, H + 0.6, 0], "Source"); b.tag([xp, 2.4, 1.8], "Plate with slits"); b.tag([xs, 2.5, -3.2], "Screen"); b.tag(pin.position.clone().add(v3(0, 0.6, 0)), "Your detector", 22, () => s.Y !== null);
  const tag = b.tags[b.tags.length - 1];
  let s = s0, cdf: number[] = [], n = 0, due = 0, key = "";
  const drop = () => { const u = Math.random() * cdf[cdf.length - 1]; let lo = 0, hi = cdf.length - 1; while (lo < hi) { const q = (lo + hi) >> 1; if (cdf[q] < u) lo = q + 1; else hi = q; } const v = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; film.hit((-(s.ys[lo] + (Math.random() - 0.5) * (s.ys[1] - s.ys[0])) * K) / 5.05, v * 0.9, "165,255,205", 4.2, 0.62); n++; };
  return {
    update(q: S) {
      s = q; const u = wave.uniforms; u.k.value = (2 * Math.PI) / s.lam; u.d.value = s.d; u.w.value = s.w; u.two.value = s.both ? 1 : 0;
      const cut = [-5.05, (-s.d / 2 - s.w / 2) * K, (-s.d / 2 + s.w / 2) * K, (s.d / 2 - s.w / 2) * K, (s.d / 2 + s.w / 2) * K, 5.05];
      pl.forEach((p, i) => { const a = cut[2 * i], e = cut[2 * i + 1]; p.scale.z = Math.max(1e-3, e - a); p.position.z = -(a + e) / 2; });
      shut.visible = !s.both; shut.scale.z = s.w * K + 0.3; shut.position.z = (s.d / 2) * K;
      pin.visible = s.Y !== null; if (s.Y !== null) { pin.position.z = -s.Y * K; tag.at.set(pin.position.x, 3.1, pin.position.z); }
      const k = [s.lam, s.d, s.w, s.both].join(); if (k !== key) { key = k; let t = 0; cdf = s.I.map((v) => (t += v)); film.wipe(); n = 0; for (let i = 0; i < 260; i++) drop(); }
    },
    tick(t: number, dt: number) { wave.uniforms.t.value = t * 5; due += dt * (n < 4000 ? 110 : 0); while (due > 1) { drop(); due--; } m.say(String(n), "one at a time"); },
  };
}
