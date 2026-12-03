// E1 motion tests. usage: node anim.mjs giro | interaccion | all
// Curves are chosen per action (anticipation = inBack, arrival = outBack/settle, swaps = snap, holds keep breathing).
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { rmSync } from "node:fs";
import { commonDefs, sample, EASE, lerpP, rot } from "./kit.mjs";
import { voigt, skeleton, SPEC } from "./voigt.mjs";
import { EXPR } from "./expr.mjs";
import { frames, OUT, png } from "./render.mjs";
import { taller } from "../../E0/src/taller.mjs";

const W = 1080, H = 1920, FPS = 30;
const X = (E, extra = {}) => ({ ...E, ...extra });
const breathe = (f, a = 2.2, per = 52) => Math.sin((f / per) * Math.PI * 2) * a;
const blinkAt = (f, list) => list.some((b) => f >= b && f < b + 4) ? [0.75, 1, 1, 0.6][list.map((b) => f - b).find((d) => d >= 0 && d < 4)] : 0;
const withBlink = (E, k) => (k ? { ...E, lid: Math.max(E.lid, k) } : E);

function encode(dir, name) {
  const out = resolve(OUT, `${name}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", resolve(dir, "f%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "slow", "-movflags", "+faststart", out]);
  // review sheet: every 6th frame
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", out, "-vf", "select='not(mod(n\\,6))',scale=216:384,tile=10x2", "-frames:v", "1", resolve(OUT, `${name}_hoja.jpg`)]);
  return out;
}

// ============================================================ 1) turnaround + expressions (150 f = 5 s)
function giro() {
  const N = 150, list = [];
  const sched = [[0, "q3"], [15, "profile"], [30, "back"], [45, "front"], [60, "q3"]];
  const viewAt = (f) => sched.filter(([s]) => f >= s).pop()[1];
  const swaps = sched.slice(1).map(([s]) => s);
  const exprK = [{ f: 0, v: EXPR.neutral }, { f: 92, v: EXPR.neutral }, { f: 100, v: EXPR.worry, e: "inOut" }, { f: 112, v: EXPR.worry, e: "linear" },
    { f: 116, v: EXPR.surprise, e: "outBack" }, { f: 125, v: EXPR.surprise, e: "linear" }, { f: 128, v: X(EXPR.stern, { bN: [10, -4], bF: [10, -4] }), e: "inBack" }, { f: 132, v: EXPR.stern, e: "outBack" },
    { f: 139, v: EXPR.stern, e: "linear" }, { f: 147, v: EXPR.proud, e: "settle" }, { f: 150, v: EXPR.proud, e: "linear" }];
  const tiltK = [{ f: 0, v: 0 }, { f: 112, v: 2 }, { f: 116, v: -7, e: "outBack" }, { f: 128, v: 4, e: "inBack" }, { f: 132, v: 6, e: "outBack" }, { f: 147, v: -6, e: "settle" }];
  const lookK = [{ f: 92, v: [0.5, 0.05] }, { f: 100, v: [0.7, -0.25] }, { f: 106, v: [-0.4, -0.1], e: "snap" }, { f: 112, v: [0.6, -0.2], e: "snap" }, { f: 116, v: [0.15, -0.05] }, { f: 132, v: [0.75, 0.05] }, { f: 147, v: [0.85, 0.05] }];
  const zoomK = [{ f: 0, v: 1 }, { f: 76, v: 1 }, { f: 92, v: 1.85, e: "inOut" }, { f: 150, v: 1.92, e: "linear" }];
  const sparkK = [{ f: 0, v: 0 }, { f: 143, v: 0 }, { f: 146, v: 1.4, e: "out" }, { f: 150, v: 1, e: "inOut" }];
  for (let f = 0; f < N; f++) list.push(() => {
    const view = viewAt(f);
    let sx = 1, sy = 1, bob = breathe(f, 1.6);
    for (const s of swaps) { // anticipation squash just before the swap, stretch-and-settle after
      if (f >= s - 3 && f < s) { const k = EASE.inBack((f - (s - 3)) / 3); sx = 1 - 0.07 * k; sy = 1 + 0.03 * k; bob += 6 * k; }
      if (f >= s && f < s + 6) { const k = (f - s) / 6; sx = 0.9 + 0.1 * EASE.outBack(k, 2.6); sy = 1.02 - 0.02 * k; }
    }
    let E = f < 76 ? EXPR.neutral : sample(exprK, f);
    if (f >= 76) E = { ...E, pup: sample(lookK, f) };
    if (E.sparkle !== undefined || f >= 143) E = { ...E, sparkle: sample(sparkK, f) || false };
    E = withBlink(E, blinkAt(f, [22, 52, 84, 120]));
    const r = voigt({ view, outfit: "uniform", p: 1, expr: E, tilt: f >= 76 ? sample(tiltK, f) : 0, bob, sq: [sx, sy] });
    const z = sample(zoomK, f), K = r.K, k0 = 1.45;
    // camera: full body, then a push-in onto the face (head centre)
    const zt = Math.min(1, (z - 1) / 0.85), fx = lerpP([300, 560], [K.head[0] + 34, K.head[1] + 40], zt), cx = W / 2, cy = lerpP([0, H * 0.53], [0, H * 0.44], zt)[1];
    const cam = `translate(${cx} ${cy}) scale(${k0 * z}) translate(${-fx[0]} ${-fx[1]})`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${commonDefs}${r.defs}
      <radialGradient id="bg" cx="0.5" cy="0.38" r="0.8"><stop offset="0" stop-color="#f6ead2"/><stop offset="1" stop-color="#d9c29c"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/>
      <g transform="${cam}"><rect x="-2000" y="960" width="5000" height="1400" fill="#cdb38a"/><path d="M -2000 960 H 3000" stroke="#a88e66" stroke-width="3"/>
      <ellipse cx="300" cy="962" rx="${150 * sx}" ry="18" fill="#2a1a2e" opacity="0.22"/>${r.svg}</g>
      <rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.55"/></svg>`;
  });
  return list;
}

// ============================================================ 2) interaction in the workshop (120 f = 4 s)
// Staging: q3 (doubt, holding the cap) -> anticipation dip -> SWAP TO FRONT on the fast rise (arms go up on both sides of
// the head, never across the face) -> cap lands (contact squash) -> hands press and drop, SWAP BACK TO q3 on the drop ->
// posture snaps from hunched to proud with overshoot (head lags 3 f) -> fist on the hip, elbow out -> sparkle, blink, hold.
function interaccion() {
  const N = 120, list = [];
  const viewAt = (f) => (f < 25 ? "q3" : f < 64 ? "front" : "q3");
  const SW = [25, 64];
  const pK = [{ f: 0, v: -0.6 }, { f: 18, v: -0.6 }, { f: 24, v: -0.76, e: "inOut" }, { f: 38, v: -0.25, e: "out" }, { f: 56, v: -0.32, e: "inOut" }, { f: 70, v: -0.42 }, { f: 86, v: 1.0, e: "outBack" }, { f: 120, v: 1.0 }];
  const P = (f) => sample(pK, f);
  const A = (f, name) => { const view = viewAt(f), K = skeleton({ view, outfit: "uniform", p: P(f) }), hd = K.head, s = SPEC.hh / 290;
    return ({
      chestN: [K.shC[0] + 92, K.shC[1] + 150], chestF: [K.shC[0] + 34, K.shC[1] + 160],
      fchestN: [K.shC[0] + 56, K.shC[1] + 150], fchestF: [K.shC[0] - 56, K.shC[1] + 150],
      fliftN: [hd[0] + 140, hd[1] - 200], fliftF: [hd[0] - 140, hd[1] - 200],
      ftopN: [hd[0] + 132, hd[1] - 128 * s], ftopF: [hd[0] - 132, hd[1] - 128 * s],
      fpressN: [hd[0] + 128, hd[1] - 112 * s], fpressF: [hd[0] - 128, hd[1] - 112 * s],
      fdropN: [K.sh.N[0] + 40, K.shC[1] + 170], fdropF: [K.sh.F[0] - 40, K.shC[1] + 170],
      restN: [K.sh.N[0] + 34, K.hipY + 4], restF: [K.sh.F[0] + 10, K.hipY + 10],
      hip: [K.sh.N[0] + 44, K.beltY - 44],
    })[name]; };
  // [frame, near, far, ease of the segment ending here]
  const plan = [[0, "chestN", "chestF"], [18, "chestN", "chestF"], [24, "chestN", "chestF", "inBack"], [25, "fchestN", "fchestF", "linear"],
    [36, "fliftN", "fliftF", "out"], [46, "ftopN", "ftopF", "inOut"], [52, "fpressN", "fpressF", "in"], [56, "ftopN", "ftopF", "settle"],
    [63, "fdropN", "fdropF", "in"], [64, "restN", "restF", "linear"], [70, "restN", "restF", "out"], [88, "hip", "restF", "settle"], [120, "hip", "restF", "linear"]];
  const wrist = (f, side) => { const c = side === "N" ? 1 : 2;
    for (let i = 1; i < plan.length; i++) { const a = plan[i - 1], b = plan[i]; if (f <= b[0]) { const t = (f - a[0]) / (b[0] - a[0] || 1), k = (EASE[b[3] ?? "inOut"])(t); return lerpP(A(f, a[c]), A(f, b[c]), k); } }
    return A(f, plan[plan.length - 1][c]); };
  const handN = (f) => (f < 52 ? "grip" : f < 64 ? "flat" : f < 76 ? "relaxed" : "hip");
  const handF = (f) => (f < 52 ? "grip" : f < 64 ? "flat" : "fist");
  const exprK = [{ f: 0, v: X(EXPR.doubt, { pup: [0.35, 0.8] }) }, { f: 16, v: X(EXPR.doubt, { pup: [0.35, 0.8] }) }, { f: 23, v: X(EXPR.worry, { pup: [0.8, -0.1], sweat: false, fx: null }), e: "inOut" },
    { f: 30, v: X(EXPR.neutral, { bN: [8, -4], bF: [8, -4], pup: [0, -0.75] }), e: "out" }, { f: 46, v: X(EXPR.neutral, { pup: [0, -0.95], bN: [-12, -6], bF: [-12, -6] }), e: "inOut" },
    { f: 53, v: X(EXPR.neutral, { pup: [0, 0.1], sq: [1.07, 0.92], lid: 0.5 }), e: "in" }, { f: 60, v: X(EXPR.neutral, { pup: [0.2, 0] }), e: "settle" },
    { f: 71, v: X(EXPR.surprise, { fx: null }), e: "outBack" }, { f: 78, v: X(EXPR.surprise, { fx: null }), e: "linear" }, { f: 90, v: EXPR.proud, e: "settle" }, { f: 120, v: EXPR.proud, e: "linear" }];
  const tiltK = [{ f: 0, v: 8 }, { f: 22, v: 9 }, { f: 30, v: 0, e: "out" }, { f: 73, v: 0 }, { f: 89, v: -8, e: "outBack" }, { f: 120, v: -8 }]; // head lags the body by ~3 f
  const bobK = [{ f: 0, v: 0 }, { f: 18, v: 0 }, { f: 24, v: 12, e: "inBack" }, { f: 34, v: -6, e: "out" }, { f: 46, v: 0 }, { f: 53, v: 8, e: "in" }, { f: 59, v: 0, e: "settle" }, { f: 70, v: 4 }, { f: 82, v: -8, e: "out" }, { f: 92, v: 0, e: "settle" }];
  const sparkK = [{ f: 0, v: 0 }, { f: 92, v: 0 }, { f: 96, v: 1.5, e: "out" }, { f: 102, v: 1, e: "inOut" }, { f: 120, v: 1 }];
  const camK = [{ f: 0, v: 1.28 }, { f: 70, v: 1.31, e: "linear" }, { f: 96, v: 1.4, e: "inOut" }, { f: 120, v: 1.42, e: "linear" }];
  const k = 1.06, AX = 560, ox = AX - 300 * k, oy = 1540 - 960 * k;
  for (let f = 0; f < N; f++) list.push(() => {
    const view = viewAt(f), p = P(f), wN = wrist(f, "N"), wF = wrist(f, "F");
    let E = { ...sample(exprK, f) };
    E.sparkle = f >= 92 ? sample(sparkK, f) : false;
    E = withBlink(E, blinkAt(f, [10, 66, 106]));
    let sx = 1, sy = 1;
    for (const s of SW) { // turn: squash on the frame before, stretch-and-settle after
      if (f >= s - 2 && f < s) { const q = (f - (s - 2) + 1) / 2; sx = 1 - 0.08 * q; }
      if (f >= s && f < s + 5) { const q = (f - s) / 5; sx = 0.9 + 0.1 * EASE.outBack(q, 2.6); }
    }
    const onHead = f >= 52;
    const pose = (cap) => ({ view, outfit: "uniform", p, expr: E, tilt: view === "q3" ? sample(tiltK, f) : 0, bob: sample(bobK, f) + breathe(f, 1.4), sq: [sx, sy], cap,
      armN: { w: wN, hand: handN(f), rot: handN(f) === "hip" ? 112 : 0, elbow: view === "q3" && f > 70 ? "front" : undefined, stretch: 1.45 }, armF: { w: wF, hand: handF(f), stretch: 1.45 } });
    let r = voigt(pose("none"));            // pass 1: where the hands really are (after IK + stretch)
    if (onHead) r = voigt(pose("head"));
    else { const RN = r.wrists.N, RF = r.wrists.F, mid = lerpP(RN, RF, 0.5);
      r = voigt(pose(view === "front" ? { at: [mid[0], mid[1] - 20], rot: 0, k: 1, view: "front" } : { at: [lerpP(RN, RF, 0.45)[0] + 6, lerpP(RN, RF, 0.45)[1] - 24], rot: -16, k: 1, view: "q3" })); }
    const actor = { defs: r.defs, svg: `<ellipse cx="${AX}" cy="${1542}" rx="${170 * sx}" ry="20" fill="#2a1a2e" opacity="0.32" filter="url(#soft4)"/><g transform="translate(${ox} ${oy}) scale(${k})">${r.svg}</g>` };
    const z = sample(camK, f), fc = [600, 1090 + (z - 1.32) * 60];
    const cam = `translate(${W / 2} ${H * 0.5}) scale(${z}) translate(${-fc[0]} ${-fc[1]})`;
    return taller("D", { actor, coat: false, camera: cam }).svg;
  });
  return list;
}

const which = process.argv[2] ?? "all";
for (const [name, build] of [["E1_prueba_giro_expresiones", giro], ["E1_prueba_interaccion_gorra", interaccion]]) {
  if (which !== "all" && !name.includes(which)) continue;
  const dir = resolve(OUT, `_frames_${name}`);
  rmSync(dir, { recursive: true, force: true });
  const t0 = Date.now();
  await frames(build(), W, H, dir, 6);
  console.log(name, "frames in", Math.round((Date.now() - t0) / 1000), "s ->", encode(dir, name));
}
