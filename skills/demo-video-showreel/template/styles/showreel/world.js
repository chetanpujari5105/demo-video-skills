// 3D objects for the showreel, all built in code from product.js. Nothing here keeps its own clock: move things on `tl`.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { distance, drawImage, drawText, outline } from '/shapes.js';

const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .5, metalness: 0, ...o });
export const group = p => { const g = new T.Group(); p?.add(g); return g; };
const mesh = (geo, mat, p) => { const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; p?.add(m); return m; };
const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return picture(c); };
const picture = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t; };
const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);
const slab = (w, h, r) => { const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };
const extrude = (shape, depth, bevel) => toCreasedNormals(new T.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 24 }), .7);
const inside = ([x, y], l) => l.reduce((c, [ax, ay], i) => { const [bx, by] = l[(i + 1) % l.length]; return (ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !c : c; }, false);
const toShapes = loops => loops.filter(l => !l.hole).map(o => { const v = l => l.points.map(p => new T.Vector2(...p)), s = new T.Shape(v(o)); loops.filter(h => h.hole && inside(h.points[0], o.points)).forEach(h => s.holes.push(new T.Path(v(h)))); return s; });

// ---------- things to put in a scene
export async function logo3d(p) { // the real logo on a thick white sticker cut to its outline, 1 unit wide
  const c = await drawImage(B.logo), d = distance(c, 9), o = group(p), k = 1 / c.inner, art = new T.MeshBasicMaterial({ map: picture(c), transparent: true, toneMapped: false, depthWrite: false });
  mesh(extrude(toShapes(outline(d, c.width * .035).filter(l => !l.hole)), .16, .018), std('#ffffff', { roughness: .35 }), o).position.z = -.08;
  [1, -1].forEach(f => { const m = mesh(new T.PlaneGeometry(1, d.h / d.w), art, o); m.position.z = f * .1; m.rotation.y = f < 0 ? Math.PI : 0; m.castShadow = false; }); o.children.forEach(m => { m.scale.multiplyScalar(k); m.position.multiplyScalar(k); }); return o;
}
export function word3d(p, text, color = '#ffffff', { width = 8.4, size = 2.1 } = {}) { // one group per letter, with its resting place in userData.x
  const full = drawText(text, { weight: 900 }).advance, k = Math.min(size, width / full), out = []; let x = 0;
  for (const ch of text) { const c = drawText(ch === ' ' ? 'n' : ch, { weight: 900 }), before = drawText(text.slice(0, text.length ? out.length + 1 : 1), { weight: 900 }).advance, o = group(p);
    if (ch !== ' ') { const g = extrude(toShapes(outline(distance(c, 2))), .3 / c.em, .02 / c.em); g.translate(0, 0, -.15 / c.em); const m = mesh(g, std(color, { roughness: .4, emissive: color, emissiveIntensity: .14 }), o); m.scale.setScalar(c.em * k); m.position.y = (c.dy - .36) * k; }
    o.userData.x = (x + c.dx - full / 2) * k; x = before; out.push(o); }
  return out;
}
export async function blocks(p, name, colors) { // any icon from stage.js as little cubes
  const n = 17, c = document.createElement('canvas'); c.width = c.height = n * 4; const x = c.getContext('2d', { willReadFrequently: true }), i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n * 4}" height="${n * 4}" viewBox="0 0 24 24" fill="#0f0" stroke="#f00" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">${ICONS[name]}</svg>`); await i.decode(); x.drawImage(i, 0, 0);
  const d = x.getImageData(0, 0, n * 4, n * 4).data, px = []; for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) { const k = ((r * 4 + 2) * n * 4 + q * 4 + 2) * 4; if (d[k + 3] > 120) px.push([q, r, d[k] > d[k + 1] ? colors[0] : colors[1]]); }
  const o = group(p), m = new T.InstancedMesh(new T.BoxGeometry(1.002, 1.002, 2.6), std('#fff', { roughness: .65 }), px.length), M = new T.Matrix4(); px.forEach(([q, r, col], j) => { m.setMatrixAt(j, M.makeTranslation(q - n / 2 + .5, n / 2 - r - .5, 0)); m.setColorAt(j, new T.Color(col)); }); m.scale.setScalar(1 / n); m.castShadow = true; o.add(m); return o;
}
export function folder(p) { // hinge.rotation.x opens the front; `beam` is the light coming out
  const o = group(p), s = new T.Shape(); s.moveTo(-1.45, -1.2); s.lineTo(1.45, -1.2); s.quadraticCurveTo(1.65, -1.2, 1.65, -1); s.lineTo(1.65, .95); s.quadraticCurveTo(1.65, 1.15, 1.45, 1.15); s.lineTo(.02, 1.15); s.bezierCurveTo(-.22, 1.15, -.24, 1.42, -.5, 1.42); s.lineTo(-1.43, 1.42); s.quadraticCurveTo(-1.65, 1.42, -1.65, 1.2); s.lineTo(-1.65, -1); s.quadraticCurveTo(-1.65, -1.2, -1.45, -1.2);
  const main = new T.Color(C.main); mesh(extrude(s, .1, .05), std(main.clone().multiplyScalar(.5)), o).position.z = -.34; const hinge = group(o); hinge.position.set(0, -1.22, .02); mesh(extrude(slab(3.36, 2.18, .24), .16, .06), std(main, { roughness: .42 }), hinge).position.y = 1.1;
  const u = { k: { value: 0 }, a: { value: 1 }, ramp: { value: B.ramp.slice(1).map(c => new T.Color(c).convertLinearToSRGB()) } }, beam = new T.Mesh(new T.PlaneGeometry(1, 1, 1, 40), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: u,
    vertexShader: 'varying vec2 u;uniform float k;void main(){u=uv;float y=uv.y*k;gl_Position=projectionMatrix*modelViewMatrix*vec4((uv.x-.5)*mix(1.5,8.5,y),y*8.,0.,1.);}', fragmentShader: 'varying vec2 u;uniform float a;uniform vec3 ramp[6];void main(){float x=clamp(u.x,0.,.999)*5.;int i=int(x);vec3 c=mix(ramp[i],ramp[i+1],smoothstep(0.,1.,fract(x)));gl_FragColor=vec4(mix(c,vec3(1.),.12),a*smoothstep(0.,.14,u.x)*smoothstep(1.,.86,u.x));}' }));
  beam.frustumCulled = false; beam.position.set(0, .9, -.2); beam.renderOrder = -1; o.add(beam); return { all: o, hinge, beam: u };
}
export function laptop(p, title) {
  const o = group(p), metal = std('#cfccdd', { roughness: .35, metalness: .55 }); mesh(box(3, .1, 2, .05), metal, o);
  const keys = mesh(new T.PlaneGeometry(2.6, .95), new T.MeshStandardMaterial({ roughness: .8, map: paint(1040, 380, (c, w, h) => { c.fillStyle = '#b9b6ca'; c.fillRect(0, 0, w, h); c.fillStyle = '#23202f'; for (let r = 0; r < 5; r++) for (let i = 0; i < 13; i++) { c.beginPath(); c.roundRect(10 + i * 79, 8 + r * 74, 70, 64, 10); c.fill(); } }) }), o); keys.rotation.x = -Math.PI / 2; keys.position.set(0, .052, -.28);
  const pad = mesh(new T.PlaneGeometry(1, .6), std('#bdbace', { roughness: .4 }), o); pad.rotation.x = -Math.PI / 2; pad.position.set(0, .052, .62); const lid = group(o); lid.position.set(0, .05, -1); lid.rotation.x = -.3; mesh(box(3, 1.95, .07, .03), metal, lid).position.y = .98; mesh(new T.PlaneGeometry(2.9, 1.85), std('#0c0a14'), lid).position.set(0, .98, .037);
  const s = mesh(new T.PlaneGeometry(2.78, 1.74), new T.MeshBasicMaterial({ toneMapped: false, map: paint(1600, 1000, (c, w, h) => { c.fillStyle = '#f4f3fa'; c.fillRect(0, 0, w, h); c.fillStyle = C.ink; c.font = '800 104px "Figtree Variable"'; c.fillText(title, 100, 190, 1400); [0, 1, 2, 3, 4, 5].forEach(i => { c.fillStyle = i === 3 ? C.pop : '#e3e0f0'; c.beginPath(); c.roundRect(100, 280 + i * 108, [1400, 1150, 1300, 980, 1240, 700][i], 76, 20); c.fill(); }); }) }), lid); s.position.set(0, .98, .042); s.castShadow = false; return o;
}
export function note(p, text, color) { const words = text.split(' '), a = words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [text], g = new T.PlaneGeometry(1.02, 1.02, 20, 20), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, .16 * (.5 - q.getY(i)) ** 2); g.computeVertexNormals();
  const o = group(p); mesh(g, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .85, map: paint(512, 512, (c, w) => { c.fillStyle = color; c.fillRect(0, 0, w, w); c.fillStyle = '#17142e'; c.font = '800 82px "Figtree Variable"'; c.letterSpacing = '-3px'; c.textAlign = 'center'; a.forEach((l, i) => c.fillText(l, 256, 284 + (i - (a.length - 1) / 2) * 96, 450)); }) }), o); return o; }
export function mug(p) { const o = group(p), m = std(C.pop, { roughness: .35 }), prof = [[0, 0], [.42, 0], [.46, .05], [.46, .95], [.42, .98], [.4, .94], [.4, .1], [0, .08]].map(v => new T.Vector2(...v)); mesh(new T.LatheGeometry(prof, 64), m, o); const c = mesh(new T.CircleGeometry(.4, 48), std('#3a1d12', { roughness: .2 }), o); c.rotation.x = -Math.PI / 2; c.position.y = .8; const h = mesh(new T.TorusGeometry(.27, .075, 20, 48, Math.PI * 1.15), m, o); h.position.set(.44, .5, 0); h.rotation.z = -Math.PI * .575; return o; }
export function envelope(p) { const o = group(p); mesh(box(1.5, 1, .06, .03), std('#ffffff', { roughness: .8 }), o); const f = new T.Shape(); f.moveTo(-.73, .48); f.lineTo(.73, .48); f.lineTo(0, -.12); f.closePath(); mesh(extrude(f, .01, .012), std('#dcd8ec', { roughness: .8 }), o).position.z = .035; const s = mesh(new T.CylinderGeometry(.13, .13, .04, 40), std(C.main), o); s.rotation.x = Math.PI / 2; s.position.set(0, -.08, .07); return o; }

// ---------- one canvas, shared by every 3D scene
export function world() {
  const cv = document.createElement('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(devicePixelRatio); R.setSize(W, H, false); cv.style.cssText = 'left:0;top:0;width:100%;height:100%'; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NeutralToneMapping;
  const env = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture, sets = new Map(), rect = new T.Box3(), v = new T.Vector3();
  FILM.onDraw.push((t, T0, s) => { const w = sets.get(s.e); if (!w) return; if (cv.parentNode !== s.e) s.e.prepend(cv); R.render(w.scene, w.cam); });
  FILM.movers.push(T0 => { const w = sets.get(sceneAt(T0).e); if (!w) return []; w.scene.updateMatrixWorld(true); w.cam.updateMatrixWorld(true); return w.track.map(o => { rect.setFromObject(o); if (rect.isEmpty() || !o.visible) return [-9, -9, -9, -9]; const r = [1e9, 1e9, -1e9, -1e9]; for (let i = 0; i < 8; i++) { v.set(i & 1 ? rect.max.x : rect.min.x, i & 2 ? rect.max.y : rect.min.y, i & 4 ? rect.max.z : rect.min.z).project(w.cam); const x = (v.x + 1) * W / 2, y = (1 - v.y) * H / 2; r[0] = Math.min(r[0], x); r[1] = Math.min(r[1], y); r[2] = Math.max(r[2], x); r[3] = Math.max(r[3], y); } return r; }); });
  return (sc, { fov = 28, z = 12, light = .55, sun = [-3, 5, 9], power = 2.1 } = {}) => { // visible height at z=0 is about 6 units with these numbers
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(fov, W / H, .1, 80), l = new T.DirectionalLight('#fff', power); scene.environment = env; scene.environmentIntensity = light; cam.position.z = z; l.position.set(...sun); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: .1, far: 40 }); l.shadow.radius = 9; l.shadow.bias = -.0006; l.shadow.normalBias = .02; scene.add(l);
    const w = { scene, cam, track: [] }; sets.set(sc, w); return w;
  };
}
