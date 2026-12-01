# Covers — The Unlikely Show #005 "A Dropped Tool Blew Up a Nuclear Missile"

Channel standard E15 (custom covers, adopted 2026-11-23). This is the first application, made after the Short was
finished: **the MP4 was not modified or re-rendered**. Both covers are 2160x3840 PNG, with JPG copies under 2 MB.

## Candidate phrases and choice

| # | Phrase (US English) | Words / lines | Scene | Verdict |
|---|---|---|---|---|
| 1 | **IT SLIPPED. / THE MISSILE / EXPLODED.** | 5 / 3 | the airman's shocked face, the wrench, the socket falling beside the missile | **Chosen (cover A)** |
| 2 | **740-TON DOOR / WENT FLYING.** | 5 / 2 | the fire column at night, the door in the air, two airmen reacting in the foreground | **Alternative (cover B)** |
| – | 9 MEGATONS / IN A DITCH. | 4 / 2 | the warhead in the roadside ditch | Rejected: the phrase is strong, but in this scene the warhead reads as a dark blob with no clear protagonist |
| – | ONE DROPPED / TOOL. (old cover) | 3 / 2 | the blast with no characters | Replaced: it nearly repeats the title, has no character and the text is small for a thumbnail |

**Why cover A is stronger:**
- "It slipped" raises the question at once: what slipped? The picture answers it: a socket, circled in yellow.
- "The missile exploded" gives the stakes. Cause and consequence together carry the paradox of the Short
  (tiny cause → huge effect) in 5 words.
- It has one clear protagonist: a face with a shocked expression, the most readable element in the feed.
- It stays readable at 108x192.

Cover B is the more spectacular image (fire, a flying door). Its text is smaller, though, and "740-ton door"
needs a moment to understand without context.

## Fact check

- **"It slipped" / "The missile exploded":** an airman's socket slipped off his wrench, fell, and punctured the
  stage-1 fuel tank. The fuel vapor exploded hours later (3 a.m., Sept. 19, 1980) and destroyed the missile. The
  cover does not say the explosion was immediate. It does not say "nuke", because the warhead did not detonate.
- **"740-ton door went flying":** the blast threw the silo's 740-ton door into the air (Encyclopedia of Arkansas;
  DoD summary).
- **Cover B's onlookers** are a stylized addition for the cover only: two airmen at a distance from the silo.
  There were personnel at the complex and the gate that night. They do not depict specific people.

## Design

- Scene and characters are the Short's own: the `TitanCover` composition renders a frame of shot 5 or 14 with a
  cover camera (`coverCam`). Cover B adds the onlookers with `coverCast`.
- The text is drawn by code (`src/cover/CoverText.tsx`), so the spelling is exact. It is Segoe UI Black, white
  with a black outline, with key words in yellow and red and a dark gradient behind it.
- Text inside the safe margins. The faces are not covered. The rings mark the key object: the socket (yellow) and
  the door (red).

## Files

- `the_unlikely_show_005_titan_ii_cover_A.png` / `.jpg`: main (recommended)
- `the_unlikely_show_005_titan_ii_cover_B.png` / `.jpg`: alternative
- `the_unlikely_show_005_titan_ii_cover_check.jpg`: legibility sheet (full size, 216x384, 108x192)
- Sources: `shorts-caricatura/covers/005/*.json` (props), launcher `shorts-caricatura/RENDERIZAR_PORTADAS_005.bat`
- The previous covers (`_cover.png`, `_cover_ALT.png`) are kept for history; they no longer meet E15.
