// E0 build: writes SVG/HTML sheets and renders PNGs with headless Chrome.
// usage: node build.mjs [test|sheets|taller|all]
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { voigt, bust, SPECS, EXPR_ORDER, EXPR_LABEL, PAL } from "./voigt.mjs";
import { commonDefs, INK } from "./lib.mjs";
import { taller } from "./taller.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "../render");
mkdirSync(OUT, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

export function renderPNG(name, svg, w, h) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}svg{display:block}</style></head><body>${svg}</body></html>`;
  const hp = resolve(OUT, `${name}.html`), pp = resolve(OUT, `${name}.png`);
  writeFileSync(resolve(OUT, `${name}.svg`), svg);
  writeFileSync(hp, html);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", `--window-size=${w},${h}`, `--screenshot=${pp}`, "file:///" + hp.replace(/\\/g, "/")], { stdio: "ignore" });
  return pp;
}

const txt = (x, y, s, size = 30, w = 700, col = INK, anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="${w}" fill="${col}" text-anchor="${anchor}">${s}</text>`;

const place = (r, x, y, k = 1) => ({ defs: r.defs, g: `<g transform="translate(${x} ${y}) scale(${k})">${r.svg}</g>` });

/** silhouette-only copy (for the readability test) */
const silhouette = (r, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" filter="url(#flat)">${r.svg}</g>`;

/** one proposal sheet: civil + uniform full body, silhouettes, 5 expressions, palette and notes */
export function proposalSheet(key, notes) {
  const W = 2400, H = 1500, S = SPECS[key];
  const civ = voigt(key, "civil", "tired"), uni = voigt(key, "uniform", "proud");
  const parts = [place(civ, 60, 150, 1.12), place(uni, 700, 150, 1.12)];
  const busts = EXPR_ORDER.map((e, i) => place(bust(key, e, i >= 3), 1390 + (i % 3) * 330, 170 + Math.floor(i / 3) * 360, 1.0));
  const defs = [...parts, ...busts].map((p) => p.defs).join("") + civ.defs + uni.defs;
  const labels = EXPR_ORDER.map((e, i) => txt(1390 + (i % 3) * 330 + 140, 170 + Math.floor(i / 3) * 360 + 345, EXPR_LABEL[e], 26, 600, "#5a4a5a", "middle")).join("");
  const sils = `<g>${silhouette(civ, 2000, 560, 0.3)}${silhouette(uni, 2170, 560, 0.3)}</g>`;
  const pal = (key === "A" || key === "D" ? [S.jacket, PAL.apron, PAL.trousers, PAL.skinA] : key === "B" ? [S.jacket, PAL.apron, PAL.trousers, PAL.skinB] : [S.jacket, PAL.apron, PAL.trousers, PAL.skinC])
    .concat([PAL.coat, PAL.collar, PAL.red, PAL.capCrown, PAL.gold, PAL.silver])
    .map((c, i) => `<rect x="${1400 + i * 64}" y="1120" width="54" height="54" rx="10" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join("");
  const noteSvg = notes.map((n, i) => txt(1400, 1240 + i * 40, n, 26, 400, "#3a2a3a")).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>${commonDefs}<filter id="flat"><feFlood flood-color="${INK}"/><feComposite in2="SourceAlpha" operator="in"/></filter>${defs}</defs>
<rect width="${W}" height="${H}" fill="#f6efe2"/>
<rect x="40" y="130" width="1300" height="1330" rx="28" fill="#efe4cf"/>
<ellipse cx="400" cy="1230" rx="230" ry="30" fill="#000" opacity="0.12"/><ellipse cx="1040" cy="1230" rx="230" ry="30" fill="#000" opacity="0.12"/>
${parts.map((p) => p.g).join("")}
${busts.map((p) => p.g).join("")}
${labels}
${txt(60, 88, `Wilhelm Voigt — propuesta ${S.name}`, 52, 700)}
${txt(380, 1420, "civil", 30, 600, "#5a4a5a", "middle")}${txt(1020, 1420, "capitán (uniforme)", 30, 600, "#5a4a5a", "middle")}
${txt(2190, 880, "silueta (legibilidad)", 24, 600, "#5a4a5a", "middle")}
${sils}
${txt(1400, 1100, "paleta", 24, 600, "#5a4a5a")}${pal}
${noteSvg}
<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.6"/>
</svg>`;
  return renderPNG(`E0_voigt_${key}`, svg, W, H);
}

const mode = process.argv[2] ?? "test";
if (mode === "test" || mode === "all") {
  const W = 2400, H = 900;
  const items = [];
  for (const [i, k] of ["A", "B", "C"].entries()) {
    const y = k === "C" ? 60 : 20, z = k === "C" ? 0.8 : 0.85;
    items.push(place(voigt(k, "civil", "tired"), i * 800 - 20, y, z));
    items.push(place(voigt(k, "uniform", "proud"), i * 800 + 330, y, z));
  }
  const lab = ["A · Caricatura cálida", "B · Compacto teatral", "C · Alargado editorial"].map((t, i) => txt(i * 800 + 380, 880, t, 34, 700, INK, "middle")).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H + 40}"><defs>${commonDefs}${items.map((p) => p.defs).join("")}</defs><rect width="${W}" height="${H + 40}" fill="#f3ead8"/>
  ${[0, 1, 2].map((i) => `<rect x="${i * 800 + 10}" y="10" width="780" height="900" rx="24" fill="${i % 2 ? "#efe4cf" : "#ebdfc6"}"/>`).join("")}
  ${items.map((p) => p.g).join("")}${lab}<rect width="${W}" height="${H + 40}" filter="url(#grain)" opacity="0.6"/></svg>`;
  console.log(renderPNG("E0_comparativa_ABC", svg, W, H + 40));
}
if (mode === "sheets" || mode === "all") {
  const NOTES = {
    A: ["Cabeza 1/3 de la altura · contorno exterior grueso, interior fino", "Nariz carnosa, bigote de morsa, orejas salientes", "Sombra cálida en un tono + borde de luz crema"],
    B: ["Cabeza ~0,43 de la altura · contorno casi uniforme", "Rasgos grandes y redondos, ojos expresivos", "Sombreado plano, sin borde de luz (lectura tipo escenario)"],
    C: ["Cabeza ~0,27 de la altura · máximo contraste de línea", "Cara larga, nariz ganchuda, bigote caído largo", "Dos tonos de sombra + borde de luz cálido intenso"],
  };
  for (const k of ["A", "B", "C"]) console.log(proposalSheet(k, NOTES[k]));
}

if (mode === "taller" || mode === "all") {
  const t = taller();
  console.log(renderPNG("E0_taller", t.svg, t.W, t.H));
}

if (mode === "D") {
  console.log(proposalSheet("D", ["Cabeza ~0,39 de la altura · contorno de A (grueso fuera, fino dentro)", "Cara de A + ojos de B (+30 %) · cejas gruesas que actúan", "Expresiones exageradas ×1,3 · patas de gallo y bolsas: adulto"]));
  // comparison A · B · D, civil + captain, same scale, one shared ground
  const W = 2400, H = 980, items = [];
  for (const [i, k] of ["A", "B", "D"].entries()) {
    const dx = k === "D" ? 50 : 0;
    items.push(place(voigt(k, "civil", "tired"), i * 800 - 20 - dx, 30, 0.85));
    items.push(place(voigt(k, "uniform", "proud"), i * 800 + 330 + dx * 0.6, 30, 0.85));
  }
  const lab = ["A · Caricatura cálida", "B · Compacto teatral", "D · A+B"].map((t, i) => txt(i * 800 + 380, 930, t, 36, 700, i === 2 ? "#8e2a24" : INK, "middle")).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>${commonDefs}${items.map((p) => p.defs).join("")}</defs>
  <rect width="${W}" height="${H}" fill="#efe4cf"/><rect x="0" y="0" width="${W}" height="560" fill="#e9dcc2"/>
  <rect x="0" y="842" width="${W}" height="${H - 842}" fill="#d8c4a2"/><path d="M 0 842 H ${W}" stroke="${INK}" stroke-width="4"/>
  ${[0, 1, 2].map((i) => `<ellipse cx="${i * 800 + 225}" cy="850" rx="150" ry="18" fill="#2a1a2e" opacity="0.18"/><ellipse cx="${i * 800 + 575}" cy="850" rx="150" ry="18" fill="#2a1a2e" opacity="0.18"/>`).join("")}
  <rect x="1604" y="12" width="784" height="940" rx="26" fill="none" stroke="#8e2a24" stroke-width="5" stroke-dasharray="16 10"/>
  ${items.map((p) => p.g).join("")}${lab}<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.6"/></svg>`;
  console.log(renderPNG("E0_comparativa_ABD", svg, W, H));
  // readability when small: the same lineup at phone-thumbnail size
  const S2 = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="245"><image href="E0_comparativa_ABD.png" width="600" height="245"/></svg>`;
  console.log(renderPNG("E0_comparativa_ABD_pequena", S2, 600, 245));
  const t = taller("D");
  console.log(renderPNG("E0_taller_D", t.svg, t.W, t.H));
}
