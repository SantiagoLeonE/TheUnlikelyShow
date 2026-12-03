// E0 — Wilhelm Voigt, three design proposals (A, B, C), civilian and uniform.
// Reference (public domain): police photo 26-Oct-1906 (balding, grey tufts, big fleshy nose, drooping moustache,
// protruding ears, deep lines), studio portrait in uniform, and the uniform shown in Köpenick town hall
// (grey-green double-breasted greatcoat, dark-blue collar with red piping, red-piped cuffs, silver belt and round
// buckle, officer's sword with knot, white gloves, peaked cap with Prussian-blue crown and red band).
import { Figure, smooth, line, tr, sc, rot, ink, dot, tube, lerp, INK, shade, light, mix } from "./lib.mjs";

// ---------------------------------------------------------------- palette (shared, historically grounded)
export const PAL = {
  skin: "#e7b48f", skinA: "#e9b58c", skinB: "#f0c39a", skinC: "#ddab86", nose: "#e49a80",
  hair: "#c9c3ba", hairDk: "#9c948a", stache: "#d2ccc3",
  jacket: "#6c5641", jacketB: "#5d5a6e", jacketC: "#4f5a4c", shirt: "#e6dfcc", apron: "#8e5c37", trousers: "#544c47",
  shoe: "#5a3a2a", boot: "#2b2329",
  coat: "#7f9186", collar: "#24396b", red: "#c4342f", gold: "#d6a93c", silver: "#c9ced2",
  capCrown: "#2c4a88", capBand: "#b8302c", visor: "#1f1a22", glove: "#f3efe4", scabbard: "#2f2b33",
};

// ---------------------------------------------------------------- expressions
export const EXPR = {
  // bN / bF: [inner, outer] brow offsets (negative = up) for the near / far brow; eyeK scales the eye whites;
  // st: moustache [rotation deg, lift]; sq: head squash [sx, sy]
  tired:    { lid: 0.5, eyeK: 1, pup: [0.3, 0.2], ps: 1, bN: [-6, 8], bF: [-6, 8], mouth: "flat", st: [0, 0], sq: [1, 1] },
  worry:    { lid: 0.12, eyeK: 1.12, pup: [0.6, -0.2], ps: 0.62, bN: [-30, 10], bF: [-28, 10], mouth: "wobble", st: [-4, 4], sq: [0.97, 1.02], sweat: true, fx: "wobble" },
  surprise: { lid: 0, eyeK: 1.38, pup: [0.15, -0.05], ps: 0.42, bN: [-40, -34], bF: [-38, -32], mouth: "o", st: [0, -16], sq: [0.95, 1.07], fx: "shock" },
  proud:    { lid: 0.34, low: 0.22, eyeK: 1.05, pup: [0.8, 0.12], ps: 0.95, bN: [-6, -32], bF: [6, 2], mouth: "smirk", st: [-12, -8], sq: [1.03, 0.99], sparkle: true },
  stern:    { lid: 0.34, eyeK: 0.92, pup: [0.7, 0.1], ps: 0.85, bN: [20, -16], bF: [20, -14], mouth: "shout", st: [6, -10], sq: [1.04, 0.97], vein: true, fx: "shout" },
};
/** exaggerate an expression for a design that acts bigger (D) */
export const amp = (E, k = 1) => k === 1 ? E : { ...E, bN: E.bN.map((v) => v * k), bF: E.bF.map((v) => v * k), eyeK: 1 + (E.eyeK - 1) * k, ps: E.ps < 1 ? Math.max(0.32, 1 - (1 - E.ps) * k) : E.ps,
  sq: E.sq.map((v) => 1 + (v - 1) * k * 1.4), st: E.st.map((v) => v * k), lid: Math.min(0.66, E.lid * (E.lid > 0.4 ? 1.08 : 1)) };
export const EXPR_ORDER = ["tired", "worry", "surprise", "proud", "stern"];
const EXPR_LABEL = { tired: "cansado", worry: "preocupado", surprise: "sorpresa", proud: "orgullo", stern: "mando" };
export { EXPR_LABEL };

// a head is designed in local units (approx. 280 tall), centre of skull at 0,0, facing +x (3/4 view).
// In 3/4 the NEAR eye is the left one (bigger), the FAR eye sits beside the nose (smaller).

const eyesAndBrows = (fig, X, s, E, P) => {
  const out = [];
  const eye = (c, r, sizeK) => {
    const [cx, cy] = X([c])[0];
    const rx = r[0] * s * E.eyeK, ry = r[1] * s * E.eyeK;
    if (P.socket) out.push(`<ellipse cx="${cx}" cy="${cy + 2 * s}" rx="${rx * 1.55}" ry="${ry * 1.3}" fill="${P.socket}" opacity="0.5"/>`);
    out.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fbf7ee"/>`);
    const px = cx + E.pup[0] * rx * 0.5, py = cy + E.pup[1] * ry * 0.5 + ry * 0.1;
    const pr = Math.min(r[0], r[1]) * s * 0.55 * E.ps * sizeK;
    out.push(dot(px, py, pr, "#1d1420"), dot(px + pr * 0.35, py - pr * 0.4, Math.max(1.4, pr * 0.3), "#ffffff"));
    if (E.lid > 0.02) {
      const ly = cy - ry + 2 * ry * E.lid, cid = `eye${Math.round(Math.random() * 1e9)}`;
      out.push(`<clipPath id="${cid}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`);
      out.push(`<path clip-path="url(#${cid})" d="M ${cx - rx - 3} ${cy - ry - 4} L ${cx + rx + 3} ${cy - ry - 4} L ${cx + rx + 3} ${ly} Q ${cx} ${ly + ry * 0.25} ${cx - rx - 3} ${ly} Z" fill="${P.lidCol}"/>`);
      out.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="${Math.max(2.2, 3.2 * s)}"/>`);
      const half = Math.sqrt(Math.max(0, 1 - ((ly - cy) / ry) ** 2)) * rx;
      out.push(ink(`M ${cx - half - 3} ${ly} Q ${cx} ${ly + ry * 0.25} ${cx + half + 3} ${ly}`, Math.max(2.8, 4.6 * s)));
    } else {
      out.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="${Math.max(2.4, 3.6 * s)}"/>`);
    }
    if (E.low) { // cheeks pushed up into the eye: smug / smiling squint
      const by = cy + ry - 2 * ry * E.low, cid2 = `low${Math.round(Math.random() * 1e9)}`;
      out.push(`<clipPath id="${cid2}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`);
      out.push(`<path clip-path="url(#${cid2})" d="M ${cx - rx - 3} ${cy + ry + 4} L ${cx + rx + 3} ${cy + ry + 4} L ${cx + rx + 3} ${by} Q ${cx} ${by - ry * 0.35} ${cx - rx - 3} ${by} Z" fill="${P.lidCol}"/>`);
      const half2 = Math.sqrt(Math.max(0, 1 - ((by - cy) / ry) ** 2)) * rx;
      out.push(ink(`M ${cx - half2 - 2} ${by} Q ${cx} ${by - ry * 0.35} ${cx + half2 + 2} ${by}`, Math.max(2.4, 3.6 * s)));
    }
    if (P.bag) out.push(ink(`M ${cx - rx * 0.8} ${cy + ry * 1.25} Q ${cx} ${cy + ry * 1.6} ${cx + rx * 0.9} ${cy + ry * 1.2}`, Math.max(1.6, 2.4 * s), mix(P.lidCol, INK, 0.55)));
  };
  eye(P.near, P.rNear, 1); eye(P.far, P.rFar, 0.9);
  // brow: [inner, outer]; inner end is the one toward the nose bridge
  const brow = (c, len, b, innerRight, wK) => {
    const L = [c[0] - len * 0.5, c[1] + (innerRight ? b[1] : b[0])], R = [c[0] + len * 0.5, c[1] + (innerRight ? b[0] : b[1])];
    const m = [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2 - 8];
    const d = line(X([L, m, R]));
    out.push(ink(d, (P.browW * wK + 6) * s, INK), ink(d, P.browW * wK * s, P.browCol));
  };
  brow(P.browNear, P.browLen, E.bN, true, 1); brow(P.browFar, P.browLen * 0.8, E.bF, false, 0.85);
  fig.raw(out.join(""));
};

/** mouth is drawn BEFORE the moustache: open shapes hang below it and peek out */
const mouthShape = (fig, X, s, E, P) => {
  const o = [];
  const [mx, my] = X([P.mouth])[0], w = P.mouthW * s;
  if (E.mouth === "wobble") o.push(ink(`M ${mx - w} ${my + 12 * s} q ${w * 0.5} ${-7 * s} ${w} 0 t ${w} 0`, 3.6 * s));
  if (false) o.push(ink(`M ${mx - w * 0.8} ${my + 10 * s} Q ${mx + w * 0.2} ${my + 14 * s} ${mx + w * 1.3} ${my - 6 * s}`, 4 * s));
  if (E.mouth === "o") o.push(`<ellipse cx="${mx + 4 * s}" cy="${my + 36 * s}" rx="${w * 0.8}" ry="${w * 1.4}" fill="#5b2330" stroke="${INK}" stroke-width="${3.6 * s}"/><ellipse cx="${mx + 4 * s}" cy="${my + 52 * s}" rx="${w * 0.45}" ry="${w * 0.35}" fill="#d9606e"/>`);
  if (E.mouth === "shout") o.push(`<path d="M ${mx - w * 1.3} ${my} Q ${mx} ${my - 6 * s} ${mx + w * 1.5} ${my - 4 * s} Q ${mx + w * 1.2} ${my + 50 * s} ${mx + w * 0.1} ${my + 48 * s} Q ${mx - w * 1.2} ${my + 40 * s} ${mx - w * 1.3} ${my} Z" fill="#5b2330" stroke="${INK}" stroke-width="${3.8 * s}"/><path d="M ${mx - w * 0.6} ${my + 34 * s} Q ${mx + w * 0.2} ${my + 26 * s} ${mx + w} ${my + 36 * s} Q ${mx + w * 0.3} ${my + 46 * s} ${mx - w * 0.4} ${my + 42 * s} Z" fill="#d9606e"/>`);
  fig.raw(o.join(""));
};
const mouthAfter = (fig, X, s, E, P) => { // lines that sit under the moustache rim
  const [mx, my] = X([P.mouth])[0], w = P.mouthW * s;
  if (E.mouth === "flat") fig.raw(ink(`M ${mx - w} ${my + 8 * s} Q ${mx} ${my + 11 * s} ${mx + w} ${my + 6 * s}`, 3.6 * s));
  if (E.mouth === "smirk") { const [kx, ky] = X([[P.mouth[0] - 58, P.mouth[1] - 34]])[0]; fig.raw(ink(`M ${mx - w * 2.2} ${my + 2 * s} Q ${mx - w * 1.6} ${my + 14 * s} ${mx - w * 0.6} ${my + 8 * s}`, 4 * s) + ink(`M ${kx} ${ky} q ${-8 * s} ${18 * s} ${2 * s} ${34 * s}`, 3 * s, "#a8705a")); }
};
const extras = (fig, X, s, E, P) => {
  const o = [];
  if (E.sweat) { const [sx, sy] = X([P.sweat])[0], k = 1.3 * s; o.push(`<path d="M ${sx} ${sy - 22 * k} Q ${sx + 13 * k} ${sy} ${sx + 9 * k} ${sy + 8 * k} Q ${sx} ${sy + 16 * k} ${sx - 9 * k} ${sy + 8 * k} Q ${sx - 13 * k} ${sy} ${sx} ${sy - 22 * k} Z" fill="#a9d6f0" stroke="${INK}" stroke-width="${3 * s}"/><path d="M ${sx - 3 * k} ${sy - 2 * k} q -3 6 0 10" stroke="#fff" stroke-width="${2.5 * s}" fill="none"/>`); }
  if (E.sparkle) { const [sx, sy] = X([P.sparkle])[0], r = 20 * s; o.push(`<path d="M ${sx} ${sy - r} Q ${sx + r * 0.18} ${sy - r * 0.18} ${sx + r} ${sy} Q ${sx + r * 0.18} ${sy + r * 0.18} ${sx} ${sy + r} Q ${sx - r * 0.18} ${sy + r * 0.18} ${sx - r} ${sy} Q ${sx - r * 0.18} ${sy - r * 0.18} ${sx} ${sy - r} Z" fill="#ffe08a" stroke="${INK}" stroke-width="${2.6 * s}"/>`); }
  if (E.vein) { const [vx, vy] = X([P.vein])[0], r = 13 * s; o.push(ink(`M ${vx - r} ${vy - r * 0.3} q ${r * 0.6} ${-r * 0.2} ${r * 0.5} ${-r} M ${vx + r * 0.3} ${vy - r} q ${r * 0.2} ${r * 0.6} ${r} ${r * 0.5} M ${vx + r} ${vy + r * 0.3} q ${-r * 0.6} ${r * 0.2} ${-r * 0.5} ${r} M ${vx - r * 0.3} ${vy + r} q ${-r * 0.2} ${-r * 0.6} ${-r} ${-r * 0.5}`, 4 * s, "#c9362e")); }
  if (E.fx === "shock") for (const [a, b] of [[[-40, -175], [-56, -205]], [[10, -182], [12, -216]], [[60, -172], [78, -200]]]) o.push(ink(line(X([a, b])), 5 * s));
  if (E.fx === "shout") for (const [a, b] of [[[175, 60], [210, 48]], [[178, 92], [218, 94]], [[172, 124], [206, 140]]]) o.push(ink(line(X([a, b])), 5 * s));
  if (E.fx === "wobble") o.push(ink(line(X([[150, -40], [160, -50], [170, -40], [180, -50]])), 3.4 * s), ink(line(X([[150, -16], [160, -26], [170, -16], [180, -26]])), 3.4 * s));
  fig.raw(o.join(""));
};
/** moustache points posed by the expression (rotation about its centre + lift) */
const stacheXf = (pts, E) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return tr(rot(pts, E.st[0], cx, cy), 0, E.st[1]); };

// peaked cap, drawn in head-local units around a skull of given half width / top
const cap = (fig, X, s, k) => {
  // k: {w, top, bandY, visor}
  const W = k.w, T = k.top, B = k.bandY;
  const crown = X([[-W * 0.98, B - 34], [-W * 1.12, B - 58], [-W * 0.85, B - 84], [-W * 0.1, B - 98], [W * 0.72, B - 92], [W * 1.12, B - 66], [W * 1.06, B - 36], [W * 0.4, B - 28], [-W * 0.5, B - 28]]);
  const band = X([[-W * 0.96, B - 36, true], [W * 1.02, B - 40, true], [W * 1.0, B + 2, true], [W * 0.45, B + 8], [-W * 0.3, B + 8], [-W * 0.92, B, true]]);
  const visor = X([[W * 0.22, B + 2], [W * 0.75, B + 4], [W * 1.32, B + 16], [W * 1.28, B + 30], [W * 0.82, B + 24], [W * 0.2, B + 16]]);
  fig.part(smooth(crown), PAL.capCrown, { hi: smooth(X([[-W * 0.7, B - 70], [-W * 0.1, B - 88], [W * 0.6, B - 84], [W * 0.1, B - 74], [-W * 0.6, B - 62]])), hiCol: light(PAL.capCrown, 0.22),
    details: [ink(line(X([[-W * 1.08, B - 58], [-W * 0.4, B - 72], [W * 0.5, B - 74], [W * 1.1, B - 64]])), 4 * s, PAL.red)] });
  fig.part(smooth(band), PAL.capBand, { shade: smooth(X([[-W * 0.96, B - 36], [-W * 0.3, B - 36], [-W * 0.5, B + 8], [-W * 0.92, B]])) });
  const [cx, cy] = X([[W * 0.45, B - 16]])[0], [rx, ry] = X([[W * 0.42, B - 62]])[0];
  fig.raw(`<circle cx="${cx}" cy="${cy}" r="${11 * s}" fill="#f2f2ee" stroke="${INK}" stroke-width="${3 * s}"/><circle cx="${cx}" cy="${cy}" r="${5 * s}" fill="#222"/>` +
    `<circle cx="${rx}" cy="${ry}" r="${8 * s}" fill="${PAL.red}" stroke="${INK}" stroke-width="${2.6 * s}"/><circle cx="${rx}" cy="${ry}" r="${4.2 * s}" fill="#f2f2ee"/><circle cx="${rx}" cy="${ry}" r="${2 * s}" fill="#222"/>`);
  fig.part(smooth(visor), PAL.visor, { hi: smooth(X([[W * 0.5, B + 8], [W * 1.1, B + 16], [W * 0.9, B + 20], [W * 0.45, B + 13]])), hiCol: "#5a5060" });
};

export const HEADS = {
  // ---- A: "warm caricature" — pebble skull wider at the jaw, big fleshy nose, walrus moustache, sticking-out ears
  A(fig, X, s, E, wearCap, o = null) {
    const skin = PAL.skinA;
    fig.part(smooth(X([[-76, -14], [-100, -30], [-124, -10], [-122, 26], [-104, 54], [-80, 54], [-66, 34]])), skin,
      { shade: smooth(X([[-100, -30], [-124, -10], [-122, 26], [-104, 54], [-96, 40], [-108, 10], [-100, -12]])), details: [ink(line(X([[-92, -8], [-108, 6], [-104, 30], [-90, 38]])), 3 * s, mix(skin, INK, 0.5))] });
    const skull = [[0, -142], [62, -134], [106, -100], [124, -40], [128, 20], [118, 72], [96, 112], [56, 138], [8, 143], [-46, 134], [-90, 108], [-114, 62], [-120, 0], [-110, -64], [-80, -112], [-40, -137]];
    fig.part(smooth(X(skull)), skin, {
      shade: smooth(X([[-40, -137], [-80, -112], [-110, -64], [-120, 0], [-114, 62], [-90, 108], [-46, 134], [8, 143], [-14, 124], [-52, 96], [-74, 50], [-80, -10], [-66, -76]])),
      hi: smooth(X([[18, -124], [64, -112], [92, -80], [60, -96], [24, -108]])), hiCol: light(skin, 0.45),
      rim: smooth(X([[62, -134], [106, -100], [124, -40], [128, 20], [120, 20], [116, -40], [98, -94]])),
      details: [
        `<ellipse cx="${X([[100, 46]])[0][0]}" cy="${X([[100, 46]])[0][1]}" rx="${24 * s}" ry="${14 * s}" fill="#e38c78" opacity="0.45"/>`,
        ink(line(X([[8, -96], [40, -104], [76, -98]])), 2.6 * s, mix(skin, INK, 0.45)),
        ink(line(X([[16, -78], [46, -84], [72, -78]])), 2.4 * s, mix(skin, INK, 0.45)),
        ink(line(X([[66, 38], [56, 70], [58, 98]])), 2.8 * s, mix(skin, INK, 0.5)),
        ...[[20, 128], [36, 132], [-6, 126], [50, 128], [-24, 118]].map((p) => { const q = X([p])[0]; return dot(q[0], q[1], 2.2 * s, mix(skin, INK, 0.4)); }),
      ],
    });
    if (!wearCap) {
      fig.part(smooth(X([[-26, -132], [-70, -122], [-104, -88], [-124, -38], [-124, 6], [-112, 12], [-104, -14], [-96, -46], [-82, -80], [-56, -104], [-22, -120]])), PAL.hair,
        { shade: smooth(X([[-104, -88], [-124, -38], [-124, 6], [-112, 12], [-110, -40]])), inner: 3 * s });
      fig.part(smooth(X([[-112, 30], [-122, 62], [-108, 98], [-92, 88], [-100, 52]])), PAL.hair, { inner: 3 * s });
      fig.raw(ink(line(X([[-6, -140], [4, -156], [20, -152]])), 3 * s) + ink(line(X([[14, -141], [30, -158], [46, -150]])), 3 * s));
    }
    eyesAndBrows(fig, X, s, E, o?.eyes ?? { near: [24, -14], far: [84, -12], rNear: [16, 20], rFar: [12, 17], browNear: [22, -52], browFar: [88, -48], browLen: 48, browW: 11, browCol: PAL.hair, socket: shade(skin, 0.86), bag: true, lidCol: shade(skin, 0.93) });
    if (o?.after) o.after(fig, X, s, E, skin);
    fig.part(smooth(X([[62, -22], [76, 0], [96, 18], [120, 26], [140, 34], [152, 54], [146, 72], [128, 82], [108, 80], [98, 72], [84, 76], [70, 70], [66, 56], [78, 40], [72, 18]])), PAL.nose,
      { shade: smooth(X([[66, 56], [70, 70], [84, 76], [98, 72], [108, 80], [128, 82], [146, 72], [134, 70], [110, 68], [90, 62]])), hi: smooth(X([[120, 36], [138, 42], [140, 54], [126, 48]])), hiCol: "#f7c9b6",
        details: [ink(line(X([[96, 64], [104, 70], [112, 66]])), 3 * s)] });
    const MP = { mouth: [78, 120], mouthW: 16, sweat: [-60, -60], sparkle: [146, -86], vein: [-40, -96] }; mouthShape(fig, X, s, E, MP);
    fig.part(smooth(X(stacheXf([[26, 72], [50, 58], [78, 62], [98, 74], [120, 64], [144, 70], [156, 86], [154, 108], [142, 126], [130, 108], [114, 98], [98, 94], [80, 102], [56, 106], [34, 112], [14, 114], [6, 100], [14, 84]], E))), PAL.stache,
      { shade: smooth(X([[14, 114], [6, 100], [30, 98], [60, 94], [98, 94], [80, 102], [56, 106], [34, 112]])), details: [ink(line(X([[60, 70], [66, 96]])), 2.4 * s, PAL.hairDk), ink(line(X([[120, 74], [132, 104]])), 2.4 * s, PAL.hairDk), ink(line(X([[40, 76], [42, 100]])), 2.4 * s, PAL.hairDk)] });
    mouthAfter(fig, X, s, E, MP);
    if (wearCap) cap(fig, X, s, { w: 122, top: -142, bandY: -78 });
    extras(fig, X, s, E, MP);
  },

  // ---- D (A+B): A's face, B's bigger eyes, heavy acting brows, adult crow's feet and bags
  D(fig, X, s, E, wearCap) {
    HEADS.A(fig, X, s, E, wearCap, {
      eyes: { near: [20, -16], far: [87, -13], rNear: [21, 26], rFar: [16, 22], browNear: [16, -62], browFar: [92, -58], browLen: 58, browW: 15, browCol: "#aca398", socket: shade(PAL.skinA, 0.84), bag: true, lidCol: shade(PAL.skinA, 0.92) },
      after: (fig, X, s, E, skin) => fig.raw( // crow's feet on the near eye + a deeper under-eye fold: keeps the big eyes adult
        ink(line(X([[-8, -24], [-22, -30]])), 2.6 * s, mix(skin, INK, 0.45)) + ink(line(X([[-8, -12], [-24, -12]])), 2.6 * s, mix(skin, INK, 0.45)) + ink(line(X([[-6, 0], [-20, 6]])), 2.6 * s, mix(skin, INK, 0.45)) +
        ink(line(X([[2, 22], [20, 30], [40, 24]])), 2.4 * s, mix(skin, INK, 0.4))),
    });
  },

  // ---- B: "compact stage" — rounder skull, big eyes, button-ball nose, brush moustache, even line weight
  B(fig, X, s, E, wearCap) {
    const skin = PAL.skinB;
    fig.part(smooth(X([[-90, -6], [-114, -14], [-124, 12], [-112, 40], [-88, 40]])), skin, { shade: smooth(X([[-114, -14], [-124, 12], [-112, 40], [-104, 24]])) });
    const skull = [[0, -136], [70, -124], [118, -80], [134, -10], [126, 60], [96, 110], [44, 136], [-12, 138], [-68, 120], [-110, 78], [-128, 14], [-118, -56], [-78, -110], [-36, -134]];
    fig.part(smooth(X(skull)), skin, {
      shade: smooth(X([[-36, -134], [-78, -110], [-118, -56], [-128, 14], [-110, 78], [-68, 120], [-12, 138], [-50, 108], [-78, 60], [-86, -10], [-70, -80]])),
      details: [
        `<ellipse cx="${X([[96, 40]])[0][0]}" cy="${X([[96, 40]])[0][1]}" rx="${22 * s}" ry="${12 * s}" fill="#ef8f86" opacity="0.5"/>`,
        ink(line(X([[30, -92], [70, -96]])), 3 * s, mix(skin, INK, 0.45)),
      ],
    });
    if (!wearCap) {
      fig.part(smooth(X([[-40, -130], [-84, -110], [-116, -66], [-126, -12], [-112, -6], [-104, -40], [-84, -78], [-50, -104]])), PAL.hair, { inner: 6 * s });
      fig.raw(ink(line(X([[4, -136], [12, -154], [26, -150]])), 5 * s));
    }
    eyesAndBrows(fig, X, s, E, { near: [22, -18], far: [84, -16], rNear: [20, 25], rFar: [16, 22], browNear: [20, -62], browFar: [88, -60], browLen: 46, browW: 13, browCol: "#7d756c", socket: null, bag: false, lidCol: shade(skin, 0.95) });
    fig.part(smooth(X([[70, -10], [90, 6], [114, 22], [134, 34], [138, 50], [124, 60], [100, 58], [84, 54], [74, 42], [78, 24]])), PAL.nose,
      { shade: smooth(X([[74, 42], [84, 54], [100, 58], [124, 60], [138, 50], [120, 50], [96, 46]])), hi: smooth(X([[112, 28], [128, 36], [126, 44], [110, 36]])), hiCol: "#f9cfbf" });
    const MP = { mouth: [80, 100], mouthW: 14, sweat: [-64, -70], sparkle: [146, -98], vein: [-40, -92] }; mouthShape(fig, X, s, E, MP);
    fig.part(smooth(X(stacheXf([[30, 64], [60, 52], [96, 58], [130, 52], [150, 64], [146, 86], [122, 90], [96, 84], [64, 90], [36, 88], [22, 78]], E))), PAL.stache,
      { shade: smooth(X([[22, 78], [36, 88], [64, 90], [96, 84], [64, 80]])) });
    mouthAfter(fig, X, s, E, MP);
    if (wearCap) cap(fig, X, s, { w: 128, top: -136, bandY: -84 });
    extras(fig, X, s, E, MP);
  },

  // ---- C: "long editorial" — tall narrow dome, hollow cheeks, long hooked nose, long drooping moustache
  C(fig, X, s, E, wearCap) {
    const skin = PAL.skinC;
    fig.part(smooth(X([[-56, -2], [-80, -22], [-98, 4], [-94, 44], [-74, 64], [-56, 48]])), skin, { shade: smooth(X([[-80, -22], [-98, 4], [-94, 44], [-74, 64], [-78, 30]])) });
    const skull = [[0, -168], [52, -160], [86, -122], [100, -60], [100, 0, true], [92, 52], [72, 104], [44, 140], [6, 152], [-30, 140], [-58, 104], [-78, 40], [-90, -30], [-86, -96], [-58, -146], [-28, -164]];
    fig.part(smooth(X(skull)), skin, {
      shade: smooth(X([[-28, -164], [-58, -146], [-86, -96], [-90, -30], [-78, 40], [-58, 104], [-30, 140], [6, 152], [-14, 120], [-40, 70], [-50, -10], [-48, -90]])),
      shade2: smooth(X([[40, 20], [70, 30], [86, 80], [60, 76]])), shade2Col: shade(skin, 0.78),
      rim: smooth(X([[52, -160], [86, -122], [100, -60], [100, 0], [94, 0], [94, -58], [80, -116]])),
      details: [
        ink(line(X([[-4, -122], [30, -130], [62, -124]])), 2.2 * s, mix(skin, INK, 0.5)),
        ink(line(X([[0, -104], [32, -110], [58, -104]])), 2.2 * s, mix(skin, INK, 0.5)),
        ink(line(X([[46, 36], [40, 80], [44, 112]])), 2.4 * s, mix(skin, INK, 0.55)),
        ink(line(X([[86, -30], [96, -24], [90, -16]])), 2 * s, mix(skin, INK, 0.5)),
      ],
    });
    if (!wearCap) {
      fig.part(smooth(X([[-20, -160], [-62, -142], [-88, -96], [-96, -40], [-86, -34], [-78, -70], [-60, -112], [-26, -146]])), PAL.hair, { inner: 2.5 * s });
      fig.part(smooth(X([[-82, 52], [-86, 84], [-70, 110], [-60, 92]])), PAL.hair, { inner: 2.5 * s });
    }
    eyesAndBrows(fig, X, s, E, { near: [18, -28], far: [68, -26], rNear: [11, 14], rFar: [9, 12], browNear: [16, -58], browFar: [72, -56], browLen: 40, browW: 9, browCol: PAL.hair, socket: shade(skin, 0.8), bag: true, lidCol: shade(skin, 0.9) });
    fig.part(smooth(X([[56, -30], [70, -6], [92, 22], [116, 50], [128, 72], [120, 88], [102, 84], [92, 92], [76, 86], [70, 70], [78, 54], [62, 20]])), PAL.nose,
      { shade: smooth(X([[70, 70], [76, 86], [92, 92], [102, 84], [120, 88], [110, 78], [88, 74]])), hi: smooth(X([[84, 14], [104, 40], [112, 56], [96, 40]])), hiCol: "#f3c4ae" });
    const MP = { mouth: [70, 128], mouthW: 13, sweat: [-50, -80], sparkle: [112, -92], vein: [-30, -112] }; mouthShape(fig, X, s, E, MP);
    fig.part(smooth(X(stacheXf([[34, 96], [60, 88], [86, 96], [108, 92], [126, 102], [132, 130], [128, 172], [118, 196], [110, 160], [98, 124], [80, 116], [60, 122], [40, 132], [30, 170], [20, 186], [14, 150], [22, 112]], E))), PAL.stache,
      { shade: smooth(X([[14, 150], [22, 112], [34, 96], [40, 132], [30, 170], [20, 186]])), details: [ink(line(X([[70, 98], [76, 114]])), 2 * s, PAL.hairDk), ink(line(X([[116, 110], [122, 150]])), 2 * s, PAL.hairDk)] });
    mouthAfter(fig, X, s, E, MP);
    if (wearCap) cap(fig, X, s, { w: 96, top: -168, bandY: -104 });
    extras(fig, X, s, E, MP);
  },
};

// ---------------------------------------------------------------- body specs
export const SPECS = {
  A: { name: "A · Caricatura cálida", head: "A", hh: 290, neck: 26, torso: 250, legs: 290, sw: 150, hw: 120, arm: 22, leg: 30, handK: 1.0,
       style: { outer: 13, inner: 4.5, rim: "#fff0c8", rimOpacity: 0.6 }, jacket: "#4d5668" },
  B: { name: "B · Compacto teatral", head: "B", hh: 330, neck: 8, torso: 215, legs: 215, sw: 158, hw: 140, arm: 25, leg: 33, handK: 1.12,
       style: { outer: 10, inner: 7, rim: null }, jacket: PAL.jacketB },
  D: { name: "D · A+B (caricatura expresiva)", head: "D", hh: 322, neck: 12, torso: 232, legs: 250, sw: 158, hw: 134, arm: 24, leg: 32, handK: 1.1, ampl: 1.3, pose: "D",
       style: { outer: 13, inner: 4.5, rim: "#fff0c8", rimOpacity: 0.6 }, jacket: "#4d5668" },
  C: { name: "C · Alargado editorial", head: "C", hh: 245, neck: 44, torso: 300, legs: 330, sw: 128, hw: 100, arm: 18, leg: 25, handK: 0.95,
       style: { outer: 16, inner: 3, rim: "#ffd59a", rimOpacity: 0.75 }, jacket: PAL.jacketC },
};

// hand shapes (wrist at 0,0, pointing +x)
const HANDS = {
  relaxed: { palm: [[0, -17], [22, -21], [42, -19], [58, -12], [64, -1], [60, 11], [46, 17], [26, 19], [8, 17], [0, 12]], thumb: [[8, -14], [14, -25], [26, -28], [31, -20], [22, -12]], lines: [[[40, -6], [60, -4]], [[38, 5], [56, 9]]] },
  // fist seen from the back of the hand: four knuckle bumps along the front edge, thumb wrapping over
  fist: { palm: [[0, -16], [20, -20], [36, -20], [44, -22], [52, -17], [56, -8], [58, 1], [57, 10], [52, 17], [42, 20], [22, 20], [2, 14]],
    thumb: [[16, -18], [30, -22], [44, -16], [46, -6], [36, -4], [22, -8]],
    lines: [[[44, -12], [52, -12]], [[46, -2], [56, -2]], [[46, 8], [55, 8]], [[20, 6], [34, 10]]] },
};
const handAt = (fig, kind, w, deg, k, col, flipY = false) => {
  const H = HANDS[kind], M = (pts) => tr(rot(sc(pts, k, flipY ? -k : k), deg), w[0], w[1]);
  const cuffless = true;
  fig.part(smooth(M(H.thumb)), col, { shade: null });
  fig.part(smooth(M(H.palm)), col, { shade: smooth(M([[0, 12], [26, 19], [46, 17], [60, 11], [40, 8], [10, 6]])), details: H.lines.map((l) => ink(line(M(l)), 2.6 * k, mix(col, INK, 0.5))) });
  void cuffless;
};
// shoe pointing +x with heel at origin
const shoeAt = (fig, a, k, col, far) => {
  const pts = [[-26, -26], [10, -30], [40, -22], [66, -12], [86, -4], [90, 8, true], [-24, 10, true]];
  fig.part(smooth(tr(sc(pts, k * (far ? 0.85 : 1), k), a[0], a[1])), far ? shade(col, 0.85) : col, { hi: smooth(tr(sc([[10, -24], [44, -16], [60, -10], [30, -14]], k), a[0], a[1])), hiCol: light(col, 0.3) });
};

/**
 * Build Voigt. outfit: "civil" | "uniform". expr: key of EXPR.
 * Returns { svg, defs } in a 600 x 1000 box (ground y = 960).
 */
export function voigt(key, outfit, exprKey) {
  const S = SPECS[key], E = amp(EXPR[exprKey], S.ampl ?? 1), fig = new Figure(S.style), PD = S.pose === "D";
  const ground = 960, cx = 300, uni = outfit === "uniform";
  const hipY = ground - S.legs, shY = hipY - S.torso;
  const hip = [cx - (uni ? 0 : 6), hipY];
  const shC = PD ? (uni ? [cx - 18, shY - 26] : [cx + 46, shY + 46]) : uni ? [cx - 12, shY - 16] : [cx + 34, shY + 30];
  const Sb = [shC[0] - S.sw * (uni ? 0.6 : 0.5), shC[1] + (uni ? 4 : 18)], Sf = [shC[0] + S.sw * (uni ? 0.42 : 0.34), shC[1] + (uni ? 0 : 14)];
  const Hb = [hip[0] - S.hw * 0.55, hipY], Hf = [hip[0] + S.hw * 0.45, hipY];
  const headC = PD ? (uni ? [shC[0] + 2, shC[1] - S.neck - S.hh * 0.52] : [shC[0] + 64, shC[1] - S.neck - S.hh * 0.3 + 24]) : uni ? [shC[0] + 4, shC[1] - S.neck - S.hh * 0.5] : [shC[0] + 52, shC[1] - S.neck - S.hh * 0.36 + 18];
  const tilt = PD ? (uni ? -16 : 17) : uni ? -11 : 12, s = S.hh / 290;
  const X = (pts) => tr(rot(sc(pts, s * E.sq[0], s * E.sq[1]), tilt), headC[0], headC[1]);
  const skin = PAL["skin" + (S.head === "D" ? "A" : S.head)];
  const knee = uni ? -4 : PD ? 30 : 22;
  const beltY = hipY - S.torso * 0.1;

  // ---- legs (far, then near)
  const ankleF = [hip[0] - S.hw * 0.22, ground - 26], ankleN = [hip[0] + S.hw * 0.25, ground - 24];
  const kneeF = [lerp(Hb, ankleF, 0.5)[0] + knee + S.hw * 0.1, (hipY + ground) / 2], kneeN = [lerp(Hf, ankleN, 0.5)[0] + knee, (hipY + ground) / 2];
  const legCol = uni ? "#2e2a33" : PAL.trousers;
  const legF = tube([hip[0] - S.hw * 0.18, hipY + 10], kneeF, ankleF, S.leg * 1.25, S.leg * 1.05, S.leg * 0.95);
  const legN = tube([hip[0] + S.hw * 0.18, hipY + 10], kneeN, ankleN, S.leg * 1.3, S.leg * 1.1, S.leg);
  fig.part(smooth(legF), shade(legCol, 0.82), { details: uni ? [] : [ink(line([[kneeF[0] - 6, kneeF[1] - 18], [kneeF[0] + 4, kneeF[1] + 6]]), 2.4, shade(legCol, 0.6))] });
  shoeAt(fig, [ankleF[0], ground - 8], 1.0 * S.handK, uni ? PAL.boot : PAL.shoe, true);

  // ---- far arm (behind the body)
  const armFar = uni
    ? { a: [Sb[0] + 26, Sb[1] + 14], b: [Sb[0] - 6, shY + S.torso * 0.48], c: [hip[0] + S.hw * 0.06, hipY - S.torso * 0.02] }
    : { a: [Sb[0] + 22, Sb[1] + 16], b: [Sb[0] - 4, shY + S.torso * 0.55], c: [Sb[0] + 6, hipY + 30] };
  const jcol = uni ? PAL.coat : S.jacket;
  fig.part(smooth(tube(armFar.a, armFar.b, armFar.c, S.arm * 1.15, S.arm * 1.05, S.arm * 0.9)), shade(jcol, 0.8));
  if (!uni) handAt(fig, "relaxed", [armFar.c[0], armFar.c[1] + 4], 95, S.handK * 0.95, shade(skin, 0.86));

  // ---- near leg in front of far parts
  fig.part(smooth(legN), legCol, { shade: smooth([legN[3], legN[4], legN[5], [legN[5][0] + 14, legN[5][1]], [legN[4][0] + 12, legN[4][1]], [legN[3][0] + 10, legN[3][1]]]),
    details: uni ? [] : [ink(line([[kneeN[0] + 4, kneeN[1] - 30], [kneeN[0] + 14, kneeN[1] + 4]]), 2.6, shade(legCol, 0.55)), ink(line([[ankleN[0] - 6, ankleN[1] - 30], [ankleN[0] + 16, ankleN[1] - 34]]), 2.4, shade(legCol, 0.55))] });
  shoeAt(fig, [ankleN[0] + 4, ground - 4], 1.06 * S.handK, uni ? PAL.boot : PAL.shoe, false);

  // ---- torso garment
  const mid = (a, b) => (a + b) / 2;
  if (!uni) {
    const hem = hipY + 46;
    const jacket = [[shC[0] - 16, shC[1] - 14], [Sb[0] - 2, Sb[1] + 4], [Sb[0] - 22, mid(shY, hipY) - 10], [Hb[0] - 10, hipY + 4], [Hb[0] - 4, hem, true], [Hf[0] + 12, hem + 4, true], [Hf[0] + 16, hipY - 26], [Sf[0] + 16, shC[1] + 96], [Sf[0] + 6, Sf[1] + 8], [shC[0] + 22, shC[1] - 10]];
    fig.part(smooth(jacket), S.jacket, {
      shade: smooth([[shC[0] - 16, shC[1] - 14], [Sb[0] - 2, Sb[1] + 4], [Sb[0] - 22, mid(shY, hipY) - 10], [Hb[0] - 10, hipY + 4], [Hb[0] - 4, hem], [Hb[0] + 34, hem], [Sb[0] + 20, mid(shY, hipY)], [Sb[0] + 24, Sb[1] + 22]]),
      rim: smooth([[Sf[0] + 6, Sf[1] + 8], [Sf[0] + 16, shC[1] + 96], [Hf[0] + 16, hipY - 26], [Hf[0] + 8, hipY - 26], [Sf[0] + 8, shC[1] + 96]]),
      details: [
        // elbow-height patch and worn seams
        `<path d="${smooth([[Sb[0] + 4, mid(shY, hipY) + 20], [Sb[0] + 40, mid(shY, hipY) + 14], [Sb[0] + 44, mid(shY, hipY) + 52], [Sb[0] + 8, mid(shY, hipY) + 58]])}" fill="${mix(S.jacket, "#8a7a5a", 0.45)}" stroke="${INK}" stroke-width="2.4" stroke-dasharray="6 5"/>`,
        ink(line([[Hb[0] + 8, hem - 6], [Hb[0] + 40, hem - 10]]), 2.2, shade(S.jacket, 0.55)),
      ],
    });
    // shirt V + collar stud
    fig.part(smooth([[shC[0] + 4, shC[1] - 12], [shC[0] + 40, shC[1] - 6], [shC[0] + 26, shC[1] + 64, true]]), PAL.shirt, { details: [dot(shC[0] + 22, shC[1] + 2, 4, "#b89a5a")] });
    // cobbler's leather apron
    const ap = [[shC[0] + 10, shC[1] + 40], [Sf[0] + 12, shC[1] + 48], [Hf[0] + 22, hipY + 10], [Hf[0] + 26, kneeN[1] + 46, true], [hip[0] - 4, kneeN[1] + 52, true], [hip[0] - 10, hipY]];
    fig.part(smooth(ap), PAL.apron, { shade: smooth([[hip[0] - 10, hipY], [hip[0] - 4, kneeN[1] + 52], [hip[0] + 24, kneeN[1] + 50], [hip[0] + 16, hipY]]), hi: smooth([[Hf[0] + 4, hipY - 30], [Hf[0] + 16, hipY + 20], [Hf[0] + 10, hipY + 90], [Hf[0] - 2, hipY + 20]]), hiCol: light(PAL.apron, 0.3),
      details: [ink(line([[hip[0] + 10, hipY + 40], [hip[0] + 60, hipY + 44]]), 2.4, shade(PAL.apron, 0.55), 'stroke-dasharray="5 5"')] });
    fig.raw(ink(line([[shC[0] + 12, shC[1] + 42], [shC[0] + 4, shC[1] - 6]]), 5, "#5a3a24"));
  } else {
    const hemY = ground - S.legs * 0.36;
    const coat = [[shC[0] - 20, shC[1] - 12], [Sb[0] - 2, Sb[1] + 2], [Sb[0] + 4, shY + S.torso * 0.45], [hip[0] - S.hw * 0.46, beltY], [Hb[0] - 26, hemY - 90], [Hb[0] - 40, hemY, true], [Hf[0] + 44, hemY + 4, true], [Hf[0] + 30, hemY - 90], [hip[0] + S.hw * 0.48, beltY], [Sf[0] + 40, shC[1] + 96], [Sf[0] + 14, Sf[1] + 8], [shC[0] + 22, shC[1] - 8]];
    const frontX = (y) => { const t = (y - shC[1]) / (hemY - shC[1]); return shC[0] + 30 + t * (Hf[0] - shC[0] + 4); };
    const btn = [];
    for (let i = 0; i < 6; i++) {
      const y = shC[1] + 44 + i * ((beltY - shC[1] - 60) / 5), spread = 44 - i * 4.5;
      btn.push(`<circle cx="${frontX(y) - spread * 0.25}" cy="${y}" r="7.5" fill="${PAL.gold}" stroke="${INK}" stroke-width="2.8"/>`);
      btn.push(`<circle cx="${frontX(y) - spread * 1.25}" cy="${y}" r="6.2" fill="${shade(PAL.gold, 0.82)}" stroke="${INK}" stroke-width="2.6"/>`);
    }
    fig.part(smooth(coat), PAL.coat, {
      shade: smooth([[shC[0] - 20, shC[1] - 12], [Sb[0] - 2, Sb[1] + 2], [Sb[0] + 4, shY + S.torso * 0.45], [hip[0] - S.hw * 0.46, beltY], [Hb[0] - 26, hemY - 90], [Hb[0] - 40, hemY], [Hb[0] + 10, hemY], [Hb[0] + 14, hemY - 120], [hip[0] - S.hw * 0.2, beltY + 20], [Sb[0] + 40, shY + S.torso * 0.4], [Sb[0] + 30, Sb[1] + 20]]),
      rim: smooth([[Sf[0] + 8, Sf[1] + 4], [Sf[0] + 26, shC[1] + 86], [hip[0] + S.hw * 0.48, beltY], [Hf[0] + 30, hemY - 90], [Hf[0] + 44, hemY + 4], [Hf[0] + 34, hemY + 4], [Hf[0] + 20, hemY - 90], [hip[0] + S.hw * 0.4, beltY], [Sf[0] + 16, shC[1] + 86]]),
      details: [
        ink(line([[shC[0] + 30, shC[1] + 4], [frontX(beltY) + 2, beltY], [Hf[0] + 8, hemY + 2]]), 3.4),
        ink(line([[hip[0] - 8, beltY + 30], [hip[0] - 20, hemY - 4]]), 2.6, shade(PAL.coat, 0.6)),
        ink(line([[hip[0] + 34, beltY + 40], [hip[0] + 44, hemY - 8]]), 2.4, shade(PAL.coat, 0.65)),
        ...btn,
        `<circle cx="${frontX(beltY + 46) - 5}" cy="${beltY + 46}" r="7" fill="${PAL.gold}" stroke="${INK}" stroke-width="2.8"/>`,
      ],
    });
    // shoulder board + collar (dark blue, red piping)
    fig.part(smooth([[Sf[0] - 36, Sf[1] - 4], [Sf[0] + 4, Sf[1] - 2], [Sf[0] + 8, Sf[1] + 12], [Sf[0] - 34, Sf[1] + 12]]), PAL.silver, { inner: 3, details: [ink(line([[Sf[0] - 30, Sf[1] + 4], [Sf[0] + 2, Sf[1] + 5]]), 2, "#8a9096")] });
    fig.part(smooth([[shC[0] - 26, shC[1] - 30], [shC[0] + 6, shC[1] - 40], [shC[0] + 34, shC[1] - 30, true], [shC[0] + 34, shC[1] + 2, true], [shC[0] + 6, shC[1] - 4], [shC[0] - 24, shC[1] + 2]]), PAL.collar,
      { details: [ink(line([[shC[0] - 24, shC[1] - 26], [shC[0] + 6, shC[1] - 36], [shC[0] + 32, shC[1] - 28]]), 3.6, PAL.red)] });
    // belt + buckle
    fig.part(smooth([[hip[0] - S.hw * 0.47, beltY - 13, true], [hip[0] + S.hw * 0.49, beltY - 15, true], [hip[0] + S.hw * 0.49, beltY + 9, true], [hip[0] - S.hw * 0.47, beltY + 11, true]]), PAL.silver,
      { details: [ink(line([[hip[0] - S.hw * 0.45, beltY - 4], [hip[0] + S.hw * 0.47, beltY - 6]]), 2.2, "#8a9096"), ink(line([[hip[0] - S.hw * 0.45, beltY + 2], [hip[0] + S.hw * 0.47, beltY]]), 2.2, "#8a9096")] });
    fig.raw(`<circle cx="${hip[0] + S.hw * 0.2}" cy="${beltY - 2}" r="15" fill="${PAL.gold}" stroke="${INK}" stroke-width="3.4"/><circle cx="${hip[0] + S.hw * 0.2}" cy="${beltY - 2}" r="7" fill="${light(PAL.gold, 0.4)}"/>`);
    // sword: hilt held under the hands, scabbard down and back
    const hilt = [hip[0] + S.hw * 0.12, beltY + 34], tip = [hip[0] - S.hw * 0.05 + 40, ground - 70];
    fig.part(smooth([[hilt[0] - 8, hilt[1] + 34, true], [hilt[0] + 8, hilt[1] + 34, true], [tip[0] + 9, tip[1], true], [tip[0] - 1, tip[1] + 12, true], [tip[0] - 10, tip[1] - 2, true]]), PAL.scabbard, { inner: 3, hi: smooth([[hilt[0] + 2, hilt[1] + 40], [hilt[0] + 6, hilt[1] + 40], [tip[0] + 3, tip[1] - 6], [tip[0], tip[1] - 6]]), hiCol: "#6a6470" });
    fig.part(smooth([[hilt[0] - 18, hilt[1] + 30], [hilt[0] + 20, hilt[1] + 26], [hilt[0] + 26, hilt[1] + 36], [hilt[0] - 20, hilt[1] + 40]]), PAL.gold, { inner: 3 });
    fig.raw(ink(line([[hilt[0] + 10, hilt[1] + 36], [hilt[0] + 22, hilt[1] + 70], [hilt[0] + 18, hilt[1] + 96]]), 4, "#d8dbe0") +
      `<path d="${smooth([[hilt[0] + 8, hilt[1] + 96], [hilt[0] + 28, hilt[1] + 96], [hilt[0] + 30, hilt[1] + 132], [hilt[0] + 18, hilt[1] + 140], [hilt[0] + 6, hilt[1] + 132]])}" fill="#e4e7ea" stroke="${INK}" stroke-width="3"/>`);
  }

  // ---- neck + head
  const neckTop = X([[-8, 128]])[0];
  fig.part(smooth(tube(neckTop, lerp(neckTop, [shC[0] + 4, shC[1] - 6], 0.5), [shC[0] + 4, shC[1] - 4], 34 * s, 30 * s, 32 * s)), shade(skin, 0.9), { inner: S.style.inner * 0.8 });
  if (uni) { // collar redrawn over the neck base
    fig.part(smooth([[shC[0] - 26, shC[1] - 30], [shC[0] + 6, shC[1] - 40], [shC[0] + 34, shC[1] - 30, true], [shC[0] + 34, shC[1] + 2, true], [shC[0] + 6, shC[1] - 4], [shC[0] - 24, shC[1] + 2]]), PAL.collar,
      { details: [ink(line([[shC[0] - 24, shC[1] - 26], [shC[0] + 6, shC[1] - 36], [shC[0] + 32, shC[1] - 28]]), 3.6, PAL.red)] });
  }
  HEADS[S.head](fig, X, s, E, uni);

  // ---- near arm (in front)
  const armN = uni && PD ? { a: [Sf[0] - 16, Sf[1] + 20], b: [Sf[0] + 92, shY + S.torso * 0.36], c: [hip[0] + S.hw * 0.12, beltY + 4] }
    : uni
    ? { a: [Sf[0] - 14, Sf[1] + 18], b: [Sf[0] + 34, shY + S.torso * 0.5], c: [hip[0] + S.hw * 0.2, hipY - S.torso * 0.0 + 6] }
    : { a: [Sf[0] - 14, Sf[1] + 18], b: [Sf[0] + 10, shY + S.torso * 0.56], c: [Sf[0] + 30, hipY + 8] };
  fig.part(smooth(tube(armN.a, armN.b, armN.c, S.arm * 1.2, S.arm * 1.1, S.arm * 0.95)), jcol, {
    shade: smooth([armN.a, [armN.b[0] - S.arm, armN.b[1]], [armN.c[0] - S.arm * 0.9, armN.c[1]], [armN.c[0] - 2, armN.c[1]], [armN.b[0] - 4, armN.b[1]], [armN.a[0] + 4, armN.a[1] + 10]]),
    details: uni ? [] : [ink(line([[armN.b[0] - 6, armN.b[1] - 10], [armN.b[0] + 10, armN.b[1] + 4]]), 2.4, shade(jcol, 0.55))],
  });
  if (uni) { // red-piped cuff
    const c = armN.c;
    fig.part(smooth([[c[0] - S.arm * 1.1, c[1] - 26], [c[0] + S.arm * 0.9, c[1] - 30], [c[0] + S.arm * 1.05, c[1] + 4], [c[0] - S.arm * 1.0, c[1] + 6]]), PAL.coat, { details: [ink(line([[c[0] - S.arm * 1.05, c[1] - 22], [c[0] + S.arm * 0.95, c[1] - 26]]), 3.4, PAL.red)] });
    if (PD) handAt(fig, "fist", [c[0] + 2, c[1] + 2], 200, S.handK * 1.1, PAL.glove, true); // fist planted on the hip
    else {
      handAt(fig, "fist", [c[0] - 6, c[1] + 4], 160, S.handK * 1.05, PAL.glove, true); // far hand under
      handAt(fig, "fist", [c[0] + 4, c[1] - 2], 20, S.handK * 1.08, PAL.glove);
    }
  } else {
    fig.part(smooth([[armN.c[0] - S.arm, armN.c[1] - 14], [armN.c[0] + S.arm, armN.c[1] - 16], [armN.c[0] + S.arm * 1.05, armN.c[1] + 6], [armN.c[0] - S.arm * 1.05, armN.c[1] + 8]]), shade(jcol, 0.9));
    if (PD) {
      const w = [armN.c[0] + 4, armN.c[1] + 10];
      const SH = (pts) => tr(rot(pts, 100), w[0] + 8, w[1] + 14); // shoe local: heel at origin, toe toward +x
      fig.part(smooth(SH([[-6, -34], [24, -40], [44, -26], [76, -16], [104, -10], [112, 4, true], [-8, 6, true]])), "#7a4a30", {
        shade: smooth(SH([[-8, -6], [112, -6], [112, 4], [-8, 6]])), hi: smooth(SH([[30, -30], [70, -18], [52, -18]])), hiCol: "#a9714a",
        details: [ink(line(SH([[30, -36], [36, -20]])), 2.4, "#efe2c4"), ink(line(SH([[42, -30], [46, -16]])), 2.4, "#efe2c4"), ink(line(SH([[-8, 6], [112, 4]])), 5, "#2e2024")] });
      handAt(fig, "fist", w, 86, S.handK, skin);
    } else handAt(fig, "relaxed", [armN.c[0] + 2, armN.c[1] + 6], 82, S.handK, skin);
  }
  return fig.render();
}

/** a head-only bust (for the expression row) in a 300 x 300 box */
export function bust(key, exprKey, uni = false) {
  const S = SPECS[key], fig = new Figure(S.style), s = { A: 0.78, B: 0.74, C: 0.66, D: 0.74 }[key];
  const E = amp(EXPR[exprKey], S.ampl ?? 1), X = (pts) => tr(sc(pts, s * E.sq[0], s * E.sq[1]), 140, 170);
  HEADS[S.head](fig, X, s, E, uni);
  return fig.render();
}
