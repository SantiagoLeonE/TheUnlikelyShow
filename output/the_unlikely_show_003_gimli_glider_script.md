# The Unlikely Show #003 — "The Jet That Ran Out of Fuel at 41,000 Feet" — Script v2 FINAL (EN)

Target: 44–49 s · American English · ElevenLabs "Hey Its Brad" (`Dslrhjl3ZpzrctukrQSN`, channel voice for the free plan)
· 1080x1920, 30 fps. Status: **approved 2026-11-21** with the user's fixes (hook wording, gauges wording);
v1 kept in `out/GUION_003_EN_v1_backup.md.txt`. Hook note: the user proposed "kilograms were mistaken for pounds";
the Board's arithmetic (7,682 L x 1.77 lb/L = 13,597, taken as kg) means POUNDS were mistaken for kilograms, so the
hook says that (same structure, factually correct).
Story: the "Gimli Glider" — Air Canada Flight 143, 23 July 1983 (idea I-003 of `REGISTRO_DE_IDEAS.md`).

## Why this story

Strongest remaining idea for the format: an absurd, verifiable cause (a units mix-up) with a visible chain of events
(blank gauges → wrong fuel → engines die → glider → racetrack → sideways landing → everyone lives) and a memorable
nickname as the closing line. It also moves the channel away from #001/#002 (history disasters/church) to aviation /
engineering, and it needs characters that act (pilots, crowd), which is the weakest area of #002.

## Technical experiment for #003 (1–2 goals, measured in the audit)

1. **Camera variety, not push-ins** (PATRÓN-2: 15 of 20 measured moves in #002 were push-ins). Target: push-ins ≤ 50 %
   of the measured moves; at least one long lateral tracking shot (alongside the gliding jet), one orbit (cockpit /
   touchdown), one crane reveal (the racetrack crowd) and one over-the-shoulder (cockpit), each motivated by the story.
2. **Characters that interact with objects and each other** (animation 5/10 in #002): pilots' hands on the controls
   (yoke turned during the sideways slip), the co-pilot pointing to Gimli, a racetrack crowd that scatters, people
   sliding down the evacuation slide. Measured by a per-line "visible action" checklist in the audit.

## Aprendizajes aplicados

| Item | Application |
|---|---|
| E1 hook visual from frame 1 | Frame 1: inside the cockpit at night-blue altitude, both fuel gauges blank, a warning light blinking, the pilots' faces lit by it. |
| E2 paradox ≤ 1.5 s | "A passenger jet ran out of fuel" — "fuel" lands at ~1.1 s; no date at the start. |
| E3 / experiment 2 | Every line has a visible action (see Shot sketch). |
| E4 convincing main event | The landing: forward slip (jet visibly sideways), nose gear collapse, sparks, scrape to a stop, crowd scattering. |
| E5/E6 / experiment 1 | Continuous camera (BLEND joins from #002), crossfades only on place changes; one planned hard cut on the touchdown impact. |
| E7 animation built for the final narration | Word-timed (`T("word#n")`, from #002) — and the voice can be swapped. |
| E8/E9 | Short sentences; dramatic pauses after the hook, before "Luckily", "Unfortunately" and the nickname. |
| E10 | Mid-register score (no sub drones), phone simulation; engine-silence moment uses wind, not rumble. |
| E11 | No number captions at all ("41,000 feet" is only said and subtitled). One subtitle position per shot. |
| E12/E13 | `validate_render.py` + launcher; `--concurrency=2` (system killed 2 renders for low memory — PATRÓN-2). |
| PATRÓN-2 "> 3 s with the same image" | No shot holds one framing > 3 s without an action or move. |
| References (user videos) | Characters big in frame, close-ups of the key objects (fuel gauge, fuel slip, yoke, nose wheel), light changes by act. |
| Narration (#002) | Selective pause edit; tempo change ≤ 5 %. |

## Fact log

Sources: Wikipedia "Gimli Glider" (with the Board of Inquiry final report as its primary source); FAA lessons-learned
library, Air Canada 143 C-GAUN (faa.gov PDFs: report and Findings Part II/III); AOPA Pilot (2000) "The Gimli Glider";
ThisDayInAviation (Robert Pearson); CBC Archives (2018, read via its indexed summary — the page refused the fetch);
Aviation Safety Network (C-GAUN record); RCI (2015).

### Verified (≥ 2 sources)

| Claim | Sources |
|---|---|
| 23 July 1983, Air Canada Flight 143, Montreal → Edmonton via Ottawa | Wikipedia, ThisDayInAviation, ASN |
| Boeing 767-233 C-GAUN, delivered < 4 months earlier ("brand-new") | Wikipedia, ThisDayInAviation |
| 69 aboard (61 passengers + 8 crew) | Wikipedia, AOPA |
| Fuel quantity system failed → gauges blank → fuel calculated by hand | Wikipedia, FAA report, AOPA |
| The 767 used kilograms; a pounds-per-litre density (1.77) was used instead of ~0.8 kg/L | Wikipedia, FAA Findings, Board figures (via multiple sources) |
| Took off with less than half the fuel needed (~45 %) | Wikipedia ("45 %"), several secondary sources |
| Engines failed one after the other at ~41,000 ft, over Red Lake, Ontario | Wikipedia, AOPA, most sources |
| ~17 minutes of gliding | Wikipedia, AOPA |
| Captain Robert Pearson was an experienced glider (sailplane) pilot | Wikipedia, CBC summary, ThisDayInAviation |
| First Officer Maurice Quintal had served at the former RCAF base at Gimli | Wikipedia, CBC summary |
| Part of the old runway had become a racetrack, and a car race was being held that day, with people around | Wikipedia (sports-car race, crowds), AOPA / other accounts (go-kart / racers on the strip) |
| Too high on approach, Pearson used a forward slip (crossed controls, the jet flies partly sideways) | Wikipedia, multiple accounts |
| The nose gear had not locked and collapsed; the nose scraped along the ground | Wikipedia, multiple accounts |
| No fatalities; ~10 minor injuries (rear slides) | Wikipedia, multiple accounts |
| Repaired, it flew until retirement in 2008 (≈ 25 years) | Wikipedia, AvWeb, ThisDayInAviation |
| Nicknamed the "Gimli Glider" | all sources |

### Not used (single source, tagged or disputed)

- Boys on bicycles near the touchdown point ("failed verification").
- That the collapsed nose gear was an advantage ("citation needed").
- Exact fuel litres / kilograms beyond "less than half" (figures differ between sources).
- A "family day" at the strip (not confirmed). The script says only "a car race".
- No invented dialogue; the cockpit is a stylized re-creation, not an exact replica.

## Narration

**HOOK**
A passenger jet ran out of fuel at 41,000 feet… because pounds were mistaken for kilograms.

**CONTEXT**
July 1983. On a brand-new Boeing 767, the fuel gauges weren't working, so the crew had to calculate the fuel by hand.
But the jet used kilograms… and they used the number for pounds.

**ESCALATION**
It took off with less than half the fuel it needed.
Over Ontario, one engine died. Then the other.
Sixty-nine people. One giant glider.

**TWIST**
Luckily, the captain flew gliders for fun.
And the co-pilot knew an old air base nearby: Gimli.
Unfortunately, its runway was now a racetrack… hosting a car race that day.

**PAYOFF**
Too high, the captain flew the jet sideways to drop faster.
The nose gear collapsed… and all sixty-nine people survived.

**CLOSING**
The plane flew for 25 more years. Its nickname? The Gimli Glider.

## Shot sketch (built around the final narration after approval)

| Line | Picture (action) | Camera |
|---|---|---|
| Hook | Cockpit, blank fuel gauges, warning light; pilots exchange a look | over-the-shoulder → pull out through the windshield to the jet in the night-blue sky |
| "did the math in pounds" | ground crew with a clipboard and the fuel slip, a "lb" figure circled | close-up on the slip, tilt up to the worker |
| Context / kilograms | refueling truck, hose, gauge reading half | lateral tracking along the truck and the wing |
| Engines die | engine fan spinning down, cockpit lights go dark, pilots react | orbit around the engine, cut-free move inside |
| "One giant glider" | the silent jet gliding over lakes at sunset | long lateral tracking alongside the jet (experiment 1) |
| "Luckily…" | captain's hands steady on the yoke | close-up on hands |
| "co-pilot… Gimli" | co-pilot points out the window; a distant runway | over-the-shoulder along his arm |
| "Unfortunately…" | racetrack, cars, crowd look up; people start running | crane reveal from the track up to the approaching jet (experiment 2) |
| "sideways" | the jet visibly slipping sideways | tracking + roll |
| "nose gear collapsed" | nose drops, sparks, scrape, stop; the one hard cut on the impact | low ground-level angle |
| "all sixty-nine survived" | passengers slide down the slides, racers run with extinguishers | crane up and back |
| Closing | the jet years later on a sunny runway, name board "GIMLI GLIDER"? (no: the subtitle already says it — E11) | slow orbit, last word = last frame |
