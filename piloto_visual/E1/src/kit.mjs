// E1 kit: re-exports the approved E0 drawing kit + rig helpers (IK, capsules, easing, pose interpolation).
export * from "../../E0/src/lib.mjs";

export const D2R = Math.PI / 180;
export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const mul = (a, k) => [a[0] * k, a[1] * k];
export const len = (a) => Math.hypot(a[0], a[1]);
export const lerpN = (a, b, t) => a + (b - a) * t;
export const lerpP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/** two-bone IK: from shoulder s to target t, segment lengths l1/l2; bend = +1/-1 picks the elbow side */
export function ik(s, t, l1, l2, bend = 1) {
  let d = sub(t, s), D = len(d);
  const maxD = (l1 + l2) * 0.999;
  if (D > maxD) { d = mul(d, maxD / D); D = maxD; }
  if (D < 1e-3) return [s, s];
  const a = Math.atan2(d[1], d[0]);
  const c = clamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1);
  const e = [s[0] + l1 * Math.cos(a + bend * Math.acos(c)), s[1] + l1 * Math.sin(a + bend * Math.acos(c))];
  return [e, add(s, d)];
}

/** finger / limb capsule from a base point along an angle */
export function capsule(base, angDeg, L, w) {
  const a = angDeg * D2R, dx = Math.cos(a), dy = Math.sin(a), nx = -dy * w / 2, ny = dx * w / 2;
  const tip = [base[0] + dx * L, base[1] + dy * L];
  return [[base[0] + nx, base[1] + ny], [tip[0] + nx, tip[1] + ny], [tip[0] + dx * w * 0.42, tip[1] + dy * w * 0.42], [tip[0] - nx, tip[1] - ny], [base[0] - nx, base[1] - ny]];
}

// ---------------------------------------------------------------- easing (chosen per action, never one fixed curve)
export const EASE = {
  linear: (t) => t,
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  out: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
  outBack: (t, s = 1.9) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2,          // overshoot then settle
  inBack: (t, s = 1.6) => (s + 1) * t * t * t - s * t * t,                          // anticipation (dips first)
  snap: (t) => (t < 0.35 ? 0 : t > 0.7 ? 1 : EASE.inOut((t - 0.35) / 0.35)),        // fast swap in the middle
  settle: (t) => 1 - Math.exp(-6.5 * t) * Math.cos(9 * t),                          // damped spring
  hold: () => 0,
};

/**
 * Channel timeline. keys: [{ f: frame, v: value, e: "easeName" }] — the ease of a key shapes the segment that ENDS on it.
 * Values may be numbers, [x,y] arrays, objects of numbers (interpolated per field) or strings (switch at the key).
 */
export function sample(keys, f) {
  if (f <= keys[0].f) return keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const A = keys[i - 1], B = keys[i];
    if (f <= B.f) {
      const t = (f - A.f) / (B.f - A.f || 1), k = (EASE[B.e ?? "inOut"] ?? EASE.inOut)(t);
      return mixV(A.v, B.v, k);
    }
  }
  return keys[keys.length - 1].v;
}
export function mixV(a, b, k) {
  if (typeof a === "number") return a + (b - a) * k;
  if (typeof a === "string" || typeof a === "boolean" || a === null || b === null) return k < 0.5 ? a : b;
  if (Array.isArray(a)) return a.map((x, i) => mixV(x, b[i], k));
  const o = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = key in a && key in b ? mixV(a[key], b[key], k) : (k < 0.5 ? a[key] ?? b[key] : b[key] ?? a[key]);
  return o;
}
