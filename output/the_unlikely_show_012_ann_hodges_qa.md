# QA — The Unlikely Show #012 — Ann Hodges (final, 2026-12-06)

Final file: `the_unlikely_show_012_ann_hodges.mp4` · sha256 `cc983c79ca48e23d19d6124493420752f7ddffc645ae16904593d3e6261e41a1`.
Second Short in the frozen visual language **LV-1** (nose variant **A**, the approved one). Claude cannot listen: the listening
check of voice and mix is the user's.

## 1. Technical (measured on the final MP4, never on an intermediate)
| Check | Result |
|---|---|
| Format | 1080x1920, 9:16, 30/1 fps, H.264 High `yuv420p` (limited range, bt709), AAC-LC 48 kHz stereo |
| Duration / frames | 40.10 s / **1,203 counted = 1,203 expected** |
| Full decode (`ffmpeg -v error`) | **0 errors** |
| Render log (`Error`, `FFmpeg quit`, `Exception`) | **0** (exit code not trusted; `scripts/validate_render.py` on the silent render and on the final) |
| Black frames / frozen spans | **0 / 0** |
| Full-frame jump detector (`piloto_visual/E1/src/qa_piloto.py`) | **0 suspicious**; 3 planned = the three press flashbulbs (frames 422, 454, 489) |
| Project detector (`scripts/detect_glitches.py`) | 3 isolated jumps = the same three planned flashes; nothing else |
| Camera moving (subtitle-free copy, `medir_30fps.py`) | **84.1 %** of frames, 16 moves, **0 hard cuts** (the 3 "cuts" it lists are the flashes) |
| Photosensitivity | 3 soft flashes in 2.2 s (≤ 3 per second; frame-to-frame brightness change 0.12–0.14); the time-lapse day/night swing limited to 0.018 per frame (see §3) |
| Render time | ~2 min for 1,203 frames (Remotion, 4 frames at a time) — no memory kills |
| Pose continuity | every pose channel is sampled from keyed curves; **no character changes view or flip inside a shot** (the #011 one-frame mirror is designed out); head turns = gaze + tilt |

## 2. Audio (mix report + continuity QA on the stems and the MP4)
| Measure | Result | Target |
|---|---|---|
| Loudness / true peak | **MP4: −14.3 LUFS / −2.4 dBTP**, LRA 2.8 LU (WAV before AAC: −14.3 / −2.6) | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band) | **15.9 / 17.8 / 16.3 dB** | 16–18 / ~17 / 12–16 (SFX 0.3 dB quieter than the range) |
| Phone simulation (HP 250 Hz, mono): music under the voice | 17.8 dB | ≤ 18 |
| Minimum word margin | **7.9 dB** with both methods: 400 ms window ("it"; median 13.4) and word window ("A"; median 14.4) | ≥ 6 |
| Bed continuity | **0 interruptions**; mean bed drop in pauses 1.5 dB, max 9.0 dB = the declared silence; 0 % of the speech span below −50 dBFS | 0 |
| Declared musical silence | the final line "Ann made no profit from her meteorite." (music out, room tone stays); one soft vibes note after "meteorite." | 1 resource, 2 edges |
| Impacts | hook: ceiling 0.0 s / radio 0.3 s / quilt 0.7 s (under "A meteorite hit"); section: roof, ceiling, radio, Ann on "crashed", "roof", "bounced", "struck" (illustrative, under the word safeguard); the first of the three distant explosions in the 0.65 s gap after "claim it." (X21) | no word covered |
| Spectrum | 57 % in 250 Hz–4 kHz, 16 % < 150 Hz | mids dominant |

## 3. Problems found by QA and fixed (renders v1 → v4/final)
| Render | Problem | Cause | Fix |
|---|---|---|---|
| stills | Ann's shoe sticking up out of the quilt while she lies | seated legs (knees forward) rotated with the body | legs blend from straight (lying) to seated as she sits up |
| stills | the farmer bigger than his mules; mules read as llamas | scale + a stiff animal drawing | mule redrawn (thick legs, long ears, pale muzzle), wagon/mules/farmer rescaled |
| stills | the helicopter hidden behind the airmen; the sample box invisible | staging | helicopter raised and enlarged, airmen lower; olive case 190x110 |
| stills | landlady's arm across her own face / reaching Ann's face | IK targets too far | shorter, more forward targets; wider spacing |
| v1 | the section shot showed a flat dark band, not a roof | roof drawn as a horizontal slab | gable section (peak + slopes), hole on the right slope above the radio |
| v1 | "five" with a 1.9 dB margin (word window) | timing: an even split of the ASR block "$5 ,000" put "five" in the closure before it | waveform onset + minimum split (`asr_012.py`) → "five" 21.46–21.84 s, margin 8.9 dB |
| v3 | the measurer saw "cuts" at 28.2–28.4 s | the time-lapse swung brightness 0.61 → 0.30 in ~0.3 s (3 full cycles, eased) — also a flicker risk | 2 gentle cycles at constant speed (light ≥ 0.55) → max 0.018 per frame, 0 cuts |
| v3 | camera moving 79.7 % | press, claim, time-lapse and porch shots nearly static | more travel in those four shots → 84.1 % |
| v1–v3 | press flashes at 0.42 full-frame white | too strong | 0.30 |

## 4. Narrative QA
- Hook visible at frame 0 (the ceiling bursting, the rock, Ann asleep); the paradox (hit + sued) complete at 5.1 s.
- Impact path readable: roof → ceiling → console radio → Ann (traced with a dashed line in the section shot).
- The two pieces are distinguishable: Ann's rounded block (warm wood museum, Alabama) vs McKinney's small pyramid (cool marble hall).
- The dispute is shown as a claim in the yard (landlady + lawyer, rock at the centre); no courtroom, no verdict, no shouting.
- Offers = letters arriving (no buyers shown, no figures in the picture); "the buyers were gone" = the letters leave as time passes.
- Comet Drive-In: only the sign through the window and by the road (never narrated).
- Close: the final line in a declared musical silence; no moral, no question.

## 5. Subtitles
17 cues, English, 1–2 lines, burned in at the top safe area (y 330) on every shot (faces and actions sit lower); "$5,000" in the
subtitle only (no figure in the picture, E10). `the_unlikely_show_012_ann_hodges_subtitles.srt`.

## 6. Covers
`_cover` (A METEORITE / HIT HER) and `_cover_ALT` (WHO OWNS / THIS ROCK?), 2160x3840, JPG 0.53 / 0.61 MB; both legible at 108x192
(`_cover_check.jpg`).

## 7. Open points (not hidden)
- The user's listening check (voice, mix, impacts, music) is pending; Claude cannot listen.
- SFX sit 16.3 dB under the voice (range 12–16): the word safeguard holds the impacts down because they happen under words.
- The impacts are not in voiceless gaps (they fall on "A meteorite hit" and on "crashed / roof / bounced / struck"): they are illustrative and ducked; only the first distant explosion sits in a gap.
- Brad read this take faster (2.6 words/s incl. pauses) than in #011 (2.23): 40.1 s, inside 35–50 s.
