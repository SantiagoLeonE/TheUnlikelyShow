# QA — The Unlikely Show #016 · The Great Stink of London (1858)

- **Final file:** `output/the_unlikely_show_016_great_stink.mp4` · sha256 `328f6308b47bad9c05e3648c360833bd0a4a624ddfbd583d134a13ea6ec6e76d`
- **Date:** 2026-12-15 · **Status:** produced, **pending the user's review** (not approved, not published).
- Claude cannot listen: the listening check of voice, mix, SFX and music is the user's.

## 1. Technical validation (E12/E13)
| Check | Result |
|---|---|
| Format | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz stereo, 46.7 s |
| Frames | 1,401 counted = 1,401 expected; full decode without errors; 0 black, 0 frozen; render log clean (exit code not trusted) |
| Glitch detector (11 declared shot starts) | **0 suspicious, 0 isolated jumps** on the final MP4. The previous final had 1 at f684 (22.80 s): the E→F dissolve ended with F at 93 % and the street vanished in one frame → all dissolves now complete 1.5 frames before the previous shot drops; re-rendered |
| Camera (subtitle-free copy, 0.25 scale) | **85.8 % moving frames** (first measure 54.6 % → slow shots sped up), **0 hard cuts**; mean brightness 0.50 (no dark scene) |
| One-frame view/mirror changes | 0 by design (X42) |

## 2. Narration
- One ElevenLabs generation (connector, Brad `Dslrhjl3ZpzrctukrQSN`, `eleven_v4`, text = approved V2 exactly): estimate 672 = **672 credits**;
  account counter 2,527 → **3,199 / 10,000** (checked after; 6,801 left).
- Unedited take: 46.4 s file, speech 0.06–46.21 s; 2.32 w/s incl. pauses (slower than #015's 2.76); sentence pauses 0.54–0.68 s.
- Whisper small.en without prompt heard the V2 text **word for word** (only «eighteen» written as «18»). No pronunciation flags.
- Word timings: Whisper + waveform silences (X45); ElevenLabs timestamps kept as reference (`voz_016/elevenlabs_words.json`).

## 3. Mix (measured)
| Measure | #016 | Target |
|---|---|---|
| MP4 loudness / true peak | **−14.2 LUFS / −2.3 dBTP**, LRA 1.7 LU (WAV −14.2 / −2.6) | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band, WAV) | 16.2 / 17.6 / 14.2 dB | 12–18 / ~17 / 12–16 |
| Phone simulation (HP 250 Hz) | music 18.4 dB | ≤ 18 (0.4 dB over: borderline, for the listening check) |
| Word margin (mix report, WAV) | median 12.6, **min 7.1 dB** («but») | ≥ 6 |
| Word margin (MP4 stems, check_audio) | median 13.8, **min 8.6 dB** («sewage», «from») | ≥ 6 |
| Bed continuity | 15 pauses, **0 interruptions**, 0 % of speech under −50 dBFS | 0 |
| Declared musical silence | inside «cholera.» (21.96 s) → «Interceptor» (22.79 s): street ambience + a hoof stamp carry it | 1, declared |
| X21 | one hoof stamp (+ a lighter one) in the 0.60 s gap after «cholera.» | — |

## 4. Subtitles
26 English cues, 1–2 lines, high band (y = 330), from the corrected word timings; `.srt` exported. No figures drawn on screen (no world text with
numbers), nothing duplicated (E11).

## 5. Content checks (the user's V2 brief)
- Narration = approved V2 (107 words). Hook and the 18 days kept (first reading 15 Jul → Act 2 Aug 1858).
- **Chemical curtains:** not in the narration and **not shown** (curtains in the committee room are dry decor; the action is shutting the casements).
- **Old system:** existing rain drains (rain falls first, blue water runs grate → sewer → Thames) and then the cistern toilet's sewage runs the same
  route (brown) — a transformation of an existing network, one legible path, no crossing pipes.
- **Interceptors:** catch the old drains before the river and carry the sewage east, out of frame, **always brown**; no treatment works, no clean outfall.
- **Board:** Bazalgette (chief engineer, sober, generic face) blows dust off the earlier plans and unrolls the interceptor plan; the secretary lays the
  sealed Act on the **Board's** table. No money bag, no Bazalgette building alone (the works show five navvies + a foreman).
- **Miasma:** a doctor points at the air; people cover their faces; faint haze only; no microbes, no personified smell.
- **1866:** schematic map; the network lights west → east; **one** eastern district north of the river hatched, the rest of the east lit. No figures.
- **Water:** a public drinking fountain on the street (mains water), the woman fills a jug, a child drinks from the chained cup; **nobody drinks from
  the Thames**, the water does not come from a sewer.
- **Westminster 1858:** only the river front, partial framing; **no clock tower, no Victoria Tower, no bridge, no Victoria Embankment anywhere**
  (the optional Embankment time jump was left out to avoid any anachronism).
- **E17:** nose C on every human (cast sheet `output/the_unlikely_show_016_cast_sheet.png`). **E18:** see `_visual_decisions.md` and
  `output/the_unlikely_show_016_e18_phone_check.jpg`.
