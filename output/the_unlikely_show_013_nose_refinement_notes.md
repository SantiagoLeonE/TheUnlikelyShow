# #013 — Nose refinement: variant C (proposal) — notes

- **Sheet:** `output/the_unlikely_show_013_nose_refinement_sheet.png` (1500x2572).
- **Status:** proposal for the user's review together with script V1. **Not used in any character, shot or cover.** LV-1 stays
  frozen (E0/E1 checked with `sha256sum -c CONGELADO_V1.sha256`: OK; `shorts-caricatura/src/lv1/` identical to the originals).
- **Code (study only):** `shorts-caricatura/src/videos/emu/nose_study/people_nose.mjs` (copy of #012 `hodges/people.mjs` with a
  single `drawNose()` that draws A, B or C via `L.noseVar`, plus a profile head for the sheet), `nose_sheet.mjs`, render
  `node scripts/stills_013_nose.mjs`.

## What the sheet shows
1. One man, large, in **front / 3/4 / profile**, columns **A** (LV-1, used in #011–#012), **B** (#012 proposal), **C** (new).
2. A woman (LV-1 per-look narrowing 0.85) and an older man with a moustache, in 3/4 and profile.
3. **Phone size:** the whole figure small, 3/4 and front.
4. **Overlay:** the three contours on the same face (A red dashed, B orange dotted, C plum solid).

Head, eyes, brows, mouth, ears, hair, contour, palette, expression and body are the same in every column: only `drawNose()` changes.
The profile head is new for the sheet (the production rig has no profile body view); it is identical in A/B/C and built from the
LV-1 master profile (E1 `headProfile`).

## Why B was not enough
B scales the same LV-1 piece (~0.84 front, 0.78 projection in 3/4). It keeps every trait that makes the nose loud: the bridge
starts between the upper eyelids, the big lower lobe, the saturated pink fill and the tip that breaks the cheek contour in 3/4.
At phone size A and B read almost the same.

## What changed in C (measured on the control points)

| Parameter | A (LV-1) | B | **C** | C / A |
|---|---|---|---|---|
| Front: height × width (head units) | 98 × 72 | 82 × 60 | **57 × 48** | 0.58 × 0.67 |
| Front: area | 1.00 | 0.71 | **0.39** | −61 % |
| 3/4: area | 1.00 | 0.67 | **0.42** | −58 % |
| 3/4: tip beyond the cheek contour | ~16 | ~0 (tangent) | **~5** | slight break, no tangency |
| Profile: projection beyond the face line | 64 | 50 | **~26** | 0.4 |
| Profile: area | 1.00 | 0.67 | **0.22** | −78 % |
| Bridge start | eye line (y −24) | y −18 | **below the eyes (y +4)** | eyes free |
| Nostrils | big shaded lower lobe | same | **two small curved marks** (one in 3/4/profile) | simpler |
| Fill | `#e49a80` (pink) | same | **45 % blended toward the skin** | belongs to the face |
| Outline | inner 4.5 | 4.5 | **3.8** (inner line; the face silhouette stays 13) | lighter, LV-1 §2 rule kept |

1. **Less frontal projection:** in profile the tip comes out ~40 % of A; in 3/4 it breaks the cheek line only slightly (a cartoon
   nose that still reads, without the "hook" of A/B). The tip is moved off the contour on purpose to avoid a tangency.
2. **Less volume:** ~0.4 of the area of A in front and 3/4.
3. **Narrower:** 2/3 of A's width at the nostrils.
4. **Tip integrated:** a rounded tip with a small highlight; the shade is a thin crescent instead of a big lobe.
5. **Simplified nostrils:** short curved marks in a darker version of the nose colour, not plum blobs.
6. **Harmony:** the eyes no longer have a nose rising between them; brows and eyes regain the expression work (LV-1 §3: "the brows
   do the expressive work").
7. **Still a caricature:** the nose is a separate, outlined, coloured shape with highlight and shade; it is not a realistic dot.

## Per-look factor
`noseK` (0.85 women, 0.8 kids in #012) now acts at half strength in C (k = 0.5 + 0.5·noseK), so women keep a slightly narrower nose
without becoming a different design.

## If the user approves C
- It would be applied as a **production parameter** in the #013 people copy (`noseVar: "C"` for every look), documented as an
  independent visual evolution (candidate **LV-1.1**, nose only). LV-1, E0, E1 and their checksums are not touched.
- The cast sheet (X34) of #013 is the next check: C in all poses and expressions, plus a phone-size test of a real shot.
- No other trait is changed under this proposal (no automatic LV-2).
