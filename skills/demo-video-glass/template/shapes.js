// Turns any logo, word or symbol into data the 3D and glass effects can use. Works from the picture's transparency.
export function drawText(text, { size = 420, weight = 800, spacing = -.04, pad = 90 } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), font = `${weight} ${size}px "Figtree Variable"`;
  x.font = font; x.letterSpacing = size * spacing + 'px'; const m = x.measureText(text);
  c.width = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight + pad * 2); c.height = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + pad * 2);
  x.font = font; x.letterSpacing = size * spacing + 'px'; x.fillText(text, pad + m.actualBoundingBoxLeft, pad + m.actualBoundingBoxAscent);
  return Object.assign(c, { em: c.width / size, dx: (c.width / 2 - pad - m.actualBoundingBoxLeft) / size, dy: (pad + m.actualBoundingBoxAscent - c.height / 2) / size, advance: m.width / size }); // where its centre sits from the pen, in ems
}
export async function drawImage(url, { size = 700, pad = 110 } = {}) {
  const i = new Image(); i.src = url; await i.decode(); const k = size / Math.max(i.naturalWidth, i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k, c = document.createElement('canvas'); c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(h + pad * 2);
  c.getContext('2d', { willReadFrequently: true }).drawImage(i, pad, pad, w, h); return Object.assign(c, { inner: w / c.width });
}
function edt(on, w, h) { // squared distance to the nearest "on" pixel (Felzenszwalb and Huttenlocher)
  const INF = 1e12, f = new Float64Array(w * h), n = Math.max(w, h), g = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1); for (let i = 0; i < w * h; i++) f[i] = on[i] ? 0 : INF;
  const pass = (o, step, len) => { for (let i = 0; i < len; i++) g[i] = f[o + i * step]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < len; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; }
    k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; f[o + q * step] = (q - v[k]) ** 2 + g[v[k]]; } };
  for (let x = 0; x < w; x++) pass(x, w, h); for (let y = 0; y < h; y++) pass(y * w, 1, w); return f;
}
function blur(a, w, h, r) { let s = a; for (let n = 0; n < 3; n++) for (const [st, len, rows, rs] of [[1, w, h, w], [w, h, w, 1]]) { const o = new Float32Array(s.length); for (let y = 0; y < rows; y++) { const b = y * rs; let sum = 0; for (let i = -r; i <= r; i++) sum += s[b + Math.min(len - 1, Math.max(0, i)) * st]; for (let x = 0; x < len; x++) { o[b + x * st] = sum / (2 * r + 1); sum += s[b + Math.min(len - 1, x + r + 1) * st] - s[b + Math.max(0, x - r) * st]; } } s = o; } return s; }
export function distance(canvas, soft = 9) { // d < 0 inside, in fractions of the width; `soft` rounds the glass edge
  const { width: w, height: h } = canvas, p = canvas.getContext('2d').getImageData(0, 0, w, h).data, n = w * h, a = new Uint8Array(n), b = new Uint8Array(n); for (let i = 0; i < n; i++) { a[i] = p[i * 4 + 3] > 127; b[i] = !a[i]; }
  const O = edt(a, w, h), I = edt(b, w, h); let d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = (O[i] > 0 ? Math.sqrt(O[i]) - .5 : 0) - (I[i] > 0 ? Math.sqrt(I[i]) - .5 : 0);
  d = blur(d, w, h, 1); return { w, h, d, s: blur(d, w, h, soft), inner: canvas.inner ?? 1 };
}
export function outline({ w, h, d }, grow = 0) { // closed outlines at `grow` pixels outside the shape, y up, centred, width 1
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 1e3 : d[y * w + x]) - grow, next = new Map(), S = 3, key = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);
  for (let y = -S; y < h + S; y += S) for (let x = -S; x < w + S; x += S) { // marching squares, inside kept on the left
    const c = [[x, y], [x + S, y], [x + S, y + S], [x, y + S]], v = c.map(q => at(...q)), cut = i => { const j = (i + 1) % 4, t = v[i] / (v[i] - v[j]); return [c[i][0] + (c[j][0] - c[i][0]) * t, c[i][1] + (c[j][1] - c[i][1]) * t]; }, out = [], inn = [];
    for (let i = 0; i < 4; i++) { const p = v[i] < 0, q = v[(i + 1) % 4] < 0; if (p && !q) out.push(cut(i)); if (!p && q) inn.push(cut(i)); }
    out.forEach((o, i) => next.set(key(...o), { p: o, to: inn[inn.length - 1 - i] })); }
  const loops = []; while (next.size) { const [first] = next.keys(), l = []; let k = first; while (next.has(k)) { const e = next.get(k); next.delete(k); l.push(e.p); k = key(...e.to); } if (l.length > 8) loops.push(l); }
  const area = l => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2, big = Math.max(...loops.map(l => Math.abs(area(l)))), sign = Math.sign(area(loops.find(l => Math.abs(area(l)) === big)));
  const even = l => { for (let r = 0; r < 2; r++) l = l.map((p, i) => { const a = l.at(i - 1), b = l[(i + 1) % l.length]; return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4]; }); return l.map(([x, y]) => [x / w - .5, (h / 2 - y) / w]); };
  return loops.filter(l => Math.abs(area(l)) > big * .004).map(l => ({ hole: Math.sign(area(l)) !== sign, points: even(l) }));
}
