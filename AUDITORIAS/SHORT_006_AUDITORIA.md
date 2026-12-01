# Auditoría — The Unlikely Show #006 "The War That Lasted 38 Minutes" (Anglo-Zanzibar War, 1896)

- **Fecha:** 2026-11-24.
- **Archivo final:** `output/the_unlikely_show_006_anglo_zanzibar.mp4` (= `shorts-caricatura/out/tus006_final_v2.mp4`,
  idéntico byte a byte).
- **Estado:** terminado y validado; **NO publicado, NO programado, NO monetizar** (narración del plan gratuito de
  ElevenLabs, ver `_publish.md`).
- **Proyecto:** `shorts-caricatura/` · composición `Zanzibar` (`src/videos/zanzibar/`) · portadas `ZanzibarCover` ·
  lanzador `RENDERIZAR_TUS006.bat`.
- **Narración:** generada con el conector de ElevenLabs (una sola generación, sin reintentos, 728 créditos; saldo
  2.740 de 10.000). Tiempos por palabra con faster-whisper local (sin Scribe: 0 créditos extra).
- **Limitación:** Claude no puede escuchar. Voz, mezcla, efectos y música se evalúan con mediciones; **la escucha final
  (incluida la prueba en un celular real) es del usuario**.
- **Puntuación general: 7,5 / 10** (#005: 7,5 · #004: 7,6 · #003 v3: 7,6 · #002: 6,9 · #001: 5,4). Portadas: 8 / 10.

Entregables en `output/` (base `the_unlikely_show_006_anglo_zanzibar`): `.mp4`; `_cover.png/.jpg` (principal) y
`_cover_ALT.png/.jpg`; `_cover_notes.md`; `_publish.md`; `_script.md`; `_subtitles.srt`; `_words.json`;
`_mix_report.json`; `_narration_raw_elevenlabs.mp3`; `_narration_edited.wav`; `_stems/` (voz, música, efectos,
ambiente, mezcla). Investigación: `INVESTIGACION_006_ANGLO_ZANZIBAR.md`.

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / relación / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1481 contados al decodificar = 1481 esperados ✅ |
| Duración | vídeo 49,367 s · audio 49,367 s (sin deriva) ✅ (objetivo 40–50 s) |
| Decodificación completa | sin errores (`ffmpeg -v error`) ✅ |
| Log del render | 0 líneas de error; render completo v1 + re-render parcial 290–330, ambos limpios ✅ |
| Formato | H.264 `yuv420p` rango limitado BT.709 + AAC 48 kHz estéreo ✅ |
| Negros / congelados | ninguno ✅ |
| Saltos aislados (`detect_glitches.py`) | v1: 4 → **final: 3, todos planeados** (788 = corte duro de los primeros impactos; 838 y 970 = destellos de impactos de proyectil programados) ✅ |
| Cámaras dentro de objetos (`scripts/check_cameras_006.ts`, cada cuadro) | **0 cuadros** (la primera versión del plano «fled» tenía 64 cuadros dentro del palacio: corregido antes del render) ✅ |
| Cortes duros | **1 planeado** (primeros impactos sobre el palacio) ✅ (E6: ≤ 2) |
| Sonoridad | −14,2 LUFS integrados, pico real −1,4 dBTP, LRA 3,1 LU ✅ |

**Renders:** fotos ×6 rondas → v1 completo (1 cuadro a la vez, sin nada pesado en paralelo, ~15 min, sin cortes por
memoria) → salto real en 303 → re-render parcial 290–330 y empalme verificado (v2) → mezcla y unión.

## 2. Narración (ElevenLabs vía conector)

| Medida | Valor |
|---|---|
| Voz / modelo | «Hey Its Brad – Clear Narrator» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, texto plano, ajustes por defecto (como #002/#004) |
| Llamadas | `account_get_usage` → estimación (0 créditos) → **1 generación** (728 créditos). La API REST no se usó (402 en #005) |
| Toma | MP3 mono 44,1 kHz, 54,32 s; decodifica entera |
| Correspondencia con el guion | **115/115 palabras iguales** (transcripción local; números escritos como cifras por Whisper) |
| Baja confianza del transcriptor | «Khalid» (0,55), «consulate» (0,51) — el texto coincide; revisar de oído |
| Ritmo bruto | **2,12 p/s**, la toma de Brad más lenta hasta ahora (#004 2,42 · #005 2,27) |
| Edición | pausas selectivas sobre silencios medidos (24 anclados, 18 cortes, todos en silencio verificado), **sin tempo** |
| Decisión de duración | el texto completo daba 50,5 s de voz → se quitó la última frase («Often called the shortest in history.») cortando dentro del silencio medido tras «minutes.»; el tono de «minutes.» cae 124 → 72 Hz como los demás finales de frase |
| Resultado | **109 palabras, 48,8 s de voz, 2,24 p/s**; frases 2,23–3,02 p/s (sin contar golpes cortos) |
| Pausas dramáticas | 0,42–0,52 s tras «nine-forty…», «over.», «sultan.», «refused.», «At nine…», «fire.», «back…», «sunk.», «British?», «wounded.», «sultan.» |
| Hook verbal | «war» a **0,29 s**; la paradoja completa («…it was over») llega a 4,6 s. La imagen la da desde el cuadro 0 (cañonero frente al palacio y la torre del reloj) |
| Corrección manual | Whisper estiraba «and» sobre el silencio tras «fired back…» (33,88–34,52 s); se fijó «and» = 34,43 s (comprobado en la forma de onda) |

## 3. Mezcla (medido) — estándar #002/#004/#005

| Medida | #006 | #005 | Objetivo |
|---|---|---|---|
| Volumen / pico real (MP4) | −14,2 LUFS / −1,4 dBTP | −14,2 / −1,6 | −14 / ≤ −1 ✅ |
| Música bajo la voz (banda completa / celular) | 16,4 / 17,3 dB | 16,5 / 17,1 | 12–18 ✅ |
| Ambiente bajo la voz | 18,1 dB (celular 20,1) | 17,9 | discreto ✅ |
| Efectos bajo la voz | 14,2 dB | 14,7 | sutiles (~14) ✅ |
| Margen por palabra (mediana / p10 / mínimo) | 13,0 / 9,5 / **7,5 dB** | 12,0 / 8,9 / 7,1 | ≥ 6 ✅ (el mejor del canal) |
| Peores palabras | «it» 7,5 · «ablaze.» 7,6 · «began» 7,8 | | |
| Limitador | −0,53 dB máx. | −0,6 | sin bombeo ✅ |
| Espectro (< 150 / 150–250 / 250–4k / > 4k Hz) | 16 / 18 / 58 / 9 % | 18 / 21 / 53 / 8 | registro medio ✅ |
| Cañonazo de «opened fire» (sonoridad momentánea) | −17,4 LUFS, **2,5 dB bajo la mediana de la voz** (−14,9), en el hueco sin voz tras «fire» | explosión 2,5 dB bajo | nunca sobre la voz ✅ |

Margen voz − fondo por sección (LU): hook 10,2 · contexto 13,3 · ultimátum 14,6 · nine/guns 13,7 · bombardeo 11,3 ·
víctimas 14,8 · Hamoud/final 14,4.

**Sonido (todo original, sintetizado):** puerto (agua, brisa, jarcia), gaviotas y murmullo de la ciudad el día 25, vítor
de los hombres de Khalid, campana de a bordo, papel del ultimátum, cerrojos de fusil, tic-tac del reloj (carrera hasta
9:40 y golpe a las 9:00), cañones cercano / medio / lejano (sin subgraves), impactos con astillas y cascotes, desgarro de
madera al derrumbarse las galerías, fuego, salpicaduras y burbujas del Glasgow, carrera por el callejón, pluma al
firmar, campanada suave final. **Música:** el tic-tac del reloj como motivo, silencio total en «At nine…» hasta el
cañonazo, pulso contenido en el bombardeo, acordes sombríos en las víctimas, una nota sola en «The British? One sailor
wounded.», acorde frío para el nuevo sultán, motivo sin resolver al final.

## 4. Imagen y cámara

- **Set (un solo mundo, construido en código):**
  - palacio de 6 crujías con galerías de madera verde, cada una con su propio daño (se oscurece y sus plantas altas caen
    hacia el patio), patio con muro, puerta, dos cañones viejos, estrado con el trono, bandera roja del sultanato;
  - Casa de las Maravillas con galerías de hierro y **torre del reloj con manecillas y el arco rojo de 38 minutos**;
    faro, aduana con soportal, callejón al consulado alemán (bandera imperial negra-blanca-roja, correcta para 1896),
    ciudad de azoteas, minarete, palmeras, playa, dhows;
  - escuadra: St George (2 chimeneas, mástiles militares con cofas), Racoon, Philomel, Thrush (cañón de proa animado con
    retroceso), Sparrow — cascos blancos, chimeneas y palos color ante, White Ensign, según el grabado del ILN (1896);
    el Glasgow con casco oscuro y bandera roja, que se escora y se asienta en aguas poco profundas (sin desaparecer).
- **18 tomas**, 2,7 s de media; 5 luces por acto (día 25–26, mañana del 27, combate, después, tarde).
- **Cámara por trayectoria (X10):** 6 acercamientos (33 %), 3 alejamientos, 2 órbitas, 1 lateral largo (99 m), 1
  grúa, 1 seguimiento (huida), 4 derivas lentas → **6 tipos**; acercamientos < 50 % ✅.
- **Interacción frase → acción (X12):** **13/18 tomas con acción clara** (el cañón dispara y la dotación se sobresalta,
  Khalid entra y se sienta en el trono, sus hombres vitorean, el emisario entrega el ultimátum, Khalid lo tira, el reloj
  llega a las 9, el cañón dispara, los guardias corren, el Glasgow dispara y se hunde, Khalid huye, vecinos auxilian a los
  heridos, el cirujano atiende al marinero, Hamoud firma y los notables se inclinan); **5 parciales** (carrera del reloj
  sin personajes, gente pequeña en la vista de Zanzíbar, Rawson y Cave pequeños en «protect», Hamoud de pie sin acción
  en «hamoud0», personajes pequeños en el ultimátum).
- **Tono:** sin chistes; los heridos se muestran ayudados por otros, sin sangre; personajes de Zanzíbar con ropa de la
  época (kanzu, joho, kofia, turbante, kanga) y tonos de piel variados, sin rasgos caricaturizados.

## 5. Subtítulos

- 24 bloques, **todos en la misma posición (alta)**: 0 cambios.
- 4,8–18,0 cps (el más rápido: «Shells tore through the palace», 1,67 s).
- Cifras en el subtítulo, no rotuladas en pantalla (E11). El reloj muestra la hora como objeto del mundo, no como rótulo.
- `.srt` exportado y sincronizado con los tiempos editados.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Ritmo de voz 2,24 p/s**, el más lento del canal y por debajo de la regla (2,8–3,4). Se respetó la instrucción de no
   acelerar. Consecuencia: para caber en 50 s se sacrificó una frase («Often called the shortest in history.»).
2. **La paradoja verbal completa llega a 4,6 s** («…it was over»). La imagen del cuadro 0 la apoya, pero el giro verbal
   es más lento que en #005 (1,1 s).
3. **Arquitectura y barcos simplificados**: cajas con texturas; los barcos se leen como barcos de vapor de la época pero
   son toscos de cerca (St George en «protect»).
4. **Neblina de combate**: en los planos lejanos del bombardeo el palacio pierde contraste (lo vimos en la primera
   portada).
5. **Animación de personajes limitada**, como en todos los Shorts: tarjetas; Khalid camina, se sienta, corre; no hay
   gestos ricos de extremidades. Personajes pequeños en el ultimátum y en «protect» (PATRÓN-3 sigue).
6. **«hamoud0» dura 1,4 s** y «nine» 1,1 s: tomas cortas, intencionales pero rápidas.
7. **El gancho no muestra el reloj grande**: la torre está pequeña en el plano 1; el reloj protagoniza el plano 2.
8. **Audio sin escuchar**: niveles medidos al estándar de #004/#005, pero los cañonazos lejanos bajo la voz pueden
   sonar demasiado discretos en un celular. Revisar sobre todo «opened fire» y el tic-tac del reloj.
9. **Licencia**: plan gratuito → no monetizar; «| elevenlabs.io» en el título.

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Causa | Corrección |
|---|---|---|---|
| investigación | SAHO nombra al sultán fallecido «Ali bin Said» | error de la fuente (Ali murió en 1893) | contrastado con 6 fuentes: Hamad bin Thuwaini; el guion no lo nombra |
| investigación | Turki da «10:20» y «around forty minutes» a la vez | errata | se descarta 10:20 |
| voz | 54,3 s brutos (2,12 p/s) | toma lenta | pausas selectivas + fin en «minutes.» (sin tempo) |
| tiempos | «and» de Whisper cubría el silencio de «back…» | límites del ASR | corrección manual verificada en la forma de onda |
| fotos r1 | gancho gris | humo «de puerto» pegado a la cámara | humo alejado de las cámaras |
| fotos r1 | cámaras que atraviesan el muro del patio (died, seized, toll) | trayectorias por fuera del muro | cámaras por la puerta y dentro del patio |
| fotos r1 | el cañón fuera del encuadre 9:16; Hamoud tapado por una columna; Thrush tapando al Glasgow | ángulos | cámara detrás del cañón; mesa en la plaza; cámara al oeste del Glasgow |
| fotos r2 | cañón «bloque»; contraluz en la tarde; reloj fuera del ultimátum | geometría y luz | escudo fino + recámara; sol frontal; encuadre a fov 50 con la torre |
| fotos r3–r5 | fuego flotando tras el derrumbe; heridos fuera de cuadro; el gancho sin reloj; carrera del reloj caótica | efectos y encuadres | fuego en planta baja; grupo en profundidad; gancho con la torre; cierre en el reloj |
| cámaras | 64 cuadros dentro del palacio («fled») | seguimiento con desfase fijo | desfase limitado por la fachada |
| v1 | salto en 303 (died → seized) | unión continua con cambio de personajes (X17) | fundido de 12 cuadros + re-render parcial 290–330 |
| portada | la primera portada del palacio no se leía | casco del Sparrow + neblina | nueva cámara; frases intercambiadas entre imágenes |

## 8. Comparación con #002–#005

| Dimensión | #002 | #004 | #005 | **#006** | Diferencia |
|---|---|---|---|---|---|
| Hook (paradoja verbal) | 1,27 s | 3,2 s | 1,11 s | «war» 0,29 s; giro 4,6 s | imagen fuerte; giro más tardío |
| Duración / ritmo | 49,3 / 2,86 | 47,2 / 2,60 | 52,2 / 2,37 | **49,4 / 2,24** | dentro de 50 s; el más lento |
| Margen mínimo por palabra | 6,1 | 7,0 | 7,1 | **7,5 dB** | el mejor (medido) |
| SFX bajo la voz | 12,0 | 14,3 | 14,7 | 14,2 | sutil |
| Cortes duros | 1 | 0 | 1 | 1 planeado | igual |
| Saltos no planeados (final) | — | 0 | 0 | **0** | igual |
| Cámaras dentro de objetos | — | 0 | 0 | 0 | igual |
| Tipos de cámara (trayectoria) | — | 6 | 5 | 6 | igual |
| Interacción (checklist) | — | 13/16 | — | 13/18 claras | similar |
| Escenas / sets | 5 sets | 3 + interior | 2 | **1 mundo con 9 lugares + 6 barcos** | el más amplio |
| Portadas | 1 fotograma | 1 fotograma | 2 a posteriori | **2 diseñadas en la producción** | primera vez en flujo |

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | cañonero, palacio y torre del reloj en el cuadro 0; disparo a los 0,6 s; giro verbal a 4,6 s |
| 2. Historical accuracy | 9,5 | 14 afirmaciones con ≥ 2 fuentes; cifras en disputa con «about» y «killed or wounded»; error de SAHO detectado |
| 3. Storytelling | 8 | hook → contexto → ultimátum → 9:00 → bombardeo → huida → coste → consecuencia → reloj; se perdió la frase «shortest in history» |
| 4. Visual quality | 7 | set amplio y coherente con 1896; arquitectura y barcos simplificados; neblina en lejanos |
| 5. Visual engagement | 8 | 18 tomas con eventos claros (disparo, impactos, derrumbe, hundimiento, huida, arco del reloj) |
| 6. Character animation | 6 | caminar, sentarse, correr, lanzar, firmar, auxiliar; tarjetas planas |
| 7. Camera | 7,5 | 6 tipos, 0 colisiones, 1 corte; algunas tomas cortas |
| 8. Environment | 7,5 | puerto, palacio, torre, aduana, callejón, consulado, flota |
| 9. Voice | 6,5 | (sin escucha) 115/115 palabras; 2,24 p/s lento |
| 10. Audio mix | 7 | (sin escucha) mejor margen por palabra del canal |
| 11. SFX | 7 | (sin escucha) contextuales; cañones lejanos quizá demasiado discretos |
| 12. Music | 6,5 | (sin escucha) motivo del reloj con sentido; sintetizada |
| 13. Subtitles | 8 | 0 cambios de posición, ≤ 18 cps |
| 14. Technical quality | 9 | validación real limpia, 0 saltos no planeados, 0 colisiones |
| **15. Overall** | **7,5** | media de las 14 áreas (7,54) |

¿Salto respecto al #005? **Parcial.** Mejor en continuidad narrativa visual (el reloj como hilo), en amplitud del
mundo, en margen por palabra y en portadas; igual en técnica; **no** mejor en animación de personajes ni en el ritmo de
la voz.

## 10. Portada (estándar E15, CANAL §12b)

| Criterio | Principal «OVER BEFORE / 10 A.M.» | Alternativa «A WAR IN / 38 MINUTES» |
|---|---|---|
| Frases candidatas y elección | 3 valoradas (`_cover_notes.md`); elegida por curiosidad + fidelidad + no repetir el título | la del título editorial |
| Fidelidad | exacta (alto el fuego ~9:40; todas las estimaciones terminan antes de las 10) | cifra editorial más citada (rango 37–45) |
| Palabras / líneas | 4 / 2 | 5 / 2 |
| Color | blanco + «10 A.M.» amarillo | blanco + «38 MINUTES» rojo |
| Protagonista visual | el reloj a las 9:40 con el arco rojo de 38 min | el palacio en llamas con escombros |
| Escena propia del Short | toma 18 + cámara de portada | toma 12 + cámara de portada |
| Texto por código | sí | sí |
| 2160x3840; JPG < 2 MB | sí; 0,48 MB | sí; 0,70 MB |
| Legible a 108x192 | sí, claramente | sí |
| MP4 sin cambios / hook intacto | sí (`cmp`) / sí | — |

Observaciones: la alternativa conserva algo de neblina; sin caras en la principal (el reloj es el protagonista).
**¿Portada personalizada en YouTube?** No verificado en la cuenta: según la ayuda y la prensa actuales, solo desde YouTube
Studio en computador, con cuenta verificada y, según varias fuentes, solo para canales del Programa de Socios. Plan B:
el selector de fotograma de la app (0:46–0:48 o 0:27–0:28).

## 11. Recomendación de publicación

Listo para revisión del usuario. Antes de publicar:
1. escuchar en el celular: «opened fire» (cañonazo en el hueco), los impactos bajo «Shells tore through…», el tic-tac;
2. comprobar la pronunciación de «Khalid» y «consulate» (baja confianza del transcriptor);
3. publicar **sin monetizar**, con «| elevenlabs.io» en el título; YouTube 12:00 y TikTok 15:00 (hora de Bogotá).

## 12. Revisión humana del usuario

(pendiente)
