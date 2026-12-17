# The Unlikely Show #017 — Mars Climate Orbiter (1999) — SCRIPT V2

- **Status:** V2 for the user's review. Text = the user's consolidated version (review of 2026-12-16). **No narration generated, ElevenLabs not
  consulted, no credits used.** V1 kept unchanged (`…_script_v1.md`).
- **Voice (planned):** Hey Its Brad (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, **one** generation after explicit approval (check `account_get_usage`
  first). Last known counter: 3,199 / 10,000 after #016 (≈ 6,801 left; not re-checked). This script: 687 characters.
- Research: `INVESTIGACION_017_MARS_CLIMATE_ORBITER.md` (approved by the user) · Preproduction (corrected): `output/the_unlikely_show_017_mars_climate_orbiter_preproduction.md`.

## Aprendizajes aplicados
Los mismos del V1 (§«Aprendizajes aplicados» de `…_script_v1.md`: resultado + causa en la frase 1, rigor por encima del golpe, diferencia con el #003,
trayectoria doble como hilo, insertos sencillos, interiores habitados X49, E17/E18, acciones de cuerpo completo, cámara desde el diseño X41,
presupuesto de Brad X18, mezcla con silencio declarado X21). Cambios del V2, todos de precisión:
1. **AMD explicado con su función real:** los disparos descargaban las ruedas de reacción y, de paso, empujaban la trayectoria (MIB pp. 6, 17).
2. **Unidad exacta:** «pound-force seconds» frente a «newton-seconds» (MIB p. 16), y «ground software» (el error estaba solo en tierra, MIB p. 17).
3. **Sin «only in emails»:** «never formally logged» = no se usó el procedimiento formal ISA (MIB pp. 13, 21).
4. **«Its path passed… too low»:** la comparación es de la trayectoria y del paso más cercano (≈ 170 km por debajo de lo planeado, MIB p. 7).
5. **«NASA's takeaway»:** resumen fiel de Weiler (30-sep-1999), sin presentarlo como cita literal ni como veredicto de la junta.

## Hook (kept)
**«NASA lost a spacecraft at Mars because one file used pounds instead of metric.»** — result, cause and contradiction in sentence 1 (V1 table:
34/35). The «416 million miles» contrast stays as visual development (frame 0 and the approach), not as narration.

## Script (spoken text)

> NASA lost a spacecraft at Mars because one file used pounds instead of metric.
>
> Mars Climate Orbiter studied Martian weather.
>
> Tiny thruster bursts unloaded its reaction wheels, nudging its path.
>
> Ground software reported those nudges in pound-force seconds.
>
> Navigators expected metric newton-seconds, as the rules required.
>
> Each nudge therefore counted as less than a quarter of its real effect.
>
> The errors piled up for months. Warnings surfaced, but were never formally logged.
>
> In September 1999, it fired its engine and slipped behind Mars.
>
> Its path passed about a hundred miles too low. It never called home again.
>
> NASA's takeaway? The error wasn't the problem. Failing to catch it was.

**Words:** **109 written** (`wc -w`, hyphenated words count as one; per sentence 14 · 6 · 10 · 8 · 8 · 13 · 13 · 11 · 14 · 12) ·
**≈ 110 spoken** («1999» → «nineteen ninety-nine»; «pound-force», «newton-seconds», «ninety-nine» spoken as written).
**Characters:** **687** (sentences joined with single spaces; 678 without the separators) → ≈ 690 credits.
**Estimated duration with Brad** (range of the last takes, X18): 110 / 2.76 w/s = **39.9 s** (#015) · 110 / 2.38 = **46.2 s** (#013/#014) ·
110 / 2.32 = **47.4 s** (#016) → + ~0.6 s tail → **≈ 40–48 s** (target 40–46 s). The V2 is 38 characters longer than the V1 and has more
syllable-dense terms («reaction wheels», «pound-force seconds», «formally logged»): expect the upper half of the range.
**Spare cut** if the take runs > 49 s: «In September 1999,» → «Then», cut in a measured silence (≈ −1.3 s). Never a second generation.

## Fact check per sentence
| # | Text | Words | Source (research §8, MIB = Phase I report 10-nov-1999) | Level | Note |
|---|---|---|---|---|---|
| 1 | NASA lost a spacecraft at Mars because one file used pounds instead of metric. | 14 | MIB p. 16 root cause (ground software file in English units instead of metric); JPL 99-083 | D | «pounds» clarified as pound-force seconds in sentence 4; «because» = the single root cause |
| 2 | Mars Climate Orbiter studied Martian weather. | 6 | MIB p. 6 («first interplanetary weather satellite»); press kit p. 3 | D (mission) / **see note** | **Rigor note:** the orbiter was lost on arrival and never began its science mission, so «studied» can be read as «it did study». Safer, same idea: **«Mars Climate Orbiter was built to study Martian weather.»** (+3 words, ≈ +1 s) or «Mars Climate Orbiter was headed there to study the weather.» Kept as the user wrote it until the user decides |
| 3 | Tiny thruster bursts unloaded its reaction wheels, nudging its path. | 10 | MIB pp. 6, 17 (AMD: thruster firings to keep the reaction wheels unsaturated; each changes velocity) | D | |
| 4 | Ground software reported those nudges in pound-force seconds. | 8 | MIB pp. 16–17 (SM_FORCES → AMD file in lbf·s; mismodeling only in the ground software) | D | «nudges» = the impulse of each firing |
| 5 | Navigators expected metric newton-seconds, as the rules required. | 8 | MIB pp. 6, 16 (SIS required N·s; modelers assumed metric) | D | «the rules» = the Software Interface Specification |
| 6 | Each nudge therefore counted as less than a quarter of its real effect. | 13 | MIB pp. 13, 16 (effect on the trajectory underestimated by 4.45 → ≈ 22 %) | D | «real effect» matches the board's wording («effect on the spacecraft trajectory») |
| 7 | The errors piled up for months. Warnings surfaced, but were never formally logged. | 13 | MIB p. 7 (small errors over the journey); p. 13 (residuals «only informally reported», discrepancies not resolved); p. 21 (e-mail instead of the ISA process) | D | «never formally logged» = not raised through the formal ISA anomaly process; part of contributing cause 5 |
| 8 | In September 1999, it fired its engine and slipped behind Mars. | 11 | MIB p. 13 (engine start 09:00:46 UTC; occultation 09:04:52 UTC, 49 s early) | D | the occultation itself was planned |
| 9 | Its path passed about a hundred miles too low. It never called home again. | 14 | MIB p. 7 («approximately 170 kilometers lower than planned» ≈ 105 mi); p. 13 (signal never reacquired) | D | «about»; reconstructed value; fate not stated |
| 10 | NASA's takeaway? The error wasn't the problem. Failing to catch it was. | 12 | E. Weiler, NASA Associate Administrator for Space Science, JPL 99-083 / NASA 99-113 (30-sep-1999); consistent with MIB p. 7 | D (faithful summary, not a quote) | not presented as the board's verdict nor as a literal quote |

**Kept out of the narration:** SM_FORCES / AMD names (world text only), 10–14×, the asymmetric wing as cause (visual), TCM-5, 226/150–170/110/57/80 km,
49 s, the 4.45 factor as a number, cost, company names, Mars Polar Lander, «barbecue» mode, burned-up vs solar orbit.

## Delivery notes
Clear and slightly wry on 1 («pounds instead of metric»). Explanatory on 3–6, with a short beat after «pound-force seconds.» so the two units are heard
as a pair. Tense on 7–8; **written pause** after «slipped behind Mars.» (declared musical silence + signal click, X21). Quiet on «It never called home
again.» Dry and firm on 10, small pause after «takeaway?». If Whisper mishears «pound-force» / «newton-seconds», the subtitles keep the script text.
