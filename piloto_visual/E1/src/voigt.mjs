// E1 — Voigt D, skeleton-driven, four views, two outfits, continuous posture.
// pose = {
//   view: "q3"|"front"|"profile"|"back", outfit: "civil"|"uniform", p: posture -1 (hunched civilian) .. +1 (proud captain),
//   expr: expression object, look: optional [dx,dy] override of the pupils, tilt: extra head tilt (deg),
//   armN / armF: { w: [x,y] wrist target (figure coords) | null, hand: shape, rot: extra hand rotation, bend: elbow side hint },
//   cap: "head" | "none" | { at: [x,y], rot: deg, k: scale }, bob: body dy, lean: extra deg (whole body), sq: [sx,sy] body squash,
//   shoe: bool (civilian holds a shoe in the near hand), sword: bool
// }
// Box: 600 x 1000, ground y = 960. Pieces are listed in RIG (rig.json) with their pivots.
import { Figure, smooth, line, tr, rot, sc, ink, dot, INK, shade, light, mix, tube, lerp, ik, add, sub, lerpN, clamp } from "./kit.mjs";
import { drawHead, COL } from "./head.mjs";
import { drawHand } from "./hands.mjs";
import { EXPR } from "./expr.mjs";

export const SPEC = { hh: 322, neck: 12, torso: 232, legs: 250, sw: 158, hw: 134, arm: 24, leg: 32, handK: 1.1, L1: 116, L2: 108, depth: 124 };
export const STYLE = { outer: 13, inner: 4.5, rim: "#fff0c8", rimOpacity: 0.6 };
export const PAL = {
  jacket: "#4d5668", shirt: "#e6dfcc", apron: "#8e5c37", trousers: "#544c47", shoe: "#5a3a2a", boot: "#2b2329", uniTrousers: "#2e2a33",
  coat: "#7f9186", collar: "#24396b", red: "#c4342f", gold: "#d6a93c", silver: "#c9ced2", glove: "#f3efe4", scabbard: "#2f2b33",
};
const G = 960, CX = 300;

/** skeleton for a pose: every joint in figure coordinates */
export function skeleton(P) {
  const S = SPEC, t = clamp((P.p + 1) / 2), side = P.view === "q3" || P.view === "profile";
  const hipY = G - S.legs, shY = hipY - S.torso;
  const hip = [CX - (1 - t) * 6, hipY];
  let shC, head, tilt, knee;
  if (side) {
    const prof = P.view === "profile" ? 1 : 0;
    shC = [lerpN(CX + 46 + 10 * prof, CX - 18, t), lerpN(shY + 46, shY - 26, t)];
    head = add(shC, [lerpN(64 + 16 * prof, 2 + 6 * prof, t), lerpN(-S.neck - S.hh * 0.3 + 24, -S.neck - S.hh * 0.52, t)]);
    tilt = lerpN(17, -16, t); knee = lerpN(30, -4, t);
  } else {
    shC = [CX, lerpN(shY + 40, shY - 24, t)];
    head = add(shC, [0, -S.neck - S.hh * lerpN(0.34, 0.52, t)]);
    tilt = 0; knee = 0;
  }
  tilt += P.tilt ?? 0;
  const beltY = hipY - S.torso * 0.1;
  const sh = {};
  if (P.view === "q3") { sh.b = [shC[0] - S.sw * lerpN(0.5, 0.6, t), shC[1] + lerpN(18, 4, t)]; sh.f = [shC[0] + S.sw * lerpN(0.34, 0.42, t), shC[1] + lerpN(14, 0, t)]; sh.N = [sh.f[0] - 16, sh.f[1] + 20]; sh.F = [sh.b[0] + 24, sh.b[1] + 16]; }
  else if (P.view === "profile") { sh.b = [shC[0] - S.depth * 0.42, shC[1] + 6]; sh.f = [shC[0] + S.depth * 0.36, shC[1] + 4]; sh.N = [shC[0] + 2, shC[1] + 22]; sh.F = [shC[0] - 10, shC[1] + 18]; }
  else { const droop = lerpN(20, 0, t); sh.l = [shC[0] - S.sw * 0.56, shC[1] + 8 + droop]; sh.r = [shC[0] + S.sw * 0.56, shC[1] + 8 + droop]; sh.N = [sh.r[0] - 12, sh.r[1] + 14]; sh.F = [sh.l[0] + 12, sh.l[1] + 14]; if (P.view === "back") [sh.N, sh.F] = [sh.F, sh.N]; }
  return { S, t, side, hipY, shY, hip, shC, head, tilt, knee, beltY, sh, hemY: G - S.legs * 0.36 };
}

/** default (relaxed) wrist targets: hanging arms at ~94 % reach, slightly forward for the hunched civilian */
function restWrists(K, P) {
  const { sh, t } = K, R = (SPEC.L1 + SPEC.L2) * 0.94, uni = P.outfit === "uniform";
  const hang = (s0, ang) => [s0[0] + R * Math.cos(ang * Math.PI / 180), s0[1] + R * Math.sin(ang * Math.PI / 180)];
  if (P.view === "q3") return { N: hang(sh.N, lerpN(78, 88, t)), F: hang(sh.F, lerpN(86, 92, t)) };
  if (P.view === "profile") return { N: hang(sh.N, lerpN(76, 88, t)), F: hang(sh.F, lerpN(84, 92, t)) };
  const out = uni ? 3 : 1.5, sgn = (s0) => (s0[0] < K.shC[0] ? -1 : 1);
  return { N: hang(sh.N, 90 - sgn(sh.N) * out * 4), F: hang(sh.F, 90 - sgn(sh.F) * out * 4) };
}

export function voigt(P0) {
  const P = { view: "q3", outfit: "civil", p: -1, expr: EXPR.neutral, cap: undefined, sword: undefined, ...P0 };
  const uni = P.outfit === "uniform", cap = P.cap ?? (uni ? "head" : "none"), sword = P.sword ?? uni;
  const K = skeleton(P), S = SPEC, fig = new TFigure(STYLE);
  const { hip, shC, sh, hipY, beltY, hemY, t } = K;
  const E = { ...P.expr, pup: P.look ?? P.expr.pup };
  const s = S.hh / 290;
  const X = (pts) => tr(rot(sc(pts, s * E.sq[0], s * E.sq[1]), K.tilt), K.head[0], K.head[1]);
  const skin = COL.skin, jcol = uni ? PAL.coat : PAL.jacket;
  const v = P.view;

  // ---------------- legs
  let ankF, ankN, hipF, hipN;
  if (v === "q3") { ankF = [hip[0] - S.hw * 0.22, G - 26]; ankN = [hip[0] + S.hw * 0.25, G - 24]; hipF = [hip[0] - S.hw * 0.18, hipY + 10]; hipN = [hip[0] + S.hw * 0.18, hipY + 10]; }
  else if (v === "profile") { ankF = [hip[0] - 18, G - 26]; ankN = [hip[0] + 14, G - 24]; hipF = [hip[0] - 10, hipY + 10]; hipN = [hip[0] + 8, hipY + 10]; }
  else { ankF = [hip[0] - S.hw * 0.27, G - 24]; ankN = [hip[0] + S.hw * 0.27, G - 24]; hipF = [hip[0] - S.hw * 0.22, hipY + 10]; hipN = [hip[0] + S.hw * 0.22, hipY + 10]; }
  const kneeOf = (h, a, k) => [lerpN(h[0], a[0], 0.5) + k, (h[1] + a[1]) / 2];
  const legCol = uni ? PAL.uniTrousers : PAL.trousers;
  const legTube = (h, a, k, w) => tube(h, kneeOf(h, a, k), a, w * 1.28, w * 1.06, w * 0.96);
  const shoe = (a, far) => {
    const col = uni ? PAL.boot : PAL.shoe, k = S.handK * (far && v === "q3" ? 0.9 : 1);
    let pts;
    if (v === "front") pts = [[-30, -24], [30, -24], [40, 0], [34, 12, true], [-34, 12, true], [-40, 0]];
    else if (v === "back") pts = [[-28, -26], [28, -26], [32, 0], [26, 12, true], [-26, 12, true], [-32, 0]];
    else pts = [[-26, -26], [10, -30], [40, -22], [66, -12], [86, -4], [90, 8, true], [-24, 10, true]];
    const M = (q) => tr(sc(q, k), a[0], G - 6 + (far && v === "q3" ? -2 : 0));
    fig.part(smooth(M(pts)), far ? shade(col, 0.86) : col, { hi: smooth(M(v === "front" ? [[-16, -18], [16, -18], [8, -10], [-10, -10]] : v === "back" ? [[-14, -20], [14, -20], [8, -12], [-8, -12]] : [[10, -24], [44, -16], [60, -10], [30, -14]])), hiCol: light(col, 0.3), details: [ink(line(M(v === "front" || v === "back" ? [[-32, 8], [32, 8]] : [[-24, 6], [90, 4]])), 4, "#1e1418")] });
  };
  const drawLeg = (h, a, far) => {
    const tb = legTube(h, a, K.knee * (v === "front" || v === "back" ? 0 : 1) + (far && v === "q3" ? S.hw * 0.1 : 0), S.leg);
    fig.part(smooth(tb), far ? shade(legCol, 0.84) : legCol, { details: uni ? [] : [ink(line([[tb[1][0] - 8, tb[1][1] - 14], [tb[1][0] + 6, tb[1][1] + 6]]), 2.4, shade(legCol, 0.58))] });
    shoe(a, far);
  };

  // ---------------- arms (IK, elbow side chosen per view)
  const rest = restWrists(K, P);
  const arm = (which) => {
    const A = which === "N" ? P.armN : P.armF;
    const s0 = sh[which], w0 = A?.w ?? rest[which];
    // cartoon stretch: when the target is out of reach the limb lengthens (up to A.stretch), never pops
    const dist = Math.hypot(w0[0] - s0[0], w0[1] - s0[1]), reach = (S.L1 + S.L2) * 0.98, st = Math.min(A?.stretch ?? 1, Math.max(1, dist / reach));
    const L1 = S.L1 * st, L2 = S.L2 * st;
    const prefer = v === "front" || v === "back" ? (s0[0] < shC[0] ? -1 : 1) : -1; // elbows out (front/back) or back (side views)
    const [e1] = ik(s0, w0, L1, L2, 1), [e2] = ik(s0, w0, L1, L2, -1);
    let pick = A?.bend ? (A.bend > 0 ? e1 : e2) : ((e1[0] - e2[0]) * prefer >= 0 ? e1 : e2);
    if (A?.elbow === "front") pick = e1[0] > e2[0] ? e1 : e2;   // elbow out toward the facing side (fist on hip, reaching the visor)
    if (A?.elbow === "back") pick = e1[0] < e2[0] ? e1 : e2;
    if (A?.elbow === "down") pick = e1[1] > e2[1] ? e1 : e2;
    const [, w] = ik(s0, w0, L1, L2, pick === e1 ? 1 : -1);
    return { s: s0, e: pick, w, A };
  };
  const drawArm = (a, far) => {
    const col = far ? shade(jcol, 0.82) : jcol;
    const tb = tube(a.s, a.e, a.w, S.arm * 1.18, S.arm * 1.06, S.arm * 0.95);
    fig.part(smooth(tb), col, { shade: smooth([tb[0], tb[1], tb[2], lerp(tb[2], tb[3], 0.4), lerp(tb[1], tb[4], 0.4), lerp(tb[0], tb[5], 0.4)]), shadeCol: shade(col, 0.8) });
    const dir = Math.atan2(a.w[1] - a.e[1], a.w[0] - a.e[0]) * 180 / Math.PI;
    const cuffPts = tube(lerp(a.e, a.w, 0.82), lerp(a.e, a.w, 0.91), a.w, S.arm * 1.02, S.arm * 1.04, S.arm * 1.06);
    fig.part(smooth(cuffPts), uni ? col : shade(col, 0.9), { details: uni ? [ink(line([cuffPts[0], cuffPts[5]]), 3.4, PAL.red)] : [] });
    const kind = a.A?.hand ?? (uni ? "fist" : "relaxed");
    const flip = v === "front" ? a.s[0] < shC[0] : v === "back" ? a.s[0] > shC[0] : far;
    const hk = S.handK * (far && (v === "q3" || v === "profile") ? 0.94 : 1);
    const armTag = fig.tag, sideTag = armTag.endsWith("cercano") ? "cercana" : "lejana"; fig.tag = "zapato";
    if (which(a) === "N" && P.shoe && !uni) { // civilian holds a worn shoe by the heel
      const w = a.w, SH = (pts) => tr(rot(pts, dir + 14), w[0] + 4, w[1] + 4);
      fig.part(smooth(SH([[-6, -34], [24, -40], [44, -26], [76, -16], [104, -10], [112, 4, true], [-8, 6, true]])), "#7a4a30", { shade: smooth(SH([[-8, -6], [112, -6], [112, 4], [-8, 6]])), details: [ink(line(SH([[30, -36], [36, -20]])), 2.4, "#efe2c4"), ink(line(SH([[-8, 6], [112, 4]])), 5, "#2e2024")] });
    }
    fig.tag = "mano_" + sideTag;
    drawHand(fig, kind, a.w, dir + (a.A?.rot ?? 0), hk, uni ? PAL.glove : (far ? shade(skin, 0.88) : skin), uni, flip);
  };
  const which = (a) => (a === armN ? "N" : "F");
  const armN = arm("N"), armF = arm("F");

  // ---------------- sword (uniform): hilt at the left hip, scabbard hanging
  const drawSword = (behind) => {
    let hilt, tip;
    if (v === "q3") { hilt = [hip[0] - S.hw * 0.28, beltY + 26]; tip = [hilt[0] - 70, G - 56]; }
    else if (v === "profile") { hilt = [hip[0] - 18, beltY + 24]; tip = [hilt[0] - 96, G - 60]; }
    else if (v === "front") { hilt = [hip[0] + S.hw * 0.5, beltY + 26]; tip = [hilt[0] + 30, G - 50]; }
    else { hilt = [hip[0] - S.hw * 0.5, beltY + 26]; tip = [hilt[0] - 30, G - 50]; }
    const n = sub(tip, hilt), L = Math.hypot(...n), u = [n[0] / L, n[1] / L], nn = [-u[1] * 8, u[0] * 8];
    fig.part(smooth([[hilt[0] + nn[0], hilt[1] + nn[1], true], [tip[0] + nn[0], tip[1] + nn[1], true], [tip[0] + u[0] * 10, tip[1] + u[1] * 10, true], [tip[0] - nn[0], tip[1] - nn[1], true], [hilt[0] - nn[0], hilt[1] - nn[1], true]]), behind ? shade(PAL.scabbard, 0.85) : PAL.scabbard, { inner: 3, hi: smooth([lerp(hilt, tip, 0.05), lerp(hilt, tip, 0.9), add(lerp(hilt, tip, 0.9), mul2(nn, 0.5)), add(lerp(hilt, tip, 0.05), mul2(nn, 0.5))]), hiCol: "#6a6470" });
    if (!behind) {
      fig.part(smooth([add(hilt, [-16, -4]), add(hilt, [16, -8]), add(hilt, [20, 4]), add(hilt, [-18, 8])]), PAL.gold, { inner: 3 });
      fig.raw(ink(line([add(hilt, [0, -34]), add(hilt, [2, -4])]), 9, INK) + ink(line([add(hilt, [0, -34]), add(hilt, [2, -4])]), 5, "#2a2026") + ink(line([add(hilt, [-4, 0]), add(hilt, [-10, 34]), add(hilt, [-6, 58])]), 4, "#d8dbe0") +
        `<path d="${smooth([add(hilt, [-16, 56]), add(hilt, [4, 56]), add(hilt, [6, 88]), add(hilt, [-6, 96]), add(hilt, [-18, 88])])}" fill="#e4e7ea" stroke="${INK}" stroke-width="3"/>`);
    }
  };
  const mul2 = (a, k) => [a[0] * k, a[1] * k];

  // ---------------- torso garments
  const drawTorso = () => (uni ? coat() : civil());
  function civil() {
    const hem = hipY + 46, apronBot = (hipY + G) / 2 + 52, mid = (shC[1] + hipY) / 2;
    if (v === "q3") {
      const { b: Sb, f: Sf } = sh, Hb = [hip[0] - S.hw * 0.55, hipY], Hf = [hip[0] + S.hw * 0.45, hipY];
      fig.part(smooth([[shC[0] - 16, shC[1] - 14], [Sb[0] - 2, Sb[1] + 4], [Sb[0] - lerpN(26, 8, t), mid - 10], [Hb[0] - 10, hipY + 4], [Hb[0] - 4, hem, true], [Hf[0] + 12, hem + 4, true], [Hf[0] + 16, hipY - 26], [Sf[0] + 16, shC[1] + 96], [Sf[0] + 6, Sf[1] + 8], [shC[0] + 22, shC[1] - 10]]), PAL.jacket, {
        shade: smooth([[shC[0] - 16, shC[1] - 14], [Sb[0] - 2, Sb[1] + 4], [Sb[0] - lerpN(26, 8, t), mid - 10], [Hb[0] - 10, hipY + 4], [Hb[0] - 4, hem], [Hb[0] + 34, hem], [Sb[0] + 20, mid], [Sb[0] + 24, Sb[1] + 22]]),
        rim: smooth([[Sf[0] + 6, Sf[1] + 8], [Sf[0] + 16, shC[1] + 96], [Hf[0] + 16, hipY - 26], [Hf[0] + 8, hipY - 26], [Sf[0] + 8, shC[1] + 96]]),
        details: [patch([Sb[0] + 6, mid + 18]), ink(line([[Hb[0] + 8, hem - 6], [Hb[0] + 40, hem - 10]]), 2.2, shade(PAL.jacket, 0.55))] });
      fig.part(smooth([[shC[0] + 4, shC[1] - 12], [shC[0] + 40, shC[1] - 6], [shC[0] + 26, shC[1] + 64, true]]), PAL.shirt, { details: [dot(shC[0] + 22, shC[1] + 2, 4, "#b89a5a")] });
      apron([[shC[0] + 10, shC[1] + 40], [Sf[0] + 12, shC[1] + 48], [Hf[0] + 22, hipY + 10], [Hf[0] + 26, apronBot, true], [hip[0] - 4, apronBot + 6, true], [hip[0] - 10, hipY]], [shC[0] + 12, shC[1] + 42], [shC[0] + 4, shC[1] - 6]);
    } else if (v === "profile") {
      const d = S.depth, hump = lerpN(30, 4, t);
      fig.part(smooth([[shC[0] - d * 0.3, shC[1] - 14], [shC[0] - d * 0.5 - hump * 0.3, shC[1] + 10], [shC[0] - d * 0.52 - hump, mid - 20], [hip[0] - d * 0.5, hipY + 4], [hip[0] - d * 0.48, hem, true], [hip[0] + d * 0.5, hem + 4, true], [hip[0] + d * 0.5, hipY - 26], [shC[0] + d * 0.46, shC[1] + 90], [shC[0] + d * 0.36, shC[1] + 6], [shC[0] + d * 0.1, shC[1] - 12]]), PAL.jacket, {
        shade: smooth([[shC[0] - d * 0.3, shC[1] - 14], [shC[0] - d * 0.5 - hump * 0.3, shC[1] + 10], [shC[0] - d * 0.52 - hump, mid - 20], [hip[0] - d * 0.5, hipY + 4], [hip[0] - d * 0.48, hem], [hip[0] - d * 0.2, hem], [shC[0] - d * 0.25, mid], [shC[0] - d * 0.2, shC[1] + 10]]),
        details: [ink(line([[shC[0] - d * 0.05, shC[1] + 10], [hip[0] - d * 0.08, hem - 4]]), 2.4, shade(PAL.jacket, 0.6))] });
      fig.part(smooth([[shC[0] + d * 0.1, shC[1] - 12], [shC[0] + d * 0.36, shC[1] - 4], [shC[0] + d * 0.3, shC[1] + 50, true]]), PAL.shirt);
      apron([[shC[0] + d * 0.38, shC[1] + 44], [shC[0] + d * 0.5, shC[1] + 60], [hip[0] + d * 0.56, hipY + 10], [hip[0] + d * 0.6, apronBot, true], [hip[0] + d * 0.36, apronBot + 6, true], [hip[0] + d * 0.36, hipY]], [shC[0] + d * 0.4, shC[1] + 46], [shC[0] + d * 0.2, shC[1] - 6]);
    } else {
      const fr = v === "front", L = sh.l, R = sh.r;
      fig.part(smooth([[shC[0] - 34, shC[1] - 12], [L[0] - 4, L[1] - 2], [L[0] - 10, mid], [hip[0] - S.hw * 0.56, hipY + 4], [hip[0] - S.hw * 0.56, hem, true], [hip[0] + S.hw * 0.56, hem, true], [hip[0] + S.hw * 0.56, hipY + 4], [R[0] + 10, mid], [R[0] + 4, R[1] - 2], [shC[0] + 34, shC[1] - 12]]), PAL.jacket, {
        shade: smooth([[L[0] - 4, L[1] - 2], [L[0] - 10, mid], [hip[0] - S.hw * 0.56, hipY + 4], [hip[0] - S.hw * 0.56, hem], [hip[0] - S.hw * 0.3, hem], [L[0] + 16, mid], [L[0] + 10, L[1] + 6]]),
        details: fr ? [] : [ink(line([[shC[0], shC[1]], [hip[0], hem - 4]]), 2.4, shade(PAL.jacket, 0.6)), patch([L[0] + 14, mid + 10])] });
      if (fr) {
        fig.part(smooth([[shC[0] - 30, shC[1] - 12], [shC[0] + 30, shC[1] - 12], [shC[0] + 12, shC[1] + 96, true], [shC[0] - 12, shC[1] + 96, true]]), PAL.shirt, { details: [dot(shC[0], shC[1] + 4, 4, "#b89a5a")] });
        for (const sd of [-1, 1]) fig.raw(ink(line([[shC[0] + sd * 32, shC[1] - 10], [shC[0] + sd * 30, shC[1] + 100], [hip[0] + sd * 40, hem - 2]]), 3, shade(PAL.jacket, 0.5)));
        apron([[shC[0] - 46, shC[1] + 60], [shC[0] + 46, shC[1] + 60], [hip[0] + 60, hipY + 10], [hip[0] + 62, apronBot, true], [hip[0] - 62, apronBot, true], [hip[0] - 60, hipY + 10]], null, null);
        fig.raw(ink(line([[shC[0] - 40, shC[1] + 62], [shC[0] - 20, shC[1] - 8]]), 5, "#5a3a24") + ink(line([[shC[0] + 40, shC[1] + 62], [shC[0] + 20, shC[1] - 8]]), 5, "#5a3a24"));
      } else { // apron strings tied in a bow at the back
        const by = hipY - 18;
        fig.raw(ink(line([[hip[0] - S.hw * 0.56, by], [hip[0] + S.hw * 0.56, by]]), 6, "#5a3a24") + `<path d="M ${hip[0]} ${by} q -26 -18 -30 2 q 4 18 30 -2 q 26 -18 30 2 q -4 18 -30 -2 Z" fill="#7a4e2e" stroke="${INK}" stroke-width="3"/>` + ink(line([[hip[0] - 4, by + 2], [hip[0] - 14, by + 40]]), 5, "#5a3a24") + ink(line([[hip[0] + 4, by + 2], [hip[0] + 14, by + 40]]), 5, "#5a3a24"));
        fig.raw(ink(line([[shC[0] - 20, shC[1] - 8], [shC[0] + 20, shC[1] - 8]]), 5, "#5a3a24"));
      }
    }
  }
  function patch(c) { return `<path d="${smooth([[c[0], c[1]], [c[0] + 36, c[1] - 6], [c[0] + 40, c[1] + 32], [c[0] + 4, c[1] + 38]])}" fill="${mix(PAL.jacket, "#8a7a5a", 0.45)}" stroke="${INK}" stroke-width="2.4" stroke-dasharray="6 5"/>`; }
  function apron(pts, s1, s2) {
    const xs = pts.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    fig.part(smooth(pts), PAL.apron, { shade: smooth([pts[pts.length - 1], [x0 + (x1 - x0) * 0.25, pts[3][1]], [x0, pts[4][1]], pts[pts.length - 1]]), hi: smooth([[x1 - 22, hipY - 20], [x1 - 10, hipY + 20], [x1 - 16, hipY + 90], [x1 - 28, hipY + 20]]), hiCol: light(PAL.apron, 0.3),
      details: [ink(line([[x0 + 16, hipY + 40], [x1 - 16, hipY + 44]]), 2.4, shade(PAL.apron, 0.55), 'stroke-dasharray="5 5"')] });
    if (s1) fig.raw(ink(line([s1, s2]), 5, "#5a3a24"));
  }
  function coat() {
    const chest = lerpN(4, 26, t);
    let outline, shadePts, rimPts, details = [], frontLine;
    const btn = (x, y, r = 7.5, c = PAL.gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2.8"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.3}" fill="${light(c, 0.5)}"/>`;
    if (v === "q3") {
      const { b: Sb, f: Sf } = sh, Hb = [hip[0] - S.hw * 0.55, hipY], Hf = [hip[0] + S.hw * 0.45, hipY];
      outline = [[shC[0] - 20, shC[1] - 12], [Sb[0] - 2, Sb[1] + 2], [Sb[0] + 4, K.shY + S.torso * 0.45], [hip[0] - S.hw * 0.46, beltY], [Hb[0] - 26, hemY - 90], [Hb[0] - 40, hemY, true], [Hf[0] + 44, hemY + 4, true], [Hf[0] + 30, hemY - 90], [hip[0] + S.hw * 0.48, beltY], [Sf[0] + 14 + chest, shC[1] + 96], [Sf[0] + 12, Sf[1] + 8], [shC[0] + 22, shC[1] - 8]];
      shadePts = [[shC[0] - 20, shC[1] - 12], [Sb[0] - 2, Sb[1] + 2], [Sb[0] + 4, K.shY + S.torso * 0.45], [hip[0] - S.hw * 0.46, beltY], [Hb[0] - 26, hemY - 90], [Hb[0] - 40, hemY], [Hb[0] + 10, hemY], [Hb[0] + 14, hemY - 120], [hip[0] - S.hw * 0.2, beltY + 20], [Sb[0] + 40, K.shY + S.torso * 0.4], [Sb[0] + 30, Sb[1] + 20]];
      rimPts = [[Sf[0] + 12, Sf[1] + 8], [Sf[0] + 14 + chest, shC[1] + 96], [hip[0] + S.hw * 0.48, beltY], [Hf[0] + 30, hemY - 90], [Hf[0] + 44, hemY + 4], [Hf[0] + 34, hemY + 4], [Hf[0] + 20, hemY - 90], [hip[0] + S.hw * 0.4, beltY], [Sf[0] + 4 + chest, shC[1] + 96]];
      frontLine = (y) => { const k = (y - shC[1]) / (hemY - shC[1]); return shC[0] + 30 + k * (Hf[0] - shC[0] + 4); };
      for (let i = 0; i < 6; i++) { const y = shC[1] + 44 + i * ((beltY - shC[1] - 60) / 5), spread = 44 - i * 4.5; details.push(btn(frontLine(y) - spread * 1.25, y, 6.2, shade(PAL.gold, 0.82)), btn(frontLine(y) - spread * 0.25, y)); }
      details.push(ink(line([[shC[0] + 30, shC[1] + 4], [frontLine(beltY) + 2, beltY], [Hf[0] + 8, hemY + 2]]), 3.4), ink(line([[hip[0] - 8, beltY + 30], [hip[0] - 20, hemY - 4]]), 2.6, shade(PAL.coat, 0.6)), ink(line([[hip[0] + 34, beltY + 40], [hip[0] + 44, hemY - 8]]), 2.4, shade(PAL.coat, 0.65)),
        ink(line([[Sb[0] + 30, shC[1] + 60], [Sb[0] + 44, shC[1] + 70]]), 2.2, shade(PAL.coat, 0.6)), ink(line([[hip[0] + 6, beltY + 14], [hip[0] + 2, beltY + 70]]), 2.2, shade(PAL.coat, 0.62)));
    } else if (v === "profile") {
      const d = S.depth;
      outline = [[shC[0] - d * 0.3, shC[1] - 14], [shC[0] - d * 0.48, shC[1] + 10], [shC[0] - d * 0.48, shC[1] + 100], [hip[0] - d * 0.42, beltY], [hip[0] - d * 0.52, hemY - 90], [hip[0] - d * 0.62, hemY, true], [hip[0] + d * 0.66, hemY + 4, true], [hip[0] + d * 0.54, hemY - 90], [hip[0] + d * 0.46, beltY], [shC[0] + d * 0.5 + chest, shC[1] + 90], [shC[0] + d * 0.38, shC[1] + 8], [shC[0] + d * 0.1, shC[1] - 12]];
      shadePts = [[shC[0] - d * 0.3, shC[1] - 14], [shC[0] - d * 0.48, shC[1] + 10], [shC[0] - d * 0.48, shC[1] + 100], [hip[0] - d * 0.42, beltY], [hip[0] - d * 0.52, hemY - 90], [hip[0] - d * 0.62, hemY], [hip[0] - d * 0.3, hemY], [hip[0] - d * 0.2, beltY + 20], [shC[0] - d * 0.2, shC[1] + 60]];
      rimPts = [[shC[0] + d * 0.38, shC[1] + 8], [shC[0] + d * 0.5 + chest, shC[1] + 90], [hip[0] + d * 0.46, beltY], [hip[0] + d * 0.54, hemY - 90], [hip[0] + d * 0.66, hemY + 4], [hip[0] + d * 0.56, hemY + 4], [hip[0] + d * 0.44, hemY - 90], [hip[0] + d * 0.38, beltY], [shC[0] + d * 0.4 + chest, shC[1] + 90]];
      frontLine = (y) => (y < beltY ? lerpN(shC[0] + d * 0.45, hip[0] + d * 0.46, (y - shC[1]) / (beltY - shC[1])) + chest * Math.sin(Math.PI * clamp((y - shC[1]) / (beltY - shC[1]))) : lerpN(hip[0] + d * 0.46, hip[0] + d * 0.66, (y - beltY) / (hemY - beltY)));
      for (let i = 0; i < 6; i++) { const y = shC[1] + 44 + i * ((beltY - shC[1] - 60) / 5); details.push(btn(frontLine(y) - 16, y)); }
      details.push(ink(line([[hip[0] + d * 0.1, beltY + 24], [hip[0] + d * 0.16, hemY - 4]]), 2.4, shade(PAL.coat, 0.62)), ink(line([[hip[0] - d * 0.36, beltY + 20], [hip[0] - d * 0.46, hemY - 6]]), 2.4, shade(PAL.coat, 0.62)));
    } else {
      const L = sh.l, R = sh.r, fr = v === "front";
      outline = [[shC[0] - 38, shC[1] - 14], [L[0] - 2, L[1] - 4], [L[0] - 4, shC[1] + 110], [hip[0] - S.hw * 0.5, beltY], [hip[0] - S.hw * 0.62, hemY - 90], [hip[0] - S.hw * 0.76, hemY, true], [hip[0] + S.hw * 0.76, hemY, true], [hip[0] + S.hw * 0.62, hemY - 90], [hip[0] + S.hw * 0.5, beltY], [R[0] + 4, shC[1] + 110], [R[0] + 2, R[1] - 4], [shC[0] + 38, shC[1] - 14]];
      shadePts = [[L[0] - 2, L[1] - 4], [L[0] - 4, shC[1] + 110], [hip[0] - S.hw * 0.5, beltY], [hip[0] - S.hw * 0.62, hemY - 90], [hip[0] - S.hw * 0.76, hemY], [hip[0] - S.hw * 0.5, hemY], [hip[0] - S.hw * 0.3, beltY + 10], [L[0] + 22, shC[1] + 100], [L[0] + 18, L[1] + 10]];
      rimPts = [[R[0] + 2, R[1] - 4], [R[0] + 4, shC[1] + 110], [hip[0] + S.hw * 0.5, beltY], [hip[0] + S.hw * 0.42, beltY], [R[0] - 6, shC[1] + 110], [R[0] - 6, R[1] + 4]];
      if (fr) {
        for (let i = 0; i < 6; i++) { const y = shC[1] + 44 + i * ((beltY - shC[1] - 60) / 5), half = lerpN(46, 24, i / 5); details.push(btn(shC[0] - half, y), btn(shC[0] + half, y)); }
        details.push(ink(line([[shC[0] + 18, shC[1] + 6], [shC[0] + 10, beltY], [hip[0] + 14, hemY + 2]]), 3.4), btn(hip[0] - 26, beltY + 46, 7), btn(hip[0] + 34, beltY + 46, 7),
          ink(line([[hip[0] - 40, beltY + 30], [hip[0] - 56, hemY - 4]]), 2.4, shade(PAL.coat, 0.62)), ink(line([[hip[0] + 56, beltY + 30], [hip[0] + 70, hemY - 4]]), 2.4, shade(PAL.coat, 0.62)),
          ink(line([[L[0] + 24, shC[1] + 50], [L[0] + 40, shC[1] + 62]]), 2.2, shade(PAL.coat, 0.6)), ink(line([[R[0] - 24, shC[1] + 50], [R[0] - 40, shC[1] + 62]]), 2.2, shade(PAL.coat, 0.6)));
      } else { // back: centre seam, half-belt with two buttons, vent
        details.push(ink(line([[shC[0], shC[1]], [hip[0], beltY - 12]]), 2.6, shade(PAL.coat, 0.6)), ink(line([[hip[0], beltY + 12], [hip[0], hemY - 2]]), 3.2), `<path d="M ${hip[0] - 60} ${beltY - 12} H ${hip[0] + 60} V ${beltY + 12} H ${hip[0] - 60} Z" fill="${PAL.coat}" stroke="${INK}" stroke-width="3"/>`, btn(hip[0] - 44, beltY, 6.5), btn(hip[0] + 44, beltY, 6.5),
          ink(line([[hip[0] - 46, beltY + 30], [hip[0] - 60, hemY - 4]]), 2.4, shade(PAL.coat, 0.62)), ink(line([[hip[0] + 46, beltY + 30], [hip[0] + 60, hemY - 4]]), 2.4, shade(PAL.coat, 0.62)));
      }
    }
    fig.part(smooth(outline), PAL.coat, { shade: smooth(shadePts), rim: smooth(rimPts), details });
    // collar (dark blue, red piping) + shoulder boards
    const col = (pts, pip) => fig.part(smooth(pts), PAL.collar, { details: [ink(line(pip), 3.6, PAL.red)] });
    if (v === "q3") { fig.part(smooth([[sh.f[0] - 36, sh.f[1] - 4], [sh.f[0] + 4, sh.f[1] - 2], [sh.f[0] + 8, sh.f[1] + 12], [sh.f[0] - 34, sh.f[1] + 12]]), PAL.silver, { inner: 3 }); }
    else if (v === "profile") { fig.part(smooth([[shC[0] - 22, shC[1] - 4], [shC[0] + 22, shC[1] - 6], [shC[0] + 24, shC[1] + 8], [shC[0] - 20, shC[1] + 10]]), PAL.silver, { inner: 3 }); }
    else for (const S0 of [sh.l, sh.r]) fig.part(smooth([[S0[0] - 22, S0[1] - 6], [S0[0] + 22, S0[1] - 6], [S0[0] + 24, S0[1] + 8], [S0[0] - 24, S0[1] + 8]].map((q) => [lerpN(q[0], shC[0], 0.18), q[1]])), PAL.silver, { inner: 3 });
    // belt (front/q3/profile visible; back covered by the half-belt)
    if (v !== "back") {
      const bx0 = v === "front" ? hip[0] - S.hw * 0.5 : v === "profile" ? hip[0] - S.depth * 0.42 : hip[0] - S.hw * 0.47;
      const bx1 = v === "front" ? hip[0] + S.hw * 0.5 : v === "profile" ? hip[0] + S.depth * 0.46 : hip[0] + S.hw * 0.49;
      fig.part(smooth([[bx0, beltY - 13, true], [bx1, beltY - 15, true], [bx1, beltY + 9, true], [bx0, beltY + 11, true]]), PAL.silver, { details: [ink(line([[bx0 + 4, beltY - 4], [bx1 - 4, beltY - 6]]), 2.2, "#8a9096"), ink(line([[bx0 + 4, beltY + 2], [bx1 - 4, beltY]]), 2.2, "#8a9096")] });
      const bk = v === "front" ? hip[0] : v === "profile" ? hip[0] + S.depth * 0.4 : hip[0] + S.hw * 0.2;
      fig.raw(`<circle cx="${bk}" cy="${beltY - 2}" r="${v === "profile" ? 9 : 15}" fill="${PAL.gold}" stroke="${INK}" stroke-width="3.4"/><circle cx="${bk}" cy="${beltY - 2}" r="${v === "profile" ? 4 : 7}" fill="${light(PAL.gold, 0.4)}"/>`);
    }
    return col;
  }

  // ---------------- neck, collar over neck, head, cap in hands
  const neckTop = X([[v === "profile" ? 6 : v === "q3" ? -8 : 0, 128]])[0];
  const neck = () => fig.part(smooth(tube(neckTop, lerp(neckTop, [shC[0] + 4, shC[1] - 6], 0.5), [shC[0] + 4, shC[1] - 4], 34 * s, 30 * s, 32 * s)), shade(skin, 0.9), { inner: STYLE.inner * 0.8 });
  const collar = () => {
    if (!uni) return;
    let pts, pip;
    if (v === "q3") { pts = [[shC[0] - 26, shC[1] - 30], [shC[0] + 6, shC[1] - 40], [shC[0] + 34, shC[1] - 30, true], [shC[0] + 34, shC[1] + 2, true], [shC[0] + 6, shC[1] - 4], [shC[0] - 24, shC[1] + 2]]; pip = [[shC[0] - 24, shC[1] - 26], [shC[0] + 6, shC[1] - 36], [shC[0] + 32, shC[1] - 28]]; }
    else if (v === "profile") { pts = [[shC[0] - 30, shC[1] - 34], [shC[0] + 20, shC[1] - 40, true], [shC[0] + 30, shC[1] - 4, true], [shC[0] - 32, shC[1] + 2, true]]; pip = [[shC[0] - 28, shC[1] - 30], [shC[0] + 20, shC[1] - 36]]; }
    else { pts = [[shC[0] - 44, shC[1] - 34], [shC[0] + 44, shC[1] - 34], [shC[0] + 46, shC[1] + 4, true], [shC[0] - 46, shC[1] + 4, true]]; pip = [[shC[0] - 42, shC[1] - 30], [shC[0] + 42, shC[1] - 30]]; if (v === "front") pts = [[shC[0] - 44, shC[1] - 34], [shC[0] - 8, shC[1] - 30], [shC[0] + 8, shC[1] - 30], [shC[0] + 44, shC[1] - 34], [shC[0] + 46, shC[1] + 4, true], [shC[0] + 8, shC[1] - 2], [shC[0] - 8, shC[1] - 2], [shC[0] - 46, shC[1] + 4, true]]; }
    fig.part(smooth(pts), PAL.collar, { details: [ink(line(pip), 3.6, PAL.red)] });
  };
  const capInHands = () => {
    if (typeof cap !== "object") return;
    const k = (cap.k ?? 0.62) * s, c = cap.at;
    const CX = (pts) => tr(rot(sc(pts, k), cap.rot ?? 0), c[0], c[1] + 94 * k); // the cap is designed around a head; shift so 'at' = cap centre
    capOnly(fig, CX, k, cap.view ?? "q3");
  };

  // ---------------- paint order per view (every piece tagged -> exported as an independent piece)
  const head = () => { drawHead(fig, v, X, s, E, cap === "head"); };
  const T_ = (tag, fn) => { fig.tag = tag; fn(); };
  const LF = () => T_("pierna_lejana", () => drawLeg(hipF, ankF, v !== "front" && v !== "back")), LN = () => T_("pierna_cercana", () => drawLeg(hipN, ankN, false));
  const AF = () => T_("brazo_lejano", () => drawArm(armF, v === "q3" || v === "profile")), AN = () => T_("brazo_cercano", () => drawArm(armN, false));
  const SW = (b) => sword && T_("sable", () => drawSword(b)), TO = () => T_("torso", drawTorso), NK = () => T_("cuello", () => { neck(); collar(); });
  const HD = () => T_("cabeza", head), CP = () => T_("gorra_mano", capInHands);
  if (v === "q3") { LF(); SW(true); AF(); LN(); TO(); SW(false); NK(); HD(); CP(); AN(); }
  else if (v === "profile") { AF(); SW(true); LF(); LN(); TO(); NK(); HD(); CP(); AN(); }
  else if (v === "front") { LF(); LN(); TO(); SW(false); NK(); HD(); CP(); AF(); AN(); }
  else { LF(); LN(); SW(false); TO(); NK(); HD(); AF(); AN(); }
  const out = fig.render();
  const bob = P.bob ?? 0, sq = P.sq ?? [1, 1], lean = P.lean ?? 0;
  out.svg = `<g transform="translate(${CX} ${G + bob}) rotate(${lean}) scale(${sq[0]} ${sq[1]}) translate(${-CX} ${-G})">${out.svg}</g>`;
  out.K = K; out.wrists = { N: armN.w, F: armF.w }; out.elbows = { N: armN.e, F: armF.e }; out.shoulders = { N: armN.s, F: armF.s };
  out.pieces = () => fig.renderTags();
  return out;
}

/** Figure that remembers which piece each shape belongs to (for exporting independent pieces) */
class TFigure extends Figure {
  constructor(st) { super(st); this.tag = "otro"; }
  part(d, fill, o = {}) { this.parts.push({ d, fill, ...o, tag: this.tag }); return this; }
  raw(svg) { this.parts.push({ raw: svg, tag: this.tag }); return this; }
  renderTags() {
    const all = this.parts, tags = [...new Set(all.map((p) => p.tag))], res = {};
    for (const t of tags) { this.parts = all.filter((p) => p.tag === t); this.defs = []; res[t] = this.render(); }
    this.parts = all; return res;
  }
}
// a cap on its own (in the hands, on a stand): reuse the head-view caps by drawing only the cap pieces
import { capOnly } from "./capprop.mjs";
