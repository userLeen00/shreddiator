// Small tools shared by all the places: steel geometry, light rooms for reflections, hot cut edges, sparks.
import * as THREE from 'three';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); }, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); }, span = (t, a, b) => clamp((t - a) / (b - a));
export const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

// smooth keys that never overshoot: [t, ...channels]
export function track(keys) {
  const n = keys.length, c = keys[0].length - 1, T = keys.map(k => k[0]), M = [];
  for (let j = 1; j <= c; j++) { const d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((keys[i + 1][j] - keys[i][j]) / (T[i + 1] - T[i])); m[0] = 0; m[n - 1] = 0; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (T[i + 1] - T[i - 1]) / ((2 * T[i + 1] - T[i] - T[i - 1]) / d[i - 1] + (T[i + 1] + T[i] - 2 * T[i - 1]) / d[i]); M.push(m); }
  return t => { if (t <= T[0]) return keys[0].slice(1); if (t >= T[n - 1]) return keys[n - 1].slice(1); let i = 0; while (t > T[i + 1]) i++; const h = T[i + 1] - T[i], u = (t - T[i]) / h, u2 = u * u, u3 = u2 * u; return M.map((m, q) => (2 * u3 - 3 * u2 + 1) * keys[i][q + 1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * keys[i + 1][q + 1] + (u3 - u2) * h * m[i + 1]); };
}

export class Pile {
  constructor(scale = 0.25) { this.p = []; this.n = []; this.u = []; this.c = []; this.scale = scale; }
  add(geo, {x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, tint = 1, uvo = null, turn = false} = {}) {
    if (geo.index) geo = geo.toNonIndexed(); const s = this.scale, m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)), N = new THREE.Matrix3().getNormalMatrix(m), a = geo.attributes.position, b = geo.attributes.normal, v = new THREE.Vector3(), w = new THREE.Vector3(), o = uvo || [Math.sin(x * 12.9 + z * 4.1) * 3, Math.sin(y * 7.7 + x) * 3];
    for (let i = 0; i < a.count; i += 3) { let nx = 0, ny = 0, nz = 0; for (let j = 0; j < 3; j++) { w.fromBufferAttribute(b, i + j); nx += w.x; ny += w.y; nz += w.z; } nx = Math.abs(nx); ny = Math.abs(ny); nz = Math.abs(nz);
      for (let j = 0; j < 3; j++) { v.fromBufferAttribute(a, i + j); w.fromBufferAttribute(b, i + j).applyMatrix3(N); let q = nz >= nx && nz >= ny ? [v.x, v.y] : nx >= ny ? [v.z, v.y] : [v.x, v.z]; if (turn) q = [q[1], q[0]]; this.u.push(q[0] * s + o[0], q[1] * s + o[1]); v.applyMatrix4(m); this.p.push(v.x + x, v.y + y, v.z + z); this.n.push(w.x, w.y, w.z); this.c.push(tint, tint, tint); } }
    return this;
  }
  box(w, h, d, o) { return this.add(bevelBox(w, h, d), o); }
  mesh(mat, shadow = true) { const g = new THREE.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); f('color', this.c, 3); const m = new THREE.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
export function bevelBox(w, h, d, b = Math.min(0.035, w * 0.2, h * 0.2, d * 0.2)) { const s = new THREE.Shape(), x = w / 2 - b, y = h / 2 - b; s.moveTo(-x, -y - b); s.lineTo(x, -y - b); s.lineTo(x + b, -y); s.lineTo(x + b, y); s.lineTo(x, y + b); s.lineTo(-x, y + b); s.lineTo(-x - b, y); s.lineTo(-x - b, -y); s.closePath(); const g = new THREE.ExtrudeGeometry(s, {depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 1}); g.translate(0, 0, -d / 2 + b); return g; }
export const shapeOf = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
export const pathOf = pts => { const s = new THREE.Path(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };

// a room of lamps for the steel to reflect: [colour, power, x, y, z, w, h, d]
export function room(R, bg, boxes, blur = 0.01) {
  const s = new THREE.Scene(); s.background = new THREE.Color(...bg); for (const [c, k, x, y, z, w, h, d] of boxes) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k)})); m.position.set(x, y, z); s.add(m); }
  const p = new THREE.PMREMGenerator(R), t = p.fromScene(s, blur).texture; p.dispose(); return t;
}

export const HEAT = `vec3 heat(float h){ h=clamp(h,0.,1.); vec3 c=mix(vec3(.0),vec3(.75,.05,.015),smoothstep(0.,.3,h)); c=mix(c,vec3(1.9,.42,.06),smoothstep(.28,.6,h)); c=mix(c,vec3(3.2,2.1,1.0),smoothstep(.58,.82,h)); return mix(c,vec3(5.,4.7,4.2),smoothstep(.82,1.,h)); }`;

// the cut: a kerf that follows each outline, and the thickness of the plate behind it. "s" is when the weapon passes.
export function kerf(polys, depth, wd, gapless = false) {
  const p = [], n = [], s = [], kind = [], ends = []; const N = polys.length;
  polys.forEach((poly, i) => {
    let L = 0; const len = poly.map((a, j) => { const b = poly[(j + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); L += l; return l; }); let q = 0; const t0 = i / N * 0.86, t1 = t0 + 0.14; ends.push({t0, t1, poly, len, L});
    let area = 0; poly.forEach((a, j) => { const b = poly[(j + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1]; }); const sg = Math.sign(area);
    poly.forEach((a, j) => { const b = poly[(j + 1) % poly.length], l = len[j], dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, nx = dy * sg, ny = -dx * sg, sa = mix(t0, t1, q / L), sb = mix(t0, t1, (q + l) / L); q += l; const e = wd / 2;
      const quad = (P, no, k) => { for (const [v, t] of [[0, 0], [1, 1], [2, 1], [0, 0], [2, 1], [3, 0]]) { p.push(...P[v]); n.push(...no); s.push(t ? sb : sa); kind.push(k); } };
      quad([[a[0] - nx * e - dx * e, a[1] - ny * e - dy * e, 0.006], [b[0] - nx * e + dx * e, b[1] - ny * e + dy * e, 0.006], [b[0] + nx * e + dx * e, b[1] + ny * e + dy * e, 0.006], [a[0] + nx * e - dx * e, a[1] + ny * e - dy * e, 0.006]], [0, 0, 1], 0);
      quad([[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], -depth], [a[0], a[1], -depth]], [-nx, -ny, 0], 1); });
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(s, 1)); g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 1));
  const mat = new THREE.ShaderMaterial({side: THREE.DoubleSide, uniforms: {cut: {value: 0}, warm: {value: 1}, base: {value: new THREE.Color(0x8d949b)}}, vertexShader: 'attribute float s,kind;varying float vs,vk;varying vec3 vn,vp;void main(){vs=s;vk=kind;vn=normalize(mat3(modelMatrix)*normal);vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float cut,warm;uniform vec3 base;varying float vs,vk;varying vec3 vn,vp;${HEAT}
    void main(){float age=cut-vs;if(age<0.)discard;float h=exp(-age*5.5);float lit=.25+.75*pow(max(dot(vn,normalize(vec3(-.3,.8,.5))),0.),1.5);float ln=.85+.15*sin(vp.z*90.+vp.x*7.);
    if(vk<.5&&h<.05)discard;vec3 c=vk>.5?base*lit*ln*mix(1.,.35,clamp(-vp.z*1.2,0.,1.)):vec3(.02);
    gl_FragColor=vec4(c*(1.-h*.8)+heat(h*(vk>.5?1.:.98))*warm,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; return {mesh, ends, mat, at(e, u) { let d = span(u, e.t0, e.t1) * e.L; for (let j = 0; j < e.poly.length; j++) { if (d <= e.len[j]) { const a = e.poly[j], b = e.poly[(j + 1) % e.poly.length], k = d / e.len[j]; return [mix(a[0], b[0], k), mix(a[1], b[1], k)]; } d -= e.len[j]; } return e.poly[0]; }};
}

// sparks: short bright streaks that fall, bounce once and cool from white to red
export class Sparks {
  constructor(n) {
    this.n = n; this.i = 0; this.live = 0; this.P = new Float32Array(n * 3).fill(-999); this.V = new Float32Array(n * 3); this.L = new Float32Array(n * 2); this.floor = -1e9;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 0, 1, 0], 3)); this.a = new THREE.InstancedBufferAttribute(this.P, 3); this.b = new THREE.InstancedBufferAttribute(this.V, 3); this.c = new THREE.InstancedBufferAttribute(this.L, 2); g.setAttribute('ip', this.a); g.setAttribute('iv', this.b); g.setAttribute('il', this.c); g.instanceCount = n;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {w: {value: 0.012}}, vertexShader: `attribute vec3 ip,iv;attribute vec2 il;uniform float w;varying float h;varying float x;void main(){h=il.x/max(il.y,.001);x=position.x;vec4 a=modelViewMatrix*vec4(ip,1.),b=modelViewMatrix*vec4(ip-iv*.035,1.);vec2 d=a.xy/-a.z-b.xy/-b.z;d=length(d)<1e-5?vec2(0,1):normalize(d);vec4 q=mix(b,a,position.x);q.xy+=vec2(-d.y,d.x)*position.y*w*(.4+.6*position.x)*clamp(-a.z*.16,.5,2.6);gl_Position=il.x<=0.?vec4(2,2,2,1):projectionMatrix*q;}`,
      fragmentShader: `varying float h,x;${HEAT}void main(){gl_FragColor=vec4(heat(.25+h*.8)*x*min(1.,h*3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9;
  }
  emit(x, y, z, dx, dy, dz, count, speed, spread = 0.5, life = 0.7) { for (let k = 0; k < count; k++) { const i = this.i = (this.i + 1) % this.n, q = speed * (0.35 + Math.random()); this.P.set([x, y, z], i * 3); this.V.set([(dx + (Math.random() - 0.5) * 2 * spread) * q, (dy + (Math.random() - 0.5) * 2 * spread) * q, (dz + (Math.random() - 0.5) * 2 * spread) * q], i * 3); const l = life * (0.4 + Math.random()); this.L.set([l, l], i * 2); } this.live = 1; }
  step(dt) { if (!this.live) return; let on = 0; const {P, V, L} = this; for (let i = 0; i < this.n; i++) { if (L[i * 2] <= 0) continue; on++; L[i * 2] -= dt; const j = i * 3; V[j + 1] -= 13 * dt; P[j] += V[j] * dt; P[j + 1] += V[j + 1] * dt; P[j + 2] += V[j + 2] * dt; if (P[j + 1] < this.floor && V[j + 1] < 0) { P[j + 1] = this.floor; V[j + 1] *= -0.38; V[j] *= 0.6; V[j + 2] *= 0.6; } } this.live = on; this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true; }
}

// THE SHRED: the finished screen as sheet steel, torn in strips from the weapon outward, curling, cooling and dropping
export function shredder(cols) {
  const rows = 46, p = [], uv = [], id = [], ix = []; for (let c = 0; c < cols; c++) { const o = p.length / 3; for (let r = 0; r <= rows; r++) for (let q = 0; q < 3; q++) { p.push(q / 2 - 0.5, r / rows, 0); uv.push(q / 2, r / rows); id.push(c); } for (let r = 0; r < rows; r++) for (let q = 0; q < 2; q++) { const a = o + r * 3 + q; ix.push(a, a + 1, a + 4, a, a + 4, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('id', new THREE.Float32BufferAttribute(id, 1)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({side: THREE.DoubleSide, uniforms: {page: {value: null}, k: {value: 0}, size: {value: new THREE.Vector2()}, n: {value: cols}, steel: {value: null}, hit: {value: 0.5}},
    vertexShader: `attribute float id;uniform float k,n,hit;uniform vec2 size;varying vec2 vu,vp;varying vec3 vn;varying float front,age,cool;
    float h1(float x){return fract(sin(x*91.7)*4375.5);}
    void main(){float cx=(id+.5)/n,d=abs(cx-hit),r=h1(id),r2=h1(id+7.);float st=d*.62+r*.05;float q=clamp((k-st)/.40,0.,1.);
      front=q*1.12*size.y;float y=position.y*size.y,a=max(front-y,0.);age=front-y;float R=size.y*(.10+.07*r);float sd=r2<.5?1.:.82;float an=min(a/R,5.6)*sd;float tail=max(a-5.6*R,0.);
      vec3 pos=vec3(0.,y,0.);if(a>0.){pos.y=front-R*sin(an)*1.-tail*cos(an);pos.z=R*(1.-cos(an))*.95+tail*sin(an)*.3;}
      float fl=clamp((k-st-.34)/.42,0.,1.);fl=fl*fl;float tw=(r-.5)*2.2*fl+(r2-.5)*.7*smoothstep(0.,1.,a/size.y);float wd=size.x/n;float px=position.x*wd;
      vec3 nn=vec3(0.,-sin(an)*-1.,cos(an));pos.x=px*cos(tw);pos.z+=px*sin(tw);nn=vec3(-sin(tw)*nn.z,nn.y,nn.z*cos(tw));
      pos.y-=fl*size.y*(1.5+r2*.7);pos.z+=fl*size.y*.25*r;pos.x+=(cx-.5)*size.x+(cx-hit)*size.x*.22*fl+(r-.5)*wd*.8*fl;
      pos.xy-=vec2(0.,size.y*.5);vn=normalize(nn);vp=vec2(position.x+.5,position.y);vu=vec2((id+uv.x)/n,uv.y);cool=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);}`,
    fragmentShader: `uniform sampler2D page,steel;uniform float k,n;uniform vec2 size;varying vec2 vu,vp;varying vec3 vn;varying float front,age,cool;${HEAT}
    void main(){float y=vp.y*size.y;float torn=smoothstep(0.,.02*size.y,age);float j=(texture2D(steel,vec2(vu.x*3.,vp.y*5.)).r-.5)*.16+.045;float e=min(vp.x,1.-vp.x);if(torn>0.&&e<j*torn*.9)discard;
      vec3 c=pow(texture2D(page,vu).rgb,vec3(2.2));vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;vec3 st=texture2D(steel,vec2(vu.x*4.,vp.y*3.)).rgb;float sh=.42+.58*abs(N.z);float gl=pow(max(dot(N,normalize(vec3(-.25,.75,.6))),0.),7.);
      if(gl_FrontFacing){c=mix(c,c*sh+gl*.5*st.r,torn);}else{float b=abs(N.y);c=st*st*(.12+.75*pow(1.-abs(b-.55),4.)+gl*.8);}
      float a=max(age,0.)/size.y;float edge=smoothstep(j+.17,j,e);float h=torn*edge*exp(-a*2.6)*(1.-smoothstep(.75,1.,cool)*.75);h=max(h,torn*exp(-a*34.)*.85*(1.-step(.999,cool)));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,min(heat(h*.92),vec3(1.)),smoothstep(.04,.4,h));}`}));
  m.frustumCulled = false; m.renderOrder = 5; return m;
}
