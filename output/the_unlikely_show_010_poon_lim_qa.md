# QA — The Unlikely Show #010 — Poon Lim (final = picture v3 + mix v3b, 2026-12-01)

## Technical (measured)
| Check | Result |
|---|---|
| Format | 1080x1920, 9:16, 30 fps, H.264 yuv420p limited range (tv), AAC 48 kHz stereo |
| Duration / frames | 48.57 s / 1,457 = expected (validate_render: full decode, 0 errors, no black / frozen frames, render log clean) |
| Isolated jumps (detect_glitches) | 5: frame 212 = the planned hard cut (torpedo, "sank"); 828, 838, 899, 928 = key-pose changes inside the shark take (grab, bait, shark aboard, jug raised), each on its word. v1 had 10 (night step in sky/foam, mirror flip, pose pops) -> fixed |
| Camera moving (subtitle-free copy, medir_30fps) | 94.8 % of frames; 1 real hard cut; the metric's "cuts" 1072-1074 are the 0.7 s whip on "He shouted" |
| Brightness / contrast / saturation | 0.52 / 0.22 / 0.37 |
| Loudness (MP4) | -14.4 LUFS integrated, -2.2 dBTP true peak, LRA 3.4 LU |
| Levels under the voice | music 16.3 dB, ambience 18.1, SFX 16.3 (phone sim: music 17.4) |
| Word margin | median 13.3 dB, min 5.6 dB ("sank", under the torpedo boom on the hard cut), then "jug." 6.3 |
| Bed continuity (check_audio_010) | 0 interruptions in 19 pauses; mean drop 1.5 dB (max 4.3); 0 % of the speech span < -50 dBFS; 1 declared musical silence after "It kept going." (sea + wind stay) |

## Voice
Single ElevenLabs generation (637 credits), Brad / eleven_v4, **used unedited** (no pause cuts, no tempo, no pitch).
48.16 s take, 118 words, 2.46 w/s incl. pauses; pauses between sentences 0.43–0.56 s (breathing / punctuation).
Local ASR without a prompt hears every word as written, incl. "Poon Lim", "U-boat", "Guinness", "raft" (closest check
Claude can do; **the listening check is the user's**).

## Visual / narrative
Hook frame 0 = Poon Lim on the raft in open ocean; paradox "133 days alone" by 3.1 s (numbers take time to say).
Every sentence has an on-screen action (see audit §4). Passage of time = light/sky/weather/sea/raft wear only (no marks).

## Pending for the user
Listen on a phone; publish (YouTube 12:00, TikTok 15:00 Bogotá), YouTube metadata via VidIQ; do not monetize.
