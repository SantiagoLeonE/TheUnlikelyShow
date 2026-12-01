# #009 Lake Peigneur — QA summary (2026-11-30)

- Render: 1080x1920, 30 fps, yuv420p (tv), AAC 48 kHz; 1,460 frames = expected; full decode with 0 errors; render log clean; no black/frozen frames.
- Isolated-jump detector: 1 jump = the planned hard cut (frame 683, "Above"); 0 unplanned.
- Camera in motion: 91.4 % of frames (subtitle-free 0.25 copy); real hard cuts: 1 (12 crossfades, 1 continuous join).
- Audio (MP4): -14.3 LUFS, -2.1 dBTP, LRA 2.3 LU; music/ambience/SFX 16.0/17.7/15.8 dB under the voice; phone sim music 17.2 dB.
- Continuity: 0 bed interruptions in 24 pauses (max drop 5.2 dB); 1 declared musical silence after "...into the mine."; min word margin 7.8 dB.
- Covers: 2160x3840, JPG 0.50 / 0.35 MB, readable at 108x192 (at the limit).
- Pending (human): listen on a phone — "Peigneur" pronunciation (sent as "Payn-yur"), whirlpool roar under the voice, lever x3, the waterfall.
Full audit: AUDITORIAS/SHORT_009_AUDITORIA.md
