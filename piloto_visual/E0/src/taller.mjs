// E0 — cobbler's workshop, Berlin c. 1906 (conceptual test set, not a historical claim about where Voigt changed).
// Layered like a 2.5D set: BACK (wall, window, shelves) · MID (bench, Voigt, mirror, coat stand) · FRONT (blurred props).
import { Figure, smooth, line, tr, sc, rot, ink, dot, INK, shade, light, mix, commonDefs } from "./lib.mjs";
import { voigt, PAL } from "./voigt.mjs";

const ENV = { outer: 9, inner: 3.4, rim: null };
const W = 1080, H = 1920;
const obj = (build) => { const f = new Figure(ENV); build(f); return f.render(); };
const rect = (x, y, w, h, r = 0) => smooth([[x + r, y, true], [x + w - r, y, true], [x + w, y + h, true], [x, y + h, true]]);
const box = (x, y, w, h) => `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;

// ---------------------------------------------------------------- palette (warm late afternoon)
const C = {
  paper: "#b7b58c", paperDk: "#9e9b73", paperPat: "#c6c39a", wain: "#7a4f32", wainDk: "#5f3b25", wainHi: "#9a6a44",
  floor: "#8a5a38", floorDk: "#6e452b", floorHi: "#a8754c", ceilingShadow: "#2a1a2e",
  wood: "#8c5b36", woodDk: "#6a4128", woodHi: "#b07a4c", glass: "#f3d9a0", sky: "#f5c27a", roof: "#a76a5a",
  leather: "#7b4426", leather2: "#9a5c34", brass: "#c99a3a", iron: "#3a3438", cloth: "#d9c9a4",
};

function backLayer() {
  const g = [];
  // wall paper + pattern
  g.push(`<rect x="0" y="0" width="${W}" height="1190" fill="${C.paper}"/>`);
  g.push(`<g opacity="0.55">${Array.from({ length: 12 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
    const x = c * 128 + (r % 2) * 64 + 20, y = r * 96 + 30;
    return `<path d="M ${x} ${y} q 14 18 0 36 q -14 -18 0 -36 Z M ${x - 18} ${y + 18} q 18 -8 36 0 q -18 8 -36 0 Z" fill="${C.paperPat}"/>`;
  }).join("")).join("")}</g>`);
  // vertical paper seams + a stain
  for (const x of [250, 610, 930]) g.push(`<rect x="${x}" y="0" width="3" height="900" fill="${C.paperDk}" opacity="0.5"/>`);
  g.push(`<path d="M 760 150 q 40 -10 70 6 q 10 30 -16 46" stroke="${C.paperDk}" stroke-width="3" fill="none" opacity="0.5"/>`);
  // wainscot
  g.push(`<rect x="0" y="900" width="${W}" height="290" fill="${C.wain}"/><rect x="0" y="892" width="${W}" height="22" fill="${C.wainHi}"/><rect x="0" y="912" width="${W}" height="6" fill="${C.wainDk}"/>`);
  for (let i = 0; i < 6; i++) { const x = 20 + i * 180; g.push(`<rect x="${x}" y="945" width="150" height="210" rx="6" fill="none" stroke="${C.wainDk}" stroke-width="6"/><rect x="${x + 6}" y="951" width="138" height="8" fill="${C.wainHi}" opacity="0.6"/>`); }
  g.push(`<path d="M 0 892 H ${W}" stroke="${INK}" stroke-width="4"/><path d="M 0 1190 H ${W}" stroke="${INK}" stroke-width="5"/>`);
  // ceiling beam shadow at the top
  g.push(`<rect x="0" y="0" width="${W}" height="70" fill="${C.wainDk}"/><rect x="0" y="66" width="${W}" height="8" fill="${INK}"/>`);
  return g.join("");
}

function floorLayer() {
  const g = [`<rect x="0" y="1190" width="${W}" height="${H - 1190}" fill="${C.floor}"/>`];
  const vx = 540, vy = 620; // vanishing point for the boards
  for (let i = -9; i <= 9; i++) { const xb = 540 + i * 130; g.push(`<path d="M ${vx + (xb - vx) * 0.28} 1190 L ${xb} ${H}" stroke="${C.floorDk}" stroke-width="4"/>`); }
  for (const y of [1290, 1430, 1620, 1860]) g.push(`<path d="M 0 ${y} H ${W}" stroke="${C.floorDk}" stroke-width="2" opacity="0.4"/>`);
  // worn rug under the mirror
  g.push(`<path d="M 520 1480 L 1060 1470 L 1080 1640 L 470 1660 Z" fill="#8e3b2e" stroke="${INK}" stroke-width="5"/><path d="M 545 1500 L 1040 1492 L 1056 1620 L 500 1636 Z" fill="none" stroke="#d6a74a" stroke-width="5" stroke-dasharray="14 10"/>`);
  return g.join("");
}

function windowSet() {
  return obj((f) => {
    // outside: warm sky and blurred roofs
    f.raw(`<g clip-path="url(#winClip)"><rect x="90" y="250" width="290" height="560" fill="${C.sky}"/><circle cx="170" cy="330" r="70" fill="#ffe7a8" filter="url(#soft)"/>
      <g filter="url(#soft4)" opacity="0.85"><path d="M 90 560 L 150 500 L 200 540 L 200 470 L 260 430 L 300 470 L 380 450 L 380 810 L 90 810 Z" fill="${C.roof}"/>
      <path d="M 90 640 H 380 V 810 H 90 Z" fill="#8d5a4e"/>${[110, 160, 230, 300, 340].map((x) => `<rect x="${x}" y="600" width="18" height="26" fill="#f1c77a"/>`).join("")}</g></g>`);
    f.raw(`<path fill-rule="evenodd" d="${box(70, 230, 330, 600)} ${box(92, 252, 286, 556)}" fill="${C.wood}" stroke="${INK}" stroke-width="5"/>`);
    for (const x of [187, 283]) f.raw(`<rect x="${x}" y="252" width="10" height="556" fill="${C.wood}" stroke="${INK}" stroke-width="3"/>`);
    for (const y of [430, 620]) f.raw(`<rect x="92" y="${y}" width="286" height="10" fill="${C.wood}" stroke="${INK}" stroke-width="3"/>`);
    f.raw(`<path d="M 110 270 L 170 270 L 110 360 Z" fill="#fff" opacity="0.25"/><path d="M 300 450 L 360 450 L 300 540 Z" fill="#fff" opacity="0.2"/>`);
    // sill + geranium pot + a tin cup
    f.part(rect(50, 822, 370, 26, 4), C.woodHi, { shade: box(50, 838, 370, 10) });
    f.part(smooth([[300, 760], [350, 760], [342, 822, true], [308, 822, true]]), "#b8613e", { shade: smooth([[300, 760], [316, 760], [316, 822], [308, 822]]) });
    f.raw([[312, 722, 22], [340, 712, 26], [326, 690, 20], [300, 700, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f7a3c" stroke="${INK}" stroke-width="3"/>`).join("") + [[318, 690], [344, 704], [300, 706]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#d8443a" stroke="${INK}" stroke-width="2.5"/>`).join(""));
    f.part(smooth([[130, 790], [160, 790], [158, 822, true], [132, 822, true]]), "#9aa4a8", { shade: box(130, 806, 30, 16) });
    // curtain (half drawn) on the right of the window
    f.part(smooth([[360, 210], [430, 214], [424, 420], [440, 640], [410, 860], [372, 856], [390, 620], [372, 420]]), "#a8443a", { shade: smooth([[360, 210], [380, 214], [372, 420], [390, 620], [372, 856], [380, 856], [400, 620], [392, 420]]), details: [ink(line([[400, 240], [398, 420], [414, 640], [396, 840]]), 2.6, "#7a2e28")] });
    f.raw(`<rect x="40" y="200" width="420" height="14" rx="7" fill="${C.brass}" stroke="${INK}" stroke-width="4"/>`);
  });
}

const bootSide = (f, x, y, k, col, laces = true) => {
  const pts = [[0, -150], [44, -152], [48, -60], [70, -40], [118, -26], [134, -6], [132, 6, true], [0, 6, true]];
  const P = tr(sc(pts, k), x, y);
  f.part(smooth(P), col, { shade: smooth(tr(sc([[0, -150], [16, -150], [16, 6], [0, 6]], k), x, y)), hi: smooth(tr(sc([[28, -140], [38, -140], [38, -64], [28, -70]], k), x, y)), hiCol: light(col, 0.3),
    details: laces ? [ink(line(tr(sc([[44, -120], [30, -110], [44, -96], [30, -86], [46, -72]], k), x, y)), 2, "#e8dcc0")] : [] });
  f.raw(`<rect x="${x}" y="${y + 2 * k}" width="${134 * k}" height="${8 * k}" fill="${INK}"/>`);
};
const lastShape = (f, x, y, k) => f.part(smooth(tr(sc([[0, -40], [30, -52], [70, -40], [110, -22], [130, -6], [126, 8, true], [4, 8, true], [-6, -12]], k), x, y)), "#c99a64", { shade: smooth(tr(sc([[4, 8], [126, 8], [120, -2], [20, -2]], k), x, y)) });

function shelves() {
  return obj((f) => {
    for (const [y, items] of [[430, "boots"]]) {
      f.part(rect(640, y, 400, 22, 3), C.woodHi, { shade: box(640, y + 14, 400, 8) });
      f.raw(`<path d="M 670 ${y + 22} l 20 40 h 8 l -4 -40 Z M 1000 ${y + 22} l -20 40 h -8 l 4 -40 Z" fill="${C.woodDk}" stroke="${INK}" stroke-width="3"/>`);
      f.raw(`<rect x="640" y="${y + 22}" width="400" height="20" fill="#000" opacity="0.12" filter="url(#soft4)"/>`);
      if (items === "boots") { bootSide(f, 660, y, 1.0, "#3a2a26"); bootSide(f, 820, y, 0.92, "#6e4028"); f.part(smooth([[960, y - 70], [1020, y - 70], [1016, y, true], [964, y, true]]), "#9aa0a6", { shade: box(960, y - 70, 18, 70), details: [ink(line([[968, y - 46], [1012, y - 46]]), 2.4, "#6a7076")] }); }
      else { lastShape(f, 660, y - 6, 1.0); lastShape(f, 800, y - 6, 0.9); f.part(smooth([[940, y - 90], [990, y - 96], [1000, y, true], [934, y, true]]), "#d9cfa8", { shade: box(934, y - 90, 16, 90) }); f.raw(`<rect x="944" y="${y - 70}" width="46" height="26" fill="#f6efe0" stroke="${INK}" stroke-width="2.5"/>`); }
    }
    // tool rack + calendar (text in the world: only the year)
    f.part(rect(450, 700, 170, 26, 3), C.woodHi);
    for (const [x, t] of [[470, "hammer"], [510, "awl"], [550, "knife"], [590, "pliers"]]) {
      if (t === "hammer") f.raw(`<rect x="${x}" y="726" width="8" height="90" fill="${C.woodHi}" stroke="${INK}" stroke-width="3"/><rect x="${x - 14}" y="812" width="36" height="20" rx="4" fill="${C.iron}" stroke="${INK}" stroke-width="3"/>`);
      if (t === "awl") f.raw(`<rect x="${x - 6}" y="726" width="18" height="40" rx="8" fill="${C.wood}" stroke="${INK}" stroke-width="3"/><path d="M ${x} 766 L ${x + 6} 766 L ${x + 3} 824 Z" fill="#c9ced2" stroke="${INK}" stroke-width="2.5"/>`);
      if (t === "knife") f.raw(`<path d="M ${x - 4} 726 h 14 v 40 h -14 Z" fill="${C.woodDk}" stroke="${INK}" stroke-width="3"/><path d="M ${x - 6} 766 h 18 q 0 40 -20 52 Z" fill="#c9ced2" stroke="${INK}" stroke-width="2.5"/>`);
      if (t === "pliers") f.raw(`<path d="M ${x - 6} 726 l 4 70 l 6 0 l -2 -70 Z M ${x + 10} 726 l -2 70 l 6 0 l 4 -70 Z" fill="#7a2e28" stroke="${INK}" stroke-width="3"/><path d="M ${x - 4} 796 h 18 l -4 24 h -10 Z" fill="${C.iron}" stroke="${INK}" stroke-width="2.5"/>`);
    }
    f.part(rect(470, 300, 130, 170, 6), "#f4ecd8", { shade: box(470, 446, 130, 24), details: [`<rect x="470" y="300" width="130" height="46" fill="#b23a30"/>`,
      `<text x="535" y="335" font-family="Georgia, serif" font-weight="700" font-size="30" fill="#fff4dc" text-anchor="middle">1906</text>`,
      ...Array.from({ length: 15 }, (_, i) => `<rect x="${484 + (i % 5) * 22}" y="${362 + Math.floor(i / 5) * 26}" width="16" height="16" fill="#d8cdb4"/>`)] });
    f.raw(`<circle cx="535" cy="292" r="6" fill="${C.brass}" stroke="${INK}" stroke-width="3"/>`);
  });
}

function mirror() {
  return obj((f) => {
    // oval wall mirror in a carved frame; the reflection shows the opposite side of the room (window glow)
    f.part(smooth([[690, 560], [770, 590], [800, 720], [770, 860], [690, 890], [610, 860], [580, 720], [610, 590]]), C.brass, { hi: smooth([[640, 600], [690, 578], [740, 600], [690, 592]]), hiCol: "#ecc76a" });
    f.raw(`<clipPath id="mirClip"><ellipse cx="690" cy="725" rx="88" ry="140"/></clipPath>
      <g clip-path="url(#mirClip)"><rect x="590" y="580" width="200" height="300" fill="#a9b2a0"/>
      <rect x="590" y="580" width="200" height="300" fill="${C.paper}" opacity="0.7"/>
      <rect x="610" y="600" width="70" height="150" fill="#f6d7a0"/><rect x="642" y="600" width="6" height="150" fill="${C.wood}"/><rect x="610" y="672" width="70" height="6" fill="${C.wood}"/>
      <rect x="590" y="800" width="200" height="90" fill="${C.wain}" opacity="0.8"/>
      <path d="M 610 600 L 650 600 L 600 700 Z" fill="#fff" opacity="0.35"/><path d="M 740 620 L 770 620 L 700 860 L 680 860 Z" fill="#fff" opacity="0.18"/>
      <ellipse cx="690" cy="725" rx="88" ry="140" fill="none" stroke="#3b3a40" stroke-width="16" opacity="0.18"/></g>
      <ellipse cx="690" cy="725" rx="88" ry="140" fill="none" stroke="${INK}" stroke-width="5"/>`);
    f.raw(`<path d="M 690 548 q -14 -20 0 -34 q 14 14 0 34 Z" fill="${C.brass}" stroke="${INK}" stroke-width="3"/>`);
  });
}

function coatStand(withCoat = true) {
  return obj((f) => {
    // turned-wood stand with the captain's greatcoat and the cap — the story object, already in the room
    f.part(smooth([[930, 560, true], [946, 560, true], [948, 1500, true], [928, 1500, true]]), C.woodDk, { hi: box(934, 570, 4, 920) });
    f.part(smooth([[870, 1500], [1010, 1500], [1000, 1524, true], [880, 1524, true]]), C.woodDk);
    f.part(smooth([[900, 600], [980, 596], [984, 610], [896, 614]]), C.wood);
    if (!withCoat) return;
    // greatcoat hanging (shoulders on the hook, long fall, buttons)
    const coat = [[884, 610], [938, 596], [992, 612], [1016, 700], [1020, 900], [1036, 1260, true], [846, 1268, true], [860, 900], [862, 700]];
    f.part(smooth(coat), PAL.coat, { shade: smooth([[884, 610], [938, 596], [920, 640], [900, 900], [906, 1266], [846, 1268], [860, 900], [862, 700]]),
      details: [ink(line([[944, 640], [950, 900], [944, 1262]]), 3), ...[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${962 - i * 1.5}" cy="${680 + i * 44}" r="6.5" fill="${PAL.gold}" stroke="${INK}" stroke-width="2.5"/>`),
        `<path d="M 906 612 L 966 608 L 960 640 L 912 644 Z" fill="${PAL.collar}"/>`, ink(line([[906, 612], [966, 608]]), 3.4, PAL.red),
        ink(line([[880, 1000], [872, 1240]]), 2.6, shade(PAL.coat, 0.6)), ink(line([[1004, 1010], [1012, 1250]]), 2.6, shade(PAL.coat, 0.6))] });
    // sleeve hanging in front
    f.part(smooth([[990, 640], [1024, 700], [1030, 900], [1004, 960], [986, 950], [998, 880], [990, 720]]), shade(PAL.coat, 0.9), { details: [ink(line([[990, 930], [1026, 932]]), 3.4, PAL.red)] });
    // cap on the top knob
    f.part(smooth([[880, 548], [902, 520], [960, 508], [1004, 520], [1012, 546], [960, 556], [900, 556]]), PAL.capCrown, { details: [ink(line([[884, 540], [960, 524], [1008, 534]]), 3, PAL.red)] });
    f.part(smooth([[890, 552, true], [1006, 548, true], [1004, 574, true], [894, 578, true]]), PAL.capBand);
    f.part(smooth([[960, 572], [1000, 572], [1030, 584], [1022, 594], [962, 586]]), PAL.visor);
    f.raw(`<circle cx="944" cy="563" r="8" fill="#f2f2ee" stroke="${INK}" stroke-width="2.5"/><circle cx="944" cy="563" r="3.5" fill="#222"/>`);
  });
}

function bench() {
  return obj((f) => {
    // low cobbler's bench: top + front apron + legs; on it a boot on a last, leather offcuts, tacks, the oil lamp
    f.part(smooth([[120, 1300, true], [640, 1290, true], [660, 1326, true], [110, 1338, true]]), C.woodHi, { shade: smooth([[110, 1324], [660, 1312], [660, 1326], [110, 1338]]) });
    f.part(smooth([[120, 1336, true], [654, 1324, true], [650, 1420, true], [126, 1432, true]]), C.wood, { shade: smooth([[126, 1400], [650, 1390], [650, 1420], [126, 1432]]),
      details: [`<rect x="180" y="1352" width="150" height="56" rx="5" fill="none" stroke="${C.woodDk}" stroke-width="5"/><rect x="420" y="1348" width="150" height="56" rx="5" fill="none" stroke="${C.woodDk}" stroke-width="5"/>`, dot(255, 1380, 7, C.brass), dot(495, 1376, 7, C.brass)] });
    for (const x of [140, 610]) f.part(smooth([[x, 1428, true], [x + 26, 1426, true], [x + 30, 1560, true], [x + 2, 1562, true]]), C.woodDk);
    lastShape(f, 300, 1294, 1.05);
    bootSide(f, 318, 1250, 0.62, "#6e4028", false);
    f.part(smooth([[420, 1296], [500, 1284], [540, 1292], [520, 1302], [440, 1306]]), C.leather2, { shade: smooth([[420, 1296], [440, 1306], [520, 1302], [480, 1300]]) });
    f.raw([[200, 1300], [214, 1296], [228, 1302], [560, 1292], [575, 1296]].map(([x, y]) => dot(x, y, 3.2, "#5a5a60")).join(""));
    // oil lamp (practical light)
    f.part(smooth([[580, 1290, true], [630, 1290, true], [620, 1270], [590, 1270]]), C.brass);
    f.part(smooth([[592, 1270], [618, 1270], [626, 1220], [605, 1196], [584, 1220]]), "#f8eac0", { hi: smooth([[596, 1222], [604, 1206], [608, 1240], [598, 1250]]), hiCol: "#ffffff" });
    f.raw(`<path d="M 605 1236 q 8 -14 0 -24 q -8 10 0 24 Z" fill="#ffb347"/>`);
  });
}

function frontLayer() {
  // out-of-focus foreground props: a boot, a roll of leather, a hammer handle — cut by the frame, blurred
  const fg = obj((f) => {
    bootSide(f, -30, 1890, 1.7, "#2e2224");
    f.part(smooth([[760, 1760], [1000, 1740], [1110, 1780], [1110, 1920, true], [740, 1920, true]]), C.leather, { shade: smooth([[740, 1860], [1110, 1850], [1110, 1920], [740, 1920]]),
      details: [ink(line([[800, 1780], [1060, 1764]]), 4, shade(C.leather, 0.6)), `<ellipse cx="770" cy="1840" rx="40" ry="80" fill="${C.leather2}" stroke="${INK}" stroke-width="5"/><ellipse cx="770" cy="1840" rx="16" ry="34" fill="none" stroke="${INK}" stroke-width="4"/>`] });
    f.part(smooth([[420, 1940, true], [520, 1760, true], [548, 1774, true], [452, 1950, true]]), C.woodHi);
  });
  return `<g filter="url(#blurFG)">${fg.defs ? "" : ""}${fg.svg}</g>`;
}

function catSleeping() {
  return obj((f) => {
    f.part(smooth([[180, 1600], [240, 1570], [320, 1574], [366, 1604], [360, 1636], [300, 1650], [210, 1646], [170, 1630]]), "#c77a3a", { shade: smooth([[170, 1630], [210, 1646], [300, 1650], [360, 1636], [300, 1632], [210, 1628]]),
      details: [ink(line([[230, 1590], [236, 1616]]), 3, "#9a5a28"), ink(line([[262, 1584], [266, 1612]]), 3, "#9a5a28"), ink(line([[294, 1586], [296, 1612]]), 3, "#9a5a28")] });
    f.part(smooth([[330, 1580], [352, 1556], [362, 1572], [378, 1560], [388, 1590], [370, 1616], [340, 1614]]), "#d2894a", { details: [ink(line([[350, 1596], [360, 1598]]), 3), ink(line([[368, 1596], [378, 1594]]), 3)] });
    f.part(smooth([[170, 1630], [150, 1640], [150, 1660], [200, 1660], [240, 1652]]), "#c77a3a");
  });
}

export function taller(key = "A", o = {}) {
  // o.actor: {svg, defs} placed standing on the rug (E1 animation); o.coat=false: empty coat stand; o.camera: SVG transform
  const v = o.actor ? { svg: "", defs: "" } : voigt(key, "civil", "tired");
  const parts = [windowSet(), shelves(), mirror(), coatStand(o.coat !== false), bench(), catSleeping()];
  const fg = frontLayer();
  const defs = commonDefs + parts.map((p) => p.defs).join("") + v.defs + (o.actor?.defs ?? "") +
    `<clipPath id="winClip"><rect x="92" y="252" width="286" height="556"/></clipPath>
     <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a0" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient>
     <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffcf7a" stop-opacity="0.75"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
     <radialGradient id="vign" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#2a1a2e" stop-opacity="0"/><stop offset="1" stop-color="#2a1a2e" stop-opacity="0.55"/></radialGradient>
     <linearGradient id="warm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb860" stop-opacity="0.16"/><stop offset="1" stop-color="#6a3a6a" stop-opacity="0.12"/></linearGradient>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>
<g transform="${o.camera ?? ""}">
<!-- BACK -->${backLayer()}${floorLayer()}
<!-- sunlight patch on the floor + beam -->
<path d="M 120 1250 L 470 1240 L 700 1600 L 260 1640 Z" fill="#ffd98a" opacity="0.32" filter="url(#soft)"/>
${parts[0].svg}${parts[1].svg}${parts[2].svg}
<!-- LIGHT: window beam (behind the actors) -->
<path d="M 92 250 L 380 250 L 820 1500 L 330 1620 Z" fill="url(#beam)" opacity="0.8" style="mix-blend-mode:screen"/>
${Array.from({ length: 40 }, (_, i) => { const t = (i * 37) % 100 / 100, u = (i * 61) % 100 / 100; const x = 160 + t * 420 + u * 200, y = 330 + t * 1000; return dot(x, y, 1.6 + (i % 3), "#fff6d8", 'opacity="0.7"'); }).join("")}
<!-- MID: contact shadows, coat stand, Voigt, bench, cat -->
<ellipse cx="940" cy="1520" rx="120" ry="18" fill="#2a1a2e" opacity="0.3" filter="url(#soft4)"/>
${parts[3].svg}
<ellipse cx="400" cy="1450" rx="210" ry="26" fill="#2a1a2e" opacity="0.35" filter="url(#soft4)"/>
${o.actor ? "" : `<g transform="translate(108 520) scale(0.97)">${v.svg}</g>`}
<ellipse cx="390" cy="1570" rx="300" ry="24" fill="#2a1a2e" opacity="0.32" filter="url(#soft4)"/>
${parts[4].svg}
<ellipse cx="270" cy="1658" rx="120" ry="12" fill="#2a1a2e" opacity="0.3" filter="url(#soft4)"/>
${parts[5].svg}
<circle cx="605" cy="1220" r="170" fill="url(#lampGlow)" style="mix-blend-mode:screen"/>
${o.actor ? o.actor.svg : ""}
<rect width="${W}" height="${H}" fill="url(#warm)"/>
<!-- FRONT (blurred) -->${fg}
</g>
<rect width="${W}" height="${H}" fill="url(#vign)"/>
<rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.7"/>
</svg>`;
  return { svg, W, H };
}
