// E1 — final integration pilot (9 s): Voigt D in the approved E0 workshop, in front of the oval mirror, with a
// geometrically placed reflection. Uses the frozen E0 set + E1 rig unchanged (only imports them).
// usage: node piloto.mjs            -> full render (270 f) + mp4 + review sheet
//        node piloto.mjs stills 0 90 150 ...  -> selected frames as PNG in render/_piloto_stills/
//
// ---- Mirror model (2.5D, derived from the set's own perspective) ----------------------------------------------
// The floor boards of the E0 set converge to the vanishing point VP = (540, 620): the horizon is y = 620 and the
// wall/floor line is y = 1190. For a point standing on the floor at screen y, depth Z is proportional to 1/(y - 620).
// The mirror hangs flat on the back wall. A point at depth Z has its mirror image at depth 2·Zwall − Z, so on screen
// the image of the actor is the actor's own drawing scaled about the VP by m = 1 / (2r − 1), with r = Zwall / Z =
// (yFeet − 620) / 570. The image is the OTHER side of the character (back <-> front, mirrored left/right: the sword
// stays on his left), drawn with the same pose, expression and cap state, clipped by the glass, slightly darker and
// softer (old silvered glass), and anything between the actor and the wall (the coat stand) is reflected in front of it.
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { rmSync, mkdirSync } from "node:fs";
import { Figure, sample, EASE, lerpP, lerpN, clamp } from "./kit.mjs";
import { voigt, skeleton, SPEC, STYLE } from "./voigt.mjs";
import { EXPR } from "./expr.mjs";
import { capOnly } from "./capprop.mjs";
import { frames, OUT, toPNG } from "./render.mjs";
import { taller } from "../../E0/src/taller.mjs";

const W = 1080, H = 1920, FPS = 30, N = 270;
const VP = [540, 620], WALL_Y = 1190;
const X = (E, extra = {}) => ({ ...E, ...extra });
const breathe = (f, a = 2.2, per = 52) => Math.sin((f / per) * Math.PI * 2) * a;
const blinkAt = (f, list) => { const d = list.map((b) => f - b).find((x) => x >= 0 && x < 4); return d === undefined ? 0 : [0.75, 1, 1, 0.6][d]; };
const withBlink = (E, k) => (k ? { ...E, lid: Math.max(E.lid, k) } : E);
const flipX = (p) => [600 - p[0], p[1]];       // mirror about the figure's vertical axis (CX = 300)

// ---- staging: Voigt stands on the rug, right of the mirror, his back to the camera
const FEET = [872, 1617];
const R = (FEET[1] - VP[1]) / (WALL_Y - VP[1]);          // Zwall / Zactor
const K_ACT = 0.654 * R;                                 // same world height as the approved E1 interaction (1.06 at y 1542)
const M = 1 / (2 * R - 1);                               // mirror image scale about the VP
const OX = FEET[0] - 300 * K_ACT, OY = FEET[1] - 960 * K_ACT;
const MIRROR = { cx: 690, cy: 725, rx: 88, ry: 140 };
// coat stand (E0 coatStand, empty): pole x 928..948, y 560..1500, crossbar y ~596..614, base y ~1512 -> its own depth
const STAND_R0 = (1512 - 620) / 570;
const STAND_R = (1512 - VP[1]) / (WALL_Y - VP[1]), STAND_M = 1 / (2 * STAND_R - 1);
// 2.5D parallax: a sideways camera move shifts each depth by (Zwall/Z) x the wall shift. Relative to the painted set
// (wall plane), the actor moves (R - 1)·s and his mirror image (Zwall/Zimage - 1)·s = (R/(2R-1) - 1)·s.
// Only used while the camera is close (his feet are out of frame, so he never slides on the rug).
const parK = [{ f: 0, v: 0 }, { f: 112, v: 0 }, { f: 134, v: 56, e: "inOut" }, { f: 160, v: 56 }, { f: 186, v: 18, e: "inOut" }, { f: 270, v: 18 }];
const PAR_ACT = R - 1, PAR_IMG = R / (2 * R - 1) - 1, PAR_STAND = STAND_R0 / (2 * STAND_R0 - 1) - 1;

// ---- timeline (frames). Curves per action: anticipation inBack, arrivals outBack/settle, swaps snap.
// 0-56 doubt, cap hanging in his right hand · 56-66 anticipation · 66-96 both hands lift the cap over the head ·
// 96-102 cap lands (contact squash) · 102-122 hands press and drop · 122-146 posture snaps to the captain (head lags 3 f) ·
// 146-176 left fist to the hip, sparkle · 176-198 turn to camera (back -> profile -> front) · 198-270 pride + glance.
const SWAPS = [180, 188];
const viewAt = (f) => (f < SWAPS[0] ? "back" : f < SWAPS[1] ? "profile" : "front");
const pK = [{ f: 0, v: -0.62 }, { f: 14, v: -0.56, e: "inOut" }, { f: 30, v: -0.74, e: "inOut" }, { f: 46, v: -0.62, e: "settle" }, { f: 56, v: -0.62 }, { f: 64, v: -0.8, e: "inBack" }, { f: 82, v: -0.34, e: "out" }, { f: 118, v: -0.4, e: "inOut" },
  { f: 124, v: -0.46, e: "inOut" }, { f: 142, v: 1.0, e: "outBack" }, { f: 270, v: 1.0 }];
const bobK = [{ f: 0, v: 0 }, { f: 14, v: -3, e: "inOut" }, { f: 30, v: 6, e: "inOut" }, { f: 46, v: 0, e: "settle" }, { f: 56, v: 0 }, { f: 64, v: 12, e: "inBack" }, { f: 76, v: -6, e: "out" }, { f: 90, v: 0 }, { f: 99, v: 9, e: "in" }, { f: 106, v: 0, e: "settle" },
  { f: 124, v: 5 }, { f: 136, v: -9, e: "out" }, { f: 148, v: 0, e: "settle" }, { f: 270, v: 0 }];
const tiltK = [{ f: 0, v: 0 }, { f: 127, v: 0 }, { f: 145, v: -7, e: "outBack" }, { f: 236, v: -7 }, { f: 244, v: -11, e: "out" }, { f: 258, v: -6, e: "settle" }, { f: 270, v: -6 }];
// camera: wide establishing -> slow drift -> push into the mirror for the transformation -> pull back for the turn
const camK = [{ f: 0, v: [1.08, 580, 1000] }, { f: 60, v: [1.14, 600, 975], e: "linear" }, { f: 100, v: [1.32, 660, 900], e: "inOut" }, { f: 132, v: [1.9, 740, 770], e: "inOut" },
  { f: 160, v: [1.94, 742, 768], e: "linear" }, { f: 186, v: [1.4, 690, 856], e: "inOut" }, { f: 270, v: [1.36, 686, 862], e: "linear" }];

// expressions are authored for the FACE; while his back is to the camera the face is only seen in the mirror.
const exprK = [{ f: 0, v: X(EXPR.doubt, { pup: [0.45, 0.85] }) }, { f: 24, v: X(EXPR.doubt, { pup: [0.45, 0.85] }) }, { f: 32, v: X(EXPR.doubt, { pup: [0.05, 0.0] }), e: "inOut" },
  { f: 56, v: X(EXPR.worry, { pup: [0.05, -0.05], sweat: false, fx: null }), e: "inOut" }, { f: 64, v: X(EXPR.worry, { pup: [0, 0.2], sweat: false, fx: null, lid: 0.25 }), e: "inBack" },
  { f: 76, v: X(EXPR.neutral, { bN: [-14, -6], bF: [-14, -6], pup: [0, -0.8] }), e: "out" }, { f: 92, v: X(EXPR.neutral, { pup: [0, -0.95], bN: [-16, -8], bF: [-16, -8] }), e: "inOut" },
  { f: 100, v: X(EXPR.neutral, { pup: [0, 0.1], sq: [1.07, 0.92], lid: 0.5 }), e: "in" }, { f: 108, v: X(EXPR.neutral, { pup: [0.05, 0] }), e: "settle" },
  { f: 118, v: X(EXPR.neutral, { pup: [0.05, 0] }), e: "linear" }, { f: 126, v: X(EXPR.surprise, { fx: null }), e: "outBack" }, { f: 134, v: X(EXPR.surprise, { fx: null }), e: "linear" },
  { f: 148, v: EXPR.proud, e: "settle" }, { f: 232, v: EXPR.proud, e: "linear" }, { f: 240, v: X(EXPR.stern, { mouth: "smirk", vein: false, fx: null, pup: [0.1, 0.05] }), e: "inBack" },
  { f: 248, v: X(EXPR.stern, { mouth: "smirk", vein: false, fx: null, pup: [0.1, 0.05] }), e: "outBack" }, { f: 262, v: X(EXPR.proud, { pup: [0.15, 0.05] }), e: "settle" }, { f: 270, v: X(EXPR.proud, { pup: [0.15, 0.05] }) }];
const sparkK = [{ f: 0, v: 0 }, { f: 150, v: 0 }, { f: 154, v: 1.5, e: "out" }, { f: 160, v: 1, e: "inOut" }, { f: 270, v: 1 }];
const BLINKS = [40, 112, 170, 222, 264];

// ---- arms. Named wrist targets in figure coords for the current view. In front/back views N = his LEFT arm,
// F = his RIGHT arm (rig convention); in profile N is the near (right) arm.
function targets(f, view) {
  const K = skeleton({ view, outfit: "uniform", p: P(f) }), hd = K.head, s = SPEC.hh / 290, S = SPEC;
  const L = view === "back" ? -1 : 1;                    // screen side of his LEFT arm (back: left = screen left)
  const lw = (dx, dy) => [hd[0] + L * dx, hd[1] + dy], rw = (dx, dy) => [hd[0] - L * dx, hd[1] + dy];
  // relaxed hanging arms, as the rig's own rest pose (94 % reach, ~12 deg outward for the uniform)
  const Rr = (S.L1 + S.L2) * 0.94, hang = (s0) => { const a = (90 + (s0[0] < K.shC[0] ? 12 : -12)) * Math.PI / 180; return [s0[0] + Rr * Math.cos(a), s0[1] + Rr * Math.sin(a)]; };
  const restL = hang(K.sh.N), restR = hang(K.sh.F);
  return {
    restL, restR,
    capHangL: add2(restL, [L * 6, -6]), capSwingL: add2(restL, [L * 26, -40]),
    liftL: lw(150, -190), liftR: rw(150, -190), topL: lw(132, -128 * s), topR: rw(132, -128 * s), pressL: lw(128, -112 * s), pressR: rw(128, -112 * s),
    dropL: [K.sh.N[0] + L * 36, K.shC[1] + 170], dropR: [K.sh.F[0] - L * 36, K.shC[1] + 170],
    hipL: [K.shC[0] + L * S.hw * 0.66, K.beltY - 18],
    profN: [K.sh.N[0] + 30, K.hipY + 0], profF: [K.sh.F[0] - 10, K.beltY - 20],
  };
}
const P = (f) => sample(pK, f);
const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
// [frame, LEFT target, RIGHT target, ease of the segment ending here]
const PLAN = [[0, "capHangL", "restR"], [56, "capHangL", "restR"], [64, "capSwingL", "restR", "inBack"], [80, "liftL", "liftR", "out"], [92, "topL", "topR", "inOut"],
  [99, "pressL", "pressR", "in"], [104, "topL", "topR", "settle"], [114, "dropL", "dropR", "in"], [124, "restL", "restR", "out"], [146, "restL", "restR", "linear"],
  [160, "hipL", "restR", "settle"], [178, "hipL", "restR", "linear"]];
function wrists(f, view) {
  if (view === "profile") { const T = targets(f, view); return { N: T.profN, F: T.profF }; }
  const T = targets(f, view), pick = (i) => {
    for (let j = 1; j < PLAN.length; j++) { const a = PLAN[j - 1], b = PLAN[j]; if (f <= b[0]) { const t = (f - a[0]) / (b[0] - a[0] || 1); return lerpP(T[a[i]], T[b[i]], (EASE[b[3] ?? "inOut"])(t)); } }
    return T[PLAN[PLAN.length - 1][i]];
  };
  return { N: pick(1), F: pick(2) };                     // N = left, F = right in front/back views
}
const handL = (f) => (f < 99 ? "grip" : f < 112 ? "flat" : f < 146 ? "relaxed" : "hip");
const handR = (f) => (f < 66 ? "relaxed" : f < 99 ? "grip" : f < 112 ? "flat" : "relaxed");
const capState = (f) => (f >= 99 ? "head" : f < 66 ? "hang" : "lift");

// ---- one pose of the actor (and the matching pose of his image)
function poseAt(f) {
  const view = viewAt(f), p = P(f);
  let E = { ...sample(exprK, f) };
  E.sparkle = f >= 150 ? sample(sparkK, f) : false;
  E = withBlink(E, blinkAt(f, BLINKS));
  let sx = 1, sy = 1;
  for (const s of SWAPS) {                                // turn: squash before, stretch-and-settle after
    if (f >= s - 2 && f < s) { const q = (f - (s - 2) + 1) / 2; sx = 1 - 0.08 * q; }
    if (f >= s && f < s + 5) { const q = (f - s) / 5; sx = 0.9 + 0.1 * EASE.outBack(q, 2.6); }
  }
  // the turn starts with the body: during 176-180 a small anticipation lean
  const lean = f >= 172 && f < 180 ? -2.5 * EASE.inBack((f - 172) / 8) : 0;
  return { f, view, p, E, sx, sy, lean, bob: sample(bobK, f) + breathe(f, 1.4), tilt: sample(tiltK, f), w: wrists(f, view) };
}

/** the cap travelling in the hands: returns its CENTRE c (figure coords), rotation and view */
function capProp(f, wL, wR, view) {
  const st = capState(f);
  if (st === "head") return null;
  const L = view === "back" ? -1 : 1;
  if (st === "hang") return { c: [wL[0] + L * 8, wL[1] + 38], rot: L * 22 };         // held by the band in his LEFT hand
  const mid = lerpP(wL, wR, 0.5), k = clamp((f - 66) / 14);                          // rights itself on the way up
  // continuity with the hanging pose: start from the right hand, blend to the centre between both hands
  // both hands hold the cap by the band: its centre sits 18·s below the hands, which at the press equals exactly the
  // centre of the cap on the head (hd − 94·s), so the hand-over at f 99 has no jump
  const from = [wL[0] + L * 8, wL[1] + 38], c = lerpP(from, [mid[0], mid[1] + 18 * CAPK], EASE.inOut(k));
  return { c, rot: L * 22 * (1 - EASE.out(k)) };
}
// The rig places a held cap with  tr(rot(sc(pts, k), r), at.x, at.y + 94k)  — rotation about the head centre, so a
// large r swings the cap away. Convert a wanted cap CENTRE into the rig's 'at' so the cap turns about itself.
const CAPK = SPEC.hh / 290;
function capAt(c, r) { const d = 94 * CAPK, a = r * Math.PI / 180; return [c[0] - d * Math.sin(a), c[1] - d + d * Math.cos(a)]; }

function renderActor(Q, mirrorImage) {
  // mirrorImage: draw the other side of the character with the same pose (back <-> front, profile keeps its facing)
  let view = Q.view;
  let wL = Q.w.N, wR = Q.w.F;
  if (mirrorImage) {
    if (view === "back") view = "front"; else if (view === "front") view = "back";
    if (view !== "profile") { wL = flipX(wL); wR = flipX(wR); }
  }
  const hL = handL(Q.f), hR = handR(Q.f);
  let E = Q.E;
  if (mirrorImage) E = { ...E, pup: [-E.pup[0], E.pup[1]], bN: E.bF, bF: E.bN };   // flipped image: gaze + brows keep their screen side
  const cp = capProp(Q.f, Q.w.N, Q.w.F, Q.view);
  let capArg = capState(Q.f) === "head" ? "head" : "none", extCap = null;
  if (cp) {
    const c = mirrorImage && Q.view !== "profile" ? { c: flipX(cp.c), rot: -cp.rot } : cp;
    const held = { at: capAt(c.c, c.rot), rot: c.rot, k: 1, view: view === "back" ? "back" : "front" };
    // the rig does not draw a held cap in the back view: draw it here with the same approved cap pieces + same maths
    if (view === "back") extCap = held; else capArg = held;
  }
  const armProfile = view === "profile";
  const pose = {
    view, outfit: "uniform", p: Q.p, expr: E, tilt: view === "back" ? 0 : (mirrorImage ? -Q.tilt : Q.tilt) * (view === "front" ? 0.35 : 1), bob: Q.bob, sq: [Q.sx, Q.sy], lean: mirrorImage ? -Q.lean : Q.lean, cap: capArg,
    armN: armProfile ? { w: (mirrorImage ? Q.w.F : Q.w.N), hand: "relaxed" } : { w: wL, hand: hL, rot: hL === "hip" ? (view === "back" ? 60 : -60) : 0, stretch: 1.45 },
    armF: armProfile ? { w: (mirrorImage ? Q.w.N : Q.w.F), hand: "relaxed" } : { w: wR, hand: hR, stretch: 1.45 },
  };
  const r = voigt(pose);
  let pre = "", defs = r.defs;
  if (extCap) {
    const s = SPEC.hh / 290, k = (extCap.k ?? 0.62) * s, fig = new Figure(STYLE);
    const { tr, rot, sc } = KIT;
    capOnly(fig, (pts) => tr(rot(sc(pts, k), extCap.rot ?? 0), extCap.at[0], extCap.at[1] + 94 * k), k, "back");
    // order: hanging beside the thigh -> over the coat; lifted high -> behind the hands; landing (f >= 92) -> over the crown
    const c = fig.render(); defs += c.defs;
    // gloves over the cap, exactly like the rig paints arms after the head: redraw the arm + hand pieces on top
    const pc = r.pieces(), tags = ["brazo_lejano", "mano_lejana", "brazo_cercano", "mano_cercana"].filter((t) => pc[t]);
    defs += tags.map((t) => pc[t].defs).join("");
    pre = `<g transform="translate(300 ${960 + Q.bob}) rotate(${pose.lean}) scale(${Q.sx} ${Q.sy}) translate(-300 -960)">${c.svg}${tags.map((t) => pc[t].svg).join("")}</g>`;
  }
  // one paint order for the whole handling (no order pop): the held cap is drawn over the body and the gloves
  return { svg: r.svg + pre, defs };
}
import * as KIT from "./kit.mjs";

// ---- the reflected coat stand (pole + top knob + crossbar), drawn in the E0 environment style at its image scale
function standImage(dx = 0) {
  const C = { woodDk: "#6a4128", wood: "#8c5b36" }, INK = "#241726";
  const pole = `<path d="M 928 560 L 946 560 L 948 1500 L 928 1500 Z" fill="${C.woodDk}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  const bar = `<path d="M 900 600 Q 940 594 980 596 L 984 610 Q 940 614 896 614 Z" fill="${C.wood}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  return `<g transform="translate(${dx} 0) translate(${VP[0]} ${VP[1]}) scale(${STAND_M}) translate(${-VP[0]} ${-VP[1]})">${pole}${bar}</g>`;
}

function frameSVG(f) {
  const Q = poseAt(f), sPar = sample(parK, f), dA = PAR_ACT * sPar, dI = PAR_IMG * sPar, dS = PAR_STAND * sPar;
  const real = renderActor(Q, false), img = renderActor(Q, true);
  const place = `translate(${OX + dA} ${OY}) scale(${K_ACT})`;
  const imgPlace = `translate(${dI - dA * M} 0) translate(${VP[0]} ${VP[1]}) scale(${M}) translate(${-VP[0]} ${-VP[1]}) ${place} translate(600 0) scale(-1 1)`;
  // profile: the image keeps the facing direction -> no left/right flip of the drawing
  const imgT = Q.view === "profile" ? `translate(${dI - dA * M} 0) translate(${VP[0]} ${VP[1]}) scale(${M}) translate(${-VP[0]} ${-VP[1]}) ${place}` : imgPlace;
  const imgSvg = img.svg.replace(/fill="#fff0c8"/g, 'fill="none"');   // no rim light in the image (the rim follows the real key light)
  const { cx, cy, rx, ry } = MIRROR;
  const mirrorLayer = `
<g clip-path="url(#pilotMirClip)">
  <g filter="url(#mirImg)"><g transform="${imgT}">${imgSvg}</g>${standImage(dS)}</g>
  <rect x="590" y="580" width="200" height="300" fill="#a9b2a0" opacity="0.16"/>
  <path d="M 610 600 L 650 600 L 600 700 Z" fill="#fff" opacity="0.3"/><path d="M 740 620 L 770 620 L 700 860 L 680 860 Z" fill="#fff" opacity="0.14"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#3b3a40" stroke-width="16" opacity="0.18"/>
</g>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#241726" stroke-width="5"/>`;
  const actor = {
    defs: real.defs + img.defs + `<clipPath id="pilotMirClip"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <filter id="mirImg" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0.7"/>
      <feColorMatrix type="matrix" values="0.80 0.05 0.03 0 0.02  0.04 0.82 0.04 0 0.02  0.03 0.05 0.78 0 0.02  0 0 0 1 0"/></filter>`,
    svg: mirrorLayer + `<ellipse cx="${FEET[0] + dA}" cy="${FEET[1] + 2}" rx="${165 * Q.sx}" ry="20" fill="#2a1a2e" opacity="0.32" filter="url(#soft4)"/>
      <g transform="${place}">${real.svg}</g>`,
  };
  const [z, fx, fy] = sample(camK, f);
  // keep the frame inside the painted set (x 0..1080, y 0..1920)
  const cxC = clamp(fx, 540 / z, W - 540 / z), cyC = clamp(fy, 960 / z, H - 960 / z);
  const cam = `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cxC} ${-cyC})`;
  return taller("D", { actor, coat: false, camera: cam }).svg;
}

function encode(dir, name) {
  const out = resolve(OUT, `${name}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", resolve(dir, "f%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "slow", "-movflags", "+faststart", out]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", out, "-vf", "select='not(mod(n\\,9))',scale=216:384,tile=10x3", "-frames:v", "1", resolve(OUT, `${name}_hoja.jpg`)]);
  return out;
}

const mode = process.argv[2] ?? "all";
if (mode === "stills") {
  const dir = resolve(OUT, "_piloto_stills"); mkdirSync(dir, { recursive: true });
  await Promise.all(process.argv.slice(3).map(Number).map((f) => toPNG(frameSVG(f), W, H, resolve(dir, `s${String(f).padStart(3, "0")}.png`), false)));
  console.log("stills ->", dir);
} else {
  const name = "E1_piloto_espejo", dir = resolve(OUT, `_frames_${name}`);
  rmSync(dir, { recursive: true, force: true });
  const t0 = Date.now();
  await frames(Array.from({ length: N }, (_, f) => () => frameSVG(f)), W, H, dir, 6);
  console.log(name, N, "frames in", Math.round((Date.now() - t0) / 1000), "s ->", encode(dir, name));
}
console.log({ R: R.toFixed(3), K_ACT: K_ACT.toFixed(3), M: M.toFixed(3), STAND_M: STAND_M.toFixed(3) });
