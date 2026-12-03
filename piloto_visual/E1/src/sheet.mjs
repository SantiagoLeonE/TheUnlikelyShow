// E1 — master sheet of Voigt D (civil + captain turnaround, expressions, eyes, mouths, hands, costume details, palette)
import { Figure, commonDefs, tr, sc, rot, INK, smooth, ink, line } from "./kit.mjs";
import { voigt, PAL, SPEC, STYLE } from "./voigt.mjs";
import { drawHead, COL, eye, brow } from "./head.mjs";
import { drawHand, HANDS, HAND_NAMES } from "./hands.mjs";
import { capOnly } from "./capprop.mjs";
import { EXPR, EXPR_ORDER, EXPR_EXTRA, EXPR_LABEL } from "./expr.mjs";
import { png } from "./render.mjs";

const T = (x, y, s, size = 30, w = 700, col = INK, anchor = "start") => `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="${w}" fill="${col}" text-anchor="${anchor}">${s}</text>`;
const W = 4000, H = 2700, defs = [], body = [];
const put = (r, x, y, k) => { defs.push(r.defs); body.push(`<g transform="translate(${x} ${y}) scale(${k})">${r.svg}</g>`); };
const panel = (x, y, w, h, title) => body.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="#efe4cf"/>` + T(x + 30, y + 52, title, 34, 700, "#3a2a3a"));

// ---- 1) turnaround
panel(40, 120, 3920, 1080, "Giro completo · civil (postura −1) y capitán (postura +1) · misma escala, cabeza ≈ 0,39 de la altura");
const views = [["front", "frente"], ["q3", "3/4"], ["profile", "perfil"], ["back", "espalda"]];
views.forEach(([v, lab], i) => {
  const xc = 80 + i * 470, xu = 2010 + i * 470;
  put(voigt({ view: v, outfit: "civil", p: -1, expr: EXPR.tired, shoe: true }), xc, 170, 0.98);
  put(voigt({ view: v, outfit: "uniform", p: 1, expr: EXPR.proud, armN: v === "q3" ? { w: null } : undefined }), xu, 170, 0.98);
  body.push(T(xc + 294, 1170, lab, 30, 600, "#5a4a5a", "middle"), T(xu + 294, 1170, lab, 30, 600, "#5a4a5a", "middle"));
});
body.push(`<path d="M 1990 190 V 1160" stroke="#c9b894" stroke-width="4" stroke-dasharray="14 12"/>`);
for (const y of [170 + 960 * 0.98]) body.push(`<path d="M 70 ${y} H 3930" stroke="#c9b894" stroke-width="3"/>`);
// proportion guides (head heights)
for (let k = 0; k <= 3; k++) { const y = 170 + (960 - 816 * k / 2.56) * 0.98; body.push(`<path d="M 60 ${y} H 76" stroke="#8e2a24" stroke-width="3"/>`); }

// ---- 2) expressions (front + 3/4)
panel(40, 1230, 1500, 1430, "Expresiones (5 principales + 4 de apoyo)");
const all = [...EXPR_ORDER, ...EXPR_EXTRA];
all.forEach((e, i) => {
  const f = new Figure(STYLE), s = 0.58, cx = 190 + (i % 5) * 285 - (i >= 5 ? -142 : 0), cy = 1430 + Math.floor(i / 5) * 560;
  const capOn = e === "proud" || e === "stern";
  drawHead(f, "q3", (p) => tr(sc(p, s * EXPR[e].sq[0], s * EXPR[e].sq[1]), cx, cy), s, EXPR[e], capOn);
  const r = f.render(); defs.push(r.defs); body.push(r.svg);
  const g = new Figure(STYLE), s2 = 0.34;
  drawHead(g, "front", (p) => tr(sc(p, s2 * EXPR[e].sq[0], s2 * EXPR[e].sq[1]), cx, cy + 250), s2, EXPR[e], capOn);
  const r2 = g.render(); defs.push(r2.defs); body.push(r2.svg);
  body.push(T(cx, cy + 370, EXPR_LABEL[e], 28, 700, i < 5 ? "#8e2a24" : "#5a4a5a", "middle"));
});

// ---- 3) eyes + mouths
panel(1570, 1230, 1180, 690, "Ojos y bocas (piezas de intercambio)");
const EYES = [["abierto", { ...EXPR.neutral }], ["párpado ½", { ...EXPR.tired }], ["suficiencia", { ...EXPR.proud }], ["sorpresa", { ...EXPR.surprise }], ["preocupado", { ...EXPR.worry }], ["mando", { ...EXPR.stern }], ["parpadeo", { ...EXPR.neutral, lid: 0.98 }], ["mirada lateral", { ...EXPR.neutral, pup: [-0.9, 0.1] }]];
EYES.forEach(([lab, E], i) => {
  const o = [], s = 1.25, cx = 1660 + (i % 4) * 270, cy = 1400 + Math.floor(i / 4) * 200, X = (p) => tr(sc(p, s), cx, cy);
  eye(o, X, s, E, [0, 0], [21, 26], 1); brow(o, X, s, [0, -46], 58, E.bN, true);
  body.push(o.join("") + T(cx, cy + 82, lab, 22, 600, "#5a4a5a", "middle"));
});
const MOUTHS = [["cerrada", "flat"], ["temblor", "wobble"], ["media sonrisa", "smirk"], ["«O»", "o"], ["grito", "shout"], ["risa", "grin"]];
MOUTHS.forEach(([lab, m], i) => {
  const f = new Figure(STYLE), s = 0.5, cx = 1660 + i * 180, cy = 1700, E = { ...EXPR.neutral, mouth: m, st: m === "o" ? [0, -20] : m === "shout" ? [8, -14] : m === "smirk" ? [-15, -10] : m === "grin" ? [0, -16] : [0, 0] };
  const id = `mc${i}`; defs.push(`<clipPath id="${id}"><rect x="${cx - 75}" y="${cy + 10}" width="150" height="120" rx="16"/></clipPath>`);
  drawHead(f, "front", (p) => tr(sc(p, s), cx, cy), s, E, false);
  const r = f.render(); defs.push(r.defs);
  body.push(`<g clip-path="url(#${id})">${r.svg}</g><rect x="${cx - 75}" y="${cy + 10}" width="150" height="120" rx="16" fill="none" stroke="#c9b894" stroke-width="3"/>` + T(cx, cy + 162, lab, 22, 600, "#5a4a5a", "middle"));
});

// ---- 4) hands
panel(1570, 1950, 1180, 710, "Manos · piel (civil) y guante (capitán)");
Object.keys(HANDS).forEach((k, i) => {
  const f = new Figure({ outer: 10, inner: 3.6 }), cx = 1680 + i * 138;
  drawHand(f, k, [cx, 2190], -90, 1.75, COL.skin, false); drawHand(f, k, [cx, 2420], -90, 1.75, PAL.glove, true);
  const r = f.render(); defs.push(r.defs); body.push(r.svg);
  body.push(T(cx, 2490, HAND_NAMES[k].replace(" (visera, sable)", "").replace(" (botón, visera)", "").replace(" (alisar)", ""), 17, 600, "#5a4a5a", "middle"));
});

// ---- 5) costume details + palette
panel(2780, 1230, 1180, 1430, "Vestuario: detalles y paleta");
const cv = [["q3", 2900], ["front", 3160], ["profile", 3420], ["back", 3690]];
cv.forEach(([v, x]) => { const f = new Figure(STYLE), s = 0.62; capOnly(f, (p) => tr(sc(p, s), x, 1440), s, v); const r = f.render(); defs.push(r.defs); body.push(r.svg); });
body.push(T(3370, 1420, "gorra: copa azul de Prusia, banda roja, dos escarapelas, visera negra", 22, 600, "#5a4a5a", "middle"));
const det = (x, y, lab, svg) => body.push(svg + T(x, y, lab, 22, 600, "#5a4a5a", "middle"));
det(2930, 1660, "botón dorado", `<circle cx="2930" cy="1580" r="34" fill="${PAL.gold}" stroke="${INK}" stroke-width="6"/><circle cx="2918" cy="1568" r="10" fill="#f0d68a"/><path d="M 2912 1592 q 18 10 36 -6" stroke="#9a7a2a" stroke-width="4" fill="none"/>`);
det(3140, 1660, "cinturón y hebilla", `<rect x="3040" y="1560" width="200" height="44" rx="6" fill="${PAL.silver}" stroke="${INK}" stroke-width="6"/><path d="M 3046 1576 H 3234 M 3046 1588 H 3234" stroke="#8a9096" stroke-width="3"/><circle cx="3140" cy="1582" r="34" fill="${PAL.gold}" stroke="${INK}" stroke-width="6"/><circle cx="3140" cy="1582" r="16" fill="#f0d68a"/>`);
det(3420, 1660, "cuello azul + vivo rojo", `<path d="M 3330 1600 L 3360 1540 L 3480 1540 L 3510 1600 L 3470 1610 L 3420 1580 L 3370 1610 Z" fill="${PAL.collar}" stroke="${INK}" stroke-width="6"/><path d="M 3364 1548 L 3476 1548" stroke="${PAL.red}" stroke-width="6"/>`);
det(3700, 1660, "hombrera de plata", `<rect x="3620" y="1560" width="160" height="40" rx="18" fill="${PAL.silver}" stroke="${INK}" stroke-width="6"/><path d="M 3636 1580 H 3764" stroke="#8a9096" stroke-width="4"/>`);
det(2980, 2010, "sable con borla (lado izquierdo)", `<path d="M 2880 1720 L 3080 1960" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M 2880 1720 L 3080 1960" stroke="${PAL.scabbard}" stroke-width="14" stroke-linecap="round"/><path d="M 2860 1730 L 2910 1700" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M 2860 1730 L 2910 1700" stroke="${PAL.gold}" stroke-width="12" stroke-linecap="round"/><path d="M 2884 1722 q -10 50 0 90" stroke="#d8dbe0" stroke-width="6" fill="none"/><path d="M 2872 1810 h 26 l 4 40 l -14 10 l -14 -10 Z" fill="#e4e7ea" stroke="${INK}" stroke-width="4"/>`);
det(3330, 2010, "puño con vivo rojo + guante", `<rect x="3250" y="1760" width="160" height="70" rx="12" fill="${PAL.coat}" stroke="${INK}" stroke-width="6"/><path d="M 3256 1772 H 3404" stroke="${PAL.red}" stroke-width="6"/>`);
{ const f = new Figure({ outer: 10, inner: 3.6 }); drawHand(f, "open", [3330, 1850], 90, 1.6, PAL.glove, true); const r = f.render(); defs.push(r.defs); body.push(r.svg); }
det(3690, 2010, "delantal de zapatero (civil)", `<path d="M 3620 1720 H 3760 L 3780 1940 H 3600 Z" fill="${PAL.apron}" stroke="${INK}" stroke-width="6"/><path d="M 3640 1720 L 3660 1690 M 3740 1720 L 3720 1690" stroke="#5a3a24" stroke-width="8"/><path d="M 3620 1820 H 3770" stroke="#6a4428" stroke-width="3" stroke-dasharray="8 8"/>`);
const PALS = [["piel", COL.skin], ["nariz", COL.nose], ["pelo / bigote", COL.stache], ["chaqueta civil", PAL.jacket], ["delantal", PAL.apron], ["pantalón civil", PAL.trousers], ["capote", PAL.coat], ["cuello", PAL.collar], ["vivo / banda", PAL.red], ["copa gorra", COL.capCrown], ["dorado", PAL.gold], ["plata", PAL.silver], ["guante", PAL.glove], ["tinta", INK]];
PALS.forEach(([lab, c], i) => { const x = 2830 + (i % 7) * 160, y = 2120 + Math.floor(i / 7) * 220; body.push(`<rect x="${x}" y="${y}" width="120" height="120" rx="18" fill="${c}" stroke="${INK}" stroke-width="5"/>` + T(x + 60, y + 150, lab, 20, 700, "#3a2a3a", "middle") + T(x + 60, y + 176, c, 18, 400, "#5a4a5a", "middle")); });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${commonDefs}${defs.join("")}</defs>
<rect width="${W}" height="${H}" fill="#f6efe2"/>${T(40, 88, "Wilhelm Voigt — hoja maestra E1 (propuesta D aprobada)", 58, 700)}${T(3960, 88, "The Unlikely Show · piloto visual · no es material de producción", 26, 400, "#7a6a7a", "end")}
${body.join("\n")}<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.5"/></svg>`;
console.log(await png("E1_hoja_maestra", svg, W, H));
