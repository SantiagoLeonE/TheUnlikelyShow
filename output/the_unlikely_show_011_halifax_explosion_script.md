# The Unlikely Show #011 — Halifax Explosion (1917) — SCRIPT v1 (proposal, awaiting the user's approval)

> **Nota de estado (2026-12-05):** versión **histórica (v1)**, no usada tal cual. El texto aprobado y producido es la **v3** (`the_unlikely_show_011_halifax_explosion_script_v3.md`). Short #011 aprobado por el usuario el 2026-12-05.

- **Status:** proposal for review (2026-12-04). The story is **not yet assigned** to #011 (the user decides).
- **No voice generated, 0 credits spent.** ElevenLabs account verified read-only: 0 / 10,000 used (see the preproduction report §3).
- Research: `../INVESTIGACION_011_HALIFAX_EXPLOSION.md` · Preproduction: `the_unlikely_show_011_preproduction.md`.

---

## Aprendizajes aplicados

| Fuente | Qué se aplica | Cómo, en #011 |
|---|---|---|
| E1 hook visual en el cuadro 0 | la imagen más fuerte desde el cuadro 0 | la columna blanca sobre el puerto, ya en movimiento, desde el cuadro 0; luego «rebobina» al choque |
| E2 + PATRÓN-4 (paradoja tardía por cifras largas, #010 a 2,5 s) | la paradoja antes de 1,5 s, **sin números al inicio** | «A slow bump caused this explosion.»: «bump» ≈ 0,7 s, «explosion» ≈ 1,6 s; la primera cifra llega en la frase 2 |
| E3 / X12 / X32 personajes que actúan | cada frase = una acción visible | tabla frase por frase abajo |
| **#010 §6.1: poses clave sin transición (4 saltos)** | animación continua con el rig LV-1 | todas las poses son curvas continuas (postura, IK de muñecas, expresiones); los únicos cambios discretos son de vista, con aplastamiento-estiramiento (aprobado en E1) y declarados al detector |
| E4 evento convincente | explosión legible sin gore | destello → onda de choque → columna blanca → el ancla que vuela (escala) |
| E5 / E6 cámara variada, ≤ 2 cortes | 8 tipos de movimiento, 1 corte planeado | corte duro solo en el destello de «exploded» |
| E7 animación sobre la voz final | todo cronometrado por `words.json` | producción |
| E8 / E9 ritmo natural, pausas | sin etiquetas, puntuación que ayuda; pausa con intención antes de «she exploded» y tras «died» | ElevenLabs |
| X18 / X24 Brad 2,04–2,46 p/s, techo ~114 | **114 palabras**, con una frase prescindible (la 5) | si la toma pasa de 50 s, se quita la frase 5 en un silencio medido |
| E10 / #007 AUDIO_REVISED / #010 | fondo continuo, 0 interrupciones, margen ≥ 6 dB | la explosión cae en el hueco **después** de «exploded» (X21), nunca sobre la palabra |
| E11 subtítulos sin duplicar | sin cifras escritas en el mundo | ningún rótulo con números |
| X23 objeto-hilo | el **ancla** del Mont-Blanc (en la proa → vuela → queda en la nieve) y la **luz** (fuego naranja → destello blanco → nieve azul → luces cálidas del árbol) | hook, medio y cierre |
| X26 / X27 resultado absurdo + microrevelaciones | la frase 1 da el resultado; 14 revelaciones en ~48 s | lista abajo |
| X29 texto en el mundo | sin texto (no hay rótulos verificados que mostrar) | — |
| PATRÓN-6 personas pequeñas | los planos abiertos solo para escala; las acciones en plano medio | plan de tomas |
| E15 portada | 2 frases, 2 diseños | fase de portada |
| Respeto (nuevo tema) | sin cuerpos, heridas ni sangre; el daño se cuenta con escala, luz y vacío | dirección visual |

---

## Script (English, US) — v1

> A slow bump caused this explosion.
>
> Halifax, Canada, 1917. Two ships collided in the harbor, barely moving.
>
> One of them carried almost three thousand tons of explosives, with no warning flag.
>
> The crash cracked open fuel barrels on deck. They caught fire.
>
> The crew rowed away, shouting warnings no one understood. *(expendable — cut first if the take runs long)*
>
> The burning ship drifted into a pier, and crowds gathered to watch.
>
> About twenty minutes after the bump, she exploded.
>
> The blast threw part of her anchor more than two miles.
>
> Nearly two thousand people died.
>
> That night, a relief train left Boston and pushed through a blizzard.
>
> A year later, Halifax thanked Boston with a Christmas tree. One still arrives every year.

**Exact count** (by script, whitespace tokens; «1917» = 1): 6 · 11 · 14 · 11 · 9 · 12 · 8 · 11 · 5 · 12 · 15 = **114 words**
(**105** without line 5). **679 characters** (≈ 680 credits with `eleven_v4`; 10,000 available).

**Estimated duration with Brad** (measured natural speed #004–#010: 2.04–2.46 w/s including pauses, no tempo):
- 114 words → **46–56 s**, most likely **≈ 48–50 s** (#009: 114 → 48.5 s; #010: 118 → 48.2 s).
- 105 words (line 5 cut) → **43–51 s**.
- One generation only. If the take is > 50 s, line 5 is removed in a measured silence (X20/X24); no tempo change.

**Pronunciation:** no foreign names (the ship's name was left out on purpose: «Mont-Blanc» risked «Mont Blank»). «Halifax»,
«Boston», «1917» → check with ASR after the take.

## Spanish reference translation (not for narration)

> Un choque lento causó esta explosión. / Halifax, Canadá, 1917. Dos barcos chocaron en el puerto, casi sin moverse. / Uno de
> ellos llevaba casi tres mil toneladas de explosivos, sin bandera de advertencia. / El choque rompió barriles de combustible en
> la cubierta. Se incendiaron. / La tripulación se alejó remando, gritando avisos que nadie entendió. / El barco en llamas derivó
> hasta un muelle, y la gente se reunió a mirar. / Unos veinte minutos después del choque, explotó. / La explosión lanzó parte de
> su ancla a más de tres kilómetros. / Murieron casi dos mil personas. / Esa noche, un tren de socorro salió de Boston y atravesó
> una ventisca. / Un año después, Halifax agradeció a Boston con un árbol de Navidad. Todavía llega uno cada año.

---

## Line by line

| # | Text | Function | Fact / level | Source | Image | Character action | Sound |
|---|---|---|---|---|---|---|---|
| 1 | A slow bump caused this explosion. | hook: absurd result first | collision at slow speed (D); explosion (D) | Parks Canada; Wikipedia (Flemming 2004) | frame 0: white column of smoke over the harbor, rising and curling; the camera pulls back fast over the rooftops (time "rewinds") to two hulls nudging | — (scale) | low rumble already rolling; reverse whoosh into calm water |
| 2 | Halifax, Canada, 1917. Two ships collided in the harbor, barely moving. | context | 6-dic-1917, the Narrows (D) | Parks Canada | the Narrows: Imo's bow eases into Mont-Blanc's starboard side; a slow lateral track at water level | officer on the bridge grips the rail as the hull shudders (anticipation → jolt → settle) | gulls, harbor water, a dull metal crunch on «collided» |
| 3 | One of them carried almost three thousand tons of explosives, with no warning flag. | first escalation: hidden danger | 2,653 t = 2,925 short tons (D); no red flag (R) | Guinness; secondary sources | crane up the mast: an empty halyard where a flag would fly; the camera drops through the hatch into stacked crates and barrels (inserto-diagrama, no labels) | a sailor looks up at the empty mast, then down at the hatch | wind in the rigging; a single low cello note |
| 4 | The crash cracked open fuel barrels on deck. They caught fire. | the break | benzol barrels damaged, vapours ignited by sparks (D) | Wikipedia; Parks («a fire broke out») | low, ground-level shot on the deck: a barrel rolls, liquid spreads, a spark, flames climb | two sailors recoil, one raises an arm against the heat (continuous: step back, turn, run) | barrel roll, crackle → fire whoosh (below the voice) |
| 5 | The crew rowed away, shouting warnings no one understood. *(expendable)* | irony | abandoned ship in two boats to Dartmouth (D); shouts not heard/understood (R) | Parks; Wikipedia | over-the-shoulder from a lifeboat: oars pulling, the burning ship behind | rowing cycle with weight; the bow man turns and shouts, cupped hand | oars, splashes, distant shouts (wordless) |
| 6 | The burning ship drifted into a pier, and crowds gathered to watch. | escalation + dramatic irony | drifted ~20 min to Pier 6; crowds on docks, streets, windows (D) | Parks Canada | Richmond hillside: the ship against the pier; foreground silhouettes of onlookers, warm orange light on faces; a window with a family behind the glass | a dockworker points; a boy climbs a crate to see; a woman wipes a window (continuous gestures) | crowd murmur, fire roar across the water |
| 7 | About twenty minutes after the bump, she exploded. | climax | 8:45 → 9:04:35 (D) | Parks; Wikipedia | push-in toward the ship from behind the crowd → **hard cut (planned)** to white | (crowd frozen mid-gesture just before the cut — no injury shown) | music out on «she»; the blast lands in the gap **after** «exploded» (X21) |
| 8 | The blast threw part of her anchor more than two miles. | scale | 1,140-lb anchor shaft, ~2.5 miles (D) | Canadian Register of Historic Places | the white column from far away; a dark shape (the anchor shaft) arcs over the rooftops; the camera follows it to a snowy field where it lands | — | whistle of the arc, heavy thud |
| 9 | Nearly two thousand people died. | weight | 1,782–1,951 (D range) | NS Archives; Guinness; Parks | slow crane over the flattened neighborhood in grey light: roofless houses, a single bent street lamp; **no bodies** | — | declared musical silence; wind only |
| 10 | That night, a relief train left Boston and pushed through a blizzard. | turn: help | left the same night; blizzard; arrived 8 Dec (D) | Government of Nova Scotia | night station: nurses and doctors carry crates aboard; the locomotive plows into snow; lateral tracking along the train | nurse hands a crate up; a doctor climbs the step, holding his hat in the wind | steam, bell, train rhythm; music returns, warm and low |
| 11 | A year later, Halifax thanked Boston with a Christmas tree. One still arrives every year. | payoff + final beat | 1918 tree; revived 1971, annual (D) | Government of Nova Scotia | a tall fir lashed to a flatcar in the snow → crossfade to Boston Common at night: the lit tree, people looking up; final slow crane up the tree | two workers raise the tree; a child looks up at the lights (wonder → smile) | soft bells inside the music; warm resolution; city ambience |

### Micro-revelations (14 in ~48 s, one every ~3.4 s)

1. a bump caused an explosion · 2. Halifax, 1917 · 3. the ships were barely moving · 4. almost 3,000 tons of explosives ·
5. no warning flag · 6. fuel barrels cracked · 7. fire · 8. the crew fled, unheard · 9. the ship drifted to the city ·
10. people came to watch · 11. 20 minutes later, it exploded · 12. an anchor flew over two miles · 13. a train from Boston
through a blizzard · 14. the Christmas tree that still arrives.

### Hook and payoff

- **Hook:** the result first, with the mechanism hidden (X26): a *slow bump* and an *explosion* do not belong in the same
  sentence. No number in the first line (the #010 lesson). The image shows the explosion from frame 0, so the paradox works
  with the sound off.
- **Payoff:** the story does not end on the death toll. The last turn reveals why Boston's Christmas tree comes from Nova
  Scotia, which recasts the disaster as gratitude. It is warm, verifiable, and topical in December.

### Hooks considered

| Hook | Verdict |
|---|---|
| **A slow bump caused this explosion.** | **chosen**: 6 words, paradox at ~1.6 s, true, visual |
| Two ships bumped in a harbor, barely moving. Twenty minutes later, a neighborhood was gone. | strong but the twist arrives at ~5 s |
| Every year, Nova Scotia sends Boston a Christmas tree. The reason is an explosion. | great curiosity gap, but the image of frame 0 would be a tree (weak E1); kept as an alternative opening |
| Crowds came to watch a burning ship. That was the mistake. | blames the victims; rejected |
| The biggest explosion before the atomic bomb… | not independently proven (Guinness record title only); rejected for narration |
