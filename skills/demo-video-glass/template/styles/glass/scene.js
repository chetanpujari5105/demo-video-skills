// Glass demo, 23 s. Works wide and vertical. Order: who it is for, the problem, the product, three features, where to get it.
import { glass } from './glass.js';
Object.assign(FILM, { fps: 30, len: 23, bpm: 120, drop: 5, vertical: true });
const G = await glass({ word: B.name, sign: '?' }), { logo, word, sign, cursor: hand, flood } = G;
const S = V ? .8 : 1, dark = '#fff';
gsap.set([logo, sign, word], { x: X, y: Y });

// 0-2 who it is for
{ const s = scene(0, 2), l = line(s, B.who, Y, V ? 82 : 118); rise(l, .12, .02); cue(.15, 'whoosh', { v: .7 }); to(l, 1.7, .25, { y: -60, opacity: 0 }, 'power2.in');
  tl.fromTo(G, { tint: .3 }, { tint: 1, duration: 4 }, 0); }

// 2-5 the problem, with a glass question mark. The light gives way to dark.
{ const s = scene(2, 5), l = line(s, B.problem.title, Y + (V ? 330 : 300), V ? 84 : 104); rise(l, 2.35, .018);
  Object.assign(sign, { bright: 1, size: V ? 300 : 270 }); set(sign, 2, { alpha: 1 }); go(sign, 2, .7, { y: Y - 420, turn: -.7, size: 60 }, { y: Y - 110, turn: .06, size: V ? 300 : 270 }, 'back.out(1.5)'); to(sign, 2.7, 1.5, { turn: -.08 }, 'sine.inOut'); cue(2.16, 'drop'); cue(2.4, 'whoosh', { v: .6 });
  const spots = V ? [[210, 470], [830, 560], [190, 1010], [880, 980], [300, 1480], [780, 1560]] : [[330, 250], [1560, 220], [250, 560], [1650, 540], [330, 990], [1610, 1000]];
  B.problem.notes.forEach((n, i) => { const [x, y] = spots[i % 6], c = mk(`<div class="pill abs mono" style="left:${x}px;top:${y}px;margin:-34px 0 0 -120px;height:68px;padding:0 28px;background:#fff;font-size:28px;font-weight:700;box-shadow:0 18px 44px rgba(20,16,70,.16)">${n}</div>`, s), t = 2.7 + i * .16; pop(c, t, .3); cue(t + .05, 'pop', { i, p: (x - X) / W }); go(c, 4.2, .5, { x: 0, y: 0 }, { x: (X - x) * .7, y: (Y - y) * .7, opacity: 0, scale: .4 }, 'power3.in'); });
  to(sign, 4.25, .5, { size: 20, alpha: 0, turn: 1.5 }, 'power3.in'); to(l, 4.3, .3, { opacity: 0, y: 40 }, 'power2.in'); cue(4.5, 'riser'); to(G, 4.35, .6, { dark: 1 }, 'power2.inOut'); }

// 5-7.6 the logo lights up
{ scene(5, 7.6); Object.assign(logo, { size: 330 * S }); set(logo, 5, { alpha: 1 }); go(logo, 5, .8, { size: 190 * S, reveal: 0 }, { size: 330 * S, reveal: 1 }); go(logo, 5.1, 1.7, { sweep: -1.8 }, { sweep: 2 }, 'sine.inOut'); cue(5, 'boom'); cue(5.85, 'chime', { i: 1 });
  go(G, 5, 1.2, { wave: 0 }, { wave: 1 }, 'power3.out'); G.echoSize = 330 * S; go(G, 5.05, .5, { echo: 0, echoSize: 200 * S }, { echo: .75, echoSize: 420 * S }); to(G, 5.6, 1.4, { echo: 0, echoSize: 900 * S }, 'power1.in');
  to(logo, 7.05, .4, { size: 1100, alpha: 0 }, 'power2.in'); go(G, 7.1, .7, { wipe: -.9 }, { wipe: .98 }, 'power2.inOut'); cue(7.35, 'whoosh'); set(G, 7.85, { dark: 0, wave: 0, wipe: -1, echo: 0 }); }

// 7.6-11.6 first feature: a message answered. The camera follows the typing.
{ const s = scene(7.6, 11.6), ww = V ? 960 : 1500; Object.assign(word, { bright: 1, size: ww }); const wy = V ? 520 : 300;
  set(word, 7.6, { alpha: 1, y: wy }); go(word, 7.6, .9, { reveal: 0, size: ww * 1.12 }, { reveal: 1, size: ww });
  const cam = mk(`<div class="fill" style="overflow:visible;transform-origin:${V ? '50% 52%' : '34% 66%'}"></div>`, s), c = mk(`<div class="abs" style="left:${X - 450}px;top:${V ? 700 : 390}px">${app.message()}</div>`, cam); show(c, 7.8); go(c, 7.8, .7, { y: 760, rotation: 5 }, { y: 0, rotation: 0 }, 'back.out(1.15)'); cue(7.95, 'whoosh', { v: .8 });
  const z = V ? 1.12 : 1.42; to(cam, 8.7, .8, { scale: z }, 'expo.inOut'); to(word, 8.7, .8, { size: ww * z, y: wy - (V ? 60 : 210) }, 'expo.inOut'); type($('.typed', c), B.message.reply, 9.0, Math.min(.06, 1.3 / B.message.reply.length));
  const b = $('.send', c).getBoundingClientRect(), o = V ? [.5 * W, .52 * H] : [.34 * W, .66 * H], bx = o[0] + (b.left + b.width / 2 - o[0]) * z, by = o[1] + (b.top + b.height / 2 - o[1]) * z;
  set(hand, 9.5, { alpha: 1 }); go(hand, 9.5, .8, { x: bx + 420, y: by + 500, turn: .5 }, { x: bx + 34, y: by + 44, turn: 0 }, 'power3.inOut'); to(hand, 10.42, .08, { size: 104 }, 'none'); to(hand, 10.5, .2, { size: 130 }, 'back.out(3)'); to($('.send', c), 10.5, .25, { background: C.main, scale: 1.12 }); cue(10.5, 'click');
  set(flood, 10.52, { alpha: 1, x: bx, y: by, hole: 0 }); go(flood, 10.52, 1.05, { r: 0 }, { r: V ? 2300 : 2500 }, 'power3.in'); cue(11.35, 'whoosh'); to(hand, 11, .4, { alpha: 0 }, 'none'); set(word, 11.6, { alpha: 0 }); }

// 11.6-14.6 the whole product
const title = (s, text, t, y = V ? 330 : 130, end) => { const l = line(s, text, y, V ? 82 : 92, dark); rise(l, t, .016); if (end) to(l, end, .25, { opacity: 0, y: -30 }, 'power2.in'); return l; };
{ const s = scene(11.6, 14.6); set(G, 11.6, { dark: 1, corner: .9, wave: 0 }); go(flood, 11.6, .8, { hole: 1 }, { hole: 2600 }, 'power2.out'); set(flood, 12.4, { alpha: 0 }); title(s, B.features[0].title, 11.95, undefined, 14.3); cue(11.95, 'whoosh', { v: .6 });
  const z = V ? .74 : .94, w = mk(`<div class="abs" style="left:${V ? X - 620 : 180}px;top:${V ? 560 : 262}px;transform-origin:50% 50%">${app.window(0)}</div>`, s), p = mk(`<div class="abs" style="left:${V ? 600 : 1370}px;top:${V ? 1010 : 220}px;z-index:3">${app.phone()}</div>`, s);
  go(w, 11.6, 1, { y: 640, scale: z * .7, rotation: -5 }, { y: 0, scale: z, rotation: 0 }); go(p, 12.1, .8, { x: 700, rotation: 14, scale: .86 }, { x: 0, rotation: 0, scale: .86 }, 'back.out(1.1)'); cue(12.3, 'hit', { v: .6 }); to([w, p], 13.1, 1.2, { y: -18 }, 'sine.inOut');
  $$('.file', w).forEach((f, i) => { go(f, 12.2 + i * .05, .4, { scale: 0 }, { scale: 1 }, 'back.out(1.8)'); if (i % 2) cue(12.3 + i * .05, 'tick', { i }); }); to(w, 14.3, .3, { scale: z * .86, opacity: 0 }, 'power2.in'); to(p, 14.3, .3, { x: 500, opacity: 0 }, 'power2.in'); }

// 14.6-19 the other features: pick one in the dock, see it
const feature = (a, b, n, html, w, h, act) => { const s = scene(a, b); title(s, B.features[n].title, a + .3, undefined, b - .25);
  const c = mk(`<div class="abs" style="left:${X - w / 2}px;top:${(V ? 960 : 560) - h / 2}px;transform-origin:50% 50%">${html}</div>`, s); go(c, a + .3, .7, { y: 700, scale: .8, rotation: n % 2 ? 6 : -6 }, { y: 0, scale: n === 1 ? 1.5 : V ? 1.1 : 1, rotation: 0 }, 'back.out(1.1)'); cue(a + .42, 'whoosh', { v: .7 });
  const k = 104, d = mk(`<div class="abs row" style="left:${X - k * 1.5 - 14}px;top:${V ? 1560 : 922}px;padding:14px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff">${B.features.map(f => `<div class="mid" style="width:${k}px;height:${k - 24}px;font-size:36px;position:relative;z-index:2">${icon(f.icon)}</div>`).join('')}<div class="on abs" style="left:14px;top:14px;width:${k}px;height:${k - 24}px;border-radius:99px;background:linear-gradient(100deg,${B.ramp[2]},${B.ramp[3]} 55%,${B.ramp[4]})"></div></div>`, s);
  go($('.on', d), a, .4, { x: k * (n - 1) }, { x: k * n }, 'back.out(1.4)'); cue(a + .16, 'tick', { i: n * 2 }); to(c, b - .28, .28, { y: -500, opacity: 0 }, 'power2.in'); act(c, s); };
feature(14.6, 16.8, 1, app.list(), 560, 400, c => $$('.row', c).forEach((r, i) => { go(r, 15.05 + i * .12, .4, { x: 90, opacity: 0 }, { x: 0, opacity: 1 }); cue(15.1 + i * .12, 'pop', { i, v: .6 }); }));
feature(16.8, 19, 2, app.approve(), 640, 480, c => { const y = $('.yes', c), hx = V ? 868 : 1250, hy = V ? 1192 : 772; set(hand, 17, { alpha: 1 }); go(hand, 17, .75, { x: hx + 500, y: hy + 300 }, { x: hx, y: hy }, 'power3.inOut'); to(hand, 17.82, .08, { size: 104 }, 'none'); to(hand, 17.9, .2, { size: 130 }, 'back.out(3)'); cue(17.9, 'click');
  const t = y.textContent; y.innerHTML = `<span class="a">${t}</span><span class="b row" style="gap:10px;display:none">${icon('check')}${B.action.done}</span>`; set($('.a', y), 17.9, { display: 'none' }); set($('.b', y), 17.9, { display: 'flex' }); set(y, 17.9, { background: C.pop, color: C.ink }); go(y, 17.9, .4, { scale: .85 }, { scale: 1 }, 'back.out(3)'); cue(18.02, 'chime', { i: 2 }); to(hand, 18.5, .3, { alpha: 0, y: hy + 160 }, 'power2.in'); });

// 19-23 the end card
{ const s = scene(19, 23), lw = V ? 210 : 190, gap = 46, a = word.aspect, wh = V ? 130 : 150, w2 = Math.min(wh * a, V ? 860 : 1200), full = V ? w2 : lw + gap + w2;
  const mark = mk(`<div class="abs" style="left:${(V ? X : X - full / 2 + lw / 2) - lw / 2}px;top:${(V ? 700 : 400) - lw / 2}px;z-index:3">${logoImg(lw, 'display:block')}</div>`, s); show(mark, 19); go(mark, 19, .8, { scale: .1, rotation: -40 }, { scale: 1, rotation: 0 }, 'back.out(1.5)'); // the real logo here, in its own colours
  set(word, 19.15, { alpha: 1, bright: 0, front: 1, x: V ? X : X + full / 2 - w2 / 2, y: V ? 940 : 400, size: w2 }); go(word, 19.15, .8, { reveal: 0 }, { reveal: 1 }, 'power2.out'); go(word, 19.7, 1.8, { sweep: -1.8 }, { sweep: 1.6 }, 'sine.inOut'); go(G, 19, 1, { corner: 0 }, { corner: 1 }, 'power2.out'); cue(19.05, 'boom'); cue(19.75, 'chime', { i: 3 });
  const l1 = line(s, B.line, V ? 1130 : 590, V ? 58 : 64, dark); rise(l1, 19.8, .012); const u = mk(`<div class="pill abs" style="left:${X}px;top:${V ? 1240 : 680}px;transform:translateX(-50%);background:#fff;color:${C.ink};font-size:38px;padding:18px 40px 20px">${B.url}</div>`, s); gsap.set(u, { xPercent: -50, x: 0 }); pop(u, 20.4); cue(20.45, 'pop');
  const m = line(s, B.small, V ? 1380 : 816, 27, '#b9b6cf', 'letter-spacing:-.01em;font-weight:560'); show(m, 20.8); go(m, 20.8, .4, { y: 16, opacity: 0 }, { y: 0, opacity: 1 }); line(s, B.note, H - 48, 19, '#8a87a3', 'letter-spacing:0;font-weight:500'); }
