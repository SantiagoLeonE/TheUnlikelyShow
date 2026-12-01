# The Unlikely Show #006 — "The War That Lasted 38 Minutes" (Anglo-Zanzibar War, 1896)

Target: 40–50 s · American English · ElevenLabs "Hey Its Brad – Clear Narrator" (`Dslrhjl3ZpzrctukrQSN`, `eleven_v4`,
same default settings as #002/#004, plain text, **no tempo**) · 1080x1920, 30 fps · composition `Zanzibar`
(`src/videos/zanzibar/`).
Research: `../INVESTIGACION_006_ANGLO_ZANZIBAR.md`.

## Aprendizajes aplicados (de #001–#005)

| Origen | Aprendizaje | Cómo se aplica en #006 |
|---|---|---|
| E1, hooks de #003 v3 / #005 | imagen más llamativa desde el cuadro 1 | cuadro 0: la torre del reloj marca las 9:00 en primer plano y detrás, en el puerto, los buques británicos con los cañones girando hacia el palacio; humo del primer disparo antes de 1 s |
| E2, PATRÓN-2 (paradoja tardía) | paradoja en ≤ 1,5 s; nunca empezar con fecha | «This war began just after nine a.m. By nine-forty… it was over.» — «war» llega a ~0,4 s y la paradoja completa a ~3 s; la imagen (reloj + flota) la da desde el cuadro 0 |
| E3, X12 | cada acción narrada la hace un personaje | Khalid se sienta en el trono y la guardia levanta la bandera roja; Cave entrega el ultimátum y Khalid lo rechaza; artilleros que cargan y disparan; guardias que corren; Khalid que sale a caballo; Hamoud que firma en la Aduana |
| E4 | evento convincente | fogonazos de los cañones, proyectiles con estela, impactos con astillas y polvo, el palacio que arde y se hunde, el yate que dispara, recibe impactos y se escora |
| E5, X10, X11 | variedad de cámara (por trayectoria) | grúa desde el reloj al puerto, lateral a lo largo de la flota, por encima del hombro del artillero, órbita sobre el palacio en llamas, seguimiento de Khalid, alejamiento final; ≤ 50 % acercamientos |
| E6, X9, X17 | ≤ 2 cortes duros; uniones continuas con continuidad total | 1 corte duro planeado en «opened fire» (el primer cañonazo); resto, uniones BLEND o fundidos con la luz fundida (X17) |
| E7 | animación hecha para la voz final | todo cronometrado por palabras (`timing.ts`) con la narración real |
| E8, E9, X15c, **X18** | Brad: 2,27–2,42 p/s brutos; presupuesto prudente 112–115 palabras | **115 palabras**; puntos suspensivos solo antes de los giros (nine-forty…, At nine…, fired back…) |
| PATRÓN-2 (guion largo para la voz) | #003 50,9 s, #005 52,2 s | estimación: 115 / 2,35 ≈ 49 s brutos → ≈ 46–47 s tras el recorte selectivo |
| X20 | cortes de pausa sobre silencios medidos | `edit_narration_006.py` derivado del de #005 (se niega a cortar voz) |
| X21 | golpe sonoro al terminar la palabra, ventana protegida | el primer cañonazo cae en el hueco tras «opened fire» |
| **Usuario 2026-11-23** | audio de #002/#004 es el estándar; SFX sutiles | cañonazos contenidos (nunca por encima de la voz), ~14 dB bajo la voz de media, ambiente de puerto ~18 dB, música sin graves |
| E10, R4, X19 | prueba de celular; música en registro medio | mezclador de #005 con simulación de celular y margen por palabra ≥ 6 dB |
| E11 | subtítulos sin duplicar | las horas se ven en el reloj; el subtítulo dice las palabras, sin rótulo extra de «9:00» |
| E12, E13, X13, X14, X16 | validación real, detector de saltos, cámaras por código, proyección 9:16 | `validate_render.py`, `detect_glitches.py`, `check_cameras_006.ts`, `proj.py` |
| PATRÓN-4 | renders detenidos por memoria | `--concurrency=1`, nada pesado en paralelo |
| PATRÓN-3 | personajes pequeños en exteriores | planos medios en el palacio, la cubierta y la Aduana; personajes en primer plano con la acción detrás |
| E15, X22 | portada personalizada; líneas cortas | fase de portada con dos frases; ≤ 2 palabras por línea cuando se pueda |
| Precisión (#004/#005) | tabla de confianza; nada en disputa | «about thirty-eight minutes»; «killed or wounded», no «killed»; sin nombre del sultán fallecido; «often called» la más corta |
| Tono (usuario #006) | no convertir la guerra en comedia | sin chistes; la desproporción se cuenta con datos; personajes de Zanzíbar dignos, sin estereotipos |

## Verified facts (ver `INVESTIGACION_006_ANGLO_ZANZIBAR.md`)

| # | Claim in the script | Sources | Confidence |
|---|---|---|---|
| 1 | began just after nine a.m.; over by about nine-forty | Historical Association (9am); Turki/FO (exactly 9 a.m.; ~40 min); Historic UK (9:00 order, 9:02, 9:40) | high |
| 2 | Zanzibar, 1896; the sultan suddenly died | HA; Turki; Historic UK; BOA; Royal Ark (Hamad bin Thuwaini, 25 Aug 1896) | high |
| 3 | a prince named Khalid seized the palace and the throne | HA; SAHO; Turki; Historic UK; BOA | high |
| 4 | Zanzibar was a British protectorate | Turki (1890); Historic UK; BOA | high |
| 5 | Britain wanted a different sultan (Hamoud) | HA; SAHO; Turki (Hardinge 1896) | high |
| 6 | ultimatum: leave the palace by nine; Khalid refused | SAHO; Turki/FO; Historic UK | high |
| 7 | at nine the warships opened fire | HA; Turki/FO | high |
| 8 | shells tore through the palace and set it ablaze | Turki («set on fire… ruined and burnt»); Historic UK (wooden structure collapsing) | high |
| 9 | the sultan's royal yacht fired back and was sunk | Turki (Glasgow fired, sank); SAHO (yacht Glasgow sunk) | high |
| 10 | Khalid fled to the German consulate | HA; SAHO; Turki; Historic UK; BOA | high |
| 11 | on Khalid's side, around five hundred killed or wounded | Turki («500 dead and injured»); SAHO; Historic UK; Britannica (500 casualties) — HA's «died» is the outlier | high (as combined estimate) |
| 12 | the British: one sailor wounded | Turki (one seriously injured); Historic UK (petty officer); HA (one marine injured) | high |
| 13 | that same day, Britain's choice became sultan | Turki (signed terms at the Customs House on the 27th); Royal Ark (proclaimed 27 Aug) | high |
| 14 | about thirty-eight minutes; often called the shortest war in history | Historic UK, BOA (38); range 37–45 in other sources; «widely believed» (Britannica) | high for "about", disputed exact figure |

## Narration (sent to ElevenLabs as plain text) — 115 words

**HOOK**
This war began just after nine a.m. By nine-forty… it was over.

**CONTEXT**
Zanzibar, 1896. When the sultan suddenly died, a prince named Khalid seized the palace and the throne.
But Zanzibar was a British protectorate, and Britain wanted a different sultan.

**CONFLICT**
Their ultimatum: leave the palace by nine. Khalid refused.

**EXPLOSION**
At nine… the warships opened fire.

**DEVELOPMENT**
Shells tore through the palace and set it ablaze.
The sultan's royal yacht fired back… and was sunk.

**RESOLUTION**
Khalid fled to the German consulate.
On Khalid's side, around five hundred were killed or wounded. The British? One sailor wounded.

**CONSEQUENCE**
That same day, Britain's choice became sultan.

**FINAL BEAT**
The whole war lasted about thirty-eight minutes. Often called the shortest in history.

### Exact text for ElevenLabs (copy/paste, 1 generation)

```
This war began just after nine a.m. By nine-forty... it was over.
Zanzibar, eighteen ninety-six. When the sultan suddenly died, a prince named Khalid seized the palace and the throne. But Zanzibar was a British protectorate, and Britain wanted a different sultan.
Their ultimatum: leave the palace by nine. Khalid refused.
At nine... the warships opened fire.
Shells tore through the palace and set it ablaze. The sultan's royal yacht fired back... and was sunk.
Khalid fled to the German consulate. On Khalid's side, around five hundred were killed or wounded. The British? One sailor wounded.
That same day, Britain's choice became sultan.
The whole war lasted about thirty-eight minutes. Often called the shortest in history.
```

Voice: Hey Its Brad – Clear Narrator for Documentary · model Eleven v4 (`eleven_v4`) · default settings (as #002/#004),
no speed change, no audio tags.

## Traducción al español (revisión interna)

Esta guerra empezó poco después de las nueve de la mañana. A las nueve y cuarenta… había terminado.
Zanzíbar, 1896. Cuando el sultán murió de repente, un príncipe llamado Khalid tomó el palacio y el trono.
Pero Zanzíbar era un protectorado británico, y Gran Bretaña quería otro sultán.
Su ultimátum: salir del palacio antes de las nueve. Khalid se negó.
A las nueve… los buques de guerra abrieron fuego.
Los proyectiles destrozaron el palacio y lo incendiaron.
El yate real del sultán respondió al fuego… y fue hundido.
Khalid huyó al consulado alemán.
Del lado de Khalid, unas quinientas personas murieron o resultaron heridas. ¿Los británicos? Un marinero herido.
Ese mismo día, el candidato de Gran Bretaña se convirtió en sultán.
La guerra entera duró unos treinta y ocho minutos. Suele llamarse la más corta de la historia.

## Final narration in the Short (after the take) — 109 words

The ElevenLabs take (one generation, 728 credits) came out at 54.3 s (2.12 w/s raw, slower than #004/#005). With the
selective pause edit (cuts only inside measured silences, no tempo) the full text gave 50.5 s of speech (> 50 s). To
stay under 50 s **without speeding up the voice**, the last sentence "Often called the shortest in history." was
removed, cutting inside the measured 0.42 s silence after "minutes." (its pitch falls 124 → 72 Hz, a sentence end like
"sunk." 115 → 76 Hz). The Short ends on **"The whole war lasted about thirty-eight minutes."** — the title's figure, said
with "about". The full take is kept in `voz_006/elevenlabs_raw_brad.mp3`.

Result: 109 words, 48.8 s of speech, video 49.4 s.

## Word count and duration estimate

- **115 words** narrated (1896 counted as one word; «nine-forty», «thirty-eight» as one each).
- Brad, measured: #004 2,42 p/s raw (120 w → 49,5 s), #005 2,27 p/s raw (122 w → 53,8 s).
- Estimate: 115 / 2,27–2,42 = **47,5–50,7 s raw** → after selective pause editing (−2 to −3 s) **≈ 45–48 s** of speech,
  final video ≈ 46–49 s. Inside 40–50 s without tempo.
