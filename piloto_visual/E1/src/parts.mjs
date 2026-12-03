// E1 — export independent vector pieces + rig definition (rig.json) + an exploded "despiece" sheet.
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Figure, commonDefs, tr, sc, INK } from "./kit.mjs";
import { voigt, skeleton, SPEC, STYLE, PAL } from "./voigt.mjs";
import { drawHead, eye, brow } from "./head.mjs";
import { capOnly } from "./capprop.mjs";
import { drawHand, HANDS } from "./hands.mjs";
import { EXPR } from "./expr.mjs";
import { png } from "./render.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), DIR = resolve(HERE, "../piezas");
const svgDoc = (r, w = 600, h = 1000, vb = `0 0 ${w} ${h}`) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"><defs>${r.defs}</defs>${r.svg}</svg>`;
const save = (rel, txt) => { const p = resolve(DIR, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, txt); return rel.replace(/\\/g, "/"); };
const VIEWS = ["front", "q3", "profile", "back"], OUTFITS = [["civil", -1], ["uniform", 1]];
const rig = { personaje: "Wilhelm Voigt D", caja: { ancho: 600, alto: 1000, suelo_y: 960 }, spec: SPEC, estilo: STYLE,
  parametros: {
    p: "postura continua −1 (civil encorvado) … +1 (capitán erguido): mueve hombros, cuello, cabeza, inclinación y rodillas",
    view: "front | q3 | profile | back — intercambio de vista (en movimiento rápido, con un cuadro de transición)",
    expr: "expresión: lid, low, eyeK, pup, ps, bN, bF, st, sq interpolables; mouth intercambiable",
    "armN / armF": "objetivo de muñeca (IK de dos huesos, codo elegido por vista) + forma de mano + rotación",
    cap: "head | none | {at, rot, k, view} (gorra en las manos)", "bob / lean / sq": "rebote, inclinación global y squash del cuerpo",
  },
  jerarquia: { raiz: "cadera", hijos: { cadera: ["pierna_lejana", "pierna_cercana", "torso"], torso: ["cuello", "brazo_lejano", "brazo_cercano", "sable"], cuello: ["cabeza"], cabeza: ["ojos", "cejas", "nariz", "bigote", "boca", "gorra"], brazo_cercano: ["mano_cercana"], brazo_lejano: ["mano_lejana"] } },
  notas: "Cabeza, manos, gorra, sable y prendas son piezas rígidas dibujadas. Brazos y piernas son tubos dibujados entre articulaciones (estilo 'bendy limbs'): se doblan sin romper el contorno. El orden de pintura cambia por vista (ver 'orden').",
  orden: {}, poses_referencia: {}, piezas: {}, intercambios: {} };

// 1) body pieces per outfit x view (+ joints at the reference posture)
for (const [outfit, p] of OUTFITS) for (const view of VIEWS) {
  const r = voigt({ view, outfit, p, expr: EXPR.neutral, shoe: outfit === "civil" });
  const pcs = r.pieces(), key = `${outfit}_${view}`;
  rig.orden[key] = Object.keys(pcs);
  rig.piezas[key] = Object.fromEntries(Object.entries(pcs).map(([tag, pr]) => [tag, save(`${key}/${tag}.svg`, svgDoc(pr))]));
  const K = r.K, rnd = (q) => q.map((v) => Math.round(v));
  rig.poses_referencia[key] = { cadera: rnd(K.hip), centro_hombros: rnd(K.shC), centro_cabeza: rnd(K.head), inclinacion_cabeza: Math.round(K.tilt), cinturon_y: Math.round(K.beltY),
    hombro_cercano: rnd(r.shoulders.N), codo_cercano: rnd(r.elbows.N), muneca_cercana: rnd(r.wrists.N), hombro_lejano: rnd(r.shoulders.F), codo_lejano: rnd(r.elbows.F), muneca_lejana: rnd(r.wrists.F) };
}
// 2) swap sets: heads per view (neutral, bare + cap), caps, hands, eyes
const solo = (draw, w, h, cx, cy) => { const f = new Figure(STYLE); draw(f, (pts) => tr(pts, cx, cy)); return svgDoc(f.render(), w, h); };
rig.intercambios.cabezas = {}; rig.intercambios.gorras = {}; rig.intercambios.manos = {}; rig.intercambios.ojos = {};
for (const v of VIEWS) for (const capOn of [false, true]) {
  const f = new Figure(STYLE), s = 1; drawHead(f, v, (pts) => tr(sc(pts, s), 260, 300), s, EXPR.neutral, capOn);
  rig.intercambios.cabezas[`${v}${capOn ? "_gorra" : ""}`] = save(`intercambios/cabeza_${v}${capOn ? "_gorra" : ""}.svg`, svgDoc(f.render(), 520, 520));
}
for (const v of VIEWS) { const f = new Figure(STYLE); capOnly(f, (pts) => tr(pts, 260, 260), 1, v); rig.intercambios.gorras[v] = save(`intercambios/gorra_${v}.svg`, svgDoc(f.render(), 520, 300, "0 60 520 300")); }
for (const k of Object.keys(HANDS)) for (const glove of [false, true]) { const f = new Figure(STYLE); drawHand(f, k, [70, 110], -90, 1.6, glove ? PAL.glove : "#e9b58c", glove); rig.intercambios.manos[`${k}${glove ? "_guante" : ""}`] = save(`intercambios/mano_${k}${glove ? "_guante" : ""}.svg`, svgDoc(f.render(), 140, 140)); }
for (const [k, E] of Object.entries(EXPR)) { const o = [], s = 1.4, X = (q) => tr(sc(q, s), 80, 110); eye(o, X, s, E, [0, 0], [21, 26], 1); brow(o, X, s, [0, -46], 58, E.bN, true); rig.intercambios.ojos[k] = save(`intercambios/ojo_${k}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="180">${o.join("")}</svg>`); }
rig.expresiones = EXPR;
writeFileSync(resolve(DIR, "rig.json"), JSON.stringify(rig, null, 2));

// 3) exploded sheet ("despiece") for the captain 3/4 + civil 3/4 with joints
const W = 2600, H = 1250, defs = [], body = [];
const T = (x, y, t, z = 26, w = 600, a = "middle") => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${z}" font-weight="${w}" fill="${INK}" text-anchor="${a}">${t}</text>`;
const OFF = { pierna_lejana: [-90, 70], pierna_cercana: [60, 90], brazo_lejano: [-150, 0], mano_lejana: [-190, 30], brazo_cercano: [170, 10], mano_cercana: [230, 50], torso: [0, 20], cabeza: [0, -90], cuello: [0, -40], sable: [-120, 120], zapato: [250, 110], gorra_mano: [200, -60] };
[["uniform", 1, 80], ["civil", -1, 1330]].forEach(([outfit, p, x0]) => {
  const r = voigt({ view: "q3", outfit, p, expr: EXPR.neutral, shoe: outfit === "civil" }), pcs = r.pieces();
  for (const [tag, pr] of Object.entries(pcs)) { const o = OFF[tag] ?? [0, 0]; defs.push(pr.defs); body.push(`<g transform="translate(${x0 + 260 + o[0] * 0.9} ${110 + o[1] * 0.9}) scale(0.95)">${pr.svg}</g>`); }
  const J = rig.poses_referencia[`${outfit}_q3`];
  const dotJ = (q, o, lab) => { const off = OFF[o] ?? [0, 0], x = x0 + 260 + off[0] * 0.9 + q[0] * 0.95, y = 110 + off[1] * 0.9 + q[1] * 0.95; body.push(`<circle cx="${x}" cy="${y}" r="11" fill="#e8443a" stroke="#fff" stroke-width="4"/>` + `<text x="${x + 18}" y="${y + 8}" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#8e2a24" stroke="#f3ead8" stroke-width="6" paint-order="stroke">${lab}</text>`); };
  dotJ(J.cadera, "torso", "cadera (raíz)"); dotJ(J.centro_hombros, "cuello", "base cuello"); dotJ(J.centro_cabeza, "cabeza", "cabeza");
  dotJ(J.hombro_cercano, "brazo_cercano", "hombro"); dotJ(J.codo_cercano, "brazo_cercano", "codo"); dotJ(J.muneca_cercana, "brazo_cercano", "muñeca"); dotJ(J.muneca_cercana, "mano_cercana", "pivote mano");
  body.push(T(x0 + 560, 1220, outfit === "uniform" ? "capitán 3/4 — piezas separadas y articulaciones" : "civil 3/4 — piezas separadas y articulaciones", 30, 700));
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${commonDefs}${defs.join("")}</defs><rect width="${W}" height="${H}" fill="#f3ead8"/>${body.join("")}</svg>`;
console.log(await png("E1_despiece_rig", svg, W, H));
console.log("piezas:", Object.values(rig.piezas).reduce((a, o) => a + Object.keys(o).length, 0), "+ intercambios:", Object.values(rig.intercambios).reduce((a, o) => a + Object.keys(o).length, 0));
