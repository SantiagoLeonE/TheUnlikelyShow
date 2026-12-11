# QA — The Unlikely Show #013 · Emu War

- **Final file:** `output/the_unlikely_show_013_emu_war.mp4` · sha256 `52c54d9538847b102d08abad97af50c373af998ee6188d112ca319e20deffb7e`
- **Date:** 2026-12-11 · **Status:** produced, **pending the user's review** (not published).
- Claude cannot listen: the listening check of voice, mix, gunfire and music is the user's.

## 1. Technical validation (real render validation, E12/E13)

| Check | Result |
|---|---|
| Format | 1080x1920, 30 fps, H.264 `yuv420p` (limited range), AAC 48 kHz stereo, 45.13 s |
| Frames | 1,354 counted = 1,354 expected; full decode without errors; 0 black, 0 frozen |
| Render log | no `Error` / `FFmpeg quit` (validated by `scripts/validate_render.py`, not by the exit code) |
| Glitch detector (full frame, 15 declared shot starts) | **0 suspicious, 0 isolated jumps** (v2 had 1: the case vanishing onto the truck at 30.77 s → fixed with a continuous hand-over) |
| Camera (subtitle-free copy, `medir_30fps.py`) | **89.0 % moving frames**, 0 hard cuts, 13 movements (first pass 74.4 % → constant-speed travel added to 7 shots) |
| One-frame view/mirror changes | 0 by design (X42): no person changes view or flip inside a shot; the truck turns round only off-screen |

## 2. Narration
- One ElevenLabs generation (Brad, `eleven_v4`, connector): 666 credits (estimate 666). Unedited take: 44.8 s.
- Whisper (no prompt) heard the V2 script word for word: 0 mismatch blocks. Timing = Whisper + waveform snap (X45);
  ElevenLabs timestamps kept only as a reference (`voz_013/elevenlabs_words.json`).
- Pace 2.38 w/s incl. pauses; per sentence 2.48–3.31 w/s. Sentence pauses 0.45–0.85 s; the scripted pauses: after «birds…» 0.47 s,
  after «fire…» 0.51 s (the burst sits there), after «called it…» 0.31 s.

## 3. Mix (measured)

| Measure | #013 | Target |
|---|---|---|
| MP4 loudness / true peak | **−14.3 LUFS / −2.2 dBTP**, LRA 2.4 LU | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band) | 16.1 / 17.7 / 15.6 dB | 12–18 / ~17 / 12–16 |
| Phone simulation (HP 250 Hz) | music 18.0 dB | ≤ 18 |
| Word margin (400 ms method, MP4 stems) | median 14.3 dB, **min 7.1 dB** («the») | ≥ 6 |
| Bed continuity | 18 pauses, **0 interruptions**, 0 % of speech under −50 dBFS | 0 |
| Declared musical silence | burst (25.0 s) → «range.» (27.7 s); wind, dust and running feet stay | 1, declared |
| Gunfire in voiceless gaps (X21) | MG burst in the 0.51 s gap after «fire…» (bed rises 6.6 dB there); first rifle shot in the gap before «Rifles» | — |

## 4. Subtitles
20 English cues, 1–2 lines, high band (y = 330), aligned to the corrected word timings; `.srt` exported. The only figure in the
picture («£24?») is never spoken, so nothing is duplicated (E11).

## 5. Content checks
- Narration = approved V2 text exactly (ASR check). No optional sentence.
- Emus: animal anatomy (shaggy grey-brown body, long feathered neck with bluish bare skin, small head, long legs with backward
  heel and three toes); no human expressions, no "tactical" looks; no bird is hit, no blood, no carcass. Bullets raise dust on the ground.
- Nose C on every human (12 looks) in 3/4, front and back; reads small at phone size (cast sheet `the_unlikely_show_013_cast_sheet.png`).
- «£24? — AMMUNITION ACCOUNT»: a generic paper (not a facsimile), the question mark always visible.
- No insignia, ranks, real names, mastheads or portraits; machine guns drawn as generic interwar light machine guns on tripods.
