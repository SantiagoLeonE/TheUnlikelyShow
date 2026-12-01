# Publishing package — The Unlikely Show #003 (YouTube + TikTok)

**Status: NOT PUBLISHED.** Nothing was uploaded and no monetization setting was touched. The ElevenLabs license
condition is the same as for #002 (see the bottom of this file). Order requested by the user: YouTube first, TikTok
2–3 h later.

---

## YouTube Shorts

### Title

Base title: **The Jet That Ran Out of Fuel at 41,000 Feet**

With the current free-plan narration, ElevenLabs requires the attribution in the title:

> **The Jet That Ran Out of Fuel at 41,000 Feet | elevenlabs.io**

(If the narration is regenerated on a paid plan, the base title can be used.)

### Description (English, US)

> A brand-new Boeing 767 ran out of fuel at 41,000 feet… because pounds were mistaken for kilograms.
>
> On 23 July 1983, Air Canada Flight 143 took off with less than half the fuel it needed: the fuel gauges weren't
> working, the fuel was calculated by hand, and a pounds-per-litre figure was used where the new jet needed kilograms.
> Both engines failed over Ontario. Captain Robert Pearson, an experienced glider pilot, glided the jet to the old air
> base at Gimli, Manitoba, which First Officer Maurice Quintal knew from his air force days. Part of its runway had
> become a racetrack, with a car race on it that day. A sideslip, a collapsed nose gear… and all 69 people on board
> survived. The plane flew for about 25 more years, until 2008.
>
> Animated re-creation; the cockpit, the airport and the racetrack are stylized, not exact replicas. No dialogue is
> invented.
>
> THE UNLIKELY SHOW — Big Ideas. Small Characters. Endless Possibilities.
>
> Narration voice: ElevenLabs (elevenlabs.io). Music and sound effects: original.
>
> Sources: Canadian Aviation Safety Board of Inquiry final report (via the FAA Lessons Learned library, Air Canada 143,
> C-GAUN), Wikipedia "Gimli Glider", AOPA Pilot (2000), Aviation Safety Network, CBC Archives, This Day in Aviation.
>
> #TheUnlikelyShow #GimliGlider #Aviation #Shorts #DidYouKnow

### Hashtags (5)

`#TheUnlikelyShow #GimliGlider #Aviation #Shorts #DidYouKnow`

### Cover / thumbnail

`the_unlikely_show_003_gimli_glider_cover.png` (1080x1920, v3): the jet slipping sideways over Gimli (top) and the two
shocked pilots under the warning lights, with the 41000 altimeter and the FUEL PRESS message (bottom), built from
frames of the final v3 render, with the title. Previous cover kept as `_cover_PREVIOUS.png`.

---

## TikTok (post 2–3 h after YouTube)

Shorter and conversational, different from the YouTube description (not a copy).

### Caption

> A 767 ran out of fuel mid-flight because someone did the math in the wrong units 😳 Then it landed on a racetrack.
> Everyone survived. ✈️🏁
>
> Voice: elevenlabs.io · #TheUnlikelyShow #GimliGlider #aviation #history #fyp

### On-screen cover text (if TikTok's cover editor is used)

"It ran out of fuel at 41,000 ft"

### Notes

- Same MP4 (`the_unlikely_show_003_gimli_glider.mp4`); burned-in English subtitles are already in the video, so TikTok
  auto-captions can stay off to avoid two subtitle layers.
- Keep the elevenlabs.io attribution in the caption (TikTok has no separate title field).

---

## License — what must be confirmed before publishing

Same situation as #002 (checked 2026-11-21 on the official pages):

- ElevenLabs Terms of Service (non-EEA), updated 09 October 2026, §1(c): a Free User "may only use the Services for
  non-commercial purposes"; "commercial" is not defined and YouTube/TikTok monetization is not mentioned.
- Help page: free-plan content "(before or after)" a paid subscription cannot be used commercially and needs
  "elevenlabs.io" or "11.ai" in the title when shared non-commercially.
- The #003 narration was generated on the **free plan** on 2026-11-21 (voice "Hey Its Brad", `Dslrhjl3ZpzrctukrQSN`).

Claude does not make a legal interpretation and does not state that this video is commercially usable. Options:
1. confirm with ElevenLabs support that a non-monetized channel with the title attribution is non-commercial use, and
   keep monetization off for this video; or
2. regenerate the narration on a paid plan (commercial license) and re-run `RENDERIZAR_TUS003.bat` after
   transcription (`make_timing_003.py` / `make_subs_003.py` are rebuilt from the new `voz_003/words.json`).
