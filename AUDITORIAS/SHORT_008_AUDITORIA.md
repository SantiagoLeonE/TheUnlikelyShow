# Auditoría — The Unlikely Show #008 "Star Dust" (BSAA CS-59, 2 de agosto de 1947)

- **Fecha:** 2026-11-26.
- **Archivo final:** `output/the_unlikely_show_008_star_dust.mp4` (46,3 s, 1389 cuadros).
- **Estado:** terminado y validado; **NO publicado, NO programado, NO monetizar** (narración del plan gratuito, ver
  `_publish.md`).
- **Proyecto:** `shorts-caricatura/` · composición `StarDust` (`src/videos/stardust/`) · portadas `StarDustCover`
  (`covers/008/`) · lanzador `RENDERIZAR_TUS008.bat`.
- **Narración:** generada **a mano por el usuario** en la web de ElevenLabs (Brad, `eleven_v4`, ajustes por defecto, sin
  etiquetas), siguiendo `voz_008/GENERACION_MANUAL.md`. **Claude no llamó a ElevenLabs** (solo consultó el saldo antes de la
  preproducción: 2.107 créditos). Tiempos por palabra con faster-whisper local.
- **Guion:** v2 de 104 palabras aprobado por el usuario el 2026-11-26 (frase de la causa corregida por el usuario tras leer el
  informe JIAAC).
- **Limitación:** Claude no puede escuchar. Voz, mezcla, efectos y música se evalúan con mediciones; **la escucha final
  (incluido un celular real) es del usuario**.
- **Puntuación general: 7,8 / 10** (#007: 7,6 · #006: 7,5 · #005: 7,5 · #004: 7,6). Portadas: 8 / 10.

Entregables en `output/` (base `the_unlikely_show_008_star_dust`): `.mp4`; `_cover.png/.jpg` («ITS LAST WORD: / STENDEC?»),
`_cover_ALT.png/.jpg` («GONE FOR / 50 YEARS»); `_cover_notes.md`; `_publish.md`; `_script.md`; `_subtitles.srt`;
`_words.json`; `_mix_report.json`; `_audio_qa.json`; `_narration_raw_elevenlabs.mp3`; `_narration_edited.wav`; `_stems/`.
Investigación: `INVESTIGACION_008_STAR_DUST.md`. Planes: `shorts-caricatura/PLAN_VISUAL_008_STAR_DUST.md`,
`PLAN_SONORO_008_STAR_DUST.md`.

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / FPS / formato | 1080x1920, 30 fps, H.264 `yuv420p` (rango limitado) + AAC 48 kHz estéreo ✅ |
| Cuadros | 1389 decodificados = 1389 esperados ✅ |
| Duración | vídeo 46,3 s · audio 46,3 s ✅ (35–50 s) |
| Decodificación completa / log | sin errores / 0 errores en los logs ✅ |
| Negros / congelados | ninguno ✅ |
| Saltos aislados (`detect_glitches.py`) | v1: **7 sospechosos** (nubes que atravesaban la cabina, montañista que se volteaba) → v2 y final empalmado: **1, el corte planeado** (cuadro 624, «…silence») ✅ |
| Empalme del re-render 490–900 | diferencia media 0,07–0,19 en 489/490 y 900/901 (ruido de codificación) ✅ |
| Cámaras dentro de objetos (`scripts/check_cameras_008.ts`, cada cuadro) | **0 de 1389** ✅ |
| Cortes duros | **1 planeado** (el silencio de radio) ✅ (E6) |
| Cámara por trayectoria (`scripts/cam_traj_008.ts`) | en movimiento el **94,8 %** de los cuadros; 5 tipos (órbita/barrido ×5, alejamiento ×3, acercamiento ×4, grúa ×2, deriva ×1) + seguimiento lateral del avión; acercamientos 4/15 = 27 % ✅ (E5) |

**Renders:** 6 rondas de fotos (22 + 22 + 22 + 19 + 12 + 12, más 3 de depuración) → render completo v1 → QA (7 saltos) →
correcciones → render completo v2 (limpio) → revisión de la hoja a 1 cuadro/s → 2 correcciones → re-render parcial 490–900 y
empalme. Siempre a 1 cuadro a la vez y sin otra tarea pesada en paralelo: **0 cortes por memoria**.

## 2. Narración

| Medida | Valor |
|---|---|
| Voz / modelo | «Hey Its Brad – Clear Narrator» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, toma manual del usuario |
| Toma | MP3 mono 44,1 kHz, 51,07 s, decodifica entera |
| Correspondencia con el guion | **104/104 palabras** (alineador que falla ante cualquier diferencia) |
| Pronunciación (sin oído) | el ASR **sin pista de vocabulario** transcribe «Stendek» (palabra, no deletreo) y «Tupungato»: indicio fuerte de pronunciación correcta. **Confirmar de oído.** |
| Edición | pausas selectivas sobre silencios medidos, 22 cortes, todos en silencio, **sin tempo** |
| Resultado | **46,23 s de voz**, 2,28 p/s (con pausas) |
| Pausas | media 0,26 s; entre frases 0,34 s; con intención: tras «STENDEC.» 0,32, **tras «Then…» 0,55 (el silencio de radio)**, tras «No one survived.» 0,46, tras «But that last word?» 0,42 |
| Hook verbal | «last message» a **0,72 s** (E2 ✅); «STENDEC» a **3,71 s** (tarde para la palabra, pero aparece escrita en el bloc desde 0,5 s) |
| Tiempos corregidos | re-transcripción sobre la voz editada + ajuste a silencios medidos; «out/that» corregido a mano (15,80 s) |

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED (fondo continuo)

| Medida | #008 | #007r | Objetivo |
|---|---|---|---|
| Volumen / pico | **−14,2 LUFS / −1,2 dBTP** (MP4, tras AAC; mezcla −1,8) · LRA 3,5 LU | −14,1 / −1,4 · 3,0 | −14 / ≤ −1 ✅ |
| Música bajo la voz (completa / celular) | 16,1 / 17,0 dB | 16,0 / 16,3 | 12–18 ✅ |
| Ambiente bajo la voz (completa / celular) | 17,8 / 21,5 dB | 17,6 / 19,3 | discreto ✅ |
| Efectos bajo la voz | 16,1 dB | 14,3 | sutiles ✅ |
| Margen por palabra (mezclador: mediana / p10 / mín.) | 13,1 / 9,0 / **7,1 dB** | 12,8 / — / 6,3 | ≥ 6 ✅ |
| Margen por palabra (ventana de la palabra, mín.) | 6,4 dB («repeat it.») | 6,3 | ≥ 6 ✅ |
| Caída del fondo en pausas | media 0,9 dB; **0 interrupciones accidentales** | 0,5 / 0 | ✅ |
| Silencio declarado | 1: tras «Then…» (caída 10 dB, la música sale 20,54–22,1 s; queda tono de sala y después viento) | — | declarado ✅ |
| Mezcla < −50 dBFS | **0 %** del relato | 0 % | ✅ |
| Espectro (< 150 / 150–250 / 250–4k / > 4k Hz) | 18 / 22 / 50 / 9 % | 15 / 21 / 56 / 8 | registro medio ≈ |

**Sonido (todo original, sintetizado):** el Morse real de STENDEC (`... - . -. -.. . -.-.`) con la **misma cadencia que la
imagen** (cada letra que se escribe en el bloc suena), clics de la llave y lápiz; los cuatro Merlin (cabina y exterior),
estática de radio; en Santiago tono de sala, lluvia, Morse recibido por altavoz, la petición de repetición en Morse (IMI) y
**el clic del canal muerto en el hueco tras «Then…»** (X21); tormenta en la pared; avión de búsqueda, whoosh del time-lapse y
crujidos de hielo; crampones, piolet, guante sobre la nieve y golpe hueco en el motor, goteo; banderines, obturador;
viento estilizado en el diagrama; caída de régimen en el descenso; **ningún sonido de impacto** (todo se disuelve en blanco).
**Música:** motivo con el ritmo de STENDEC (un tono por elemento Morse) en caja de música / vibráfono / glock; pulso tenso,
acorde cálido sobre la pampa, el motivo dos veces en Santiago, **silencio en «Then… silence»**, pad frío que cambia de acorde con
el time-lapse, chispa al aparecer el motor, ostinato en el diagrama, oscurecimiento sin golpe, un acorde grave en «No one
survived», el único acorde cálido en el campo de restos y el motivo final incompleto que termina en una nota suspendida.

## 4. Imagen, personajes y cámara

- **Personajes articulados (nuevo, `puppet.ts`):** brazos de dos huesos con IK a la llave, el lápiz, el bloc, el oído y el
  piolet; 4 formas de mano; cabeza que gira de forma continua de 3/4 a perfil y **vista de espaldas automática**; pupilas que
  miran; 5 cejas, 6 bocas, parpadeo; sentado, de pie, caminando y arrodillado; vestuario por personaje igual en todas las tomas
  (operador con auriculares de baquelita y alas, capitán con gorra, cuello de borrego y máscara de oxígeno, operador de la FACh,
  montañistas con casco, gafas y mochila, investigadores con banderines, cámara y cinta).
- **Mundo (5 sets):** cabina del Lancastrian (cúpula, panel con agujas vivas, columna, cuatro gases) + puesto de radio (cajas,
  llave de latón que baja con cada pulso, bloc donde se escribe STENDEC); el Star Dust exterior (fuselaje, 4 Merlin con hélices,
  doble deriva, «G-AGWH» y «STAR DUST»); la sala de Los Cerrillos (receptor con aguja que cae, lluvia, bloc «STENDEC? / STENDEC /
  STENDEC»); el Tupungato (terreno con roca y nieve por pendiente, cara, picos, piezas sueltas: motor, hélice doblada, rueda,
  panel de ala, botella de oxígeno, chapas; tiendas y mulas); el escenario-diagrama.
- **15 tomas**, 1 corte, 14 fundidos/uniones; 11 luces por acto.
- **Interacción frase → acción (X12):** 13/15 tomas con acción clara (teclea; el bloc se escribe; el avión se pierde en la nube;
  el avión cruza la pampa; el operador teclea; escribe, pide repetición, escribe dos veces, la aguja cae; la nieve entierra la
  pieza; el montañista se arrodilla y limpia el motor, el otro señala; banderines; el fantasma se adelanta; el capitán empuja la
  columna; la nieve se asienta; el motor bajo las luces Morse). **Parciales:** «wall» (tormenta vacía, intencional) y «field»
  (plano general, personas pequeñas).
- **Objeto-hilo (X23):** STENDEC en el bloc (hook) → en el bloc al teclear de nuevo (radio) → en el bloc de Santiago con «?» →
  en luz sobre el motor y en letras (final). 4 apariciones.
- **Precisión visual:** el avión nunca aparece sobre Santiago; nunca un avión entero en el glaciar; ningún impacto, cuerpo ni
  cara de pánico (concentración en el descenso); ninguna hora de reloj ni fecha de hallazgo en pantalla.

## 5. Subtítulos

- 22 bloques; posición por toma: alta, salvo radio y Santiago (baja, para no tapar las caras).
- 7–20 cps (el más rápido: «The crew miscalculated their position», 20,2 cps).
- E11: «STENDEC.» del hook **no lleva subtítulo** porque la palabra está escrita en el bloc en ese momento; «1947» solo en el
  subtítulo.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Ritmo 2,28 p/s**, por debajo de la regla 2,8–3,4 (toma lenta de Brad, sin acelerar, como en #006/#007). La duración sí
   está en el objetivo.
2. **«STENDEC» hablado a 3,71 s**: el gancho visual lo da antes (la palabra se escribe desde 0,5 s), pero la palabra clave
   llega tarde de oído.
3. **El glaciar en luz de tarde (campo de restos) queda lavado** y con piezas pequeñas; es el plano más débil.
4. **El time-lapse de los años** se lee como paso del tiempo, pero la pieza enterrada es pequeña y gris.
5. **El motor** se reconoce como máquina, pero en primer plano es esquemático (cilindros y cajas).
6. **Personajes:** mejora clara (articulados, de espaldas, con IK), pero siguen siendo dibujos 2D en tarjetas; los gestos son
   poses interpoladas, sin ciclos ricos.
7. **El paneo de la cabina hacia la radio** pasa muy cerca del asiento del capitán (~0,3 s de primer plano oscuro).
8. **Audio sin escuchar:** revisar sobre todo la pronunciación de «Stendec» y «Tupungato», el Morse bajo «last message was
   one strange word», el clic del canal muerto y el viento del corte.
9. **Licencia:** plan gratuito → no monetizar; «| elevenlabs.io» en el título.

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Corrección |
|---|---|---|
| investigación | informe argentino, boletín JIAAC, FACh, Aerohistoria y Guardian no legibles (403/404/tamaño); la descarga con `curl` la bloqueó el sistema de permisos | se documentó; el usuario verificó el informe JIAAC y corrigió la frase de la causa |
| tiempos | 3 palabras con duración ~0 tras interpolar; «out» cortada en su consonante | re-transcripción sobre la voz editada + ajuste a silencios medidos; corrección manual de «out/that» |
| fotos r1 | clave «the#3» = «The crew» (no «The mountain»): planos finales desordenados | «the#4» |
| fotos r1 | cámaras dentro del ala, de la cabeza del capitán y del techo de la cabina | cámaras nuevas |
| fotos r1 | fuselaje transparente (normales del torno invertidas); glaciar quemado; líneas de tinta como cables en el cielo; motor «autobús» | material a dos caras; nieve más oscura y variada; terreno sin tinta; motor Merlin remodelado |
| fotos r2–r5 | el bloc se leía al revés/de lado; la cámara del gancho atravesaba al operador; avión real fuera de cuadro en el diagrama; luces Morse fundidas; subtítulo sobre la cara del montañista | bloc orientado como lo escribe el operador + plano por encima del hombro con **vista de espaldas automática**; recorrido de cámara alrededor; avión real amarillo y fantasma blanco; halo corto; cámara más baja |
| v1 | **velo gris** en 4 cuadros de cabina: nubes que atravesaban la cabina (coordenada mal generada) | nubes siempre fuera del fuselaje y con fundido al acercarse a la cámara |
| v1 | el montañista arrodillado se volteaba en un cuadro (mirada casi frontal) | espejo fijo en esa pose |
| mezcla | la música se cortaba en el hueco tras «twice.» (antes del silencio declarado) | sale durante «Then», junto al clic |
| mezcla | «repeat it.» a 3,3 dB de la música | motivos de Santiago más bajos + pasada por palabra hasta 4 dB |
| v2 hoja | el segundo montañista tapaba la cámara; subtítulo sobre la cara del operador de Santiago | nuevo recorrido; subtítulo bajo; **re-render parcial 490–900** y empalme |

## 8. Comparación con #004–#007

| Dimensión | #004 | #005 | #006 | #007 | **#008** |
|---|---|---|---|---|---|
| Hook verbal (palabra clave) | 3,2 s | 1,11 s | 0,29 / 4,6 s | 0,45 s | **0,72 s** («last message») / 3,71 («STENDEC») |
| Duración / ritmo | 47,2 / 2,60 | 52,2 / 2,37 | 49,4 / 2,24 | 44,7 / 2,34 (r) | **46,3 / 2,28** |
| Cortes / saltos no planeados | 0 / 0 | 1 / 0 | 1 / 0 | 1 / 0 | **1 / 0** |
| Tipos de cámara (trayectoria) | 6 | 5 | 6 | 7 | 6 (incl. seguimiento) |
| Micro-revelaciones | ~7 | ~8 | ~9 | ~11 en 46 s | **~15 en 46 s** (una cada ~3 s) |
| Animación de personas | tarjetas | tarjetas | tarjetas | tarjetas + palomas | **marionetas articuladas** (IK, vista de espaldas) |
| Fondo continuo (interrupciones) | 14 dB caída | 24 | 24 | 0 (r) | **0** (+1 silencio declarado) |
| Objeto-hilo | — | casquillo | reloj | nariz | **la palabra STENDEC** (bloc → bloc → luz) |

## 9. Benchmark 2026 (hipótesis X26–X31): ¿se implementó?

| Decisión de la matriz (investigación §3) | Implementado | Cómo / por qué no |
|---|---|---|
| B1 resultado extraño con el mecanismo oculto | **sí** | «last message» a 0,72 s; el porqué llega a los 30 s y STENDEC nunca se resuelve |
| B2 micro-revelación cada 3–5 s | **sí** | ~15 ideas en 46 s; hueco máximo ~4 s |
| B3 objeto-hilo | **sí** | STENDEC: bloc (hook), bloc (radio), bloc de Santiago, luces + letras (final) |
| B4 inserto-diagrama | **sí** | escenario-diagrama: avión real amarillo frenado por flechas de viento, fantasma blanco que se adelanta y desciende |
| B5 texto en el mundo | **sí** | «ETA SANTIAGO 1745», STENDEC en dos blocs, «G-AGWH», «STAR DUST», «W/T MESSAGE LOG», «LOS CERRILLOS RADIO» |
| B6 personajes con objetos y caras | **sí** | marionetas articuladas con IK a objetos reales |
| B7 fondos con actividad | **sí** | nubes, agujas, lluvia, nieve, banderines, hélices |
| B8 luz por acto | **sí** | 11 luces (oro → tormenta → time-lapse → altura → diagrama → blanco → tarde → frío) |
| B9 narración continua / un solo silencio | **sí (medido)** | 0 interrupciones; 1 silencio declarado |
| B10 cierre que reformula el hook | **sí** | «But that last word? Still unsolved.» + STENDEC en luz |
| B11 no copiar / no montaje de 1 s / no CTA | respetado | tomas de 1,2–5,8 s; sin pregunta a comentarios |

## 10. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | el operador tecleando y STENDEC escribiéndose desde el cuadro 0; «last message» a 0,72 s; la palabra se oye a 3,7 s |
| 2. Historical accuracy | 9,5 | informe británico leído; causa verificada por el usuario en el informe JIAAC; fechas dudosas evitadas; sin avión entero ni impacto |
| 3. Storytelling | 8,5 | dos misterios, uno resuelto (la montaña) y otro no (la palabra); revelaciones cada ~3 s |
| 4. Visual quality | 7,5 | cabina, sala de radio y diagrama sólidos; glaciar lavado en el campo de restos |
| 5. Visual engagement | 8 | algo pasa en cada plano; el bloc que se escribe y el fantasma del diagrama funcionan sin voz |
| 6. Character animation | 7,5 | marionetas articuladas con IK y vista de espaldas (primer salto real en este punto); aún 2D en tarjetas |
| 7. Camera | 8 | 95 % en movimiento, 6 tipos, 0 colisiones, 1 corte |
| 8. Environment | 7,5 | 5 sets completos; glaciar y motor esquemáticos de cerca |
| 9. Voice | 6,5 | (sin escucha) 104/104; 2,28 p/s lento |
| 10. Audio mix | 7,5 | (sin escucha) estándar #007r medido: 0 interrupciones, márgenes ≥ 6,4 dB |
| 11. SFX | 7 | (sin escucha) Morse sincronizado, contextuales, sin impacto |
| 12. Music | 6,5 | (sin escucha) motivo con sentido; sintetizada |
| 13. Subtitles | 8 | posición por toma; E11 cumplido; un bloque a 20 cps |
| 14. Technical quality | 9 | validación real limpia, 0 saltos no planeados, 0 colisiones |
| **15. Overall** | **7,8** | media de las 14 áreas (7,82) |

¿Avance real frente a #007? **Sí en personajes, hilo narrativo y continuidad sonora; parcial en entornos** (la cabina y la
radio mejoran, el glaciar no tanto); **no** en el ritmo de la voz (sigue lento sin acelerar).

## 11. Portada (estándar E15, CANAL §12b)

| Criterio | Principal «ITS LAST WORD: / STENDEC?» | Alternativa «GONE FOR / 50 YEARS» |
|---|---|---|
| Frases candidatas | 5 valoradas (`_cover_notes.md`) | |
| Fidelidad | exacta (la palabra terminó el último mensaje; significado desconocido) | «50» es un mínimo redondo cierto (51–53 años); se rechazó «53» por fechas en disputa |
| Palabras / líneas | 4 / 2 | 4 / 2 |
| Color | blanco + «STENDEC?» amarillo | blanco + «50 YEARS» rojo |
| Protagonista | la fila Morse de STENDEC en luz sobre el cielo + el motor en la nieve | el montañista sorprendido detrás del motor |
| Escena propia | toma 15 + cámara de portada | toma 8 + cámara de portada |
| 2160x3840; JPG < 2 MB | sí; 0,50 MB | sí; 0,46 MB |
| Legible a 108x192 | **sí** | **sí** |
| MP4 sin cambios / hook intacto | sí (`cmp`) / sí | — |

Ninguna portada muestra un avión entero.

## 12. Recomendación de publicación

Listo para revisión del usuario. Antes de publicar:
1. escuchar en el celular: «Stendec» y «Tupungato», el Morse del gancho bajo la voz, el silencio de radio y el clic;
2. publicar **sin monetizar**, con «| elevenlabs.io» en el título; YouTube 12:00 y TikTok 15:00 (hora de Bogotá). Claude no
   publica ni programa.

## 13. Revisión humana del usuario

(pendiente)
