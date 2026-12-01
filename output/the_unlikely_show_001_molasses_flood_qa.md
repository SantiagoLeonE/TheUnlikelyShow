# QA — The Unlikely Show #001 "The Wave That Wasn't Water"

Final file: `the_unlikely_show_001_molasses_flood.mp4` (= `shorts-caricatura/out/tus001_v3.mp4`), 2026-11-21.

## Specs (ffprobe / short_qa.py)
- 1080x1920 (9:16), 30 fps, 1481 frames, 49.37 s, H.264 + AAC 48 kHz stereo, 74 MB.
- Full decode with `ffmpeg -v error`: no errors.
- No black frames, no unplanned white frames, no frozen spans (≥12 f), no silences.
- Frame-diff spikes at 222, 523, 662, 907 = planned hard cuts inherited from the original shot plan.

## Audio (sonido/mix_en.py, measured)
- Master −14.1 LUFS integrated, true peak −1.2 dBTP (ebur128: −1.0 dBFS peak), LRA 4.3 LU.
- During speech: music 15.0 dB below the voice, SFX/ambience 10.2 dB below.
- Per-word (400 ms windows): voice − bed median 8.8 dB, p10 6.8 dB, min 5.0 dB (the tank burst on "open,").
- Every section ≥ 8.4 LU voice-over-bed margin.
- **Pending: a human listening check** (Claude can only measure, not listen).

## Narration
- ElevenLabs `eleven_v4`, voice "Hey Its Brad – Clear Narrator for Documentary" (`Dslrhjl3ZpzrctukrQSN`).
- Pauses trimmed to 0.28 s, ×1.07 time-stretch (rubberband, pitch/formants preserved) → 139 words in 48.9 s = 2.84 w/s.
- Scribe transcript matches the approved script word for word; subtitles and picture are timed from it.

## Subtitles
- 25 English cues, ≤ 2 lines, phrase-based, 3-frame fades, inside x 90–900 / y 260–1460.
- Position per shot (high/mid/low) + 3 per-cue overrides after QA (shot 2 hat, shot 7 heads).
- Checked on stills of every cue: no face, character or key action covered.

## Camera / motion (herramientas medir_30fps.py)
- Measured on a subtitle-free 270x480 copy (the always-on subtitles bias the global-motion estimate toward 0):
  **95.0 % of frames with the camera moving** (target > 80 %); per shot 69–99 %, shot 8 (close-up) 69 % by design.
- Extra real-time 3D push-in per shot compensates the stretched story clock (none in the close-up).

## Fixes made between renders
- v1 → v2: shot-2 subtitles moved to mid (touched the man's hat); SFX lowered where they masked words
  (voice-keyed compressor on SFX, ≥ 6 dB per word; "21" was −1 dB before).
- v2 → v3: camera motion was 51 % (measured) → added per-shot push-in; shot-7 "Unfortunately" subtitle to mid.
- v3 render: Remotion reported an FFmpeg exit code (3221225794) after encoding; the output was verified complete
  (1481 frames, clean decode, all v3 changes present).

## Known limits / notes
- 4 planned hard cuts inside shots (inherited); the reference style prefers 0–1.
- ElevenLabs free plan: generated audio is for non-commercial use and requires attribution — check the plan
  before monetizing the channel.
