# Auditoría — The Unlikely Show #007 "Project Pigeon" (B. F. Skinner, 1940–1953)

- **Fecha:** 2026-11-24.
- **Archivo final:** `output/the_unlikely_show_007_project_pigeon.mp4` (= `shorts-caricatura/out/tus007_final_v2.mp4`,
  idéntico byte a byte).
- **Estado:** terminado y validado; **NO publicado, NO programado, NO monetizar** (narración del plan gratuito, ver
  `_publish.md`).
- **Proyecto:** `shorts-caricatura/` · composición `Pigeon` (`src/videos/pigeon/`) · portadas `PigeonCover` (`covers/007/`) ·
  lanzador `RENDERIZAR_TUS007.bat`.
- **Narración:** generada **a mano por el usuario** en la web de ElevenLabs (Brad, `eleven_v4`), tras un «busy» del
  conector (0 créditos cobrados en ese intento). Claude no volvió a llamar a ElevenLabs. Tiempos por palabra con
  faster-whisper local.
- **Guion:** versión de 106 palabras del usuario (103 separadas por espacios), aprobada el 2026-11-24.
- **Limitación:** Claude no puede escuchar. Voz, mezcla, efectos y música se evalúan con mediciones; **la escucha final
  (incluida la prueba en un celular real) es del usuario**.
- **Puntuación general: 7,6 / 10** (#006: 7,5 · #005: 7,5 · #004: 7,6 · #003 v3: 7,6 · #002: 6,9). Portadas: 8 / 10.

Entregables en `output/` (base `the_unlikely_show_007_project_pigeon`): `.mp4`; `_cover.png/.jpg` («PIGEON / PILOTS?») y
`_cover_ALT.png/.jpg` («3 PIGEONS. / 1 MISSILE.»); `_cover_notes.md`; `_publish.md`; `_script.md`; `_subtitles.srt`;
`_words.json`; `_mix_report.json`; `_narration_raw_elevenlabs.mp3`; `_narration_edited.wav`; `_stems/`. Investigación:
`INVESTIGACION_007_PROJECT_PIGEON.md`. Benchmark: `AUDITORIAS/ANALISIS_COMPARATIVO_REFERENCIAS_2026.md`.

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1387 decodificados = 1387 esperados ✅ |
| Duración | vídeo 46,233 s · audio 46,233 s ✅ (objetivo 45–49 s) |
| Decodificación completa | sin errores ✅ |
| Log del render | 0 errores (render completo v1 + 2 re-renders parciales 930–1000 y 1262–1386) ✅ |
| Formato | H.264 `yuv420p` rango limitado BT.709 + AAC 48 kHz estéreo ✅ |
| Negros / congelados | ninguno ✅ |
| Saltos aislados (`detect_glitches.py`) | **1, el planeado** (cuadro 998 = corte duro de «and they laughed») ✅ |
| Empalmes de los re-renders | diferencia media 0,2–0,5 (ruido de codificación) en 929/930, 1000/1001, 1261/1262 ✅ |
| Cámaras dentro de objetos (`scripts/check_cameras_007.ts`, cada cuadro) | **0 de 1387** ✅ |
| Cortes duros | **1 planeado** ✅ (E6) |
| Sonoridad | −14,1 LUFS, pico −1,6 dBFS / −1,8 dBTP (informe), LRA 3,0 LU ✅ |

**Renders:** 4 rondas de fotos (24 + 20 + 11 + 6) → render completo a 1 cuadro a la vez, sin nada pesado en paralelo
(~25 min, 0 cortes por memoria) → hojas a 2 cuadros/s → 2 re-renders parciales (caja del comité y arranque del final)
→ empalme verificado → mezcla y unión.

## 2. Narración

| Medida | Valor |
|---|---|
| Voz / modelo | «Hey Its Brad – Clear Narrator» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, generación manual del usuario |
| Toma | MP3 mono 44,1 kHz 128 kbps, 48,27 s, decodifica entera |
| Correspondencia con el guion | **103/103 palabras** (script de alineación que falla ante cualquier diferencia) |
| Baja confianza del transcriptor | «ORCON» (0,34), «canceled» (0,08), «glide bomb» (0,46–0,48), «F.» (0,53): el texto coincide; **revisar de oído** |
| Correcciones manuales | «Skinner» 10,10–10,42 y «trained» 10,48–10,84 (Whisper daba 0,06 s); «Project» 34,84–35,16 y «Pigeon» 35,18–35,46 (duración 0) — verificadas en la envolvente |
| Edición | pausas selectivas sobre silencios medidos, 17 cortes, todos en silencio, **sin tempo** |
| Resultado | **45,79 s de voz**, 2,26 p/s (los años cuentan como una palabra; hablados son ~3) |
| Ritmo por frase | 1,8–3,5 p/s; las frases con años («ended in 1944», «canceled in 1953») son las más lentas |
| Pausas dramáticas | 0,40 tras «pigeons…», 0,57 tras «perfectly…», 0,55 tras «laughed.», 0,40–0,45 tras los años |
| Hook verbal | «pigeons» a **0,45 s**, «missile» a 1,65 s (E2 ✅, el mejor del canal) |

## 3. Mezcla (medido) — estándar #002/#004/#005/#006

| Medida | #007 | #006 | Objetivo |
|---|---|---|---|
| Volumen / pico (MP4) | −14,1 LUFS / −1,6 dBFS | −14,2 / −1,4 | −14 / ≤ −1 ✅ |
| Música bajo la voz (completa / celular) | 16,5 / 17,1 dB | 16,4 / 17,3 | 12–18 ✅ |
| Ambiente bajo la voz (completa / celular) | 18,2 / 19,8 dB | 18,1 / 20,1 | discreto ✅ |
| Efectos bajo la voz | 14,7 dB | 14,2 | sutiles ✅ |
| Margen por palabra (mediana / p10 / mín.) | 11,9 / 9,0 / **7,0 dB** | 13,0 / 9,5 / 7,5 | ≥ 6 ✅ |
| Peores palabras | «was» 7,0 · «dangerous.» 7,4 (ambas en el plano de guerra, motor y flak) | | |
| Limitador | −0,47 dB máx. | −0,53 | sin bombeo ✅ |
| Espectro (< 150 / 150–250 / 250–4k / > 4k Hz) | 15 / 21 / 56 / 8 % | 16 / 18 / 58 / 9 | registro medio ✅ |
| Voz − fondo por sección (LU) | hook 13,5 · guerra 9,6 · Skinner/Pelican 11,8 · diagrama 11,7 · voto 14,1 · comité 14,4 · fin/ORCON 12,1 · final 8,6 | | |
| LRA | 3,0 LU | 3,1 | H2 del benchmark proponía ~2–2,5: **no se alcanzó** |

**Sonido (todo original, sintetizado):** picoteos secos sincronizados con `peckAt()` (suaves en planos abiertos, claros en
el macro y el diagrama, cristal en la caja del comité), arrullos del palomar, tono del molino, servo del simulador,
motor radial y viento en el plano de guerra, flak lejano sincronizado con los estallidos de la imagen, aleteos, grano,
silbido de válvula por picotazo, pulso de aire, servo del ala, papel del plano, risa contenida del comité (protegida en
el hueco tras «laughed», X21), tapa del cajón, proyector y zumbido fluorescente que **se cortan con el interruptor** en
«canceled», postigos y bandada al despegar.
**Música:** motivo de «picoteo» (notas repetidas en staccato), pulso con escobillas en la guerra, arpegio mecánico que se
dobla al desplazarse la imagen y resuelve al girar el misil, motivo a tres voces en el voto (cae una en «pausing»),
**silencio total en «and they laughed»**, caja de música descendente al atardecer, el motivo vuelve en ORCON y se corta
a una nota grave en «canceled», acorde abierto y resolución ascendente con las palomas al final.

## 4. Imagen y cámara

- **Mundo (un solo mundo con 5 sets):**
  - el último piso del molino de General Mills: tablones, ladrillo, ventanales sobre la ciudad y los elevadores de
    grano, banco de trabajo con la cabina de entrenamiento, palomar, plano azul del Pelican, proyector;
  - **el simulador**: maqueta de bomba planeadora sobre un soporte con cardán; la nariz cortada muestra **tres cámaras
    con tres palomas con chaqueta**, cada una ante su placa luminosa con el barco, lámpara de voto y lentes; el
    conjunto gira y se inclina siguiendo al barco proyectado en la pared;
  - el mar de la guerra (avión, buque gris, flak); el **escenario-diagrama** (lente, haz, placa con la imagen que se
    desplaza, cuatro válvulas, tubos, colector, maqueta de ala); la sala del comité (mesa, 10 científicos, proyector,
    caja negra con la ventana redonda); el laboratorio de la Marina (cajón, pantalla de película, soporte del arnés).
- **Regla del usuario cumplida:** el Pelican con palomas aparece **solo** como maqueta, simulador, plano o diagrama;
  ningún misil real vuela ni impacta. El plano de guerra no tiene palomas (contexto).
- **Palomas animadas** (nuevo): dibujadas por código, con picoteo (cabeza adelante y abajo), parpadeo, giro de cabeza
  («pausing»), con y sin chaqueta, en vuelo (aleteo) y aterrizando sobre el cajón.
- **13 tomas**, 3,5 s de media; 7 luces (molino, mar, estudio, sala, atardecer, Marina, puesta de sol).
- **Cámara por trayectoria (X10):** 5 acercamientos (38 %), 3 órbitas/barridos, 1 seguimiento, 1 grúa, 1 lateral,
  1 alejamiento, 1 deriva → **7 tipos**; cámara en movimiento en el **91,9 %** de los cuadros (trayectoria). La métrica de
  imagen sin subtítulos no se midió (habría requerido otro render; X8/R8 pendientes).
- **Interacción frase → acción (X12):** 11/13 tomas con acción clara (picotean, el simulador gira, el avión entra en la
  flak, Skinner coloca la paloma y se vuelve, el grano cae, la tercera paloma entra volando, la imagen se desplaza y el
  ala gira, una paloma se distrae y su lámpara se pone roja, los científicos sonríen, Skinner cierra el cajón, el oficial
  lo abre y la luz se apaga, la bandada sale); **2 parciales** (el comité en «Skinner showed…» está sentado y solo
  cambia de cara; el plano del Pelican empieza en el plano azul, sin personajes).
- **Objeto-hilo (X23):** la nariz de tres palomas aparece en el hook, «room for three», el voto, el cajón (atardecer),
  ORCON y el arranque del final; además, **fundido cajón → cajón** (NRL → molino).

## 5. Subtítulos

- 23 bloques, todos en posición alta, 0 cambios.
- 7,7–18,3 cps (los más rápidos: «Skinner showed a live pigeon» 18,3; «When the image slipped off-center,» 18,2).
- Cifras: los años solo en el subtítulo (no rotulados); el texto en el mundo («PELICAN», «PROJECT PIGEON») no duplica una
  cifra (E11).

## 6. Observaciones críticas (lo que sigue flojo)

1. **Ritmo 2,26 p/s**, por debajo de la regla 2,8–3,4 (toma de Brad lenta, como en #006). Se respetó «sin acelerar».
   La duración (45,8 s de voz, 46,2 s de vídeo) sí está en el objetivo.
2. **El avión de la guerra es tosco** (cajas y cilindros; desde arriba se lee sobre todo el ala). Es un plano de 4 s de
   contexto, pero es el más débil del Short.
3. **Animación de personas**: siguen siendo tarjetas. Los científicos cambian de cara pero apenas se mueven; las palomas
   son lo más vivo.
4. **«and they laughed»**: el lateral muestra una cara cada vez (planos cercanos); se lee la reacción, pero no el grupo.
5. **La caja del comité**: en los primeros 0,8 s de «It performed perfectly…» la caja tapa a la paloma; se ve en la
   segunda mitad del plano.
6. **LRA 3,0 LU**: la hipótesis del benchmark (mezcla más comprimida, ~2–2,5) no se aplicó a fondo para no romper el
   estándar #002/#004 aprobado por el usuario.
7. **Audio sin escuchar**: revisar sobre todo la pronunciación de «ORCON» y «canceled», la risa contenida en el hueco y
   el motor del avión bajo «Hitting ships from the air».
8. **Licencia**: plan gratuito → no monetizar; «| elevenlabs.io» en el título.

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Corrección |
|---|---|---|
| investigación | NIST atribuye a la guerra el electrodo de oro (es de ORCON) | contrastado con Skinner 1960; investigación actualizada con las tres etapas (contactos → aire → electrodo), a petición del usuario |
| voz | conector «busy» | el usuario generó la toma a mano; Claude no reintentó |
| tiempos | «Skinner» 0,06 s y «Project» 0 s en Whisper | límites corregidos en la forma de onda (`fix_words_007.py`) |
| fotos r1 | avión cortado, Skinner fuera de cuadro, plano azul oscuro, cámara del final borrosa | cámaras nuevas, plano con material sin sombreado, final hacia el cielo |
| fotos r1 | paloma del diagrama de pie sobre la placa | percha de barra delante de la placa |
| fotos r2 | haz del proyector visto de frente en el Pelican; Skinner gigante en primer plano | haz solo en hook/voto; Skinner fuera; la tercera paloma entra volando |
| fotos r2 | risa demasiado abierta | caras de sonrisa contenida (Skinner: «the merriment was restrained») |
| fotos r3 | paloma de ORCON tapada por Taylor | personajes separados |
| v1 | el final no mostraba el cajón; la caja tapaba a la paloma | 0,7 s sobre el estarcido + cámara alta en la caja → re-render parcial |
| portadas | «THREE PIGEONS. / ONE MISSILE.» pequeña a 108x192 | cifras «3 / 1» y nuevo encuadre; la de la paloma pasa a principal |

## 8. Comparación con #002, #004, #005 y #006

| Dimensión | #002 | #004 | #005 | #006 | **#007** |
|---|---|---|---|---|---|
| Hook verbal (palabra clave) | 1,27 s | 3,2 s | 1,11 s | 0,29 / 4,6 s | **0,45 s** («pigeons») |
| Duración / ritmo | 49,3 / 2,86 | 47,2 / 2,60 | 52,2 / 2,37 | 49,4 / 2,24 | **46,2 / 2,26** |
| Margen mínimo por palabra | 6,1 | 7,0 | 7,1 | 7,5 | 7,0 dB |
| Cortes duros / saltos no planeados | 1 / — | 0 / 0 | 1 / 0 | 1 / 0 | 1 / 0 |
| Tipos de cámara | — | 6 | 5 | 6 | **7** |
| Micro-revelaciones (ideas nuevas) | ~6 | ~7 | ~8 | ~9 | **~11 en 46 s** (una cada ~4 s) |
| Diagrama del mecanismo | no | no | no | no | **sí** (primera vez) |
| Animación de seres vivos | tarjetas | tarjetas | tarjetas | tarjetas | **palomas animadas** + tarjetas |
| Silencio musical en el giro | sí | sí | — | sí | sí («and they laughed») |

## 9. Comparación con las referencias externas (benchmark 2026)

| Recomendación del benchmark | ¿Aplicada? | Cómo / por qué no |
|---|---|---|
| 1. Resultado absurdo en < 1 s, mecanismo oculto | **sí** | cuadro 0: tres palomas en la nariz; «pigeons» a 0,45 s; el mecanismo llega a los 17 s |
| 2. Micro-revelación cada 3–5 s | **sí** | ~11 ideas en 46 s |
| 3. Inserto-diagrama aislado | **sí** | escenario-diagrama de 6,6 s (placa, picoteo, aire, ala) |
| 4. Objeto-hilo | **sí** | la nariz / el cajón, con fundido cajón → cajón |
| 5. Caras grandes y acción con objetos | **parcial** | palomas en macro y Skinner en el banco; las personas siguen siendo tarjetas |
| 6. Texto en el mundo | **sí** | «PELICAN» en el plano azul, «PROJECT PIGEON» en el cajón |
| 7. Mezcla más comprimida y centrada en medios | **parcial** | medios 56 % (+ picoteos 1–4 kHz); LRA 3,0, sin cambiar el estándar aprobado |
| 8. No adoptar el montaje de 1 s ni la pregunta a comentarios | respetado | planos de 3,5 s de media; sin CTA |

## 10. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | tres palomas en la nariz desde el cuadro 0, «pigeons» a 0,45 s; que es un misil se ve a 1,7 s |
| 2. Historical accuracy | 9,5 | fuente primaria leída; NIST corregido; prototipo/simulador siempre; nada en disputa |
| 3. Storytelling | 8,5 | revelaciones encadenadas, la risa como giro, cierre «never flew in combat» con la bandada |
| 4. Visual quality | 7 | molino y diagrama sólidos; avión tosco; salas sencillas |
| 5. Visual engagement | 8 | algo pasa en cada plano (picoteos, giros, grano, aire, apagón, bandada) |
| 6. Character animation | 6,5 | palomas vivas (picotean, se distraen, vuelan); personas en tarjetas |
| 7. Camera | 7,5 | 7 tipos, 0 colisiones, 1 corte |
| 8. Environment | 7 | 5 sets coherentes con la época; detalle medio |
| 9. Voice | 6,5 | (sin escucha) 103/103; 2,26 p/s lento |
| 10. Audio mix | 7 | (sin escucha) al estándar; guerra y final con menos margen |
| 11. SFX | 7 | (sin escucha) contextuales y sincronizados |
| 12. Music | 6,5 | (sin escucha) motivo con sentido; sintetizada |
| 13. Subtitles | 8 | 0 cambios de posición, ≤ 18,3 cps |
| 14. Technical quality | 9 | validación real limpia, 0 saltos no planeados, 0 colisiones |
| **15. Overall** | **7,6** | media de las 14 áreas (7,57) |

¿Mejora sustancial respecto a #006? **Parcial, con un salto claro en narrativa visual** (diagrama, palomas animadas,
hook más rápido, más revelaciones), pero **no** en la animación de personas, el ritmo de la voz ni la calidad de algunos
modelos (avión).

## 11. Portada (estándar E15, CANAL §12b)

| Criterio | Principal «PIGEON / PILOTS?» | Alternativa «3 PIGEONS. / 1 MISSILE.» |
|---|---|---|
| Frases candidatas | 3 valoradas (`_cover_notes.md`) | |
| Fidelidad | pregunta: solo se pilotó en laboratorio | exacta (nariz diseñada para tres) |
| Palabras / líneas | 2 / 2 | 4 / 2 |
| Color | blanco + «PILOTS?» amarillo | blanco + «MISSILE.» rojo |
| Protagonista | la paloma grande picoteando el barco de la placa | las tres palomas en la nariz cortada |
| Escena propia | toma 6 (diagrama) + cámara de portada | toma 1 (hook) + cámara de portada |
| 2160x3840; JPG < 2 MB | sí; 0,46 MB | sí; 0,56 MB |
| Legible a 108x192 | **sí, claramente** | sí (más pequeña) |
| MP4 sin cambios / hook intacto | sí / sí | sí / sí |

Ninguna portada muestra un misil real ni un impacto. La primera versión de la alternativa («THREE PIGEONS. / ONE
MISSILE.») no se leía bien en miniatura; se pasó a cifras.

## 12. Recomendación de publicación

Listo para revisión del usuario. Antes de publicar:
1. escuchar en el celular: «ORCON» y «canceled» (baja confianza del transcriptor), la risa en el hueco tras «laughed», el
   motor del avión bajo la frase de la guerra y los picoteos;
2. publicar **sin monetizar**, con «| elevenlabs.io» en el título; YouTube 12:00 y TikTok 15:00 (hora de Bogotá).

## 13. Revisión humana del usuario

(pendiente)

## 14. Revisión de audio (2026-11-24, a petición del usuario tras escuchar en el celular)

Problema reportado por el usuario: pausas demasiado evidentes y el fondo desaparece tras cada frase. **Confirmado al
medir:** en la v2 el fondo caía 28,6 dB de media en las pausas (18 de 19 pausas = interrupción completa). Causa
principal en la mezcla (protección de palabras que medía dentro del silencio; el mismo fallo está en #002–#006), causa
secundaria en la voz (pausas de 0,33 s de media). Corregido sin voz nueva ni créditos: pausas a 0,25 s de media
(0,26 entre frases), ducking suave de 2–3 dB, 0 interrupciones, −14,1 LUFS, −1,4 dBTP, margen mínimo de palabra 6,3 dB.
Mismo vídeo re-renderizado con los tiempos nuevos (44,7 s); 1341 cuadros válidos, 0 saltos no planeados, 0 colisiones.
Entrega: `output/the_unlikely_show_007_project_pigeon_AUDIO_REVISED.mp4` + informe
`..._AUDIO_REVISED_informe.md`. El MP4 v2 se conserva. **Pendiente: escucha del usuario** (muestras A/B en `output/`).
Puntuación: no se cambia hasta la escucha (audio mix previsiblemente 7 → 8 si se confirma).
