// E1 expressions for Voigt D (values already exaggerated for D; E0 used x1.3 on the base set).
// Changed for E1 (user note): "proud" and "stern" must read as confidence / authority, never sleepiness:
// fewer lid, eyes open and focused, brows doing the work.
// bN / bF = [inner, outer] brow offsets (negative = up). st = moustache [rot, lift]. sq = head squash.
export const EXPR = {
  tired:    { lid: 0.5, low: 0, eyeK: 1, pup: [0.3, 0.25], ps: 1, bN: [-8, 10], bF: [-8, 10], mouth: "flat", st: [0, 0], sq: [1, 1] },
  worry:    { lid: 0.1, low: 0, eyeK: 1.16, pup: [0.6, -0.2], ps: 0.55, bN: [-40, 12], bF: [-36, 12], mouth: "wobble", st: [-5, 5], sq: [0.96, 1.03], sweat: true, fx: "wobble" },
  surprise: { lid: 0, low: 0, eyeK: 1.48, pup: [0.15, -0.05], ps: 0.4, bN: [-52, -44], bF: [-50, -42], mouth: "o", st: [0, -20], sq: [0.93, 1.1], fx: "shock" },
  proud:    { lid: 0.24, low: 0.16, eyeK: 1.04, pup: [0.85, 0.05], ps: 0.95, bN: [-4, -40], bF: [8, 6], mouth: "smirk", st: [-15, -10], sq: [1.04, 0.99], sparkle: true },
  stern:    { lid: 0.16, low: 0.1, eyeK: 1.0, pup: [0.75, 0.05], ps: 0.72, bN: [28, -20], bF: [26, -18], mouth: "shout", st: [8, -14], sq: [1.06, 0.96], vein: true, fx: "shout" },
  // extra set for the master sheet
  doubt:    { lid: 0.3, low: 0.08, eyeK: 1.02, pup: [-0.5, 0.1], ps: 0.8, bN: [-30, 6], bF: [12, 10], mouth: "wobble", st: [6, 2], sq: [1, 1] },
  scheme:   { lid: 0.42, low: 0.2, eyeK: 1, pup: [-0.7, 0.15], ps: 0.85, bN: [14, -8], bF: [16, -6], mouth: "smirk", st: [-12, -6], sq: [1.02, 0.99] },
  joy:      { lid: 0.32, low: 0.42, eyeK: 1.06, pup: [0.4, 0], ps: 0.9, bN: [-24, -18], bF: [-22, -16], mouth: "grin", st: [0, -16], sq: [1.04, 0.98] },
  neutral:  { lid: 0.18, low: 0, eyeK: 1.04, pup: [0.5, 0.05], ps: 0.85, bN: [0, 0], bF: [0, 0], mouth: "flat", st: [0, 0], sq: [1, 1] },
};
export const EXPR_ORDER = ["tired", "worry", "surprise", "proud", "stern"];
export const EXPR_EXTRA = ["doubt", "scheme", "joy", "neutral"];
export const EXPR_LABEL = { tired: "cansado", worry: "preocupado", surprise: "sorpresa", proud: "orgullo", stern: "mando", doubt: "duda", scheme: "picardía", joy: "alegría", neutral: "neutro" };
