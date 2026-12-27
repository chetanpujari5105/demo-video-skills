#!/usr/bin/env python3
"""Turns your clips into graded frames for the brand film, and puts your app into any green screen.

  python3 styles/brand-film/prep.py            every shot in shots.json whose clip exists
  python3 styles/brand-film/prep.py work --4k  one shot, at 3840x2160
  python3 styles/brand-film/prep.py --test     check the screen tracking on a clip made here

In shots.json, "from" and "to" are [centre x, centre y, width] as parts of the clip: the slow push-in.
Shots with "screen" need work/insert-<screen>.png first: node studio.cjs insert
"""
import json, subprocess, sys
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
FPS = 24
rng = np.random.default_rng(5)


def frames(clip, start, seconds, speed=1.0):
    """One frame at a time, so a long 4K clip never fills the memory."""
    q = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", str(clip)], capture_output=True, text=True, check=True)
    s = json.loads(q.stdout)["streams"][0]
    w, h = s["width"], s["height"]
    if any(abs(d.get("rotation", 0)) % 180 == 90 for d in s.get("side_data_list", [])):
        w, h = h, w
    n = round(seconds * FPS)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(start), "-i", str(clip), "-vf", f"setpts=(PTS-STARTPTS)/{speed},fps={FPS},format=bgr24", "-frames:v", str(n), "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    got = 0
    while got < n and len(b := p.stdout.read(w * h * 3)) == w * h * 3:
        got += 1
        yield np.frombuffer(b, "u1").reshape(h, w, 3)
    p.stdout.close()
    p.wait()
    if got < n:
        raise SystemExit(f"{clip}: only {got} of {n} frames after {start} s. Choose an earlier start or fewer seconds in shots.json.")


def green(f):
    return f[..., 1].astype("f4") - np.maximum(f[..., 0], f[..., 2]).astype("f4")


def corners(f):
    """Fits a straight line to each edge, so rounded corners or a finger over the screen do not move it."""
    n, lab, st, _ = cv2.connectedComponentsWithStats((green(f) > 55).astype("u1"))
    if n < 2 or st[1:, 4].max() < f.shape[0] * f.shape[1] * .002:
        return None
    c = max(cv2.findContours((lab == st[1:, 4].argmax() + 1).astype("u1"), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)
    hull, e = cv2.convexHull(c), .01
    while len(a := cv2.approxPolyDP(hull, e * cv2.arcLength(hull, True), True)) > 4:
        e *= 1.05
    a = a[:, 0].astype("f4") if len(a) == 4 else cv2.boxPoints(cv2.minAreaRect(hull))
    s, d = a.sum(1), a[:, 0] - a[:, 1]
    q = np.array([a[s.argmin()], a[d.argmax()], a[s.argmax()], a[d.argmin()]])
    pts, lines = hull[:, 0].astype("f4"), []
    pts = np.concatenate([np.linspace(pts[i], pts[(i + 1) % len(pts)], 12) for i in range(len(pts))])
    for i in range(4):
        p, r = q[i], q[(i + 1) % 4]
        ln = max(np.linalg.norm(r - p), 1e-3)
        v, w = (r - p) / ln, pts - p
        along, off = w @ v, np.abs(w @ np.array([-v[1], v[0]]))
        near = pts[(along > .12 * ln) & (along < .88 * ln) & (off < .035 * ln + 2)]
        vx, vy, x0, y0 = cv2.fitLine((near if len(near) > 1 else np.stack([p, r])).astype("f4"), cv2.DIST_HUBER, 0, .01, .01).ravel()
        lines.append(np.cross([x0, y0, 1], [x0 + vx * 99, y0 + vy * 99, 1]))
    o = [np.cross(lines[i - 1], lines[i]) for i in range(4)]
    return np.array([[p[0] / p[2], p[1] / p[2]] for p in o])


def smooth(q, s=2.0):
    """Follows the camera, drops the jitter."""
    q, t = np.array(q), np.arange(len(q))
    k = np.exp(-.5 * ((t[:, None] - t) / s) ** 2)
    k /= k.sum(1, keepdims=True)
    fit = np.stack([np.polyval(np.polyfit(t, q[:, i, j], min(3, len(q) - 1)), t) for i in range(4) for j in range(2)], 1).reshape(-1, 4, 2)
    return fit + np.einsum("ij,jkl->ikl", k, q - fit)


def fill(f, img, q):
    """The app picture replaces the green, and the green light on nearby skin and metal is taken out."""
    h, w = img.shape[:2]
    a = np.clip((green(f) - 14) / 46, 0, 1)[..., None]
    k = np.linalg.norm(q[1] - q[0]) / w
    if k < .9:
        img = cv2.GaussianBlur(img, (0, 0), .42 / k)
    m = cv2.getPerspectiveTransform(np.array([[0, 0], [w, 0], [w, h], [0, h]], "f4"), q.astype("f4"))
    r = cv2.warpPerspective(img, m, (f.shape[1], f.shape[0]), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype("f4") * .95
    base = f.astype("f4")
    base[..., 1] = np.minimum(base[..., 1], np.maximum(base[..., 0], base[..., 2]) * 1.02 + 2)
    return np.clip(base + (r - base) * a, 0, 255).astype("u1")


def crop(f, cx, cy, width, out):
    h, w = f.shape[:2]
    cw = min(w * width, h * out[0] / out[1])
    ch = cw * out[1] / out[0]
    x, y, k = np.clip(cx * w - cw / 2, 0, w - cw), np.clip(cy * h - ch / 2, 0, h - ch), out[0] / cw
    if k < .8:
        f = cv2.GaussianBlur(f, (0, 0), .45 / k)
    return cv2.warpAffine(f, np.array([[k, 0, -x * k], [0, k, -y * k]]), out, flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)


def grade(f, expose=1.0):
    """One look for clips from different cameras: gentle contrast, slightly less colour, warm lights, cool shadows, grain."""
    h, w = f.shape[:2]
    x = f.astype("f4") / 255 * expose
    x = np.where(x > .8, .8 + .2 * np.tanh((x - .8) / .2), x)
    x = (x + .5 * x * (1 - x) * (2 * x - 1)) * .965 + .02
    y = (x @ np.array([.0722, .7152, .2126], "f4"))[..., None]
    x = y + (x - y) * .9 + (1 - y) ** 2 * np.array([.02, .006, -.01], "f4") + y ** 1.5 * np.array([-.03, .002, .016], "f4")
    yy, xx = np.ogrid[-1:1:h * 1j, -1:1:w * 1j]
    x *= (1 - .13 * np.clip(xx ** 2 + yy ** 2 - .35, 0, None))[..., None].astype("f4")
    grain = cv2.GaussianBlur(rng.standard_normal((h, w)).astype("f4"), (0, 0), max(.6, w / 3500))
    return (np.clip(x + (grain / grain.std() * .013)[..., None], 0, 1) * 255).astype("u1")


def make(name, s, out):
    clip = ROOT / s["clip"]
    args = clip, s["start"], s["seconds"], s.get("speed", 1)
    n, img, track = round(s["seconds"] * FPS), None, None
    if "screen" in s:
        img = cv2.imread(str(ROOT / f"work/insert-{s['screen']}.png"))
        if img is None:
            raise SystemExit("Draw the app screens first: node studio.cjs insert")
        track = [corners(f) for f in frames(*args)]
        lost = [i for i, q in enumerate(track) if q is None]
        if lost:
            raise SystemExit(f"{name}: no green screen found in frame {lost[0]}. Use a clip with an evenly lit green screen, or remove \"screen\" from shots.json.")
        track = smooth(track)
    d = ROOT / "work/frames" / name
    d.mkdir(parents=True, exist_ok=True)
    for old in d.glob("*.jpg"):
        old.unlink()
    for i, f in enumerate(frames(*args)):
        u = i / max(1, n - 1)
        u = u * u * (3 - 2 * u)
        if img is not None:
            f = fill(f, img, track[i])
        f = crop(f, *[a + (b - a) * u for a, b in zip(s["from"], s["to"])], out)
        cv2.imwrite(str(d / f"{i + 1:04d}.jpg"), grade(f, s.get("expose", 1)), [1, 94])
    print(f"{name}: {n} frames")
    return n


def test():
    """A green screen drifting over a noisy grey room, with a finger over one edge. Corners must be found within 1.5 px."""
    worst = 0
    for i in range(12):
        f = rng.integers(70, 110, (540, 960, 3), "u1")
        q = np.array([[260, 120], [690, 150], [670, 420], [240, 380]], "f4") + [i * 1.7, i * .9]
        cv2.fillConvexPoly(f, np.round(q * 16).astype("i4"), (70, 230, 60), cv2.LINE_AA, 4)
        cv2.circle(f, (int(q[2, 0]) - 150, int(q[2, 1])), 34, (120, 150, 200), -1)
        worst = max(worst, np.abs(corners(f) - q).max())
    assert worst < 1.5, f"corners are {worst:.2f} px off"
    assert corners(np.full((540, 960, 3), 90, "u1")) is None, "found a screen where there is none"
    print(f"screen tracking ok, corners within {worst:.2f} px")


if __name__ == "__main__":
    if "--test" in sys.argv:
        test()
        raise SystemExit
    names, shots = [a for a in sys.argv[1:] if not a.startswith("--")], json.loads((HERE / "shots.json").read_text())
    if unknown := set(names) - set(shots):
        raise SystemExit(f"Not in shots.json: {', '.join(sorted(unknown))}")
    book = ROOT / "work/frames/manifest.json"
    done = json.loads(book.read_text()) if book.exists() else {}
    for k in names or shots:
        if (ROOT / shots[k]["clip"]).exists():
            done[k] = make(k, shots[k], (3840, 2160) if "--4k" in sys.argv else (1920, 1080))
            book.write_text(json.dumps(done))
        else:
            print(f"{k}: no {shots[k]['clip']} yet, the film draws a stand-in. Look for: {shots[k]['want']}")
