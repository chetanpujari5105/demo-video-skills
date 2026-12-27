#!/usr/bin/env node
const HELP = `node studio.cjs stills 1,2.5,4   exact moments, side by side
node studio.cjs sheet           the whole film as one picture
node studio.cjs sound           only the sound (work/mix.wav)
node studio.cjs draft           small, quick film with sound
node studio.cjs final [--4k]    the finished film with motion blur and sound
node studio.cjs check [file]    test the film: length, sound, blank frames, same picture every time
Add --format reel for vertical 1080x1920. --from 4 --to 6 renders a part without sound. --workers 2 is gentler on the computer.`;
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const { spawn, spawnSync } = require('node:child_process'), { createHash } = require('node:crypto'), { once } = require('node:events');
const puppeteer = require('puppeteer-core'), { makeSound, loudness } = require('./sound.cjs');

const root = __dirname;
process.chdir(root);
const [command, ...rest] = process.argv.slice(2);
const has = n => rest.includes('--' + n);
const opt = (n, d) => { const i = rest.indexOf('--' + n); return i < 0 ? d : rest[i + 1]; };
const STYLES = fs.readdirSync('styles').filter(d => !d.startsWith('.')), style = opt('style', STYLES[0]);
if (!['stills', 'sheet', 'sound', 'draft', 'final', 'check', 'insert'].includes(command) || !STYLES.includes(style)) { console.log(HELP); process.exit(command && command !== 'help' ? 1 : 0); }
const vertical = opt('format') === 'reel', W = vertical ? 1080 : 1920, H = vertical ? 1920 : 1080;
const base = `${style}${vertical ? '-vertical' : ''}`;
for (const d of ['out', 'work']) fs.mkdirSync(d, { recursive: true });

// ---------- browser
function findChrome() {
  const { PROGRAMFILES: a = 'C:/Program Files', LOCALAPPDATA: l = '' } = process.env;
  const list = [process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium',
    `${a}/Google/Chrome/Application/chrome.exe`, `${l}/Google/Chrome/Application/chrome.exe`, `${a}/Microsoft/Edge/Application/msedge.exe`];
  const hit = list.find(f => f && fs.existsSync(f));
  if (!hit) throw Error('Chrome not found. Install it, or set CHROME=/path/to/chrome');
  return hit;
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return r.writeHead(404).end();
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');

const browsers = new Set();
async function open(scale = 1, extra = '') {
  const b = await puppeteer.launch({ executablePath: findChrome(), headless: true, protocolTimeout: 180000,
    args: ['--hide-scrollbars', '--disable-gpu-rasterization', '--force-color-profile=srgb', '--ignore-gpu-blocklist', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : ['--enable-unsafe-swiftshader'])] });
  browsers.add(b);
  const p = await b.newPage();
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  p.on('console', m => m.type() === 'error' && !m.text().includes('404') && console.error('CONSOLE', m.text()));
  await p.setViewport({ width: W, height: H, deviceScaleFactor: scale });
  await p.goto(`http://127.0.0.1:${server.address().port}/index.html?style=${style}${vertical ? '&vertical=1' : ''}${extra}`);
  await p.waitForFunction('window.OK||window.ERR', { timeout: 90000 });
  const err = await p.evaluate('window.ERR');
  if (err) throw Error(err);
  p.film = await p.evaluate(() => ({ fps: FILM.fps, len: FILM.len, bpm: FILM.bpm, drop: FILM.drop, cues: FILM.cues, vertical: FILM.vertical }));
  if (vertical && !p.film.vertical) throw Error(`${style} has no vertical layout. Only styles that set FILM.vertical do.`);
  p.shot = async (t, T = t, quality = 95) => {
    await p.evaluate((t, T) => FILM.draw(t, T), t, T);
    return Buffer.from(await p.screenshot({ type: 'jpeg', quality, optimizeForSpeed: true }));
  };
  p.done = async () => { browsers.delete(b); await Promise.race([b.close(), new Promise(r => setTimeout(r, 3000))]); };
  return p;
}
const write = async (s, b) => { if (!s.write(b)) await once(s, 'drain'); };
function ffmpeg(args) {
  const c = spawn('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: ['pipe', 'inherit', 'inherit'] });
  c.stdin.on('error', () => {}); // the exit code below reports the real problem
  c.finished = new Promise((ok, no) => { c.on('error', no); c.on('close', n => n ? no(Error('ffmpeg stopped with code ' + n)) : ok()); });
  c.finished.catch(() => {});
  return c;
}

// ---------- commands
async function sheet(at) {
  const p = await open(.5), n = 20;
  const times = at ? at.split(',').map(Number) : Array.from({ length: n }, (_, i) => (i + .5) * p.film.len / n);
  const cols = Math.min(vertical ? 7 : 4, times.length), file = `out/${base}-${at ? 'stills' : 'sheet'}.jpg`;
  const ff = ffmpeg(['-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '1', '-i', '-', '-vf', `scale=${vertical ? 270 : 640}:-2,tile=${cols}x${Math.ceil(times.length / cols)}:padding=6`, '-frames:v', '1', '-q:v', '3', file]);
  for (const t of times) { await p.evaluate(t => FILM.label(t.toFixed(2)), t); await write(ff.stdin, await p.shot(t)); }
  ff.stdin.end(); await ff.finished; await p.done();
  console.log(file);
}

async function render(final) {
  const scale = final ? (has('4k') ? 2 : 1) : .5, first = await open(.5), { fps, len, cues, bpm, drop } = first.film;
  const f0 = Math.round((+opt('from', 0)) * fps), f1 = Math.round((+opt('to', len)) * fps), part = f0 > 0 || f1 < Math.round(len * fps);
  if (!part) console.log('sound:', await makeSound({ cues, len, bpm, drop, fps }));
  // how many exposures each frame needs: measured from how far things travel while the shutter is open
  const need = final ? await first.evaluate(async (a, b) => {
    const out = [];
    for (let f = a; f < b; f++) out.push(await FILM.travel(f / FILM.fps));
    return out;
  }, f0, f1) : Array(f1 - f0).fill(0);
  await first.done();
  const exposures = need.map(d => d < 1.5 ? 1 : d < 20 ? 6 : d < 70 ? 12 : d < 200 ? 24 : 48);
  const dir = `work/${base}-${final ? 'final' : 'draft'}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const size = Math.max(5, Math.round(fps / 2)), chunks = [];
  for (let f = f0; f < f1; f += size) chunks.push([f, Math.min(f1, f + size)]);
  const queue = chunks.map((c, i) => [i, ...c]), started = Date.now(); let finished = 0;
  const encode = final ? ['-preset', 'medium', '-crf', '15'] : ['-preset', 'veryfast', '-crf', '20'];
  async function chunk(p, [i, a, b]) {
    const N = Math.max(...exposures.slice(a - f0, b - f0)); // every frame hands ffmpeg N pictures, which it averages into one
    const blur = N > 1 ? `format=gbrp,tmix=frames=${N},select='eq(mod(n\\,${N})\\,${N - 1})',setpts=N/(${fps}*TB),` : '';
    const ff = ffmpeg(['-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps * N), '-i', '-',
      '-vf', `${blur}scale=out_range=tv:out_color_matrix=bt709,format=yuv420p`, '-r', String(fps), '-c:v', 'libx264', ...encode, '-bf', '0', '-threads', '3',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', `${dir}/${i}.mp4`]);
    for (let f = a; f < b; f++) {
      const T = f / fps, n = exposures[f - f0];
      for (let s = 0; s < n; s++) {
        const pic = await p.shot(T + (s - (n - 1) / 2) / (2 * fps * n), T, final ? (n > 1 ? 92 : 97) : 88); // 180 degree shutter
        for (let r = 0; r < N / n; r++) await write(ff.stdin, pic);
      }
    }
    ff.stdin.end(); await ff.finished;
    console.log(`${++finished}/${chunks.length} parts, ${Math.round((Date.now() - started) / 1000)} s`);
  }
  await Promise.all(Array.from({ length: Math.min(+opt('workers', 3), chunks.length) }, async () => {
    const p = await open(scale);
    for (let c; (c = queue.shift());) await chunk(p, c);
    await p.done();
  }));
  fs.writeFileSync(`${dir}/list.txt`, chunks.map((_, i) => `file '${i}.mp4'`).join('\n'));
  const file = opt('out', `out/${base}-${final ? (scale === 2 ? '4k' : 'hd') : 'draft'}${part ? '-part' : ''}.mp4`);
  const ff = ffmpeg(['-f', 'concat', '-safe', '0', '-i', `${dir}/list.txt`, ...(part ? [] : ['-i', 'work/mix.wav', '-map', '0:v', '-map', '1:a', '-c:a', 'aac', '-b:a', '320k']), '-c:v', 'copy', '-movflags', '+faststart', file]);
  ff.stdin.end(); await ff.finished;
  console.log(file);
}

async function insert() {
  const p = await open(2, '&insert=1'), all = await p.$$('[data-insert]');
  if (!all.length) throw Error('This style has no app screens to draw');
  for (const e of all) { const f = `work/insert-${await e.evaluate(x => x.dataset.insert)}.png`; fs.writeFileSync(f, await e.screenshot({ type: 'png' })); console.log(f); }
  await p.done();
}

async function check() {
  const files = ['4k', 'hd', 'draft'].map(k => `out/${base}-${k}.mp4`).filter(f => fs.existsSync(f)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs), file = rest[0]?.endsWith('.mp4') ? rest[0] : files[0], bad = [], say = (ok, m) => { console.log(ok ? 'ok  ' : 'FAIL', m); if (!ok) bad.push(m); };
  const run = (c, a) => spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1e8 });
  const p = await open(1), { fps, len } = p.film;
  if (!file) console.log('--   no film yet. Render a draft first to test its length and sound too');
  else {
    const s = JSON.parse(run('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,width,height,nb_read_packets', '-of', 'json', file]).stdout || '{}').streams || [];
    const v = s.find(x => x.codec_type === 'video');
    say(v && +v.nb_read_packets === Math.round(len * fps), `${file}: ${v?.width}x${v?.height}, ${v?.nb_read_packets} of ${Math.round(len * fps)} frames`);
    say(s.some(x => x.codec_type === 'audio'), 'has a sound track');
    const d = run('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-vf', 'blackdetect=d=0.2:pix_th=0.03:pic_th=0.999', '-an', '-f', 'null', '-']).stderr;
    say(!/error|invalid/i.test(d), 'plays from start to end');
    say(!/black_start/.test(d), 'no blank stretches ' + (d.match(/black_start:\S+ black_end:\S+/g) || []).join(' | '));
    const L = loudness(file);
    say(Math.abs(L.lufs + 14) < 1 && L.peak <= -.9, `loudness ${L.lufs} LUFS, peak ${L.peak} dB`);
  }
  // parts are drawn by separate browsers, so the same moment has to come out identical however you reach it
  const at = Array.from({ length: 10 }, (_, i) => +((i + .37) * len / 10).toFixed(3)), hash = async l => { const o = {}; for (const t of l) o[t] = createHash('md5').update(await p.shot(t)).digest('hex'); return o; };
  const A = await hash(at), q = await open(1), B = {};
  for (const t of [...at].reverse()) B[t] = createHash('md5').update(await q.shot(t)).digest('hex');
  const diff = at.filter(t => A[t] !== B[t]);
  say(!diff.length, `same picture every time (${at.length} moments)${diff.length ? ', differs at ' + diff.join(', ') : ''}`);
  const left = await p.evaluate(() => { const all = document.getElementById('stage').textContent + JSON.stringify(BRAND); return BRAND.name === 'Nookbox' ? null : ['Nookbox', 'nookbox', 'Spring launch', 'Poster.png', 'Mira', 'final_v7'].filter(w => all.includes(w)); });
  if (left) say(!left.length, 'no sample content left' + (left.length ? ': ' + left.join(', ') + ' (see product.js and app.js)' : '')); else console.log('--   this is still the sample product. Put yours in product.js and app.js');
  const drawn = await p.evaluate(() => FILM.standins || []); if (drawn.length) console.log('--   drawn stand-ins used for: ' + drawn.join(', '));
  await p.done(); await q.done();
  if (bad.length) process.exitCode = 1;
}

async function sound() { const p = await open(.5); console.log(await makeSound(p.film)); await p.done(); console.log('work/mix.wav'); }

(async () => {
  await once(server, 'listening');
  try {
    if (command === 'stills' && !/^[\d.,]+$/.test(rest[0] || '')) throw Error('Give the moments in seconds: node studio.cjs stills 1,2.5,4');
    await ({ sheet: () => sheet(), stills: () => sheet(rest[0]), sound, insert, check, draft: () => render(false), final: () => render(true) })[command]();
  } catch (e) { console.error(String(e?.stack || e)); process.exitCode = 1; }
  finally { for (const b of browsers) b.process()?.kill(); server.close(); }
  process.exit();
})();
