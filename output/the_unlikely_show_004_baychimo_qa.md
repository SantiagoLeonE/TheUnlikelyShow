# QA — The Unlikely Show #004 (final v4)

| Check | Result |
|---|---|
| Format | 1080x1920, 9:16, 30 fps, H.264 `yuv420p` (limited range, BT.709) + AAC 48 kHz stereo |
| Frames | 1415 decoded = 1415 expected |
| Duration | video 47.167 s · audio 47.167 s (no drift) |
| Full decode | no errors |
| Black / frozen frames | none |
| Isolated jumps (`scripts/detect_glitches.py`) | 0 (v1 had 4) |
| Camera inside objects (`scripts/check_cameras_004.ts`) | 0 frames |
| Hard cuts | 0 |
| Camera moving (image, crop under subtitles) | 86.6 % of frames; push-ins by trajectory 3/18 shots |
| Loudness | −14.2 LUFS integrated, true peak −1.5 dBFS, LRA 3.0 LU |
| Voice vs music / ambience / SFX | 16.6 / 18.3 / 14.3 dB (phone sim: 16.9 / 20.4 / 14.3) |
| Word margin over the bed | min 7.0 dB, p10 8.7, median 12.5 |
| Subtitles | 20 cues, all top, 0 position changes, ≤ 18.9 chars/s, no duplicated on-screen figures |
| Narration | 120 words, 46.7 s of speech, 2.60 w/s, no time-stretch; Scribe 121/121 words match |

**Pending:** human listening check of voice and mix on headphones and on a real phone speaker; Claude can't listen.
