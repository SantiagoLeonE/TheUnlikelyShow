# The Unlikely Show #010 — Poon Lim (1942–1943) — SCRIPT v2 (awaiting the user's explicit approval)

- **Concept (approved 2026-11-23, not changed):** "He survived 133 days alone on a raft."
- **Status:** v2 applies the user's 7 adjustments (2026-12-01). No voice generated. **0 credits spent.**
- **ElevenLabs balance (checked 2026-12-01, read-only):** 9,235 / 10,000 used → **765 left** (reset ≈ 2026-12-21).
  Narration text: **704 characters** with the optional line, **637** without (≈ the same in credits with `eleven_v4`).
  Enough for **one** take, not two.
- Research: `../INVESTIGACION_010_POON_LIM.md`.

### Cambios v1 → v2 (pedidos por el usuario, 2026-12-01)

| # | Pedido | Resultado |
|---|---|---|
| 1 | sin marcas talladas 1–133 | **eliminadas**. El tiempo se cuenta con luz (amanecer, mediodía, atardecer, noche con luna y estrellas), lluvia, estado del mar, desgaste de la balsa y la ropa, y un Poon Lim más delgado al final (respaldado: perdió ~20 lb) |
| 2 | inglés más natural | «It sank in two minutes.» → «a German U-boat sank his ship in minutes.» · «spent two hours in the water before he reached…» → «clung to a plank for hours before finding an empty raft.» · «He'd be out there for 133.» → «The raft's food lasted about fifty-five days. After that, he had to catch what he ate.» · se quita «So he improvised.» (la transición la hace la frase anterior) |
| 3 | récord preciso según Guinness | «Guinness still lists it as the longest recorded survival alone on a raft.» (Guinness: «The longest recorded survival alone on a raft is 133 days…») |
| 4 | escena del barco fuerte | «A ship came close enough to see him. He shouted. It kept going.» + secuencia visual de 5 pasos (abajo) |
| 5 | tiburón como acción continua | «He used seabirds as bait to hook a shark. When it attacked, he beat it with a water jug.» + una sola toma continua (abajo) |
| 6 | audio como #007 AUDIO_REVISED | plan sonoro abajo |
| 7 | no gastar créditos | nada generado |

---

## Aprendizajes aplicados

| Fuente | Qué se aplica | Cómo, en #010 |
|---|---|---|
| E1 hook visual en el cuadro 0 | la imagen más fuerte desde el cuadro 0 | Poon Lim diminuto en la balsa en medio de un océano enorme; grúa que se aleja y lo deja cada vez más pequeño |
| E2 paradoja ≤ 1,5 s | «133 days alone» antes de 1,5 s | frase 1, 8 palabras, sin fecha |
| E3 / X12 / X32 / X34 personas que actúan + puerta de pruebas | cada frase = una acción física | aferrarse al tablón, subir a la balsa, racionar, doblar el resorte, trenzar la cuerda, beber lluvia del chaleco, atrapar la gaviota, lanzar el sedal, pelear con el tiburón, gritar al barco, ser ayudado a subir a la barca; hoja de pruebas del personaje (giro, manos, perfiles) antes de cualquier toma |
| E4 evento convincente | hundimiento + tiburón + barco que pasa | océano con oleaje (shader de agua de #009 adaptado a mar abierto), barco que se hunde, tiburón que sacude la balsa, carguero a escala real |
| E5 / E6 cámara variada, ≤ 2 cortes duros | grúa, órbita, sobre el hombro, cenital, contrapicado, lateral, travelling | 1 corte duro planeado (el impacto del torpedo); el resto, movimiento continuo y fundidos |
| E7 animación sobre la voz final | todo por palabras con el `words.json` real | producción |
| E8 / E9 ritmo natural y pausas | puntuación que ayuda; pausas con intención solo en «He shouted. / It kept going.» | sin etiquetas de audio (como #009) |
| E11 subtítulos sin duplicar | sin cifras escritas en el mundo que repitan el subtítulo | subtítulos |
| E15 portada | 2 frases candidatas, 2 diseños | fase de portada |
| X18 / X24 (Brad lento, techo ~114) | **116 palabras de base** + 13 de la frase opcional final | se decide con la duración real de la toma |
| X23 objeto-hilo | **la balsa** (y su toldo de lona): nueva → gastada, el toldo roto y remendado, algas en los bordes | hook, medio y cierre; también la portada |
| X26 / X27 resultado absurdo + micro-revelaciones | la frase 1 da el resultado; ~13 revelaciones | tabla abajo |
| X35 agua con shader | océano abierto con oleaje, espuma, lluvia y reflejos de luna | producción |
| #007 AUDIO_REVISED / #009 | fondo continuo, ducking suave, 0 interrupciones medidas | plan sonoro |
| PATRÓN-2 pico real tras AAC | techo del limitador −2,4 dB, medir el MP4 | mezcla |
| PATRÓN-5 personas pequeñas | un solo protagonista, casi siempre en plano medio o primer plano; el plano general solo para la escala | plan visual |

---

## Script (English, US) — v2

> He survived 133 days alone on a raft.
>
> In 1942, a German U-boat sank his ship in minutes.
>
> Poon Lim clung to a plank for hours before finding an empty raft.
>
> The raft's food lasted about fifty-five days. After that, he had to catch what he ate.
>
> A flashlight spring became a fishhook. Rope became fishing line. His life jacket caught rain.
>
> He used seabirds as bait to hook a shark. When it attacked, he beat it with a water jug.
>
> A ship came close enough to see him. He shouted. It kept going.
>
> Three Brazilian fishermen finally found him. He'd lost just twenty pounds.
>
> Guinness still lists it as the longest recorded survival alone on a raft.
>
> *(optional)* His reaction? "I hope no one will ever have to break that record."

**Exact count** (tokens; «133», «1942», «U-boat», «fifty-five», «raft's», «He'd» = 1 each):
8 · 10 · 13 · 14 · 15 · 19 · 13 · 11 · 13 = **116 words** · optional line 13 → **129 words** in total.

**Estimated duration** (Brad's natural speed, #004–#009: 2.04–2.42 w/s raw, ~2.3–2.4 w/s after selective pauses, no tempo):
- 116 words → **≈ 48–51 s** (likely ~49 s).
- 129 words → **≈ 53–56 s** (over the 50 s target).

### Micro-revelations

1. 133 days, alone, on a raft · 2. a U-boat, 1942 · 3. sunk in minutes · 4. hours on a plank · 5. an empty raft · 6. food for
~55 days · 7. after that, he caught everything · 8. spring → hook · 9. rope → line · 10. life jacket → rain · 11. birds → shark
bait · 12. beat a shark with a jug · 13. a ship saw him and kept going · 14. found; only 20 lb lost · 15. Guinness record ·
16. (optional) his line.

### Fact check

| Line | Source | Certainty |
|---|---|---|
| 133 days alone on a raft | Guinness; uboat.net (23-nov-1942 → 5-apr-1943) | documented (1943 press: 132) |
| 1942, German U-boat, sank his ship in minutes | uboat.net (U-172, two torpedoes, sank within about two minutes) | documented |
| clung to a plank for hours, empty raft | Wikipedia (Blake 1956): resurfaced with planks, used one to stay afloat, ~2 h to the raft; TIFO «around two hours» | documented in secondary sources; «for hours» is the safe wording |
| food lasted about 55 days | Wikipedia (McDermott 1943) | one cited source → «about» |
| after that, he caught everything he ate | Wikipedia, TIFO: fish, gulls, shark after the stores ran out | documented |
| flashlight spring → hook, rope → line, life jacket → rain | Wikipedia (Lennon, *Daily Telegraph* 2018); TIFO | documented (TIFO says «flashlight wire») |
| seabirds as bait, shark, attacked, water jug | Wikipedia (Lennon 2018): gull remains as bait; it attacked him once aboard; he beat it with a water container | documented in one journalistic source + TIFO; «jug» vs «container» |
| a ship came close enough to see him, he shouted, it kept going | Wikipedia (Lennon 2018): crews of a cargo ship saw him and did not pick him up despite his shouts | documented in secondary sources; «close enough to see him» is inferred from «saw him» |
| three Brazilian fishermen, 20 lb | Wikipedia (Raum 2020); Guinness; uboat.net | documented |
| Guinness still lists it… | Guinness record page (checked 2026-12-01) | documented |
| «I hope no one will ever have to break that record.» | *New York Times*, 17-jul-1943, p. 6 (via Wikipedia) | documented (press quote; not read directly) |

---

## Visual direction for the two key scenes (no voice yet)

### The ship (≈ 4–5 s, «A ship came close enough to see him. He shouted. It kept going.»)

1. Over-the-shoulder from behind Poon Lim: a cargo ship's silhouette appears on the horizon, smoke from the funnel.
2. He gets up on his knees, then stands, holding the canopy pole for balance (he is on a moving raft).
3. «He shouted.» — side close-up, mouth open, hand cupped at the mouth. (Shouting is documented; no flag, no flare.)
4. The ship slides past at a distance, at full scale, without turning; its wake rocks the raft a few seconds later.
5. «It kept going.» — slow crane up and back: the ship becomes small; Poon Lim alone again, sitting down; only the wind remains.
   Music drops to a single held note; the ocean bed continues.

### The shark (one continuous take, ≈ 5 s)

Continuous camera on the raft (low lateral move, no cuts): a gull lands → he grabs it → (fade of 6 frames to later) bird remains
on the hook, line goes out → the line snaps taut, he pulls with both hands, feet braced → the shark comes over the edge, the
raft tilts → the shark thrashes, he lifts the water jug with both hands and strikes (the blow is at the edge of the frame, no
gore) → he sits back, exhausted, the shark still. One action, one space, the camera follows.

### Passage of time (no invented facts)

Lighting presets in story order: storm-grey afternoon of the sinking → first dawn on the raft → harsh noon → rain squall
(life jacket) → sunset (gulls) → moonlit night with stars → grey heavy swell → calm glassy morning (ship) → dawn of the rescue.
Raft wear: clean planks → salt stains, frayed rope, torn canopy patched with knots, algae on the edges. Poon Lim: slightly
thinner face and looser clothes at the end (20 lb lost); no beard or burns (not documented).

## Sound plan (summary)

- **Continuous bed under the whole Short:** ocean (waves on the raft, slaps on the planks), wind, raft creak; never removed in
  the pauses. Music (low strings + soft piano, mid register) continuous under the narration.
- **Mix from #007 AUDIO_REVISED / #009:** soft phrase-linked ducking (music −3 dB, ambience −2 dB, attack 150 ms, release 800 ms,
  no release in pauses < 0.7 s); word protection only where the voice sounds, capped; continuity check
  (`check_audio_*.py`): 0 bed drops ≥ 10 dB, 0 % < −50 dBFS.
- **Key SFX:** torpedo impact (planned cut), metal groan and bubbles; plank splash; rope creak; rain on canvas; gull wings;
  line zip and snap; shark thrash and water slaps; jug impact (muffled); ship's horn-less distant engine thrum and wake; the
  fishermen's oars.
- **One declared musical silence:** after «It kept going.» — only wind and sea.
- Limiter ceiling −2.4 dB; −14 LUFS; true peak measured on the MP4.
