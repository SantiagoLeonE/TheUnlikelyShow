# QA — The Unlikely Show #011 — Halifax Explosion (final, 2026-12-05)

Final file: `the_unlikely_show_011_halifax_explosion.mp4` · sha256 `ca027c03…f3ec479` (full hash in the audit).
First Short in the frozen visual language **LV-1**. Claude cannot listen: the listening check of voice and mix is the user's.

## 1. Technical (measured on the final MP4, never on an intermediate)
| Check | Result |
|---|---|
| Format | 1080x1920, 9:16, 30/1 fps, H.264 `yuv420p` (limited range, bt709), AAC 48 kHz stereo |
| Duration / frames | 49.90 s / **1,497 counted = 1,497 expected** |
| Full decode (`ffmpeg -v error`) | **0 errors** |
| Render log (`Error`, `FFmpeg quit`, `Exception`) | **0** (Remotion exit code not trusted; `scripts/validate_render.py` on the silent render and on the final) |
| Black frames / frozen spans (blackdetect, freezedetect n=0.001 d=0.5) | **0 / 0** (v2 had a 0.5 s freeze at 4.43 s → fixed) |
| Isolated-jump detector, full frame (`piloto_visual/E1/src/qa_piloto.py`) | **0 suspicious**; 1 planned (frame 757 = the white flash of the explosion) |
| Project detector (`scripts/detect_glitches.py`) | 1 isolated jump = the planned flash; **0 suspicious** |
| Camera moving (subtitle-free copy, `medir_30fps.py`) | **84.2 %** of frames, 17 moves, **1 hard cut** (the flash) |
| Render time | **124 s** for 1,497 frames (Remotion, 4 frames at a time) — no memory kills |
| Pose continuity | every pose channel (posture, wrists, ankles, lean, tilt, gaze, expression) is sampled from keyed curves; the only discrete change is the two sailors turning around to run (a one-frame mirror in D1, at 19.7 s, masked by the recoil; the detectors do not flag it) — see the audit |

### Problems found by QA and fixed (renders v1 → v2 → v3/final)
| Render | Problem | Cause | Fix |
|---|---|---|---|
| v1 | 23 "suspicious" jumps every 3–5 frames across whole shots | the camera zoom was rounded to 0.01 in the layer transform → slow zooms advanced in steps (5–10 px at the edges) | full-precision transforms (5 decimals) → 0 |
| v1 | crates "popping" into the hold | each crate appeared in one frame | they now drop in from above, inside the cutaway (clipped) |
| v1 | light jump on "after" (hook) | the flash overlay used two formulas | continuous value across the switch |
| v1 | frozen spans at 4.43 s and 11.8 s | eased camera moves ending at zero speed | continuous drift + a ~2 %/s push from each shot's start; linear approach of the ships |
| v2 | camera moving only 78–79 % | same (ease tails) | per-shot push → 84.2 % |
| stills | doctor floating in the blizzard; locomotive facing its own coaches; anchor landing in the water | staging | platform and storm split with a crossfade; locomotive mirrored; landing on the grounds |

## 2. Audio (mix report + continuity QA on the stems and the MP4)
| Measure | Result | Target |
|---|---|---|
| Loudness / true peak (MP4) | **−14.3 LUFS / −2.2 dBTP**, LRA 2.8 LU | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band) | 16.0 / 17.7 / 15.2 dB | 12–18 / ~17 / 12–16 |
| Phone-speaker simulation (HP 250 Hz, mono): music under the voice | 18.0 dB | ≤ 18 |
| Minimum word margin | **8.7 dB** ("At", "the", "and"); median 13.6 | ≥ 6 (#010: 5.6) |
| Bed continuity | **0 interruptions**, mean drop in pauses −0.7 dB (the bed rises slightly), max 4.1 dB, 0 % below −50 dBFS | 0 |
| Declared musical silence | "Nearly two thousand people died." (music out; wind and far fire stay) | 1 |
| Explosion | in the 0.74 s voiceless gap after "watched." (X21), attack at full level there, tail under the word safeguard | no word covered |
| Spectrum | 51 % in 250 Hz–4 kHz, 19 % < 150 Hz | mids dominant |

## 3. Voice
One ElevenLabs generation (Brad `Dslrhjl3ZpzrctukrQSN`, `eleven_v4`, connector, 682 credits), **used unedited**: 49.68 s,
110 words, 2.23 w/s including pauses, 19 pauses (sentence pauses 0.49–0.80 s). The optional anchor line was kept (take < 50 s).
Pronunciation check without a prompt (faster-whisper): the ASR hears exactly the script ("904", "December 8th", "Pier 6").

## 4. Subtitles
18 cues, 1–2 lines, English, Segoe UI Black with plum outline (channel style), one position per shot (high / mid / low)
inside the safe area (y 440–1400). No figure is written in the picture (E11). "Pier Six" shown as "Pier 6". `.srt` delivered.
The low cue during the bridge shot covers the officer's coat, not his face.

## 5. Covers
Main "IT BURNED / FOR 20 MINUTES" and alternative "WHY BOSTON / GETS THIS TREE": 2160x3840, JPG 0.55 / 0.56 MB,
readable at 108x192 (`_cover_check.jpg`). Own compositions (not frames). The MP4 is unchanged by the covers.

## 6. Pending (honest)
- **User listening** on a phone: the blast after "watched.", the silence under "Nearly two thousand people died.", the train,
  the applause at the lights. Claude cannot listen.
- Saturation measured 0.18 (LV-1's muted palette; #010 Three.js: 0.37): it is the approved look, but worth a look on a phone.
