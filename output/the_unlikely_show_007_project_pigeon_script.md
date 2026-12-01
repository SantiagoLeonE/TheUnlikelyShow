# The Unlikely Show #007 — "The Missile Pigeons Were Supposed to Steer" (Project Pigeon, 1940–1953)

Target: 45–49 s · American English · ElevenLabs "Hey Its Brad – Clear Narrator" (`Dslrhjl3ZpzrctukrQSN`, `eleven_v4`,
same default settings as #002/#004/#006, plain text, **no tempo**) · 1080x1920, 30 fps · composition `Pigeon`
(`src/videos/pigeon/`).
Research: `../INVESTIGACION_007_PROJECT_PIGEON.md` · Benchmark: `../AUDITORIAS/ANALISIS_COMPARATIVO_REFERENCIAS_2026.md`.

**Estado: guion aprobado por el usuario (2026-11-24). Voz autorizada: una generación con Brad.**

## Aprendizajes aplicados (de #001–#006 y del benchmarking 2026)

| Origen | Aprendizaje | Cómo se aplica en #007 |
|---|---|---|
| E1, A1 del benchmark | resultado absurdo en el cuadro 0 | cuadro 0: **prototipo** de la nariz del Pelican en corte transversal (sobre el simulador del laboratorio, con la silueta del planeador en el plano de diseño detrás) con **tres palomas** en sus cámaras; una picotea el barco proyectado en su placa. Nada de vuelo de combate |
| E2, PATRÓN-3 (paradoja tardía) | paradoja ≤ 1,5 s | «Three pigeons… one missile.» → «pigeons» a ~0,5 s, «missile» a ~1,5 s. Mecanismo oculto hasta el centro |
| A2 (micro-revelación cada 3–5 s) | pequeñas sorpresas encadenadas | 11 revelaciones en ~46 s (guerra → Skinner → barcos → cabina → lente → giro → ¿por qué tres? → demostración → risas → archivado/revivido → nunca voló) |
| A3, X23 (objeto-hilo) | un objeto que vuelve | **la nariz de tres palomas**: hook, montaje en el molino, demostración, cierre (en una caja de archivo, sin afirmar dónde está hoy) |
| A5, H3 | inserto-diagrama aislado | la placa translúcida con el barco, sobre fondo liso: el barco se desliza, el pico lo sigue, el ala del misil se inclina — sin palabras técnicas |
| E3, A6, PATRÓN «animación limitada» | personajes que actúan con objetos, caras grandes | Skinner da grano, sostiene la paloma, la coloca en la cámara; primerísimo plano del ojo y el pico; los científicos que contienen la risa |
| A4, E11 | texto dentro del mundo, sin duplicar el subtítulo | placa «PROJECT PIGEON» en la caja; sello «SHELVED» en una carpeta; carpeta «ORCON» de la Navy (sin repetir años que dice la voz) |
| E5, E6, X9, X17 | variedad de cámara, ≤ 2 cortes, uniones continuas | grúa que atraviesa el fuselaje (sin atravesar geometría: el corte transversal es abierto), órbita en la demostración, lateral por el molino, push-in al ojo; 1 corte duro planeado en «and they laughed» |
| E7 | animación hecha para la voz final | todo cronometrado por palabras con la toma real |
| X18, X24, PATRÓN-3 (guion largo) | Brad 2,12–2,42 p/s; presupuesto 105–110 | **106 palabras** (guion del usuario) → 43–49 s brutos → **~40–46 s** tras pausas selectivas |
| E8, E9, H2 | pausas dramáticas solo donde hay giro | puntos suspensivos del usuario: «pigeons…», «perfectly…» |
| X20, X21 | cortes de pausa sobre silencios medidos; golpe en el hueco | la risa contenida cae en el hueco tras «perfectly…» |
| Usuario 2026-11-23, A7 | audio #002/#004 es el estándar; más medios | SFX sutiles (~14 dB bajo la voz), picoteos, aleteos y clics en 1–4 kHz; música sin graves; probar LRA ~2–2,5 |
| E10, E12, E13, X13, X14, X16 | QA completo | `validate_render.py`, `detect_glitches.py`, `check_cameras_007.ts`, `proj.py`, prueba de celular |
| PATRÓN-4 | renders detenidos por memoria | `--concurrency=1`, nada pesado en paralelo |
| E15, X22 | portada: 2 palabras por línea, protagonista claro | ver §5 |
| Precisión (#006: fuente secundaria con error) | ≥ 2 fuentes; fuente primaria | Skinner 1960 leído completo; NIST tenía mezclado lo eléctrico de ORCON con la guerra → el guion no lo dice |
| Tono | arma real, sin trivializar | humor solo en el contraste paloma/arma y en la risa documentada; sin explosiones ni impactos (nunca se usó en combate) |

## 1. Script (English, US) — APROBADO por el usuario 2026-11-24 (versión del usuario)

> **Three pigeons… one missile. Their job? Steer it.**
>
> World War Two. Hitting ships from the air was dangerous.
>
> So psychologist B. F. Skinner trained pigeons to peck at pictures of ships.
>
> The Pelican glide bomb was designed with room for three.
>
> A lens showed each bird the target. When the image slipped off-center, pecks triggered air-powered steering.
>
> Why three? A majority vote guarded against one bird pausing.
>
> Skinner showed a live pigeon to top scientists. It performed perfectly… and they laughed.
>
> Project Pigeon ended in 1944. The Navy revived the idea as ORCON, canceled in 1953.
>
> No pigeon-guided bomb ever flew in combat.

- Palabras: **106** según el usuario (103 separadas por espacios; «off-center», «air-powered» y «pigeon-guided» cuentan
  como dos). Los años se pronuncian como 3 palabras cada uno. Caracteres: **625**.
- Duración estimada (Brad, sin tempo): 103 palabras / 2,12–2,42 p/s → **43–49 s brutos** → **~40–46 s** tras el recorte
  selectivo de pausas.
- Versión anterior (107 palabras, propuesta de Claude) sustituida por esta a petición del usuario.

## 2. Traducción al español (solo referencia)

> Tres palomas… un misil. ¿Su trabajo? Dirigirlo.
> Segunda Guerra Mundial. Atacar barcos desde el aire era peligroso.
> Así que el psicólogo B. F. Skinner entrenó palomas para picotear fotos de barcos.
> La bomba planeadora Pelican se diseñó con espacio para tres.
> Una lente le mostraba el objetivo a cada ave. Cuando la imagen se salía del centro, los picotazos activaban una
> dirección accionada por aire.
> ¿Por qué tres? Un voto de mayoría protegía contra la pausa de un ave.
> Skinner mostró una paloma viva a científicos de primer nivel. Lo hizo perfectamente… y se rieron.
> Project Pigeon terminó en 1944. La Marina revivió la idea como ORCON, cancelada en 1953.
> Ninguna bomba guiada por palomas voló jamás en combate.

## 3. Verified facts

| # | Claim | Sources | Confidence |
|---|---|---|---|
| 1 | three pigeons, one missile, meant to steer it | Skinner 1960 (nose of the Pelican for three pigeons, Fig. 3); Army 2013; NIST 2017 | high |
| 2 | hitting ships from the air was dangerous | Skinner Foundation (pilots flew so close they were often shot down); NIST («dumb» bombs) | high |
| 3 | Skinner trained pigeons to peck pictures of ships | Skinner 1960; NIST; Army | high |
| 4 | the Pelican glide bomb had room for three pigeons | Skinner 1960 («adequate space in the nose of the Pelican for three pigeons, each with its own lens and plate»; «wing-steered glider»); Wikipedia (Pelican, guided glide bomb). Matiz: la nariz de palomas se diseñó **para** el Pelican, que era un proyecto de radar de la NDRC | high (con matiz) |
| 5 | lens → target image; off-center image → pecks → pneumatic (air) signal → steering | Skinner 1960 (four air valves, tambours, servosystem); NIST (servo moved the wings) | high |
| 6 | majority vote against momentary pauses | Skinner 1960 («majority vote… against momentary pauses and aberrations»); NIST | high |
| 7 | demonstration to top scientists; perfect performance; (restrained) laughter | Skinner 1960 (primary) | high |
| 8 | Project Pigeon ended in 1944 | Skinner 1960; Wikipedia (Oct. 1944) | high (year) |
| 9 | the Navy revived it as ORCON, canceled in 1953 | Skinner 1960 (NRL, «ORCON»); Army 2013; Wikipedia | high |
| 10 | no pigeon-guided bomb ever flew in combat | NIST; Army | high |

Deliberately left out: «10,000 pecks in 45 minutes», $25,000, exact cancellation day, invented quotes or dialogue.

**Visual accuracy (instrucción del usuario):** el Pelican con palomas se muestra solo como **prototipo, maqueta,
corte o simulador** en entornos experimentales (laboratorio, molino, sala de demostración). **Nunca** un misil real
volando en combate con palomas a bordo. El hook usa un **corte transversal sobre el plano de diseño / el simulador**,
no un vuelo de combate.

## 4. Shot plan (preliminary — se cronometra con la toma real)

| # | Voz | Imagen / acción | Cámara | Sonido |
|---|---|---|---|---|
| 1 | Three pigeons… one missile. | cielo sobre el mar, el planeador gris en vuelo; la nariz en **corte transversal abierto**: tres palomas con chaleco en sus cámaras, una picotea un barco en su placa | push-in rápido hacia la nariz que termina en el corte | viento, zumbido de vuelo, picoteo seco |
| 2 | Their job? Steer it. | primer plano: el pico golpea el barco, el ala se inclina | lateral siguiendo el ala | clic + servo |
| 3 | World War Two. Bombs kept missing… | bombas que caen y levantan agua lejos de un barco (sin víctimas) | grúa descendente | silbido lejano, salpicaduras |
| 4 | So psychologist B. F. Skinner trained pigeons… | laboratorio en Minnesota: Skinner pone grano, la paloma picotea una foto de un barco | órbita lenta | aleteo, grano, papel |
| 5 | Then he built them a cockpit… inside the missile's nose. | último piso del molino: Skinner coloca una paloma en la cámara de la nariz | lateral por el molino | metal, pestillo |
| 6 | A lens showed each bird the target… | **inserto-diagrama**: placa translúcida con el barco, el barco se desliza, el pico lo persigue, el misil gira | fijo con deriva | picoteo, servo |
| 7 | Why three? …outvoted it. | las tres cámaras; una paloma mira a otro lado; las otras dos picotean el barco; la tercera vuelve | push-in por la fila | tres picoteos en ritmo |
| 8 | Skinner showed a live pigeon to top scientists. | sala con mesa larga, una docena de científicos; caja negra con la ventanita | órbita | murmullo |
| 9 | It worked perfectly… and they laughed. | la paloma picotea perfecto; un científico tapa el proyector; las caras contienen la risa | **corte duro** a las caras | risa contenida en el hueco |
| 10 | Project Pigeon was shelved in 1944… | carpeta con sello; la nariz en una caja de embalaje | grúa sobre la mesa | sello, caja |
| 11 | …revived by the Navy, and killed for good in 1953. | laboratorio de la Navy, una paloma ante una pantalla con un barco filmado; luz que se apaga | alejamiento | proyector que se detiene |
| 12 | The birds never flew a single mission. | una paloma en una ventana mira volar un avión lejano; la nariz en la caja en primer plano | alejamiento final | arrullo, motivo musical sin resolver |

## 5. Cover candidates (fase de portada)

| Frase | Palabras / líneas | Curiosidad | Fidelidad | Nota |
|---|---|---|---|---|
| **A. THREE PIGEONS. / ONE MISSILE.** | 4 / 2 | alta, se entiende sin contexto | exacta (diseño) | 2 palabras por línea (X22); «MISSILE» en rojo |
| B. BIRDS AT / THE CONTROLS | 4 / 2 | media | exacta | menos concreta |
| C. PIGEON / PILOTS? | 2 / 2 | alta | exacta como pregunta | quizá demasiado corta para explicar «arma» |

Propuesta: **A** (principal: nariz en corte con tres palomas y el barco en la placa) y **C** (alternativa: primerísimo
plano del ojo de la paloma con el barco reflejado). Se decide en la fase de portada con `cover_check.py`.

## 6. Título

- YouTube (propuesto): **The Missile Pigeons Were Supposed to Steer | elevenlabs.io** (plan gratuito, sin monetizar).
- Alternativa: «Three Pigeons Were Trained to Steer a Missile».
