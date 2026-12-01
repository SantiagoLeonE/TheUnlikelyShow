# Auditoría — The Unlikely Show #005 "A Dropped Tool Blew Up a Nuclear Missile" (Damascus Titan II, 1980)

- **Fecha:** 2026-11-23.
- **Archivo final:** `output/the_unlikely_show_005_titan_ii.mp4` (= `shorts-caricatura/out/tus005_final_v4.mp4`,
  idéntico byte a byte).
- **Estado:** terminado y validado; **NO publicado** y **NO monetizar** (narración del plan gratuito de ElevenLabs, ver
  `_publish.md`).
- **Proyecto:** `shorts-caricatura/` · composición `Titan` (`src/videos/titan/`) · lanzador `RENDERIZAR_TUS005.bat`.
- **Narración:** generada **por el usuario a mano** en la web de ElevenLabs («Hey Its Brad»), guardada en
  `voz_005/elevenlabs_raw_brad.mp3`. En esta sesión **no se llamó a ElevenLabs** (ni voz, ni transcripción, ni consulta
  de saldo): los tiempos por palabra se sacaron con un transcriptor local (faster-whisper `small.en`).
- **Limitación:** Claude no puede escuchar. Voz, mezcla, efectos y música se evalúan con mediciones. **La escucha final
  (incluida la prueba en un celular real) es del usuario**; las notas de audio son provisionales.
- **Puntuación general: 7,5 / 10** (#004: 7,6 · #003 v3: 7,6 · #002: 6,9 · #001: 5,4).

Entregables en `output/` (base `the_unlikely_show_005_titan_ii`):
- vídeo: `.mp4`;
- portadas: `_cover.png` (la puerta de 740 t en la columna de fuego, «ONE DROPPED / TOOL.») y `_cover_ALT.png` (mismo
  plano, un instante antes);
- textos: `_script.md` (guion aprobado con hechos, fuentes y confianza), `_publish.md` (títulos, descripción, hashtags,
  licencia);
- tiempos y subtítulos: `_subtitles.srt`, `_words.json`;
- audio: `_mix_report.json`, `_narration_raw_elevenlabs.mp3`, `_narration_edited.wav`;
- `_stems/` (voz, música, efectos, ambiente, mezcla).

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / relación / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1565 contados al decodificar = 1565 esperados ✅ |
| Duración | vídeo 52,167 s · audio 52,167 s (sin deriva) ⚠️ **2,2 s por encima del objetivo 35–50 s** (ver §2) |
| Decodificación completa | sin errores (`ffmpeg -v error`) ✅ |
| Logs de los renders | sin líneas de error en v1, v2 y v3 ✅ |
| Formato | H.264 `yuv420p` rango limitado BT.709 + AAC 48 kHz estéreo ✅ |
| Negros / congelados | ninguno ✅ |
| Saltos aislados (`detect_glitches.py`) | v1: 4 (479, 576, 902, 1365) → **final: 2, ambos planeados** (479 = impacto del casquillo con destello y sacudida; 931 = corte duro de la explosión) ✅ |
| Cámaras dentro de objetos (`check_cameras_005.ts`, cada cuadro) | **0 cuadros**; distancia mínima a la piel del misil 1,30 m ✅ |
| Cortes duros | **1 planeado** (fogonazo) ✅ (E6: ≤ 2) |
| Sonoridad | −14,2 LUFS integrados, pico −1,6 dBFS en el MP4 (−1,8 dBTP antes del AAC), LRA 3,4 LU ✅ |

**Renders:** v1 completo (2 saltos de luz en uniones continuas) → v2 completo (corregidos) → v3 completo (explosión
re-sincronizada) → v4 = v3 con la mezcla corregida (solo audio, sin re-render). Los tres renders, a 1 cuadro a la vez,
terminaron sin cortes por memoria (~12 min cada uno; nada pesado en paralelo).

## 2. Narración (ElevenLabs, toma manual del usuario)

| Medida | Valor |
|---|---|
| Archivo | MP3 mono 44,1 kHz, 128 kb/s, 53,79 s; decodifica entero sin errores |
| Correspondencia con el guion aprobado | **122/122 palabras iguales** (transcripción local; solo cambia la grafía de números: «9-megaton», «3», «21»). Se incluyen las dos ediciones del usuario («began leaking out», «All of it… because one socket slipped.») |
| Palabras de baja confianza del transcriptor | «three» (0,52), «because» (0,57): se oyen como en el guion según el texto transcrito |
| Edición | pausas selectivas, **sin tempo** → 51,87 s; 26 silencios reales medidos, 18 cortes, **todos dentro de silencio medido** (comprobado por código) |
| Ritmo | **2,37 p/s** sobre el habla (bruto 2,27); frases 2,24–3,66 p/s, golpes cortos («And the warhead?» 4,4; «It didn't go off.» 4,3) |
| Pausas dramáticas conservadas | 0,40–0,58 s (missile 0,50 · bounced 0,50 · morning 0,50 · exploded 0,57 · warhead? 0,50 · worked 0,52) |
| Paradoja verbal | «blew up» a **1,11 s** ✅ (E2: ≤ 1,5 s) |

**Decisión sobre la duración:** esta toma de Brad es más lenta que la de #004 (2,27 frente a 2,42 p/s brutos), así que
122 palabras dan 51,9 s de voz. Para llegar a 50 s habría que acelerar ~4 %; no se hizo porque en #004 el usuario
pidió claridad antes que velocidad, y #003 ya se aceptó con 50,9 s. **Si el usuario prefiere ≤ 50 s, la única vía sin
regenerar es un tempo ×1,04 (rubberband, tono conservado) y volver a renderizar** (todo está cronometrado por palabras).

**Corrección de proceso importante:** los límites de palabra de Whisper estaban desplazados 0,1–0,3 s. El editor de
pausas original (que cortaba según esos tiempos) habría cortado **dentro de la voz** (zonas a −9 y −11 dB en
«missile» y «tank»). Se reescribió `sonido/edit_narration_005.py`: mide los silencios reales de la forma de onda (RMS de
10 ms < −45 dBFS, ≥ 0,12 s), ajusta los límites de palabra a ellos, interpola las palabras de dentro de cada frase y
**se niega a cortar** si una zona eliminada toca voz.

## 3. Mezcla (medido) — estándar de #002/#004, voz primero, efectos sutiles

| Medida | #005 | #004 | Objetivo |
|---|---|---|---|
| Música bajo la voz (banda completa / celular) | 16,5 / 17,1 dB | 16,6 / 16,9 | 12–18 |
| Ambiente bajo la voz | 17,9 dB | 18,3 | discreto |
| Efectos bajo la voz | 14,7 dB | 14,3 | sutiles (~14) |
| Margen por palabra (mediana / p10 / mínimo) | 12,0 / 8,9 / **7,1 dB** | 12,5 / 8,7 / 7,0 | mínimo ≥ 6 |
| Peor palabra | «bounced», «a» 7,1 | «to» 7,0 | |
| Espectro (< 150 / 150–250 / 250–4k / > 4k Hz) | 18 / 21 / 53 / 8 % | | registro medio |
| Limitador (reducción máx.) | −0,6 dB | −0,46 | sin bombeo |
| Explosión (sonoridad momentánea máx.) | −17,7 LUFS, **2,5 dB por debajo** de la mediana de la voz (−15,2) | | nunca por encima de la voz |

Margen voz − fondo por sección (LU): hook 12,5 · contexto 11,7 · caída 11,4 · fuga/evacuación 12,1 · horas/calma 14,0 ·
explosión 13,4 · víctimas 11,0 · ojiva/cuneta 16,2 · final 12,0.

**Explosión:** el estruendo empieza justo después de terminar «exploded» y se queda en el hueco sin voz de 0,57 s antes
de «The blast». Su cola sigue bajo la frase siguiente, atenuada por la protección por palabra.

## 4. Imagen y cámara

- 19 escenas en 18 uniones (las 18 tomas del plan + el cierre). Todo está cronometrado por palabras con la voz real
  (`timing.ts`).
- Duración media por toma 2,7 s; la más corta es «boom» (0,57 s, seguida de una unión continua con «door»).
- **Ajustes por la voz real:**
  - **evac** solo duraba 0,6 s y parpadeaba entre dos fundidos → empieza 0,2 s antes y cede a «homes» en «homes»
    (1,27 s + 1,70 s);
  - **explosión:** el fogonazo estaba en el inicio de «exploded» y el estruendo llegaba 1,0 s después (un segundo de
    fuego mudo). Ahora «exploded» se dice sobre el complejo en calma y el corte al fogonazo cae al terminar la palabra,
    a la vez que el sonido (desfase medido: 1 cuadro). La puerta empieza a volar 0,26 s después; se ve en el aire
    exactamente en «740-ton door».
- **Uniones continuas con cambio de luz:** silo → alarma (576) y amanecer → mañana (1365) cambiaban en un cuadro. Ahora
  mantienen la cámara continua y además funden la luz (20 y 24 cuadros).
- Comprobados con fotos en cada toma y en cada evento:
  - cuadro 0: el casquillo ya cae junto al misil;
  - «UNITED STATES» en el ascenso;
  - la ojiva negra;
  - el técnico con la llave;
  - el bote en el soporte;
  - el chorro de combustible;
  - el camión azul de la USAF;
  - la familia junto a la casa;
  - las linternas de noche;
  - la columna de fuego con la puerta;
  - ambulancia y rescatistas;
  - el cráter al amanecer;
  - la ojiva en la cuneta;
  - el casquillo que se suelta otra vez al final.

## 5. Subtítulos

- 24 bloques, todos en la misma posición (alta), sin duplicar cifras en pantalla (E11). «1980», «Titan II», «740-ton»,
  «nine-megaton» y «21» se tokenizan bien.
- Velocidad 9,7–19,4 cps (el más rápido: «It killed airman David Livingston», 1,7 s).
- Los cortes de frase coinciden con silencios medidos. Dentro de una frase los tiempos de palabra son interpolados
  (precisión estimada ±0,1 s), suficiente para subtítulos por bloque.

## 6. Observaciones críticas (lo que sigue flojo)

1. **52,2 s, por encima del máximo del canal (50 s)**, y ritmo 2,37 p/s, el más lento de los cinco Shorts. Causa: 122
   palabras con una toma de Brad más lenta. El presupuesto de palabras (memoria §5: 49 s × p/s × 1,05) no se cumplió
   porque la velocidad real de esta toma no se conocía al escribir el guion.
2. **Tiempos por palabra menos precisos que con Scribe:** dentro de cada frase son interpolados. Los eventos clave
   (slipped, bounced, exploded, ditch) caen en límites medidos o cerca de ellos, pero un evento a mitad de frase puede ir
   ±0,1 s desplazado.
3. **Animación de personajes limitada**, como en todos los Shorts: tarjetas planas. Hay pocas personas en la
   evacuación y en la cuneta.
4. **En la unión 1365 (cuneta → ojiva intacta) un técnico desaparece:** antes, de golpe en un cuadro; ahora se
   desvanece en 0,8 s. Se nota poco, pero no es continuidad perfecta.
5. **La toma «boom» dura 0,57 s** antes de la unión continua con «door»: el fogonazo se lee como un único golpe que
   sigue con la puerta, no como un plano aparte.
6. **Audio sin escuchar.** Mezcla casi idéntica a #004 (que el usuario aprobó en el celular), pero la explosión está a
   propósito por debajo de la voz: puede parecer pequeña para lo que se ve.
7. **Licencia:** plan gratuito → no monetizar; «| elevenlabs.io» en el título (`_publish.md`).

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Causa | Corrección |
|---|---|---|---|
| tiempos | no había Scribe (no tocar ElevenLabs) | pedido del usuario | faster-whisper local + `sonido/align_words_005.py` (falla si la narración no coincide palabra por palabra con el guion) |
| tiempos | la librería de audio de faster-whisper fallaba al abrir el WAV | incompatibilidad de versión de PyAV | se le pasa el audio ya decodificado por ffmpeg |
| pausas | cortes sobre la voz (−9 / −11 dB) | límites de Whisper desplazados | editor v2 basado en silencios medidos, con verificación |
| pausas | la pausa tras «into the air» usaba la clave de «Air Force» | ocurrencia #0 frente a #1 | clave `air#1` |
| fotos | evac de 0,6 s | la voz real dice «Crews and nearby» muy rápido | límites evac/homes movidos (también en efectos y música) |
| v1 | saltos de luz en 576 y 1365 | cambio de preset de luz (y de gradación «golden» → «day») en una unión continua | fundido de 20/24 cuadros conservando la cámara continua |
| v2 | fogonazo 1,0 s antes del sonido | corte en el inicio de «exploded» y estruendo tras la palabra | corte, evento y puerta movidos al final de la palabra |
| mezcla v3 | estruendo ~60 dB más bajo durante 0,3 s (entraba 0,3 s tarde) | el suavizado de la protección por palabra invadía el hueco de 0,57 s | ventana protegida en el hueco sin voz (−3 dB, termina 160 ms antes de «The»); margen mínimo vuelve a 7,1 dB |

## 8. Comparación con #001–#004

| Dimensión | #002 | #003 v3 | #004 | #005 | Diferencia |
|---|---|---|---|---|---|
| Hook (paradoja verbal) | 1,27 s | 1,54 s | 3,2 s | **1,11 s** + casquillo cayendo en el cuadro 0 | el más rápido (medido) |
| Duración / ritmo | 49,3 s / 2,86 | 50,9 / 2,70 | 47,2 / 2,60 | **52,2 / 2,37** | el más largo y lento (medido) |
| Narración | tempo 2,8 % | tempo 5 % | sin tempo | sin tempo, toma manual | igual criterio |
| Margen mínimo por palabra | 6,1 dB | 6,0 | 7,0 | **7,1** | igual al mejor (medido) |
| SFX bajo la voz | 12,0 | 11,7 | 14,3 | **14,7** | sutil, como se pidió |
| Cortes duros | 1 | 2 | 0 | **1 planeado** | dentro de E6 |
| Saltos no planeados en el final | — | 0 | 0 | **0** | igual (detector) |
| Cámaras dentro de objetos | — | 0 | 0 | **0** | igual |
| Evento visual | — | aterrizaje | ventisca/niebla | **chorro + explosión + puerta en el aire** | el más espectacular |

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | casquillo cayendo junto al misil desde el cuadro 0; «blew up» a 1,1 s |
| 2. Historical accuracy | 9 | 12 afirmaciones, todas con confianza alta y ≥ 2 fuentes; sin cifras en disputa (peso, altura, distancia) |
| 3. Storytelling | 8 | causa absurda → escalada → explosión → giro de la ojiva → cierre circular con el casquillo |
| 4. Visual quality | 7,5 | silo y misil detallados, luz por acto; personajes simples |
| 5. Visual engagement | 8 | 19 escenas, eventos claros (chorro, vapor, fuego, puerta) |
| 6. Character animation | 5,5 | técnico, evacuación, rescatistas: pocos gestos; un técnico desaparece en 1365 |
| 7. Camera | 7,5 | seguimiento vertical, grúas, órbitas, empuje; 0 colisiones; «boom» muy corto |
| 8. Environment | 8 | silo con plataformas y soporte, complejo con valla, colinas, granja, cráter |
| 9. Voice | 6,5 | (sin escucha) toma correcta palabra por palabra; 2,37 p/s, lenta |
| 10. Audio mix | 7 | (sin escucha) igual a #004; margen 7,1 dB |
| 11. SFX | 7 | (sin escucha) contextuales y sincronizados; explosión contenida, quizá pequeña |
| 12. Music | 6,5 | (sin escucha) sintetizada, sencilla, sin graves |
| 13. Subtitles | 8 | posición fija, sin duplicados; tiempos interpolados dentro de frase |
| 14. Technical quality | 8,5 | validación real limpia; −1 por pasar de 50 s |
| **15. Overall** | **7,5** | media de las 14 áreas |

## 10. Mejoras, retrocesos y experimentos

- **Mejoras:**
  - hook verbal más rápido del canal (1,11 s);
  - mezcla al nivel de #004;
  - corte duro sincronizado con el sonido y fuera de la voz;
  - editor de pausas que no puede cortar voz.
- **Retrocesos:**
  - duración 52,2 s y ritmo 2,37 p/s;
  - tiempos por palabra menos precisos sin Scribe.
- **Experimentos (para la memoria, sin rango de regla):**
  - (OBS-1) Una toma manual de Brad puede ir más lenta que las del MCP: medir la velocidad de la toma antes de cerrar
    la animación.
  - (OBS-1) En los cambios de preset de luz dentro de uniones continuas hace falta un fundido, aunque la cámara siga.
  - (OBS-1) Un golpe sonoro en un hueco corto entre palabras necesita protección explícita frente a la salvaguarda por
    palabra.

## 11. Recomendación de publicación

Listo para revisión del usuario. **Antes de publicar:**
1. escuchar en el celular, sobre todo la explosión (¿demasiado contenida?) y «It killed airman David Livingston»
   (lo más rápido);
2. decidir si 52 s es aceptable o se aplica tempo ×1,04;
3. publicar **sin monetizar** con «| elevenlabs.io» en el título.

## 12. Revisión humana del usuario

(pendiente)
