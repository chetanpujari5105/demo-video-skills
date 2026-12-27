// Shared by every style: the clock, scenes, sound cues, and a few drawing helpers.
// Rule that keeps renders clean: everything moves on the one paused timeline `tl`. No CSS animation, no Date, no Math.random.
const params = new URLSearchParams(location.search), V = params.has('vertical');
const W = V ? 1080 : 1920, H = V ? 1920 : 1080, X = W / 2, Y = H / 2;
const B = window.BRAND, C = B.colors, stage = document.getElementById('stage');
stage.style.cssText = `width:${W}px;height:${H}px`;
for (const k in C) document.documentElement.style.setProperty('--' + k, C[k]);

gsap.config({ force3D: false }); // draw every frame fresh at its own size, never a stretched copy
const tl = gsap.timeline({ paused: true });
const FILM = window.FILM = { style: params.get('style'), fps: 30, len: 10, bpm: 120, drop: 0, vertical: false, cues: [], scenes: [], onDraw: [], movers: [] };

// ---------- time
const cue = (t, k, o = {}) => FILM.cues.push({ t: +t.toFixed(4), k, ...o });       // a sound, named in sound.cjs
const snap = t => Math.max(0, (Math.round(t * FILM.fps) - .5) / FILM.fps);          // instant changes land between two frames
const set = (e, t, v) => tl.set(e, v, snap(t));
const go = (e, t, d, from, to, ease = 'expo.out') => tl.fromTo(e, from, { ...to, duration: d, ease, immediateRender: false }, snap(t)); // starts with set(), so nothing shows before its first move
const to = (e, t, d, v, ease = 'expo.out') => tl.to(e, { ...v, duration: d, ease }, t);
const show = (e, a, b) => { gsap.set(e, { autoAlpha: 0 }); set(e, a, { autoAlpha: 1 }); if (b) set(e, b, { autoAlpha: 0 }); return e; };
const pop = (e, t, from = .5, d = .4) => { show(e, t); go(e, t, d, { scale: from }, { scale: 1 }, 'back.out(1.7)'); return e; };
const random = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(4242);

// ---------- elements
const mk = (html, parent = stage) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return parent.appendChild(d.firstElementChild); };
const $ = (s, r = stage) => r.querySelector(s), $$ = (s, r = stage) => [...r.querySelectorAll(s)];
const scene = (a, b, bg = 'none', css = '') => { const e = mk(`<div class="sc" style="background:${bg};${css}"></div>`); FILM.scenes.push({ a, b, e }); return e; };
const ICONS = {
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2.500 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  msg: '<path d="M21 12a8.500 8.500 0 0 1-12.600 7.400L3 21l1.600-5.200A8.500 8.500 0 1 1 21 12z"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.500" cy="9.500" r="1.600"/><path d="m21 16-5-5L5.500 20"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/>', bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.500 7 2.500 7h-17S6 15 6 9M10 20a2.200 2.200 0 0 0 4 0"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', star: '<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
};
const icon = n => `<span class="ico"><svg viewBox="0 0 24 24">${ICONS[n] || ICONS.star}</svg></span>`;
// any picture, given its size in css. Painted once into a canvas: an <img> can come out slightly different each time it is scaled
const picture = (url, css) => `<canvas data-src="${url}" style="object-fit:cover;${css}"></canvas>`;
const logoImg = (size, css = '') => picture(B.logo, `width:${size}px;height:${size}px;object-fit:contain;${css}`);
// drawn stand-ins for photos, so the kit ships no pictures
const ART = [['#ffb36b', '#ff6a7a', '#5b2a86'], ['#9fe0ff', '#4b8dff', '#1c2a7a'], ['#ffe27a', '#ff9d4b', '#b23a5e'], ['#c7ffd9', '#3fc49a', '#0e4a5a'], ['#e2ccff', '#8b6bff', '#2b1c6e'], ['#ffd0dc', '#ff7fa8', '#7a1f5c'], ['#fff1c9', '#e8b04b', '#6a3d1c'], ['#cfe6ff', '#7fa8d8', '#2c3e66']];
const art = i => { const [a, b, c] = ART[((i % 8) + 8) % 8], x = 22 + i * 37 % 56, h = 52 + i * 13 % 14; return `radial-gradient(circle at ${x}% ${h - 16}%,#fffbe9 0 7%,transparent 7.600%),radial-gradient(120% 60% at ${x + 34}% ${h + 46}%,${c} 0 60%,transparent 60.600%),radial-gradient(110% 56% at ${x - 40}% ${h + 40}%,${b} 0 60%,transparent 60.600%),linear-gradient(${a},${b} 78%)`.replace(/"/g, ''); };

// ---------- type
// split into letters; an {icon} token becomes the logo
const line = (parent, text, y, size, color = C.ink, css = '') => {
  const e = mk(`<div class="big" style="top:${y - size * .56}px;font-size:${size}px;color:${color};${css}"></div>`, parent);
  text.split(/(\{logo\})/).forEach(part => part === '{logo}' ? mk(`<i style="margin:0 .2em">${logoImg(size * .92, 'display:block')}</i>`, e) : [...part].forEach(ch => { mk('<i></i>', e).textContent = ch; }));
  const w = $$('i', e).reduce((s, i) => s + i.offsetWidth, 0); if (w > W * .9) e.style.fontSize = size * W * .9 / w + 'px'; // long lines shrink to fit
  return e;
};
const rise = (e, t, step = .018, glow = B.ramp[3]) => { const l = [...e.children]; l.forEach((i, n) => { show(i, t + n * step); go(i, t + n * step, .42, { y: '.55em', scale: .7, color: glow }, { y: 0, scale: 1, color: getComputedStyle(e).color }, 'back.out(1.6)'); }); return t + l.length * step; };
const type = (e, text, t, step = .045, sound = true) => { e.textContent = ''; [...text].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.whiteSpace = 'pre'; e.append(s); gsap.set(s, { display: 'none' }); set(s, t + i * step, { display: 'inline' }); if (sound && ch !== ' ' && i % 2 === 0) cue(t + i * step, 'key', { i, v: .7 + i * 7 % 4 / 10 }); }); return t + text.length * step; };
const cursor = (parent, size = 92) => mk(`<div class="abs" style="left:0;top:0;width:${size}px;height:${size}px;z-index:9;transform-origin:20% 12%;filter:drop-shadow(0 8px 12px rgba(0,0,0,.3))"><svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M4 2.500 20 11.200l-7.200 1.900-3.600 6.700z" fill="${C.ink}" stroke="#fff" stroke-width="1.400" stroke-linejoin="round"/></svg></div>`, parent);
const press = (c, t) => { to(c, t - .06, .06, { scale: .8 }, 'none'); to(c, t, .2, { scale: 1 }, 'back.out(3)'); cue(t, 'click'); };

// ---------- the parts studio.cjs talks to
const nextFrame = () => new Promise(r => requestAnimationFrame(r));
const sceneAt = T => { const f = Math.floor(T * FILM.fps + 1e-4) / FILM.fps; return FILM.scenes.find(s => f >= s.a - 1e-4 && f < s.b - 1e-4) || FILM.scenes.at(-1); };
FILM.draw = async (t, T = t) => { // T is the frame, t a moment while its shutter is open; an exposure never leaks into the next scene
  const s = sceneAt(T); FILM.scenes.forEach(x => { x.e.style.visibility = x === s ? 'visible' : 'hidden'; });
  stage.style.display = 'none'; await nextFrame(); await nextFrame(); stage.style.display = ''; // one empty frame first: otherwise Chrome reuses its old drawing of things that hardly moved, and the same moment can come out two ways
  const at = Math.min(s.b - .001, Math.max(s.a + .001, t)); tl.time(at); for (const f of FILM.onDraw) await f(at, T, s);
};
FILM.travel = async T => { // furthest any visible thing moves, in pixels, while the shutter is open
  const h = .25 / FILM.fps, look = async t => { await FILM.draw(t, T); return [...$$('*', sceneAt(T).e).map(e => { const r = e.getBoundingClientRect(); const c = /inset\(\S+ (-?[\d.]+)%/.exec(e.style.clipPath); return [r.left, r.top, r.right - (c ? c[1] * r.width / 100 : 0), r.bottom]; }), ...FILM.movers.flatMap(f => f(T))]; };
  const a = await look(T - h), b = await look(T + h); let d = 0;
  a.forEach((p, i) => { const q = b[i], on = r => r && r[2] > 0 && r[3] > 0 && r[0] < W && r[1] < H && r[2] > r[0]; if (on(p) || on(q)) for (let k = 0; k < 4; k++) d = Math.max(d, Math.abs(p[k] - (q?.[k] ?? p[k]))); });
  return d;
};
FILM.label = s => { FILM.tag ??= mk('<div style="position:absolute;left:12px;top:8px;z-index:99;font:700 34px monospace;color:#fff;background:#d00;padding:2px 10px"></div>'); FILM.tag.textContent = s; };
const trim = async url => { // cuts empty edges off the logo, so it is centred and as big as it should be
  const i = new Image(); i.src = url; await i.decode().catch(() => { throw Error('Logo not found: ' + url); });
  const k = 1600 / Math.max(i.naturalWidth || 512, i.naturalHeight || 512), c = document.createElement('canvas'), w = c.width = Math.round((i.naturalWidth || 512) * k), h = c.height = Math.round((i.naturalHeight || 512) * k), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data; let l = w, t = h, r = 0, b = 0, solid = 0; for (let p = 3, n = 0; p < d.length; p += 4, n++) if (d[p] > 40) { const q = n % w, y = (n - q) / w; solid++; if (q < l) l = q; if (q > r) r = q; if (y < t) t = y; if (y > b) b = y; }
  if (!solid) throw Error('The logo is empty: ' + url);
  if (solid > w * h * .985) throw Error('The logo has a solid background. Export it with a transparent one: ' + url);
  const o = document.createElement('canvas'); o.width = r - l + 1; o.height = b - t + 1; o.getContext('2d').drawImage(c, -l, -t); return o.toDataURL();
};
FILM.start = async load => {
  try {
    await Promise.all(['500', '600', '700', '750', '800', '900'].map(w => document.fonts.load(w + ' 80px "Figtree Variable"')).concat(document.fonts.load('700 40px "JetBrains Mono Variable"')));
    B.logo = await trim(B.logo);
    await load();
    await Promise.all($$('canvas[data-src]', document.body).map(async c => { const i = new Image(); i.src = c.dataset.src; await i.decode().catch(() => { throw Error('Picture not found: ' + c.dataset.src); }); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d', { willReadFrequently: true }).drawImage(i, 0, 0); }));
    await Promise.all([...document.images].map(i => i.decode().catch(() => { throw Error('Picture not found: ' + i.src); })));
    // play through once, so every move has fixed its starting point before any browser jumps into the middle
    for (let f = 0; f <= FILM.len * FILM.fps * 2; f++) tl.time(f / FILM.fps / 2); tl.time(0);
    window.OK = 1;
  } catch (e) { window.ERR ??= String(e?.stack || e); }
};
