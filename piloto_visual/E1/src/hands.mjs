// E1 hands — cartoon 4-finger hands designed as separate lobes (fingers, palm, thumb, glove cuff), wrist at 0,0
// pointing +x. The same shapes serve bare skin (civilian) and white gloves (captain: cuff flare + two stitch lines).
import { smooth, line, tr, rot, sc, ink, INK, shade, mix, capsule } from "./kit.mjs";

const PALM = [[-2, -16], [20, -20], [34, -19], [41, -8], [41, 8], [33, 17], [16, 19], [-2, 16]];
// finger specs: [baseX, baseY, angle, length, width]; thumb separately
export const HANDS = {
  open:    { fingers: [[33, -13, -26, 27, 13], [39, -4, -6, 30, 13], [39, 6, 13, 27, 12.5], [32, 14, 33, 21, 11]], thumb: [12, -16, -80, 23, 13], palm: PALM, thumbFront: false },
  relaxed: { fingers: [[33, -12, 16, 24, 13], [38, -3, 30, 26, 13], [37, 7, 44, 22, 12.5], [30, 14, 58, 18, 11]], thumb: [14, -15, -24, 22, 13], palm: PALM, thumbFront: true },
  flat:    { fingers: [[33, -12, -8, 29, 13], [39, -3, -2, 31, 13], [38, 6, 4, 29, 12.5], [32, 14, 10, 23, 11]], thumb: [14, -16, -40, 22, 13], palm: PALM, thumbFront: false },
  fist:    { fingers: [], knuckles: true, thumb: [12, -14, 8, 30, 14], palm: [[-2, -18], [22, -22], [44, -20], [54, -9], [55, 8], [46, 20], [20, 22], [0, 16]], thumbFront: true },
  grip:    { fingers: [], knuckles: true, thumb: [10, -16, -30, 26, 14], palm: [[-2, -18], [22, -22], [44, -20], [54, -9], [55, 8], [46, 20], [20, 22], [0, 16]], thumbFront: true, gripGap: true },
  pinch:   { fingers: [[33, -12, -62, 17, 12.5], [38, -2, 40, 22, 13], [36, 7, 56, 19, 12.5], [30, 14, 70, 16, 11]], thumb: [14, -16, -30, 26, 13], palm: PALM, thumbFront: true },
  point:   { fingers: [[38, -12, -4, 34, 12.5]], knuckles: true, thumb: [12, -14, 8, 28, 14], palm: [[-2, -18], [22, -22], [44, -20], [54, -9], [55, 8], [46, 20], [20, 22], [0, 16]], thumbFront: true },
  hip:     { fingers: [], knuckles: true, thumb: [12, -12, 30, 26, 13], palm: [[-2, -18], [24, -22], [46, -18], [52, -6], [52, 10], [42, 20], [18, 21], [0, 16]], thumbFront: false },
};
export const HAND_NAMES = { open: "abierta", relaxed: "relajada", flat: "plana (alisar)", fist: "puño", grip: "agarre (visera, sable)", pinch: "pinza (botón, visera)", point: "señalar", hip: "puño en cadera" };

/**
 * draw a hand into Figure f. w: wrist point, deg: direction, k: scale, col: fill, glove: bool,
 * flip: mirror across the hand axis (the other hand / palm up)
 */
export function drawHand(f, kind, w, deg, k, col, glove = false, flip = false) {
  const H = HANDS[kind];
  const M = (pts) => tr(rot(sc(pts, k, flip ? -k : k), deg), w[0], w[1]);
  const dark = shade(col, glove ? 0.84 : 0.8), lineCol = mix(col, INK, 0.55);
  const parts = [];
  for (const [x, y, a, L, wd] of H.fingers) parts.push({ d: smooth(M(capsule([x, y], a, L, wd))), fill: col, shade: smooth(M(capsule([x, y + wd * 0.18], a, L * 0.96, wd * 0.45))) });
  const thumb = { d: smooth(M(capsule([H.thumb[0], H.thumb[1]], H.thumb[2], H.thumb[3], H.thumb[4]))), fill: col };
  if (!H.thumbFront) parts.push(thumb);
  const palmDetails = [];
  if (H.knuckles) { // curled fingers: three separations on the front edge + the fold where the fingers tuck in
    for (const y of [-8, 1, 10]) palmDetails.push(ink(line(M([[45, y], [54, y + 0.5]])), 2.4 * k, lineCol));
    palmDetails.push(ink(line(M([[42, -17], [39, 0], [42, 17]])), 2.2 * k, lineCol));
  }
  if (glove) palmDetails.push(ink(line(M([[6, -7], [28, -9]])), 2 * k, mix(col, INK, 0.35)), ink(line(M([[6, 3], [28, 3]])), 2 * k, mix(col, INK, 0.35)));
  parts.push({ d: smooth(M(H.palm)), fill: col, shade: smooth(M([[-2, 8], [20, 12], [40, 6], [40, 16], [16, 20], [-2, 16]])), details: palmDetails });
  if (H.thumbFront) parts.push(thumb);
  if (glove) parts.push({ d: smooth(M([[-16, -21], [2, -22, true], [4, 22, true], [-16, 23]])), fill: shade(col, 0.94), details: [ink(line(M([[-12, -18], [-12, 20]])), 1.8 * k, mix(col, INK, 0.3))] });
  for (const p of parts) f.part(p.d, p.fill, { shade: p.shade, shadeCol: dark, details: p.details, inner: 2.8 * k });
}
