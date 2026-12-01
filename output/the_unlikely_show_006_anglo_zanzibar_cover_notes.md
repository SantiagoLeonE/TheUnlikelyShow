# Short #006 — cover notes (standard E15, CANAL §12b)

## Candidate phrases

| # | Phrase | Words / lines | Curiosity | Small-size reading | Fact check | Complements the title? |
|---|---|---|---|---|---|---|
| A (user) | **OVER BEFORE / 10 A.M.** | 4 / 2 | high: "what was over?" — the picture answers (a clock at 9:40, a war) | very good | true: fire ceased ~9:40 (Historic UK; Patience 1994); even the longest estimate (45 min from 9:00) ends before 10 a.m. Turki's "10:20" is an evident erratum (same paragraph: "around forty minutes") | yes: does not repeat the title, adds the time |
| B (user) | **A WAR IN / 38 MINUTES** | 5 / 2 | high, but it is the title's own idea | very good | the most-cited figure (9:02–9:40); sources range 37–45 min, so it is the editorial number, not an exact measure | partly repeats the title |
| C (Claude) | STARTED 9:02. / OVER 9:40. | 4 / 2 | medium (needs a second read) | good | 9:02 relies on Patience (1994) via secondary sources | yes |

**Choice:** main = **A "OVER BEFORE 10 A.M."** on the clock image (the clock showing 9:40 with the red arc makes the
phrase instant, it is fully accurate and it complements the title instead of repeating it). Alternative = **B "A WAR IN
38 MINUTES"** on the burning palace (strongest action image; keeps the approved editorial number). C was dropped:
two times in one line read slower at thumbnail size.

## Files

- `the_unlikely_show_006_anglo_zanzibar_cover.png` / `.jpg` (main): `ZanzibarCover`, shot 18 (final), frame 1460,
  cover camera close on the tower clock; props `shorts-caricatura/covers/006/MAIN_clock_before10.json`.
- `the_unlikely_show_006_anglo_zanzibar_cover_ALT.png` / `.jpg`: shot 12 (palace), frame 866, cover camera from the
  water; props `shorts-caricatura/covers/006/ALT_palace_38min.json`.
- Legibility sheet: `shorts-caricatura/covers/006/cover_check_final.jpg` (full, 216x384, 108x192).

## QA

2160x3840 both; JPG 0.48 / 0.70 MB (< 2 MB); text drawn by code (`src/cover/CoverText.tsx`), white with black outline,
key words yellow / red; both read at 108x192; text inside the safe margins; MP4 unchanged (byte-identical to
`out/tus006_final_v2.mp4`); the covers are not inserted into the video (first-second hook unaffected).

An earlier version of the palace cover (from behind the gunboats) was rejected: the Sparrow's hull filled the left of
the frame and the battle haze flattened the palace (`covers/006/A_before10.png`, kept for reference).
