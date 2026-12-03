// E1 — Voigt D head in four views (q3 = 3/4 facing right, front, profile facing right, back).
// Identity kept in every view: bald dome with grey side tufts, sticking-out ears, big fleshy nose, walrus moustache,
// heavy grey brows, big eyes with adult lids, bags and crow's feet, stubble.
import { smooth, line, tr, rot, ink, dot, INK, shade, light, mix } from "./kit.mjs";

export const COL = {
  skin: "#e9b58c", nose: "#e49a80", hair: "#c9c3ba", hairDk: "#9c948a", stache: "#d2ccc3", brow: "#aca398",
  capCrown: "#2c4a88", capBand: "#b8302c", visor: "#1f1a22", red: "#c4342f",
};
const SKIN = COL.skin, LID = shade(SKIN, 0.92), SOCK = shade(SKIN, 0.84), WR = mix(SKIN, INK, 0.45);

// ---------------------------------------------------------------- eyes (generic: front-facing ellipse or profile half-eye)
export function eye(o, X, s, E, c, r, sizeK, side = false) {
  const [cx, cy] = X([c])[0];
  const rx = r[0] * s * E.eyeK, ry = r[1] * s * E.eyeK, sw = Math.max(2.2, 3.4 * s);
  const id = () => `e${Math.round(Math.random() * 1e9)}`;
  const shape = side // profile: front half of an almond
    ? `M ${cx - rx * 0.6} ${cy - ry} Q ${cx + rx * 1.1} ${cy - ry * 0.8} ${cx + rx} ${cy} Q ${cx + rx * 1.1} ${cy + ry * 0.8} ${cx - rx * 0.6} ${cy + ry} Q ${cx - rx * 0.9} ${cy} ${cx - rx * 0.6} ${cy - ry} Z`
    : `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
  o.push(`<ellipse cx="${cx}" cy="${cy + 2 * s}" rx="${rx * 1.55}" ry="${ry * 1.3}" fill="${SOCK}" opacity="0.5"/>`);
  const cid = id();
  o.push(`<clipPath id="${cid}"><path d="${shape}"/></clipPath><path d="${shape}" fill="#fbf7ee"/>`);
  const px = cx + E.pup[0] * rx * (side ? 0.55 : 0.5) + (side ? rx * 0.35 : 0), py = cy + E.pup[1] * ry * 0.5 + ry * 0.1;
  const pr = Math.min(r[0], r[1]) * s * 0.55 * E.ps * sizeK;
  o.push(`<g clip-path="url(#${cid})">${dot(px, py, pr, "#1d1420")}${dot(px + pr * 0.35, py - pr * 0.4, Math.max(1.4, pr * 0.3), "#ffffff")}`);
  if (E.lid > 0.02) { const ly = cy - ry + 2 * ry * E.lid; o.push(`<path d="M ${cx - rx * 1.2} ${cy - ry - 4} L ${cx + rx * 1.3} ${cy - ry - 4} L ${cx + rx * 1.3} ${ly} Q ${cx} ${ly + ry * 0.25} ${cx - rx * 1.2} ${ly} Z" fill="${LID}"/>`); }
  if (E.low) { const by = cy + ry - 2 * ry * E.low; o.push(`<path d="M ${cx - rx * 1.2} ${cy + ry + 4} L ${cx + rx * 1.3} ${cy + ry + 4} L ${cx + rx * 1.3} ${by} Q ${cx} ${by - ry * 0.35} ${cx - rx * 1.2} ${by} Z" fill="${LID}"/>`); }
  o.push(`</g><path d="${shape}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`);
  if (E.lid > 0.02) { const ly = cy - ry + 2 * ry * E.lid, half = Math.sqrt(Math.max(0, 1 - ((ly - cy) / ry) ** 2)) * rx; o.push(ink(`M ${cx - half - 3} ${ly} Q ${cx} ${ly + ry * 0.25} ${cx + half + 3} ${ly}`, Math.max(2.8, 4.6 * s))); }
  else o.push(ink(`M ${cx - rx * 0.9} ${cy - ry * 0.75} Q ${cx} ${cy - ry * 1.18} ${cx + rx * 0.9} ${cy - ry * 0.75}`, Math.max(2.6, 4.2 * s)));
  if (E.low) { const by = cy + ry - 2 * ry * E.low, half = Math.sqrt(Math.max(0, 1 - ((by - cy) / ry) ** 2)) * rx; o.push(ink(`M ${cx - half - 2} ${by} Q ${cx} ${by - ry * 0.35} ${cx + half + 2} ${by}`, Math.max(2.4, 3.6 * s))); }
  o.push(ink(`M ${cx - rx * 0.8} ${cy + ry * 1.25} Q ${cx} ${cy + ry * 1.6} ${cx + rx * 0.9} ${cy + ry * 1.2}`, Math.max(1.6, 2.4 * s), mix(LID, INK, 0.55)));
}
/** brow: b = [inner, outer] offsets (negative = up); innerRight = the inner end is on the right */
export function brow(o, X, s, c, L, b, innerRight, w = 15) {
  const Lp = [c[0] - L * 0.5, c[1] + (innerRight ? b[1] : b[0])], Rp = [c[0] + L * 0.5, c[1] + (innerRight ? b[0] : b[1])];
  const m = [(Lp[0] + Rp[0]) / 2, (Lp[1] + Rp[1]) / 2 - 8];
  const d = line(X([Lp, m, Rp]));
  o.push(ink(d, (w + 6) * s, INK), ink(d, w * s, COL.brow));
}
const crowsFeet = (o, X, s, pts) => pts.forEach((l) => o.push(ink(line(X(l)), 2.6 * s, WR)));

// ---------------------------------------------------------------- mouth (open shapes hang under the moustache)
function mouthUnder(f, X, s, E, m, w0) {
  const [mx, my] = X([m])[0], w = w0 * s, o = [];
  if (E.mouth === "wobble") o.push(ink(`M ${mx - w} ${my + 12 * s} q ${w * 0.5} ${-7 * s} ${w} 0 t ${w} 0`, 3.6 * s));
  if (E.mouth === "o") o.push(`<ellipse cx="${mx + 4 * s}" cy="${my + 36 * s}" rx="${w * 0.8}" ry="${w * 1.4}" fill="#5b2330" stroke="${INK}" stroke-width="${3.6 * s}"/><ellipse cx="${mx + 4 * s}" cy="${my + 52 * s}" rx="${w * 0.45}" ry="${w * 0.35}" fill="#d9606e"/>`);
  if (E.mouth === "shout") o.push(`<path d="M ${mx - w * 1.3} ${my} Q ${mx} ${my - 6 * s} ${mx + w * 1.5} ${my - 4 * s} Q ${mx + w * 1.2} ${my + 50 * s} ${mx + w * 0.1} ${my + 48 * s} Q ${mx - w * 1.2} ${my + 40 * s} ${mx - w * 1.3} ${my} Z" fill="#5b2330" stroke="${INK}" stroke-width="${3.8 * s}"/><path d="M ${mx - w * 0.6} ${my + 34 * s} Q ${mx + w * 0.2} ${my + 26 * s} ${mx + w} ${my + 36 * s} Q ${mx + w * 0.3} ${my + 46 * s} ${mx - w * 0.4} ${my + 42 * s} Z" fill="#d9606e"/>`);
  if (E.mouth === "grin") o.push(`<path d="M ${mx - w * 1.4} ${my + 2 * s} Q ${mx} ${my + 34 * s} ${mx + w * 1.5} ${my} Z" fill="#5b2330" stroke="${INK}" stroke-width="${3.6 * s}"/><path d="M ${mx - w * 1.2} ${my + 4 * s} L ${mx + w * 1.3} ${my + 2 * s} L ${mx + w} ${my + 10 * s} L ${mx - w} ${my + 11 * s} Z" fill="#f4eee2"/>`);
  f.raw(o.join(""));
}
function mouthOver(f, X, s, E, m, w0, smirkSide = -1) {
  const [mx, my] = X([m])[0], w = w0 * s;
  if (E.mouth === "flat") f.raw(ink(`M ${mx - w} ${my + 8 * s} Q ${mx} ${my + 11 * s} ${mx + w} ${my + 6 * s}`, 3.6 * s));
  if (E.mouth === "smirk") f.raw(ink(`M ${mx + smirkSide * w * 2.2} ${my + 2 * s} Q ${mx + smirkSide * w * 1.6} ${my + 14 * s} ${mx + smirkSide * w * 0.6} ${my + 8 * s}`, 4 * s));
}
function extras(f, X, s, E, P) {
  const o = [];
  if (E.sweat) { const [sx, sy] = X([P.sweat])[0], k = 1.3 * s; o.push(`<path d="M ${sx} ${sy - 22 * k} Q ${sx + 13 * k} ${sy} ${sx + 9 * k} ${sy + 8 * k} Q ${sx} ${sy + 16 * k} ${sx - 9 * k} ${sy + 8 * k} Q ${sx - 13 * k} ${sy} ${sx} ${sy - 22 * k} Z" fill="#a9d6f0" stroke="${INK}" stroke-width="${3 * s}"/>`); }
  if (E.sparkle) { const [sx, sy] = X([P.sparkle])[0], r = 20 * s * (E.sparkle === true ? 1 : E.sparkle); o.push(`<path d="M ${sx} ${sy - r} Q ${sx + r * 0.18} ${sy - r * 0.18} ${sx + r} ${sy} Q ${sx + r * 0.18} ${sy + r * 0.18} ${sx} ${sy + r} Q ${sx - r * 0.18} ${sy + r * 0.18} ${sx - r} ${sy} Q ${sx - r * 0.18} ${sy - r * 0.18} ${sx} ${sy - r} Z" fill="#ffe08a" stroke="${INK}" stroke-width="${2.6 * s}"/>`); }
  if (E.vein) { const [vx, vy] = X([P.vein])[0], r = 13 * s; o.push(ink(`M ${vx - r} ${vy - r * 0.3} q ${r * 0.6} ${-r * 0.2} ${r * 0.5} ${-r} M ${vx + r * 0.3} ${vy - r} q ${r * 0.2} ${r * 0.6} ${r} ${r * 0.5} M ${vx + r} ${vy + r * 0.3} q ${-r * 0.6} ${r * 0.2} ${-r * 0.5} ${r} M ${vx - r * 0.3} ${vy + r} q ${-r * 0.2} ${-r * 0.6} ${-r} ${-r * 0.5}`, 4 * s, "#c9362e")); }
  if (E.fx === "shock") for (const [a, b] of [[[-40, -175], [-56, -205]], [[10, -182], [12, -216]], [[60, -172], [78, -200]]]) o.push(ink(line(X([a, b])), 5 * s));
  if (E.fx === "shout") for (const [a, b] of [[[175, 60], [210, 48]], [[178, 92], [218, 94]], [[172, 124], [206, 140]]]) o.push(ink(line(X([a, b])), 5 * s));
  if (E.fx === "wobble") o.push(ink(line(X([[150, -40], [160, -50], [170, -40], [180, -50]])), 3.4 * s), ink(line(X([[150, -16], [160, -26], [170, -16], [180, -26]])), 3.4 * s));
  f.raw(o.join(""));
}
const stacheXf = (pts, E, flipX = 1) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return tr(rot(pts, E.st[0] * flipX, cx, cy), 0, E.st[1]); };
const stubble = (f, X, s, pts) => f.raw(pts.map((p) => { const q = X([p])[0]; return dot(q[0], q[1], 2.2 * s, mix(SKIN, INK, 0.4)); }).join(""));

// ---------------------------------------------------------------- caps per view (local head units)
export function capQ3(f, X, s, W = 122, B = -94) {
  f.part(smooth(X([[-W * 0.98, B - 34], [-W * 1.12, B - 58], [-W * 0.85, B - 84], [-W * 0.1, B - 98], [W * 0.72, B - 92], [W * 1.12, B - 66], [W * 1.06, B - 36], [W * 0.4, B - 28], [-W * 0.5, B - 28]])), COL.capCrown,
    { hi: smooth(X([[-W * 0.7, B - 70], [-W * 0.1, B - 88], [W * 0.6, B - 84], [W * 0.1, B - 74], [-W * 0.6, B - 62]])), hiCol: light(COL.capCrown, 0.22), details: [ink(line(X([[-W * 1.08, B - 58], [-W * 0.4, B - 72], [W * 0.5, B - 74], [W * 1.1, B - 64]])), 4 * s, COL.red)] });
  f.part(smooth(X([[-W * 0.96, B - 36, true], [W * 1.02, B - 40, true], [W * 1.0, B + 2, true], [W * 0.45, B + 8], [-W * 0.3, B + 8], [-W * 0.92, B, true]])), COL.capBand, { shade: smooth(X([[-W * 0.96, B - 36], [-W * 0.3, B - 36], [-W * 0.5, B + 8], [-W * 0.92, B]])) });
  cockades(f, X, s, [W * 0.45, B - 16], [W * 0.42, B - 62]);
  f.part(smooth(X([[W * 0.22, B + 2], [W * 0.75, B + 4], [W * 1.32, B + 16], [W * 1.28, B + 30], [W * 0.82, B + 24], [W * 0.2, B + 16]])), COL.visor, { hi: smooth(X([[W * 0.5, B + 8], [W * 1.1, B + 16], [W * 0.9, B + 20], [W * 0.45, B + 13]])), hiCol: "#5a5060" });
}
export function capFront(f, X, s, W = 132, B = -100) {
  f.part(smooth(X([[-W * 1.12, B - 52], [-W * 0.9, B - 86], [0, B - 100], [W * 0.9, B - 86], [W * 1.12, B - 52], [W * 0.98, B - 30], [-W * 0.98, B - 30]])), COL.capCrown,
    { hi: smooth(X([[-W * 0.7, B - 78], [0, B - 92], [W * 0.5, B - 84], [0, B - 76]])), hiCol: light(COL.capCrown, 0.22), details: [ink(line(X([[-W * 1.1, B - 52], [0, B - 62], [W * 1.1, B - 52]])), 4 * s, COL.red)] });
  f.part(smooth(X([[-W, B - 36, true], [W, B - 36, true], [W * 0.98, B + 4, true], [-W * 0.98, B + 4, true]])), COL.capBand, { shade: smooth(X([[-W, B - 36], [-W * 0.6, B - 36], [-W * 0.6, B + 4], [-W * 0.98, B + 4]])) });
  cockades(f, X, s, [0, B - 16], [0, B - 62]);
  f.part(smooth(X([[-W * 0.82, B + 2], [W * 0.82, B + 2], [W * 0.7, B + 22], [0, B + 28], [-W * 0.7, B + 22]])), COL.visor, { hi: smooth(X([[-W * 0.5, B + 8], [W * 0.4, B + 8], [0, B + 16]])), hiCol: "#5a5060" });
}
export function capProfile(f, X, s, B = -94) {
  f.part(smooth(X([[-118, B - 40], [-120, B - 66], [-60, B - 92], [40, B - 98], [108, B - 84], [128, B - 58], [116, B - 34], [0, B - 30]])), COL.capCrown,
    { hi: smooth(X([[-80, B - 70], [20, B - 88], [90, B - 78], [10, B - 74]])), hiCol: light(COL.capCrown, 0.22), details: [ink(line(X([[-120, B - 62], [0, B - 74], [126, B - 60]])), 4 * s, COL.red)] });
  f.part(smooth(X([[-112, B - 38, true], [118, B - 38, true], [116, B + 4, true], [-108, B + 2, true]])), COL.capBand, { shade: smooth(X([[-112, B - 38], [-60, B - 38], [-60, B + 2], [-108, B + 2]])) });
  cockades(f, X, s, [92, B - 16], [96, B - 62], 0.7);
  f.part(smooth(X([[70, B + 2], [118, B + 2], [170, B + 16], [164, B + 28], [110, B + 22], [68, B + 14]])), COL.visor, { hi: smooth(X([[96, B + 8], [150, B + 16], [120, B + 14]])), hiCol: "#5a5060" });
}
export function capBack(f, X, s, W = 132, B = -100) {
  f.part(smooth(X([[-W * 1.12, B - 52], [-W * 0.9, B - 86], [0, B - 98], [W * 0.9, B - 86], [W * 1.12, B - 52], [W * 0.98, B - 30], [-W * 0.98, B - 30]])), COL.capCrown,
    { shade: smooth(X([[-W * 1.12, B - 52], [-W * 0.9, B - 86], [-W * 0.4, B - 96], [-W * 0.5, B - 40], [-W * 0.98, B - 30]])), details: [ink(line(X([[-W * 1.1, B - 52], [0, B - 62], [W * 1.1, B - 52]])), 4 * s, COL.red)] });
  f.part(smooth(X([[-W, B - 36, true], [W, B - 36, true], [W * 0.98, B + 4, true], [-W * 0.98, B + 4, true]])), COL.capBand, { shade: smooth(X([[-W, B - 36], [-W * 0.4, B - 36], [-W * 0.4, B + 4], [-W * 0.98, B + 4]])) });
  f.raw(ink(line(X([[-W * 0.9, B + 4], [-W * 1.1, B + 12]])), 6 * s, COL.visor) + ink(line(X([[W * 0.9, B + 4], [W * 1.1, B + 12]])), 6 * s, COL.visor));
}
function cockades(f, X, s, band, crown, k = 1) {
  const [cx, cy] = X([band])[0], [rx, ry] = X([crown])[0];
  f.raw(`<circle cx="${cx}" cy="${cy}" r="${11 * s * k}" fill="#f2f2ee" stroke="${INK}" stroke-width="${3 * s}"/><circle cx="${cx}" cy="${cy}" r="${5 * s * k}" fill="#222"/>` +
    `<circle cx="${rx}" cy="${ry}" r="${8 * s * k}" fill="${COL.red}" stroke="${INK}" stroke-width="${2.6 * s}"/><circle cx="${rx}" cy="${ry}" r="${4.2 * s * k}" fill="#f2f2ee"/><circle cx="${rx}" cy="${ry}" r="${2 * s * k}" fill="#222"/>`);
}

// ---------------------------------------------------------------- the four views
const MP = { q3: { mouth: [78, 120], w: 16, sweat: [-60, -60], sparkle: [146, -96], vein: [-40, -96] },
  front: { mouth: [0, 118], w: 16, sweat: [-96, -70], sparkle: [128, -100], vein: [-70, -100] },
  profile: { mouth: [112, 118], w: 13, sweat: [-60, -70], sparkle: [150, -100], vein: [-40, -100] } };

export function drawHead(f, view, X, s, E, wearCap) {
  if (view === "q3") return headQ3(f, X, s, E, wearCap);
  if (view === "front") return headFront(f, X, s, E, wearCap);
  if (view === "profile") return headProfile(f, X, s, E, wearCap);
  return headBack(f, X, s, wearCap);
}

function headQ3(f, X, s, E, cap) {
  f.part(smooth(X([[-76, -14], [-100, -30], [-124, -10], [-122, 26], [-104, 54], [-80, 54], [-66, 34]])), SKIN,
    { shade: smooth(X([[-100, -30], [-124, -10], [-122, 26], [-104, 54], [-96, 40], [-108, 10], [-100, -12]])), details: [ink(line(X([[-92, -8], [-108, 6], [-104, 30], [-90, 38]])), 3 * s, mix(SKIN, INK, 0.5))] });
  const skull = [[0, -142], [62, -134], [106, -100], [124, -40], [128, 20], [118, 72], [96, 112], [56, 138], [8, 143], [-46, 134], [-90, 108], [-114, 62], [-120, 0], [-110, -64], [-80, -112], [-40, -137]];
  f.part(smooth(X(skull)), SKIN, {
    shade: smooth(X([[-40, -137], [-80, -112], [-110, -64], [-120, 0], [-114, 62], [-90, 108], [-46, 134], [8, 143], [-14, 124], [-52, 96], [-74, 50], [-80, -10], [-66, -76]])),
    hi: smooth(X([[18, -124], [64, -112], [92, -80], [60, -96], [24, -108]])), hiCol: light(SKIN, 0.45),
    rim: smooth(X([[62, -134], [106, -100], [124, -40], [128, 20], [120, 20], [116, -40], [98, -94]])),
    details: [`<ellipse cx="${X([[100, 46]])[0][0]}" cy="${X([[100, 46]])[0][1]}" rx="${24 * s}" ry="${14 * s}" fill="#e38c78" opacity="0.45"/>`,
      ink(line(X([[8, -96], [40, -104], [76, -98]])), 2.6 * s, WR), ink(line(X([[16, -78], [46, -84], [72, -78]])), 2.4 * s, WR), ink(line(X([[66, 38], [56, 70], [58, 98]])), 2.8 * s, mix(SKIN, INK, 0.5))],
  });
  stubble(f, X, s, [[20, 128], [36, 132], [-6, 126], [50, 128], [-24, 118]]);
  if (cap) f.part(smooth(X([[-108, -60], [-124, -30], [-124, 6], [-112, 12], [-104, -14], [-98, -44]])), COL.hair, { inner: 3 * s });
  if (!cap) {
    f.part(smooth(X([[-26, -132], [-70, -122], [-104, -88], [-124, -38], [-124, 6], [-112, 12], [-104, -14], [-96, -46], [-82, -80], [-56, -104], [-22, -120]])), COL.hair, { shade: smooth(X([[-104, -88], [-124, -38], [-124, 6], [-112, 12], [-110, -40]])), inner: 3 * s });
    f.part(smooth(X([[-112, 30], [-122, 62], [-108, 98], [-92, 88], [-100, 52]])), COL.hair, { inner: 3 * s });
    f.raw(ink(line(X([[-6, -140], [4, -156], [20, -152]])), 3 * s) + ink(line(X([[14, -141], [30, -158], [46, -150]])), 3 * s));
  }
  const o = [];
  eye(o, X, s, E, [20, -16], [21, 26], 1); eye(o, X, s, E, [87, -13], [16, 22], 0.9);
  brow(o, X, s, [16, -62], 58, E.bN, true); brow(o, X, s, [92, -58], 46, E.bF, false, 13);
  crowsFeet(o, X, s, [[[-8, -24], [-22, -30]], [[-8, -12], [-24, -12]], [[-6, 0], [-20, 6]], [[2, 22], [20, 30], [40, 24]]]);
  f.raw(o.join(""));
  f.part(smooth(X([[62, -22], [76, 0], [96, 18], [120, 26], [140, 34], [152, 54], [146, 72], [128, 82], [108, 80], [98, 72], [84, 76], [70, 70], [66, 56], [78, 40], [72, 18]])), COL.nose,
    { shade: smooth(X([[66, 56], [70, 70], [84, 76], [98, 72], [108, 80], [128, 82], [146, 72], [134, 70], [110, 68], [90, 62]])), hi: smooth(X([[120, 36], [138, 42], [140, 54], [126, 48]])), hiCol: "#f7c9b6", details: [ink(line(X([[96, 64], [104, 70], [112, 66]])), 3 * s)] });
  mouthUnder(f, X, s, E, MP.q3.mouth, MP.q3.w);
  f.part(smooth(X(stacheXf([[26, 72], [50, 58], [78, 62], [98, 74], [120, 64], [144, 70], [156, 86], [154, 108], [142, 126], [130, 108], [114, 98], [98, 94], [80, 102], [56, 106], [34, 112], [14, 114], [6, 100], [14, 84]], E))), COL.stache,
    { shade: smooth(X(stacheXf([[14, 114], [6, 100], [30, 98], [60, 94], [98, 94], [80, 102], [56, 106], [34, 112]], E))), details: [ink(line(X(stacheXf([[60, 70], [66, 96]], E))), 2.4 * s, COL.hairDk), ink(line(X(stacheXf([[120, 74], [132, 104]], E))), 2.4 * s, COL.hairDk), ink(line(X(stacheXf([[40, 76], [42, 100]], E))), 2.4 * s, COL.hairDk)] });
  mouthOver(f, X, s, E, MP.q3.mouth, MP.q3.w);
  if (cap) capQ3(f, X, s);
  extras(f, X, s, E, MP.q3);
}

function headFront(f, X, s, E, cap) {
  for (const sd of [-1, 1]) f.part(smooth(X([[118 * sd, -16], [148 * sd, -28], [164 * sd, -2], [160 * sd, 34], [140 * sd, 56], [116 * sd, 46]])), SKIN,
    { shade: smooth(X([[148 * sd, -28], [164 * sd, -2], [160 * sd, 34], [150 * sd, 30], [152 * sd, 0], [140 * sd, -16]])), details: [ink(line(X([[134 * sd, -10], [148 * sd, 4], [144 * sd, 28], [132 * sd, 36]])), 3 * s, mix(SKIN, INK, 0.5))] });
  const skull = [[0, -144], [62, -136], [104, -102], [122, -42], [124, 18], [114, 72], [90, 112], [48, 138], [0, 144], [-50, 138], [-92, 112], [-116, 70], [-126, 16], [-122, -44], [-102, -104], [-60, -138]];
  f.part(smooth(X(skull)), SKIN, {
    shade: smooth(X([[-60, -138], [-102, -104], [-122, -44], [-126, 16], [-116, 70], [-92, 112], [-50, 138], [0, 144], [-30, 126], [-72, 96], [-92, 40], [-96, -30], [-84, -96]])),
    hi: smooth(X([[10, -128], [60, -118], [86, -88], [50, -102], [14, -114]])), hiCol: light(SKIN, 0.45),
    rim: smooth(X([[62, -136], [104, -102], [122, -42], [124, 18], [116, 18], [114, -42], [96, -96]])),
    details: [...[-1, 1].map((sd) => `<ellipse cx="${X([[72 * sd, 46]])[0][0]}" cy="${X([[72 * sd, 46]])[0][1]}" rx="${22 * s}" ry="${13 * s}" fill="#e38c78" opacity="0.42"/>`),
      ink(line(X([[-44, -98], [0, -106], [44, -98]])), 2.6 * s, WR), ink(line(X([[-34, -80], [0, -86], [34, -80]])), 2.4 * s, WR),
      ink(line(X([[-50, 40], [-58, 70], [-54, 98]])), 2.6 * s, mix(SKIN, INK, 0.5)), ink(line(X([[50, 40], [58, 70], [54, 98]])), 2.6 * s, mix(SKIN, INK, 0.5))],
  });
  stubble(f, X, s, [[-40, 128], [-20, 134], [0, 136], [20, 134], [40, 128], [-60, 118], [60, 118]]);
  if (cap) for (const sd of [-1, 1]) f.part(smooth(X([[110 * sd, -70], [124 * sd, -40], [128 * sd, -6], [116 * sd, 0], [110 * sd, -30], [104 * sd, -56]])), COL.hair, { inner: 3 * s });
  if (!cap) for (const sd of [-1, 1]) {
    f.part(smooth(X([[70 * sd, -122], [104 * sd, -96], [124 * sd, -50], [128 * sd, -6], [116 * sd, 0], [108 * sd, -30], [96 * sd, -68], [70 * sd, -104]])), COL.hair, { shade: smooth(X([[104 * sd, -96], [124 * sd, -50], [128 * sd, -6], [118 * sd, -40]])), inner: 3 * s });
  }
  if (!cap) f.raw(ink(line(X([[-12, -142], [-4, -158], [10, -154]])), 3 * s) + ink(line(X([[6, -143], [20, -160], [34, -152]])), 3 * s));
  const o = [];
  eye(o, X, s, E, [-44, -14], [20, 25], 1); eye(o, X, s, E, [44, -14], [20, 25], 1);
  brow(o, X, s, [-46, -62], 54, E.bN, true); brow(o, X, s, [46, -62], 54, E.bF, false);
  crowsFeet(o, X, s, [[[-72, -24], [-86, -30]], [[-72, -12], [-88, -12]], [[72, -24], [86, -30]], [[72, -12], [88, -12]], [[-60, 22], [-44, 30], [-26, 24]], [[60, 22], [44, 30], [26, 24]]]);
  f.raw(o.join(""));
  f.part(smooth(X([[-12, -26], [12, -26], [18, 8], [36, 30], [42, 56], [28, 74], [0, 78], [-28, 74], [-42, 56], [-36, 30], [-18, 8]])), COL.nose,
    { shade: smooth(X([[-42, 56], [-28, 74], [0, 78], [28, 74], [42, 56], [20, 64], [-20, 64]])), hi: smooth(X([[8, 26], [26, 36], [24, 50], [10, 40]])), hiCol: "#f7c9b6", details: [dot(X([[-12, 66]])[0][0], X([[-12, 66]])[0][1], 4.5 * s, "#7a3a40"), dot(X([[12, 66]])[0][0], X([[12, 66]])[0][1], 4.5 * s, "#7a3a40")] });
  mouthUnder(f, X, s, E, MP.front.mouth, MP.front.w);
  const st = [[0, 76], [24, 72], [56, 76], [86, 92], [102, 118], [94, 138], [72, 122], [44, 112], [20, 114], [0, 110], [-20, 114], [-44, 112], [-72, 122], [-94, 138], [-102, 118], [-86, 92], [-56, 76], [-24, 72]];
  f.part(smooth(X(stacheXf(st, E))), COL.stache, { shade: smooth(X(stacheXf([[-94, 138], [-102, 118], [-60, 108], [0, 110], [60, 108], [102, 118], [94, 138], [44, 112], [0, 116], [-44, 112]], E))),
    details: [-60, -30, 30, 60].map((x) => ink(line(X(stacheXf([[x, 80], [x * 1.1, 104]], E))), 2.4 * s, COL.hairDk)) });
  mouthOver(f, X, s, E, MP.front.mouth, MP.front.w, 1);
  if (cap) capFront(f, X, s);
  extras(f, X, s, E, MP.front);
}

function headProfile(f, X, s, E, cap) {
  const skull = [[-6, -144], [50, -136], [92, -100], [110, -52], [116, -16], [112, 12], [110, 50], [106, 84], [102, 116], [76, 138], [30, 144], [-20, 136], [-62, 112], [-100, 68], [-120, 6], [-114, -62], [-76, -120]];
  f.part(smooth(X(skull)), SKIN, {
    shade: smooth(X([[-76, -120], [-114, -62], [-120, 6], [-100, 68], [-62, 112], [-20, 136], [30, 144], [10, 120], [-30, 100], [-70, 50], [-84, -10], [-70, -80]])),
    hi: smooth(X([[20, -128], [70, -112], [94, -78], [60, -98], [26, -112]])), hiCol: light(SKIN, 0.45),
    rim: smooth(X([[50, -136], [92, -100], [110, -52], [116, -16], [108, -16], [102, -52], [84, -94]])),
    details: [`<ellipse cx="${X([[70, 50]])[0][0]}" cy="${X([[70, 50]])[0][1]}" rx="${22 * s}" ry="${13 * s}" fill="#e38c78" opacity="0.42"/>`,
      ink(line(X([[40, -100], [70, -104], [96, -96]])), 2.6 * s, WR), ink(line(X([[46, -82], [72, -86], [94, -80]])), 2.4 * s, WR), ink(line(X([[86, 38], [74, 70], [78, 100]])), 2.6 * s, mix(SKIN, INK, 0.5))],
  });
  stubble(f, X, s, [[60, 132], [40, 136], [80, 126], [20, 132]]);
  f.part(smooth(X([[-6, -22], [-34, -34], [-54, -8], [-50, 30], [-30, 50], [-8, 38]])), SKIN, { shade: smooth(X([[-34, -34], [-54, -8], [-50, 30], [-30, 50], [-36, 26], [-40, -4]])), details: [ink(line(X([[-22, -14], [-38, 0], [-34, 24], [-22, 30]])), 3 * s, mix(SKIN, INK, 0.5))] });
  if (!cap) {
    f.part(smooth(X([[-40, -130], [-86, -112], [-116, -62], [-124, 0], [-110, 44], [-94, 48], [-98, 6], [-92, -48], [-64, -98], [-34, -118]])), COL.hair, { shade: smooth(X([[-86, -112], [-116, -62], [-124, 0], [-110, 44], [-104, 0], [-100, -60]])), inner: 3 * s });
    f.raw(ink(line(X([[0, -142], [10, -158], [26, -152]])), 3 * s));
  } else f.part(smooth(X([[-104, -40], [-124, 0], [-110, 44], [-94, 48], [-98, 6], [-92, -36]])), COL.hair, { inner: 3 * s });
  const o = [];
  eye(o, X, s, E, [86, -14], [14, 24], 1, true);
  brow(o, X, s, [82, -60], 44, E.bN, true);
  crowsFeet(o, X, s, [[[60, -24], [46, -30]], [[60, -12], [44, -12]], [[62, 0], [48, 6]]]);
  f.raw(o.join(""));
  f.part(smooth(X([[108, -26], [122, -2], [146, 20], [168, 38], [176, 60], [164, 78], [140, 82], [124, 76], [112, 62], [114, 30]])), COL.nose,
    { shade: smooth(X([[112, 62], [124, 76], [140, 82], [164, 78], [176, 60], [160, 66], [130, 66]])), hi: smooth(X([[150, 34], [166, 46], [164, 58], [150, 48]])), hiCol: "#f7c9b6", details: [ink(line(X([[132, 70], [140, 76], [148, 72]])), 3 * s)] });
  mouthUnder(f, X, s, E, MP.profile.mouth, MP.profile.w);
  f.part(smooth(X(stacheXf([[96, 72], [124, 74], [152, 80], [166, 100], [162, 128], [148, 140], [138, 118], [122, 106], [100, 104], [84, 96], [86, 80]], E))), COL.stache,
    { shade: smooth(X(stacheXf([[84, 96], [100, 104], [122, 106], [138, 118], [148, 140], [126, 112], [96, 100]], E))), details: [ink(line(X(stacheXf([[120, 82], [130, 104]], E))), 2.4 * s, COL.hairDk), ink(line(X(stacheXf([[146, 86], [156, 112]], E))), 2.4 * s, COL.hairDk)] });
  mouthOver(f, X, s, E, MP.profile.mouth, MP.profile.w, -0.5);
  if (cap) capProfile(f, X, s);
  extras(f, X, s, E, MP.profile);
}

function headBack(f, X, s, cap) {
  for (const sd of [-1, 1]) f.part(smooth(X([[114 * sd, -10], [142 * sd, -22], [158 * sd, 4], [154 * sd, 38], [134 * sd, 58], [112 * sd, 48]])), SKIN,
    { shade: smooth(X([[114 * sd, -10], [142 * sd, -22], [146 * sd, 10], [130 * sd, 40], [112 * sd, 48]])) });
  const skull = [[0, -144], [60, -138], [102, -104], [122, -44], [126, 16], [116, 70], [92, 112], [50, 136], [0, 142], [-50, 136], [-92, 112], [-116, 70], [-126, 16], [-122, -44], [-102, -104], [-60, -138]];
  f.part(smooth(X(skull)), SKIN, { shade: smooth(X([[60, -138], [102, -104], [122, -44], [126, 16], [116, 70], [92, 112], [50, 136], [60, 90], [90, 20], [86, -60], [60, -112]])), hi: smooth(X([[-30, -126], [10, -134], [30, -120], [-10, -116]])), hiCol: light(SKIN, 0.4) });
  // grey horseshoe fringe: from ear to ear around the back, scruffy upper edge, bald crown above
  f.part(smooth(X([[-124, -40], [-108, -36], [-96, -10], [-70, -6], [-50, 4], [-24, -2], [0, 6], [24, -2], [50, 4], [70, -6], [96, -10], [108, -36], [124, -40], [128, 10], [116, 62], [84, 94], [40, 104], [0, 106], [-40, 104], [-84, 94], [-116, 62], [-128, 10]])), COL.hair,
    { shade: smooth(X([[70, -6], [96, -10], [108, -36], [124, -40], [128, 10], [116, 62], [84, 94], [70, 60], [80, 20]])), inner: 3 * s,
      details: [-70, -36, 0, 36, 70].map((x) => ink(line(X([[x, 14], [x * 1.04, 70]])), 2.2 * s, COL.hairDk)) });
  f.raw(ink(line(X([[-40, 126], [0, 132], [40, 126]])), 2.6 * s, WR));
  if (cap) capBack(f, X, s);
}
