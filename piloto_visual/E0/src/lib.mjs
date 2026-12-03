// E0 — drawing kit for hand-placed illustration (The Unlikely Show, visual pilot).
// Shapes are authored as hand-placed control points; smoothing turns them into organic curves.
// Variable line weight: every figure is drawn twice — a thick plum "silhouette pass" of all its parts,
// then the parts with fills, shading and a thin interior line.

export const INK = "#241726";

let uid = 0;
export const id = (p = "c") => `${p}${++uid}`;

/** closed smooth path through points; a point [x,y,true] is a sharp corner */
export function smooth(pts, closed = true, t = 0.5) {
  const n = pts.length;
  if (n < 2) return "";
  const P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${f(P(0)[0])} ${f(P(0)[1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const k1 = p1[2] ? 0 : t / 3, k2 = p2[2] ? 0 : t / 3;
    const c1 = [p1[0] + (p2[0] - p0[0]) * k1, p1[1] + (p2[1] - p0[1]) * k1];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k2, p2[1] - (p3[1] - p1[1]) * k2];
    d += ` C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + " Z" : d;
}
export const line = (pts, t = 0.5) => smooth(pts, false, t);
const f = (x) => Math.round(x * 10) / 10;

/** transform helpers for point lists */
export const tr = (pts, dx, dy) => pts.map((p) => [p[0] + dx, p[1] + dy, p[2]]);
export const sc = (pts, s, sy = s) => pts.map((p) => [p[0] * s, p[1] * sy, p[2]]);
export const rot = (pts, deg, cx = 0, cy = 0) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map((p) => [cx + (p[0] - cx) * c - (p[1] - cy) * s, cy + (p[0] - cx) * s + (p[1] - cy) * c, p[2]]);
};
export const mirrorX = (pts) => pts.map((p) => [-p[0], p[1], p[2]]);

/** colour */
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const toHex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
export const shade = (c, k = 0.72) => mix(c, "#2a1a3a", 1 - k); // shadows lean to plum, not grey
export const light = (c, k = 0.25) => mix(c, "#fff4dc", k);   // warm highlights

/**
 * A figure under construction. Parts are recorded in paint order; render() emits the silhouette pass
 * (all parts, thick plum stroke) and then the detailed pass.
 */
export class Figure {
  constructor(style) { this.style = style; this.parts = []; this.defs = []; }
  /** filled part. opts: { shade: d, shadeCol, hi: d, hiCol, details: [svg], stroke, noSil, rim: d } */
  part(d, fill, opts = {}) { this.parts.push({ d, fill, ...opts }); return this; }
  /** raw svg drawn on top (details that are not parts) */
  raw(svg) { this.parts.push({ raw: svg }); return this; }
  render() {
    const S = this.style;
    const sil = this.parts.filter((p) => p.d && !p.noSil)
      .map((p) => `<path d="${p.d}" fill="${INK}" stroke="${INK}" stroke-width="${S.outer}" stroke-linejoin="round"/>`).join("");
    const body = this.parts.map((p) => {
      if (p.raw) return p.raw;
      const cid = id("clip");
      this.defs.push(`<clipPath id="${cid}"><path d="${p.d}"/></clipPath>`);
      let inner = `<path d="${p.d}" fill="${p.fill}"/>`;
      if (p.grad) inner += `<path d="${p.d}" fill="url(#${p.grad})"/>`;
      if (p.shade) inner += `<path d="${p.shade}" fill="${p.shadeCol ?? shade(p.fill)}"/>`;
      if (p.shade2) inner += `<path d="${p.shade2}" fill="${p.shade2Col ?? shade(p.fill, 0.55)}"/>`;
      if (p.hi) inner += `<path d="${p.hi}" fill="${p.hiCol ?? light(p.fill, 0.35)}"/>`;
      if (p.rim && S.rim) inner += `<path d="${p.rim}" fill="${S.rim}" opacity="${S.rimOpacity ?? 0.55}"/>`;
      if (p.details) inner += p.details.join("");
      const stroke = p.stroke === false ? "" : `<path d="${p.d}" fill="none" stroke="${INK}" stroke-width="${p.inner ?? S.inner}" stroke-linejoin="round"/>`;
      return `<g clip-path="url(#${cid})">${inner}</g>${stroke}`;
    }).join("\n");
    return { defs: this.defs.join(""), svg: `<g class="sil">${sil}</g>\n${body}` };
  }
}

/** ink detail line (interior), tapered look via round caps */
export const ink = (d, w = 3, col = INK, extra = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const dot = (x, y, r, col = INK, extra = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${col}" ${extra}/>`;
export const ell = (x, y, rx, ry, fill, stroke = INK, w = 3, rotDeg = 0) =>
  `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" transform="rotate(${rotDeg} ${f(x)} ${f(y)})"/>`;

/** a sleeve / limb tube between joints with given half-widths (designed bulge via mid point) */
export function tube(a, b, c, wa, wb, wc, bulge = 1.0) {
  const n1 = norm(a, b), n2 = norm(b, c), nb = normAvg(n1, n2);
  const L = [
    [a[0] + n1[0] * wa, a[1] + n1[1] * wa],
    [b[0] + nb[0] * wb * bulge, b[1] + nb[1] * wb * bulge],
    [c[0] + n2[0] * wc, c[1] + n2[1] * wc, true],
    [c[0] - n2[0] * wc, c[1] - n2[1] * wc, true],
    [b[0] - nb[0] * wb, b[1] - nb[1] * wb],
    [a[0] - n1[0] * wa, a[1] - n1[1] * wa],
  ];
  return L;
}
const norm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
const normAvg = (a, b) => { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
export const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const ang = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

/** subtle paper grain + soft blur filters shared by sheets */
export const commonDefs = `
<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 0 0.16  0 0 0 0.07 0"/>
</filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="soft4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="blurFG" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
`;
