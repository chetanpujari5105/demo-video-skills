// Builds work/mix.wav from the film's cues. Every effect's loudest moment lands exactly on its picture.
// Your own sounds win: put sounds/pop.wav, sounds/whoosh-2.mp3 and so on. Your own music: sounds/music.mp3 (or .wav, .m4a).
// Anything missing is made here in code, so a film is never silent and needs no licence.
const fs = require('node:fs'), { spawnSync } = require('node:child_process');

const R = 48000, TAU = Math.PI * 2;
const run = (a, input) => spawnSync('ffmpeg', a, { input, maxBuffer: 1 << 30 });
const seeded = s => () => (s = (s * 16807) % 2147483647) / 1073741823.5 - 1;
const make = (sec, f) => { const n = Math.round(sec * R), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = f(i / R, i / n); return o; };
const sweep = (sec, a, b, amp) => { let p = 0; return make(sec, (t, u) => { p += TAU * a * (b / a) ** u / R; return Math.sin(p) * amp(t, u); }); };
// noise through a band-pass whose centre moves
const noise = (sec, freq, q, amp, seed = 7) => { const r = seeded(seed); let lo = 0, ba = 0; return make(sec, (t, u) => { const f = 2 * Math.sin(Math.PI * Math.min(.16, freq(u) / R)); lo += f * ba; const hi = r() - lo - q * ba; ba += f * hi; return ba * amp(t, u); }); };
const mix = (...l) => { const o = new Float32Array(Math.max(...l.map(x => x.length))); l.forEach(x => x.forEach((v, i) => { o[i] += v; })); return o; };
const fall = d => t => Math.min(1, t * 900) * Math.exp(-t / d);

// kind: (i) => samples. i counts repeats, so a row of keys or ticks never sounds like one sample repeated.
const VOICES = {
  key: i => mix(noise(.05, () => 2300 + i * 137 % 900, .5, fall(.007), 11 + i), sweep(.05, 230 + i * 31 % 60, 150, t => .5 * fall(.011)(t))),
  click: () => mix(noise(.12, () => 3600, .4, t => fall(.004)(t) + (t > .06 ? .5 * fall(.004)(t - .06) : 0)), sweep(.05, 420, 260, t => .4 * fall(.01)(t))),
  tick: i => sweep(.09, 1500 * 2 ** (i % 5 / 12 * 2), 1440 * 2 ** (i % 5 / 12 * 2), fall(.018)),
  pop: i => mix(sweep(.16, 260 + i % 4 * 45, 900 + i % 4 * 120, fall(.03)), noise(.03, () => 1800, .7, t => .3 * fall(.004)(t))),
  drop: i => sweep(.4, 1250 + i % 3 * 180, 620, fall(.07)),
  chime: i => { const f = 660 * 2 ** ([0, 4, 7, 12][i % 4] / 12); return make(1.3, t => fall(.32)(t) * (Math.sin(TAU * f * t) + .5 * Math.sin(TAU * f * 2.01 * t) * Math.exp(-t * 5) + .3 * Math.sin(TAU * f * 1.5 * t))); },
  whoosh: i => noise(.55, u => 260 + 2600 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 2, .55, (t, u) => Math.sin(Math.PI * u ** .8) ** 3, 23 + i),
  shutter: i => mix(noise(.14, () => 2600, .5, t => fall(.006)(t) + (t > .055 ? .8 * fall(.009)(t - .055) : 0), 31 + i), sweep(.05, 190, 110, t => .5 * fall(.012)(t))),
  hit: () => mix(sweep(.5, 170, 48, fall(.12)), noise(.1, () => 1500, .6, t => .5 * fall(.012)(t))),
  boom: () => mix(sweep(1.6, 120, 34, fall(.42)), noise(.5, u => 900 - 700 * u, .8, t => .35 * fall(.06)(t))),
  riser: () => noise(1.2, u => 200 + 5200 * u ** 2, .35, (t, u) => .45 * u ** 3 + .55 * u ** 60), // builds, then a clear end to cut on
};
const LEVEL = { key: .2, click: .42, tick: .16, pop: .34, drop: .3, chime: .26, whoosh: .32, shutter: .34, hit: .62, boom: .8, riser: .2 };
const KINDS = Object.keys(VOICES);

function decode(file) {
  const r = run(['-v', 'error', '-i', file, '-ac', '1', '-ar', String(R), '-f', 'f32le', '-']);
  if (r.status || !r.stdout.length) throw Error(`Cannot read ${file}: ${r.stderr}`);
  return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + (r.stdout.length & ~3)));
}
// centre of the loudest 5 ms
function peakAt(x) {
  const h = 60, w = 240, n = Math.floor((x.length - w) / h) + 1; let best = 0, at = 0;
  for (let j = 0; j < n; j++) { let e = 0; for (let i = j * h; i < j * h + w; i++) e += x[i] * x[i]; if (e > best) { best = e; at = j * h + w / 2; } }
  return { at, rms: Math.sqrt(best / w) || 1e-6 };
}

function bed(len, bpm, drop) { // simple original backing: soft chords, then drums and bass from the drop
  const o = new Float32Array(Math.round(len * R)), beat = 60 / bpm, bar = beat * 4, out = len - 3;
  const put = (t, x, g) => { const s = Math.round(t * R); for (let i = 0; i < x.length && s + i < o.length; i++) if (s + i >= 0) o[s + i] += x[i] * g; };
  const chords = [[57, 60, 64, 71], [53, 57, 60, 67], [48, 55, 64, 67], [55, 59, 62, 69]], hz = m => 440 * 2 ** ((m - 69) / 12);
  const kick = sweep(.32, 130, 44, fall(.1)), hat = noise(.06, () => 7600, .9, fall(.012), 5), clap = noise(.16, () => 1700, .7, fall(.035), 9);
  for (let b = 0; b * bar < len; b++) {
    const c = chords[b % 4], t0 = b * bar;
    put(t0, make(bar + .5, t => { const e = Math.min(1, t * 3) * Math.min(1, Math.max(0, (bar + .5 - t) * 2)); return e * c.reduce((s, m, k) => s + Math.sin(TAU * hz(m) * t + k) + .35 * Math.sin(TAU * hz(m) * 2.003 * t), 0); }), .035);
    for (let q = 0; q < 8; q++) {
      const t = t0 + q * beat / 2; if (t < drop - .01 || t > out) continue;
      if (q % 2 === 0) put(t, kick, .42); else put(t, hat, .12);
      if (q % 4 === 2) put(t, clap, .13);
      if ([0, 3, 5, 6].includes(q)) put(t, make(beat * .45, x => fall(.16)(x) * Math.sin(TAU * hz(c[0] - 24) * x + .6 * Math.sin(TAU * hz(c[0] - 24) * x))), .26);
    }
  }
  return o;
}

function wav(file, L, Rr) {
  const n = L.length, b = Buffer.alloc(n * 8); for (let i = 0; i < n; i++) { b.writeFloatLE(L[i], i * 8); b.writeFloatLE(Rr[i], i * 8 + 4); }
  const r = run(['-v', 'error', '-y', '-f', 'f32le', '-ar', String(R), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', file], b); if (r.status) throw Error(String(r.stderr));
}
function loudness(file) {
  const e = String(run(['-hide_banner', '-nostats', '-i', file, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr);
  const last = re => +[...e.matchAll(re)].pop()?.[1]; return { lufs: last(/I:\s+(-?[\d.]+) LUFS/g), peak: last(/Peak:\s+(-?[\d.]+)/g) };
}

async function makeSound({ cues, len, bpm = 120, drop = 0, fps = 30 }) {
  fs.mkdirSync('work', { recursive: true });
  const files = fs.existsSync('sounds') ? fs.readdirSync('sounds').filter(f => /\.(wav|mp3|m4a|aac|ogg|flac|aif+)$/i.test(f)) : [], N = Math.round(len * R);
  const own = k => files.filter(f => new RegExp(`^${k}(-\\d+)?\\.`, 'i').test(f)).sort(), cache = {}, seen = {};
  const l = new Float32Array(N), r = new Float32Array(N), duck = new Float32Array(N).fill(1); let used = 0;
  for (const c of [...cues].sort((a, b) => a.t - b.t)) {
    if (!VOICES[c.k]) throw Error(`Unknown sound "${c.k}". Use one of: ${KINDS.join(', ')}`);
    const i = c.i ?? (seen[c.k] = (seen[c.k] ?? -1) + 1), mine = own(c.k), key = mine.length ? mine[i % mine.length] : `${c.k}:${i % 12}`;
    const x = cache[key] ??= mine.length ? decode('sounds/' + key) : VOICES[c.k](i % 12); if (mine.length) used++;
    const p = peakAt(x), g = LEVEL[c.k] * (c.v ?? 1) / p.rms * .5, s = Math.round(c.t * R) - p.at, pan = c.p ?? 0;
    for (let j = Math.max(0, -s); j < x.length && s + j < N; j++) { const v = Math.tanh(x[j] * g * 1.6) / 1.6; l[s + j] += v * Math.min(1, 1 - pan); r[s + j] += v * Math.min(1, 1 + pan); }
    if (c.k === 'boom' || c.k === 'hit') for (let j = 0; j < .4 * R; j++) { const q = Math.round(c.t * R) + j; if (q < N) duck[q] = Math.min(duck[q], .45 + .55 * j / (.4 * R)); }
  }
  // each effect has to be loudest within one frame of its cue, measured in the finished effects track
  const lone = cues.filter(c => !cues.some(d => d !== c && Math.abs(d.t - c.t) < .16)), late = lone.filter(c => { const a = Math.max(0, Math.round((c.t - .1) * R)), q = peakAt(l.slice(a, a + .2 * R).map((v, i) => v + r[a + i])); return Math.abs((a + q.at) / R - c.t) > 1 / fps + .003; });
  if (late.length) throw Error('Sounds off their cue: ' + late.map(c => `${c.k} at ${c.t}`).join(', '));
  const song = files.find(f => /^music\./i.test(f)), m = song ? decode('sounds/' + song) : bed(len, bpm, drop), mg = song ? .16 / (Math.sqrt(m.reduce((s, v) => s + v * v, 0) / m.length) || 1) : .8;
  for (let i = 0; i < N; i++) { const t = i / R, e = Math.min(1, t * 30, (len - t) / 1.2), v = (m[i] || 0) * mg * duck[i] * e, q = Math.min(1, (len - t) / .3); l[i] = l[i] * q + v; r[i] = r[i] * q + v; }
  wav('work/pre.wav', l, r);
  let gain = -14 - loudness('work/pre.wav').lufs, L;
  for (let k = 0; k < 4; k++) {
    const e = run(['-v', 'error', '-y', '-i', 'work/pre.wav', '-af', `volume=${gain}dB,aresample=192000,alimiter=limit=0.75:attack=2:release=60:level=0,aresample=${R}`, '-c:a', 'pcm_s24le', 'work/mix.wav']);
    if (e.status) throw Error(String(e.stderr));
    L = loudness('work/mix.wav'); if (Math.abs(L.lufs + 14) < .2) break; gain += -14 - L.lufs;
  }
  return `${cues.length} effects (${used} from your files), ${lone.length} checked on cue, music ${song ? 'from sounds/' + song : 'made in code'}, ${L.lufs} LUFS, peak ${L.peak} dB`;
}

module.exports = { makeSound, loudness, peakAt, KINDS };
