# QA — The Unlikely Show #015 · Harrison Okene

- **Final file:** `output/the_unlikely_show_015_harrison_okene.mp4` · sha256 `9fa6e2fe633112317c78e1b090210d7d65499ca61a248122d29e5e2a5b1a7551`
- **Date:** 2026-12-14 · **Status:** produced, **pending the user's review** (not approved, not published).
- Claude cannot listen: the listening check of voice (incl. the pronunciation of «Okene»), mix, SFX and music is the user's.

## 1. Technical validation (E12/E13)
| Check | Result |
|---|---|
| Format | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz stereo, 41.13 s |
| Frames | 1,234 counted = 1,234 expected; full decode without errors; 0 black, 0 frozen; render log clean (exit code not trusted) |
| Glitch detector (14 declared shot starts) | **0 suspicious, 0 isolated jumps** on the final MP4 (a lamp flicker at f441 found in the QA copy was made continuous before the final render) |
| Camera (subtitle-free copy, 0.25 scale) | **84.8 % moving frames**, 10 movements; `medir_30fps.py` lists 1 "cut" at f444 = the lamp of the first toilet dying (planned light change inside a shot, not a hard cut); 0 hard cuts |
| One-frame view/mirror changes | 0 by design (X42) |

## 2. Narration
- One ElevenLabs generation (connector, Brad `Dslrhjl3ZpzrctukrQSN`, `eleven_v4`, text = approved V2 exactly): estimate 621 = **621 credits**; account
  counter 1,906 → 2,527 / 10,000 (checked after the generation; 7,473 left).
- Unedited take: 40.8 s file, speech 0.03–40.64 s; 2.76 w/s incl. pauses; sentence pauses 0.48–0.57 s; **pause after «bodies.» 0.57 s**, **in
  «hammering…» 0.51 s** (both kept).
- Whisper small.en without prompt heard the V2 text word for word except **«Okene» → «O 'Keen»**: Brad says it in two syllables (≈ "oh-KEEN"),
  probably anglicised. The correct pronunciation is not documented in the sources read — **for the user's listening**; no second take (rule).
- Word timings: Whisper + waveform silences (X45); ElevenLabs timestamps kept only as reference.

## 3. Mix (measured)
| Measure | #015 | Target |
|---|---|---|
| MP4 loudness / true peak | **−14.4 LUFS / −1.3 dBTP**, LRA 2.1 LU (WAV −14.3 / −2.6) | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band, WAV) | 16.5 / 18.0 / 13.1 dB | 12–18 / ~17 / 12–16 |
| Phone simulation (HP 250 Hz) | music 17.9 dB | ≤ 18 |
| Word margin (400 ms, mix report, WAV) | median 12.0, **min 6.4 dB** («and») | ≥ 6 |
| Word margin (MP4 stems, check_audio) | median 12.7, **min 7.9 dB** («to») | ≥ 6 |
| Bed continuity | 14 pauses, **0 interruptions**, 0 % of speech under −50 dBFS | 0 |
| Declared musical silence | inside «hammering…» (22.79 s) → «struck» (23.71 s): the three distant knocks + ambience carry it | 1, declared |
| X21 | knocks in the 0.51 s gap after «hammering…»; strikes on «struck the hull to answer» | — |
Corrections: first mix had «for» at 5.1 dB (diver's exhaust bubbles) → bubbles moved into the voiceless pauses; final motif softened (FINAL_DIP 3 dB).
Note: the MP4 true peak (−1.3) is higher than #011–#014 (−2.2/−2.4) after AAC; still within ≤ −1.

## 4. Subtitles
23 English cues, 1–2 lines, high band (y = 330), from the corrected word timings; `.srt` exported. No figures on screen, nothing duplicated (E11).
The hook's hand is in the middle band, never under a cue.

## 5. Content checks
- Narration = approved V2 (112 words). No «72 hours», no cause, no «11 bodies».
- Hook: the hand belongs to a visible living man (arm, shoulder, face at the doorway); no loose hand; no blood, no bodies.
- FIRST toilet → swept → corridor → SECOND toilet next to the officer's cabin (air pocket there, not in the first). Room rotates, water stays horizontal.
- Panels: gripped, pulled off, laid on the water, he climbs on, they dip. Hammering: no diver answer, no causality.
- Rescue: hot water + oxygen → helmet + harness → bell (transfer capsule, hatch closes) → bell rises → mated to the separate deck chamber → decompression
  (gauge without numbers). He never swims up.
- E17: nose C on every human (cast sheet `the_unlikely_show_015_cast_sheet.png`). E18: see `_visual_decisions.md` and audit §E18.
