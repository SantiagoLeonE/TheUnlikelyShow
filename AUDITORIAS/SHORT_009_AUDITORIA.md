# Auditoría — Short #009 · Lake Peigneur (1980)

- **Fecha:** 2026-11-30. **Archivo final:** `output/the_unlikely_show_009_lake_peigneur.mp4`.
- **Composición:** `Peigneur` (`shorts-caricatura/src/videos/peigneur/`), portadas `PeigneurCover`, hoja de pruebas `PeigneurCast`.
- **Guion:** v3, texto final del usuario (114 palabras con nuestro contador; 113 con el suyo). Voz: ElevenCreative MCP, Brad
  (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, **una sola generación** (678 créditos; quedan ~765), sin etiquetas de tono.
- **Publicación:** no publicado ni programado. Plan gratuito de ElevenLabs → **no monetizar**. YouTube 12:00 / TikTok 15:00 (Bogotá).
- **Escucha:** Claude no oye; la escucha final de voz y mezcla es del usuario (§12).

---

## 1. Técnica (medido)

| Medida | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p` rango limitado (tv), AAC 48 kHz estéreo |
| Duración / cuadros | 48,67 s / **1.460 = esperados** (`validate_render.py`, decodificación completa sin errores) |
| Log del render | 0 líneas con `Error` / `FFmpeg quit` (E12, E13) |
| Negros / congelados | ninguno |
| Detector de saltos aislados (X13) | 1 salto = **el corte duro planeado** (cuadro 683, «Above»); 0 no planeados |
| Cámara en movimiento (copia sin subtítulos, `medir_30fps.py`) | **91,4 %** de los cuadros (objetivo > 80 %) |
| Cortes duros reales (E6) | **1** (planeado). La métrica de imagen da 16 porque cuenta los 12 fundidos y los barridos (X10) |
| Brillo / contraste / saturación medios | 0,57 / 0,16 / 0,28 (brillo = referencia; saturación más baja que la referencia ~0,4) |
| Render | 1 cuadro a la vez, nada en paralelo: completo en ~5 min sin fallos de memoria |

## 2. Narración

| Medida | Resultado |
|---|---|
| Toma bruta | 53,52 s (≈ 2,13 p/s, la segunda más lenta de Brad) |
| Edición | pausas selectivas sobre silencios medidos, **sin tempo**: 48,54 s; 22 cortes, todos en silencio (−45 dBFS) |
| Ritmo | 2,37 p/s con pausas (por frase 1,90–3,59); por debajo de 2,8 — es la velocidad natural de Brad (PATRÓN-5) |
| Pausas | media 0,24 s; entre frases 0,36 s; máx. 0,44 s («…into the mine.», la pausa del silencio declarado) |
| Paradoja (E2) | «disappeared» a **0,62 s** (≤ 1,5 s ✓) |
| Pronunciación | texto enviado «Lake **Payn-yur**». El ASR local oye «Peigneur» con pista y «**Pangier**» sin pista → **revisar de oído** |
| Tiempos por palabra | faster-whisper + ajuste a la forma de onda; **corrección manual** de «Peigneur / was / under / it» (estaban en microsilencios) |

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED / #008

| Medida | Resultado | Objetivo |
|---|---|---|
| Sonoridad / pico real (MP4) | **−14,3 LUFS / −2,1 dBTP** | −14 / ≤ −1 |
| LRA | 2,3 LU | 2,5–3 (algo más comprimida que #008, como pedía X30) |
| Música / ambiente / efectos bajo la voz | 16,0 / 17,7 / 15,8 dB | 12–18 / ~17 / 12–16 |
| Simulación de celular (paso alto 250 Hz, mono) | música 17,2 dB bajo la voz | ≤ 18 |
| Margen mínimo por palabra (control) | **7,8 dB** (peores: «to», «the», «jammed.») | ≥ 6 |
| Continuidad del fondo (`check_audio_009.py`) | **0 interrupciones**; caída media en pausas 0,9 dB, máx. 5,2 dB; 0 % < −50 dBFS | 0 |
| Silencio declarado | música fuera entre «mine.» y «All» (0,38 s); gorgoteo y goteo siguen | 1 |
| Espectro | 58 % en 250 Hz–4 kHz, 15 % < 150 Hz | medios dominantes |

Primer intento: pico real −0,6 dBTP tras el AAC → techo del limitador de −1,6 a −2,4 dB y nueva mezcla (−2,1 dBTP).

## 4. Imagen, personajes y cámara

- **15 tomas**, 12 fundidos, 1 unión continua (remolino → vaciado), 1 corte duro planeado. 8 tipos de movimiento: grúa (gancho,
  rig, remolino, vaciado), travelling (lago), descenso vertical (corte), órbita (inclinación), seguimiento lateral / huida
  (galería), contrapicado (castillete), seguimiento de corriente (canal), alejamiento (mapa).
- **Personajes (puerta de pruebas superada antes de las tomas):** `puppet.ts` ampliado con vistas reales **3/4, perfil completo
  (torso estrecho, hombros y caderas alineados) y frente simétrico**, correr, agacharse, cascos con lámpara, gorras, chalecos,
  rollo de cable, portapapeles, radio, pértiga, caña, casco en la mano. La hoja (`out/p009/cast_0.png`) corrigió dos defectos
  antes de producir: la cadera que asomaba delante del torso y una bola bajo cada bota. **Nunca** hay cabeza de perfil sobre
  cuerpo frontal (la vista limita el giro de la cabeza).
- **Acciones visibles por frase (X12):** pértiga que toca el fondo, tubería que se para + aguja que sube + golpe al cristal +
  silbido + capataz con la radio, retroceder y señalar la esquina + agitar el brazo + bajar a la barca, girarse hacia la galería
  y huir corriendo, la palanca ×3 con la luz piloto, mineros que miran y salen, salir de la jaula + conteo + uno sentado,
  pescadores que señalan y se quitan la gorra, investigador con el mapa + rascarse la nuca. **13/15 claras, 2 parciales**
  (cuadrilla de la inclinación y nivel de 1.500 pies: personas pequeñas en plano abierto).
- **Entornos:** bayou con cipreses de base ancha y rodillas, musgo español, juncos y nenúfares; rig P-20 con derrick de celosía
  (40 m), malacate, consola con indicador de peso real, caseta «P-20», barcazas con casas rodantes; segundo rig, remolcador
  «CHARLIE»; mina con sal en bandas, «1300 LEVEL», «ELECTRICAL», caja «1500 LEVEL», rampa iluminada; sala de 1.500 pies con
  camiones; castillete con jaula y «JEFFERSON ISLAND MINE»; canal con mamparos, muelles, camaroneros varados, «TO GULF →»;
  **remolino** como superficie polar con embudo 3D, espiral de espuma, sedimento y reflejos; cráter con borde escarpado y
  **cascada**; corte transversal pintado con profundidades en pies.
- **Transición clave:** superficie del lago → fundido mientras la cámara baja al agua → corte transversal que empieza en la
  lámina del lago y se abre hasta los cuatro niveles iluminados.
- **Rigor visual:** el pozo del corte termina **al lado** de la sala de 1.300 pies (proximidad, MSHA), nunca dentro; nadie herido;
  el lago se rellena; sin cifras de profundidad ni altura de cascada.

## 5. Subtítulos

18 bloques en 1–2 líneas (máx. 17,9 c/s, «Investigators couldn't determine…»), posición alta en todas las tomas, sin tapar caras.
E11: el rótulo «LOWER LEVEL POWER» repetía el subtítulo → cambiado a «1500 LEVEL». Números del subtítulo (51, 9 of the 11) no
aparecen escritos en el mundo. «TO GULF →» y «Gulf water» coinciden 0–1 s (palabra, no cifra): aceptado.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Ritmo 2,37 p/s** (Brad lento; sin acelerar por decisión aprobada). Duración en objetivo (48,7 s).
2. **«Peigneur»**: con «Payn-yur» el ASR oye «Pangier» sin pista → riesgo de pronunciación; necesita la escucha del usuario.
3. **Personas pequeñas** en dos planos abiertos (inclinación, nivel de 1.500 pies) — PATRÓN-5 de este error.
4. **Personajes aún en tarjetas 2D**: mejor anatomía y vistas, pero los gestos son poses interpoladas; sin ciclos de manos ni
   peso real al correr.
5. **Corte transversal**: claro como diagrama, pero la cara de sal tiene trazos de textura llamativos y la portada alternativa
   que sale de él es menos potente.
6. **Vaciado**: el lago se reduce a un disco con espiral; se entiende, pero el cráter seco solo se ve en el canal.
7. **Saturación 0,28** (más baja que la referencia); el agua y la arena tiran a pastel.
8. **Fondo lejano** (anillo de cipreses) sencillo; troncos violetas en sombra (regla de sombras azul-violeta), algo pesados en el
   plano del mapa.
9. **Los pescadores** que atan la barca y huyen salieron del encuadre del remolino al cambiar la cámara (siguen en el lago y en
   las barcazas).
10. **Licencia:** plan gratuito → no monetizar, «| elevenlabs.io» en el título.

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Corrección |
|---|---|---|
| investigación | host del PDF MSHA muerto (DNS); ULL rechaza conexiones; Autin de pago; BEG escaneado | copia archivada del mismo PDF (Wayback) leída completa; BEG por OCR local; Autin vía BEG (sin saltar el pago); ULL confirmada por el usuario |
| guion | v1 contada a mano (110) → 111 real; «flashed the lights» impreciso | recuento por script; interruptor de desconexión ×3 (MSHA p. 19); texto final del usuario |
| personajes | cadera que asomaba; bola bajo la bota; perfiles imposibles en #008 | vistas reales por pose + orden de piernas + tobillo antes de la suela |
| fotos r1 | anillos concéntricos en el agua; cámaras dentro del derrick y del perfil; juncos negros (tinta); luz de mina lavanda; corte ilegible | tiempo del shader por toma y giro diferencial suave; cámaras nuevas; juncos sin tinta; sodio cálido; cara del corte sin iluminar |
| fotos r2–r4 | remolino visto rasante; canal sin orillas; electricista de espaldas; pozo que parecía entrar en la mina | cámara sobre el borde del embudo; orillas con mamparos; giro → ve el agua → huye hacia cámara; pozo al lado de la sala |
| fotos r5–r7 | cascada imperceptible (pared suave); barcazas lejanas; cajas tapando a los mineros; tronco detrás de los investigadores | borde del cráter escarpado + cámara frente a la caída; barcazas a ~60 m; cajas fuera de la línea; árboles fuera del plano |
| audio | margen −15 dB en «Peigneur» y «under» (tiempos del ASR en microsilencios) | tiempos corregidos a mano sobre la forma de onda → margen mínimo 7,8 dB |
| audio | pico real −0,6 dBTP tras AAC | techo del limitador −2,4 → −2,1 dBTP |

## 8. Comparación con #007 y #008

| Dimensión | #007 | #008 | **#009** |
|---|---|---|---|
| Hook verbal | 0,45 s | 0,72 / 3,71 s | **0,62 s** («disappeared») |
| Hook visual (cuadro 0) | nariz con palomas | bloc con STENDEC | **el remolino tragándose barcazas y el derrick** |
| Duración / ritmo | 44,7 / 2,34 | 46,3 / 2,28 | 48,7 / 2,37 |
| Cortes / saltos no planeados | 1 / 0 | 1 / 0 | 1 / 0 |
| Cámara en movimiento | (>80) | 95 % | 91 % |
| Micro-revelaciones | ~11 | ~15 | **13 en 48 s** (cada ~3,7 s) |
| Personas | tarjetas | marionetas articuladas | **marionetas con vistas reales (perfil completo, frente), correr, agacharse; puerta de pruebas** |
| Evento principal | demostración del misil | (sin impacto) | **simulación de remolino + cascada** |
| Fondo sonoro | 0 interrupciones (r) | 0 | 0 |
| LRA / pico real | 3,0 | — | 2,3 / −2,1 dBTP |

**¿Avance real?** Sí en el **evento** (el remolino es la imagen más fuerte del canal hasta ahora), en la **variedad de entornos**
(5 sets nuevos, transición superficie → corte) y en **personajes** (anatomía por vista; no hay perfiles rotos). **No** en el ritmo
de la voz ni en la saturación. Los personajes mejoran en construcción, no en riqueza de animación: no se afirma más que eso.

## 9. Benchmarking aplicado (matriz del plan visual §2): ¿se implementó?

| Técnica (referencia) | Implementado | Cómo / por qué no |
|---|---|---|
| Cuadro 0 = premisa (WLF1) | **sí** | remolino con barcazas y derrick desde el cuadro 0 |
| Deriva larga sin cortes en el arranque (WLF1) | **sí** | grúa continua 2,6 s |
| Texto en el mundo (WLF2, CP) | **sí** | P-20, 1300 LEVEL, ELECTRICAL, 1500 LEVEL, CHARLIE, JEFFERSON ISLAND MINE, TO GULF →, 800/1000/1300/1500 FT, 1300 FT LEVEL en el mapa |
| Inserto-diagrama (WLF1, CP1) | **sí** | corte transversal (dos veces) + mapa con la X |
| Micro-revelación cada 3–5 s (todas) | **sí** | 13 en 48 s; hueco máximo ~4,8 s (remolino) |
| Personajes con objetos (WLF, RC) | **sí** | pértiga, freno/indicador, radio, palanca, portapapeles, mapa, casco, cuerda |
| Primeros planos expresivos (CP) | **parcial** | perforador, electricista y investigadores; los mineros y la cuadrilla, pequeños |
| Luz por acto (WLF1) | **sí** | amanecer, noche de sodio, primera luz, mina, mañana dura, lapso, mediodía, estudio |
| Objeto-hilo (WLF2, CP1) | **sí** | el corte transversal (T3 → T14) + la X del mapa |
| Seguimiento largo, 1 corte (RC) | **sí** | 1 corte duro, resto fundidos/continuo |
| Mezcla continua centrada en medios (todas) | **sí** | LRA 2,3, 58 % en 250 Hz–4 kHz, 0 interrupciones |
| No copiar | respetado | nada de personajes, sets, chistes ni frases de las referencias; sin diálogos de personas reales |

## 10. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 9 | remolino en el cuadro 0 + «disappeared» a 0,62 s, 6 palabras |
| 2. Rigor | 9,5 | MSHA completo; causa sin afirmar (pozo junto a la sala); 51 ilesos; relleno del lago; cifras discutidas evitadas |
| 3. Narrativa | 8,5 | 13 revelaciones, dos absurdos (agujero y canal al revés), giro humano, recompensa, duda final |
| 4. Calidad visual | 8 | remolino y cascada convincentes; corte transversal y fondos lejanos más simples |
| 5. Engagement visual | 8,5 | algo nuevo en cada toma; el embudo y la huida en la galería funcionan sin voz |
| 6. Animación de personajes | 7,5 | vistas correctas, correr, agacharse, gestos con objetos; aún tarjetas con poses interpoladas |
| 7. Cámara | 8 | 91 % en movimiento, 8 tipos, 1 corte; algunos planos de transición rápidos (canal) |
| 8. Entornos | 8 | 6 sets completos con detalle; arena/agua planas en el vaciado |
| 9. Voz | 6,5 | (sin escucha) 114/114 palabras, 2,37 p/s; riesgo «Peigneur» |
| 10. Mezcla | 8 | (sin escucha) −14,3 LUFS, −2,1 dBTP, 0 interrupciones, margen ≥ 7,8 dB |
| 11. Efectos | 7,5 | (sin escucha) sincronizados (tubería, palanca ×3, bidones, barcazas); sintetizados |
| 12. Música | 7 | (sin escucha) motivo «desagüe» que se invierte en el canal; sintetizada |
| 13. Subtítulos | 8 | posición por toma, E11 corregido |
| 14. Técnica | 9 | validación real limpia, 0 saltos no planeados |
| **15. General** | **8,1** | media de las 14 áreas (8,07) |

## 11. Portada (estándar E15, CANAL §12b)

| Criterio | Principal «A WHOLE LAKE / DOWN THE DRAIN» | Alternativa «LAKE DRAINED / INTO A MINE» |
|---|---|---|
| Frases candidatas | 4 valoradas (`_cover_notes.md`): «THE LAKE VANISHED» rechazada (sugiere evaporación) | |
| Fidelidad | exacta (el lago se drenó) | exacta |
| Palabras / líneas | 6 / 2 | 5 / 2 |
| Color | blanco + «DRAIN» rojo | blanco + «MINE» amarillo |
| Escena propia | toma 1 con cámara de portada sobre el embudo | toma 3 (corte transversal) |
| 2160x3840; JPG < 2 MB | sí; 0,50 MB | sí; 0,35 MB |
| Legible a 108x192 | sí, en el límite | sí, en el límite |
| MP4 sin cambios / hook intacto | sí / sí | — |

## 12. Recomendación de publicación

Listo para la revisión del usuario. Antes de publicar:
1. **Escuchar en el celular:** la pronunciación de «Peigneur» (enviada como «Payn-yur»), el rugido del remolino bajo «Above, a
   whirlpool…», la palanca ×3 bajo «off and on three times», el silencio musical tras «into the mine.», la cascada.
2. Título, descripción y etiquetas: **VidIQ** (brief: `output/the_unlikely_show_009_vidiq_brief.md`). TikTok:
   `_publish.md`. **Sin monetizar**, «| elevenlabs.io». YouTube 12:00, TikTok 15:00 (Bogotá). Claude no publica ni programa.

## 13. Revisión humana del usuario

(pendiente)
