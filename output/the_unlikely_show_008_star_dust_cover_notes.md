# #008 Star Dust — covers (channel standard E15, CANAL §12b)

## Candidate phrases

| Phrase | Words / lines | Faithful? | Curiosity without context | Decision |
|---|---|---|---|---|
| "STENDEC?" | 1 / 1 | yes | opaque on its own | rejected (rule: 3–6 words) |
| "LOST FOR 53 YEARS" | 4 / 2 | **no**: 53 only counts to 2000; climbers found the engine in 1998 (51 years) — discovery dates are disputed | high | rejected (unverified figure) |
| "THE MOUNTAIN GAVE IT BACK" | 5 / 2 | metaphor; repeats the title and suggests a whole plane | high | rejected |
| **"ITS LAST WORD: / STENDEC?"** | 4 / 2 | **yes**: STENDEC ended the last message (UK report 1947); its meaning is unknown | high: a word nobody knows + "last" | **MAIN** |
| **"GONE FOR / 50 YEARS"** | 4 / 2 | **yes**: 1947 → 1998/2000 is 51–53 years, so "50 years" is true as a round floor | high with the climber and the engine | **ALTERNATIVE** |

Why the main one: it complements the title (which is about the mountain) instead of repeating it, and it carries the
mystery the Short ends on. The alternative tells the other half (the discovery) with a face + key object (memory X22).

## Designs

- **Main** — `covers/008/MAIN_last_word.json`: shot 15 (final), frame 1338, low cover camera: the Merlin half buried in
  the snow in the lower half, the Morse lights of STENDEC glowing above it; text in the top third, "STENDEC?" in yellow.
  No person (the engine is the protagonist). Never a whole plane.
- **Alternative** — `covers/008/ALT_gone_50_years.json`: shot 8 (climbers), frame 880, cover camera close on the climber
  kneeling behind the engine with a surprised face; "50 YEARS" in red.

Text drawn by code (`src/cover/CoverText.tsx`), never by an image generator.
