# The Unlikely Show #004 — "The Ghost Ship That Kept Showing Up" (S.S. Baychimo)

Target: 35–50 s · American English · ElevenLabs "Hey Its Brad" (`Dslrhjl3ZpzrctukrQSN`, `eleven_v4`, channel voice for
the free plan) · 1080x1920, 30 fps · composition `Baychimo` (`src/videos/baychimo/`).

## Aprendizajes aplicados (de #001–#003)

| Origen | Aprendizaje | Cómo se aplica en #004 |
|---|---|---|
| E1, hook #003 v3 | imagen más llamativa desde el cuadro 1 | cuadro 0: el Baychimo (casco negro, superestructura blanca, chimenea) atrapado en el hielo, cubierta vacía, nieve al viento; órbita lenta baja → se ve que no hay nadie |
| E2 | paradoja en ≤ 1,5 s; nunca empezar con fecha | la imagen carga la paradoja desde el cuadro 0 («barco solo, sin nadie»); la frase «It kept showing up» llega ~2,5 s: **riesgo anotado** (se prefirió el orden pedido por el usuario: abandono → aparece) |
| E3, X12 | cada acción narrada la hace un personaje | tripulación construye la choza y espera; cazador señala; hombres cargan pieles en trineo; comerciantes tiran de cabos; cazadores refugiados con el viento golpeando |
| E4 | evento convincente | ventisca real: nieve densa en capas, visibilidad que cae, luego el hielo vacío donde estaba el barco |
| E5, X10, X11, X15b | variedad de cámara medida por trayectoria | órbita (hook), grúa (atrapado), lateral (choza), pull-back (barco desaparecido), revelación (cazador), por encima del hombro (comerciantes), seguimiento ambiental (deriva); ≤ 50 % acercamientos |
| E6, X9 | ≤ 2 cortes duros; uniones continuas | uniones BLEND y fundidos suaves que llegan al 100 %; corte duro solo si lo pide un impacto |
| E7 | animación hecha para la voz final | todo cronometrado por palabras (`timing.ts`) después de la narración |
| E8, E9, X15c, #003 §10 | Brad es lenta (2,34 p/s): ~120 palabras; tempo ≤ 5 %; pausas dramáticas | **120 palabras**; puntos suspensivos en «ice…», «cleared…», «could…»; pausas 0,35–0,55 s antes de los giros |
| E10, R4 | prueba de celular; música en registro medio | mezclador de #003 con simulación de celular; música de cuerdas/celesta/drone medio, sin graves pesados |
| Usuario #003 | **SFX demasiado intensos** | SFX contextuales y sutiles: objetivo 12–16 dB bajo la voz, ambiente 16–20 dB; si hay duda, más bajo |
| E11 | subtítulos sin duplicar, una posición fija | todos arriba (0 cambios); años en el mundo solo cuando no los dice la voz (1962 en un objeto del mundo, sin narrarlo) |
| E12, E13, X13, X14 | validación real; detector de saltos; cámaras por código | `validate_render.py`, `detect_glitches.py`, comprobación de cámaras contra barco/hielo/choza |
| PATRÓN-3 memoria | renders matados por memoria | `--concurrency=1`; re-render parcial si hace falta |
| PATRÓN-2 | personajes pequeños en exteriores | planos medios de los personajes; el barco al fondo |
| PATRÓN-2 | fundidos con salto; parpadeo de profundidad | curva suave hasta 1; suelos separados ≥ 4 cm; plano cercano por toma; caja de sombras fija |

## Verified facts (research 2026-11-22)

| # | Fact | Source(s) | Confidence | Safe to use? |
|---|---|---|---|---|
| 1 | Steel cargo steamer, launched 1914 in Gothenburg, Sweden, as *Ångermanelfven*; ~230 ft, 1,322 tons | Manitoba Museum (2020, via Wikipedia cite); ADN/David Reamer 2023; UAF/GI (Rozell 2016: "230-foot cargo steamship") | high | YES (visual design only) |
| 2 | Owned by the Hudson's Bay Company from 1921; supplied Western Arctic posts and traded for furs | Manitoba Museum; ADN 2023; Wikipedia | high | YES ("fur-trading steamer") |
| 3 | Trapped by sea ice in early October 1931 off Alaska's north coast (Barrow / Wainwright area), loaded with furs | UAF Geophysical Institute (Rozell 2016); UA Museum of the North (Reuther 2016); ADN 2023; Wikipedia | high (exact spot varies: Barrow vs Wainwright) | YES ("off Alaska in 1931") |
| 4 | Oct 15, 1931: HBC flew out 22 of the crew; about 15 stayed and built a wooden shelter nearby | Wikipedia; ADN 2023; GI ("captain and 14 men built a wooden hut") | high | YES ("Some of the crew built a hut nearby and waited") |
| 5 | Nov 24, 1931: a blizzard; afterwards the ship was gone; they assumed she had sunk | GI; UAF museum; ADN; Wikipedia | high | YES |
| 6 | Soon after, an Inupiat/Inuk hunter reported her afloat tens of miles away (45 / 50 / ~70 mi depending on source) | GI ("near Skull Cliff, south of Barrow"); Wikipedia; ADN | high (distance varies) | YES ("miles away", no number) |
| 7 | HBC retrieved the most valuable furs and left the ship | Wikipedia (Time, Feb 29 1932); Historic Mysteries; ADN | medium-high | YES ("took what furs they could and left her") |
| 8 | 1932: a trapper on a dogsled trip (Leslie Melvin) boarded her | GI; ADN; Wikipedia | high | not narrated (cut for length); visual: none |
| 9 | Aug 1933: crew of the Nome trading ship *Trader* (with Isobel Wylie Hutchison) boarded her, tied lines and tried to tug her free; ice held her; they took items | GI ("tied lines to it, and tried to tug it free"); UAF museum; ADN; Wikipedia (Hutchison 1934) | high | YES ("Traders tried to tow her free") |
| 10 | A group of Inupiat hunters was trapped aboard by a storm — **Mar 1933, 10 days** (Wikipedia, no inline source; Historic Mysteries: "a week") **vs Aug 1932, 28 men, a week** (ADN, historian David Reamer) | Wikipedia; ADN 2023; Historic Mysteries | event: medium-high · date/duration: **disputed** | YES, **without date or number**: "trapped on board by a storm, for days". **NO** to "ten days" |
| 11 | 1939 "Captain Hugh Polson" salvage attempt | Wikipedia only; ADN: "no record of a Captain Hugh Polson" | low | NO |
| 12 | Sighting in 1962 (drifting off the Beaufort Sea coast) | Wikipedia; ADN ("sightings in 1962 and 1969") | medium | YES as a visual (date on a sighting logbook page), not narrated |
| 13 | Last recorded sighting 1969, by a group of Inupiat, frozen in the pack ice between Icy Cape and Barrow | GI ("Coastal Natives were the last to mention seeing the ship in 1969"); ADN; Wikipedia | high | YES ("She was last seen in 1969, locked in the ice") |
| 14 | "38 years" = 1931 abandonment → 1969 last sighting; she did not "disappear and reappear" | arithmetic + ADN/Wikipedia wording | high | YES ("kept showing up for thirty-eight years") |
| 15 | No wreck has been found; location unknown; probably sank or was crushed by ice | GI ("may still be floating"); UAF museum ("most likely eventually succumbed"); ADN ("No wreck has been found") | high | YES ("No wreck has ever been found") |
| 16 | 2006 Alaska government search project | Wikipedia; Explorersweb; Historic Mysteries (no primary found) | medium-low | NO (not narrated) |
| 17 | Number of sightings ("dozens") | varies 12–30+ | low | NO |
| 18 | "Haunted", supernatural causes | — | — | NO (never) |

Sources:
- Manitoba Museum, "Baychimo: The Adventures of the Ghost Ship of the Arctic" (12 May 2020) — https://manitobamuseum.ca/archives/35611 (403 to the fetcher; content known through citing works and search excerpts)
- Ned Rozell, "Ghost ship artifacts emerge in museum", Alaska Science Forum, UAF Geophysical Institute (Mar 2016) — https://www.gi.alaska.edu/alaska-science-forum/ghost-ship-artifacts-emerge-museum
- Josh Reuther, "Ghost Ship", University of Alaska Museum of the North (Mar 2016) — https://www.uaf.edu/museum/press/spotlight/ghost-ship/
- David Reamer, "The mysterious fate of the Baychimo…", Anchorage Daily News (29 Oct 2023) — https://www.adn.com/alaska-life/2023/10/29/the-mysterious-fate-of-the-baychimo-the-ghost-ship-that-haunted-the-arctic-for-decades/
- Anthony Dalton, *Baychimo: Arctic Ghost Ship* (Heritage House, 2006) — cited by ADN and Wikipedia (not read directly)
- Isobel Wylie Hutchison, *North to the Rime-Ringed Sun* (1934) — cited by Wikipedia (not read directly)
- Wikipedia, "SS Baychimo" (cross-check only) · Explorersweb 2023, Historic Mysteries 2013/2020 (cross-check only)
- Hudson's Bay Company Archives (Archives of Manitoba): credited for the period photos used as visual reference in the articles above; no dedicated page found.

## Narration (sent to ElevenLabs as plain text)

**HOOK**
They abandoned this ship to the Arctic ice… It kept showing up for thirty-eight years. With no crew.

**CONTEXT / ABANDONMENT**
She was the Baychimo, a fur-trading steamer, trapped by sea ice off Alaska in 1931.
Some of the crew built a hut nearby and waited.

**THE SHIP RETURNS**
Then a blizzard hit. When it cleared… the ship was gone.
They thought she'd sunk. She hadn't.
A hunter spotted her miles away, still afloat.
They took what furs they could… and left her.

**ESCALATION / DECADES**
But she kept coming back.
Traders tried to tow her free. A group of hunters got trapped on board by a storm, for days.

**FINAL SIGHTING / MYSTERY**
She was last seen in 1969, locked in the ice.
Then she vanished. No wreck has ever been found.

- Words: **120** · characters ≈ 640 · estimated 44–48 s (Brad ≈ 2.34–2.6 w/s raw, selective pause edit, tempo ≤ 5 %).
- Dramatic pauses to keep: after "ice…", "crew.", "waited.", "gone.", "sunk.", "hadn't.", "her.", "back.", "days.", "vanished."

## Shot plan (designed after the narration; see `story.ts`)

1. Hook — low orbit around the empty ice-locked ship, snow blowing across the deck (0 → "crew").
2. Name/trap — crane down from the masts to the hull gripped by ice ridges, crew small figures on the ice.
3. Hut — lateral track past the wooden hut, men by a stove pipe, the ship behind.
4. Blizzard — snow wall hides the ship; the camera pulls back from the hut window → empty ice.
5. "She hadn't." — reveal: hunter on an ice ridge points; ship far away, afloat.
6. Furs — men pull a sled of fur bales away; the ship left behind.
7. "kept coming back" — environmental tracking: the empty ship drifting in open leads, seasons change.
8. Traders — over-the-shoulder from a small schooner; men haul taut lines; the ice doesn't let go.
9. Storm aboard — hunters huddled in the ship's saloon, lantern swinging, windows white with storm.
10. 1969 — Inupiat group on the shore ice looks at a rusted, ice-locked hull (a page/logbook "1962" in an earlier beat).
11. Vanished — the ice where she was; slow pull-back to the empty white ocean. Last word = end.
