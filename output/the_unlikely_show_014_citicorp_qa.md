# QA — The Unlikely Show #014 · Citicorp Center

- **Final file:** `output/the_unlikely_show_014_citicorp.mp4` · sha256 `4507351b5f27e30b44715e649c272460aaa8b1c98196a0caed1a87d3ac582f2c`
- **Date:** 2026-12-11 · **Status:** produced, **pending the user's review** (not published).
- Claude cannot listen: the listening check of voice, mix, welding, wind and music is the user's.

## 1. Technical validation (E12/E13)
| Check | Result |
|---|---|
| Format | 1080x1920, 30 fps, H.264 `yuv420p` (limited range), AAC 48 kHz stereo, 44.37 s |
| Frames | 1,331 counted = 1,331 expected; full decode without errors; 0 black, 0 frozen; render log clean |
| Glitch detector (15 declared shot starts) | **0 suspicious, 0 isolated jumps** |
| Camera (subtitle-free copy) | **91.7 % moving frames**, 0 hard cuts, 10 movements |
| One-frame view/mirror changes | 0 by design (X42) |

## 2. Narration
- One ElevenLabs generation (Brad, `eleven_v4`, connector): 656 credits (estimate 656). Unedited take: 44.08 s.
- Whisper (no prompt) heard the V2 script word for word; only spelling differences («brand new», «200», «head -on»). «two hundred» split by
  ElevenLabs relative durations (X45).
- Pace 2.38 w/s incl. pauses; sentence pauses 0.35–0.81 s; scripted pause after «corners…» 0.39 s (the gust sits there).

## 3. Mix (measured)
| Measure | #014 | Target |
|---|---|---|
| MP4 loudness / true peak | **−14.1 LUFS / −2.4 dBTP**, LRA 2.7 LU | −14 / ≤ −1 |
| Music / ambience / SFX under the voice (full band, WAV) | 15.8 / 17.6 / 13.8 dB | 12–18 / ~17 / 12–16 |
| Phone simulation (HP 250 Hz) | music 17.7 dB | ≤ 18 |
| Word margin (400 ms, MP4 stems) | median 14.7 dB, **min 9.2 dB** («with») | ≥ 6 |
| Word margin (mix report, WAV) | min 6.9 dB («a») | ≥ 6 |
| Bed continuity | 15 pauses, **0 interruptions**, 0 % of speech under −50 dBFS | 0 |
| Declared musical silence | gust after «corners…» (25.8 s) → «So welders» (27.8 s); wind and creak stay | 1, declared |

## 4. Subtitles
19 English cues, 1–2 lines, high band (y = 330), aligned to the corrected word timings; `.srt` exported. «200» only in the subtitle; world text
(«SIMILAR BUILDING MODEL», «0°/45°», map labels) is never spoken → E11 ok.

## 5. Content checks
- Narration = approved V2 text exactly; no student, no strike sentence.
- Night/morning rhyme in the same room and framing; **no staff beside live welding**; only a local wall section opened (no gutted interior).
- Tower geometry: four mid-side columns + core, cantilevered corners, church under a corner, crown sloping 45° toward the south; section =
  **six 8-story modules with chevron braces** (not eight).
- Ella: map only, the storm veers out to sea; **no evacuation** shown.
- 2019 coda: report «SIMILAR BUILDING MODEL», 0°/45° diagram, generic model; no exact Citicorp test implied.
- Nose C (E17) on every human (10 looks: cast sheet `the_unlikely_show_014_cast_sheet.png`). No portraits of real people.
