# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["kokoro-onnx==0.6.1", "soundfile==0.14.0", "numpy"]
# ///
"""Makes the narration and finds when each word is spoken.   uv run voice.py [--voice af_heart] [--speed 1.05]

script.txt   one spoken line per row. [0.8] at the end of a row means wait 0.8 s after it.
voice/own/   put your own recording here as 01.wav, 02.m4a ... and it is used instead of the AI voice for that line.
Writes voice/01.wav ... and words.js, which film.js uses for every time in the film.
The free Kokoro voice (Apache 2.0) needs two files in voice-model/. It is also what finds the word times in your own recordings."""
import argparse, functools, glob, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a = argparse.ArgumentParser(); a.add_argument('--voice', default='af_heart'); a.add_argument('--speed', type=float, default=1.05); a.add_argument('--gap', type=float, default=.32); a.add_argument('--start', type=float, default=.45); a = a.parse_args()
URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'; NEED = ['kokoro-v1.0.onnx', 'voices-v1.0.bin']
if not all(os.path.exists('voice-model/' + n) for n in NEED):
    sys.exit('The voice files are missing (about 340 MB, one time). Download them into voice-model/:\n' + '\n'.join(f'  curl -L --create-dirs -o voice-model/{n} {URL}{n}' for n in NEED))
from kokoro_onnx import Kokoro
K = Kokoro(*['voice-model/' + n for n in NEED])

def trim(x, r, tail=.09):
    k = np.nonzero(np.abs(x) > .012 * max(.3, np.abs(x).max()))[0]
    return x[max(0, k[0] - int(.02 * r)):k[-1] + int(tail * r)]

def feat(x, r):  # loudness-free spectrum every 10 ms, plus the loudness itself
    h, n = int(.01 * r), int(.025 * r); F = np.array([np.abs(np.fft.rfft(x[i:i + n] * np.hanning(n), 1024)) for i in range(0, len(x) - n, h)])
    b = np.geomspace(3, 420, 26).astype(int); E = np.log(1e-3 + np.array([F[:, p:max(p + 1, q)].mean(1) for p, q in zip(b, b[1:])]).T)
    return (E - E.mean(0)) / (E.std(0) + 1e-3), E.mean(1)

def dtw(A, B):  # frame of A -> frame of B, so a different speaker or pace still lines up
    D = ((A[:, None] - B[None]) ** 2).mean(2); n, m = D.shape; c = np.full((n + 1, m + 1), 1e9); c[0, 0] = 0
    for i in range(n):
        for j in range(m): c[i + 1, j + 1] = D[i, j] + min(c[i, j], c[i, j + 1] + .05, c[i + 1, j] + .05)
    i, j, p = n, m, {}
    while i and j:
        p[i - 1] = j - 1; s = np.argmin([c[i - 1, j - 1], c[i - 1, j], c[i, j - 1]]); i, j = (i - 1, j - 1) if s == 0 else (i - 1, j) if s == 1 else (i, j - 1)
    return p

@functools.cache
def spoken(w):
    q, r = K.create(re.sub(r"[^\w'’-]", '', w) or w, voice=a.voice, speed=a.speed, lang='en-us'); return trim(q, r, 0), r

def word_times(x, r, words):
    """Compare the line with the same words spoken one at a time, where every start is known."""
    parts, starts, pos = [], [], 0
    for w in words:
        q, qr = spoken(w); starts.append(pos / qr); parts.append(q); pos += len(q)
    if r != qr: x = np.interp(np.arange(0, len(x), r / qr), np.arange(len(x)), x)
    fx, loud = feat(x, qr); fy, _ = feat(np.concatenate(parts), qr); p = dtw(fy, fx); quiet = loud.min() + .3 * (np.percentile(loud, 90) - loud.min()); out = [0.02]
    for s in starts[1:]:
        f = p.get(min(round(s * 100), max(p)), 0); lo = max(0, f - 7); f = lo + int(np.argmin(loud[lo:f + 5])); g = f
        while g + 1 < len(loud) and loud[g] < quiet: g += 1  # after a pause the word starts where the silence ends, not where it begins
        if g - f >= 4: f = g - 1
        out.append(max(f * .01, out[-1] + .05))
    return out

t, V = a.start, []
rows = [l.strip() for l in open('script.txt', encoding='utf8') if l.strip()]
os.makedirs('voice', exist_ok=True)
for old in glob.glob('voice/[0-9][0-9].wav'): os.remove(old)
for i, row in enumerate(rows, 1):
    m = re.search(r'\[([\d.]+)\]\s*$', row); text = re.sub(r'\[[\d.]+\]\s*$', '', row).strip(); own = sorted(glob.glob(f'voice/own/{i:02d}.*'))
    if own:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', own[0], '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; x, r = np.frombuffer(raw, 'f4').astype(float), 48000
    else: x, r = K.create(text, voice=a.voice, speed=a.speed, lang='en-us')
    x = trim(np.asarray(x, float), r); n = int(.006 * r); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    f = f'voice/{i:02d}.wav'; sf.write(f, x, r, subtype='PCM_16'); W = text.split(); T = word_times(x, r, W); end = t + len(x) / r
    V.append(dict(file=f, text=text, t=round(t, 3), end=round(end, 3), words=[[w, round(t + q, 3)] for w, q in zip(W, T)]))
    print(f"{i:2d} {'yours' if own else a.voice}  {t:5.2f}-{end:5.2f}  " + ' '.join(f'{w}@{t + q:.2f}' for w, q in zip(W, T)), flush=True); t = end + (float(m[1]) if m else a.gap)
open('words.js', 'w', encoding='utf8').write('// Written by voice.py. If one word lands early or late, change its number here.\nwindow.VOICE=' + json.dumps(V, ensure_ascii=False, indent=1) + ';\n')
print(f'narration ends at {V[-1]["end"]:.1f} s')
