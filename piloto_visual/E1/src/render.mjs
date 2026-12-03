// E1 render helpers: SVG -> PNG with headless Chrome (one process per image, run in parallel batches).
import { writeFileSync, mkdirSync } from "node:fs";
import { execFile } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
export const OUT = resolve(HERE, "../render");
mkdirSync(OUT, { recursive: true });
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const html = (svg) => `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#000}svg{display:block}</style></head><body>${svg}</body></html>`;

/** render one svg to png at path (async) */
export function toPNG(svg, w, h, pngPath, keepSvg = true) {
  const hp = pngPath.replace(/\.png$/, ".html");
  writeFileSync(hp, html(svg));
  if (keepSvg) writeFileSync(pngPath.replace(/\.png$/, ".svg"), svg);
  return new Promise((ok, ko) => execFile(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--allow-file-access-from-files",
    `--window-size=${w},${h}`, `--screenshot=${pngPath}`, "file:///" + hp.replace(/\\/g, "/")], (e) => (e ? ko(e) : ok(pngPath))));
}
export const png = (name, svg, w, h) => toPNG(svg, w, h, resolve(OUT, `${name}.png`));

/** render many frames with a bounded number of parallel Chrome processes */
export async function frames(list, w, h, dir, par = 6) {
  mkdirSync(dir, { recursive: true });
  let i = 0;
  const worker = async () => { while (i < list.length) { const k = i++; await toPNG(list[k](), w, h, resolve(dir, `f${String(k).padStart(4, "0")}.png`), false); } };
  await Promise.all(Array.from({ length: par }, worker));
}
