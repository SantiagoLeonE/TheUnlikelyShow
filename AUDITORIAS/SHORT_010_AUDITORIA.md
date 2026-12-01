# Auditoría — Short #010 · Poon Lim (1942–1943)

- **Fecha:** 2026-12-01. **Archivo final:** `output/the_unlikely_show_010_poon_lim.mp4`.
- **Composición:** `PoonLim` (`shorts-caricatura/src/videos/poonlim/`), portadas `PoonLimCover`, hoja de pruebas `PoonLimCast`.
- **Guion:** v2 aprobado por el usuario con un cambio final («After that, he had to catch what he ate.»), **sin la frase
  opcional** (decisión del usuario). 118 palabras. Voz: conector ElevenCreative, Brad (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`,
  **una sola generación** (637 créditos; quedan ~128 hasta ~2026-12-21), sin etiquetas.
- **Publicación:** no publicado ni programado. Plan gratuito → **no monetizar**. YouTube 12:00 / TikTok 15:00 (Bogotá).
- **Escucha:** Claude no oye; la escucha final de voz y mezcla es del usuario.
- **Incidente previo (resuelto):** al empezar, `shorts-caricatura/` no tenía el código fuente (solo `node_modules`, `out`,
  `public`), probablemente por el arreglo del límite de tamaño del push. Se restauró desde el commit suelto `06f687ab`
  (solo lo que faltaba), protegido con la rama local `respaldo-shorts-caricatura`; dependencias reinstaladas con `npm ci`.
  Sin commit ni push (pedido del usuario).

---

## 1. Técnica (medido)

| Medida | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p` rango limitado (tv), AAC 48 kHz estéreo |
| Duración / cuadros | 48,57 s / **1.457 = esperados** (decodificación completa, 0 errores, log limpio) |
| Negros / congelados | ninguno |
| Detector de saltos (X13) | v1: 10 · v2: 10 · **v3: 5** = 1 corte planeado + 4 cambios de pose clave dentro de la toma del tiburón (en su palabra) |
| Cámara en movimiento (copia sin subtítulos) | **94,8 %** |
| Cortes duros reales (E6) | **1** (planeado, el torpedo en «sank»); la métrica cuenta además el barrido de 0,7 s en «He shouted» |
| Brillo / contraste / saturación | 0,52 / 0,22 / **0,37** (#009: 0,28) |
| Render | 3 renders completos, 1 cuadro a la vez, nada pesado en paralelo: 0 fallos de memoria |

## 2. Narración

| Medida | Resultado |
|---|---|
| Toma | 48,16 s (habla 47,94 s), **2,46 p/s con pausas: la toma más rápida de Brad hasta ahora** (#004–#009: 2,04–2,42) |
| Edición | **ninguna** (sin recortes, sin tempo, sin tono: pedido del usuario); solo tiempos de palabra ajustados a los silencios medidos |
| Pausas | 20; entre frases 0,43–0,56 s (media 0,49); dentro de frase 0,16–0,35 s |
| Paradoja (E2) | «133» empieza a 0,62 s; «alone» a 2,54 s → **fuera del umbral de 1,5 s** (los números se dicen despacio); la imagen la da en el cuadro 0 |
| Pronunciación | ASR local **sin pista**: «Poon Lim», «U-boat», «Guinness», «raft», «fifty-five» → transcritos igual que el guion |

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED / #009

| Medida | Resultado | Objetivo |
|---|---|---|
| Sonoridad / pico real (MP4) | **−14,4 LUFS / −2,2 dBTP** | −14 / ≤ −1 |
| LRA | 3,4 LU | 2,5–3 (algo más dinámica que #009 por la lluvia y el torpedo) |
| Música / ambiente / efectos bajo la voz | 16,3 / 18,1 / 16,3 dB | 12–18 / ~17 / 12–16 |
| Celular (paso alto 250 Hz, mono) | música 17,4 dB bajo la voz | ≤ 18 |
| Margen mínimo por palabra | **5,6 dB en «sank»** (explosión en el corte duro); siguiente «jug.» 6,3 | ≥ 6 → **no cumplido por 0,4 dB** |
| Continuidad del fondo | **0 interrupciones**; caída media en pausas 1,5 dB (máx. 4,3); 0 % < −50 dBFS | 0 |
| Silencio declarado | música fuera tras «It kept going.» (0,44 s); mar y viento siguen | 1 |
| Espectro | 52 % en 250 Hz–4 kHz, 17 % < 150 Hz | medios dominantes |

## 4. Imagen, personajes y cámara

- **14 tomas**, 12 fundidos, 1 corte duro planeado, 1 barrido. Tipos de movimiento: grúa de alejamiento (hook y final),
  empuje lento (U-boat, resorte, «delgado»), travelling lateral (hundimiento, cuerda, tiburón), órbita a ras de agua (tabla),
  órbita alta (lapso de comida), contrapicado (lluvia), sobre el hombro + barrido + grúa (barco), lateral amplio (rescate).
- **Mundo nuevo:** océano como sombreador con oleaje direccional (las mismas olas mueven la balsa, el bote y los restos),
  espuma de cresta, reflejo del cielo, estela de sol o luna, mancha de aceite en el hundimiento; balsa de 8 pies con tablones,
  4 tanques, 4 postes, toldo de lona, cabos, latas, bidón, linterna y chaleco; **desgaste** (tablas grises, sal, lona rota y
  remendada, algas en la línea de agua); Benlomond (casco, castillo, chimenea, mástiles con plumas), U-172 (torre, cañón),
  carguero que pasa, bote de vela de los pescadores, costa de Pará, nubes, estrellas, lluvia.
- **Paso del tiempo (sin marcas, decisión del usuario):** tarde dorada → gris del hundimiento → anochecer en el agua →
  lapso día/noche (el sol gira, las latas desaparecen) → luna → amanecer → mediodía → chubasco → ocaso rojo → mañana en calma →
  amanecer del rescate con la costa → mañana → final dorado. Poon Lim algo más delgado y con la ropa gastada al final.
- **Personajes:** marionetas de #009 + objetos nuevos (resorte, anzuelo, sedal, lata vacía, gaviota, bidón, linterna) y
  **objetos sostenidos entre las dos manos** (chaleco como cuenco, cuerda abriéndose). La hoja de pruebas corrigió 4 defectos
  antes de las tomas (chaleco sobre la cara, brazos cruzando la cabeza al beber/levantar el bidón, brazo raro al gritar,
  resorte/anzuelo ilegibles).
- **Acciones por frase (X12):** sentado con el sedal · vigías del U-boat / estela del torpedo · explosión, humo, tripulación
  corriendo · aferrado a la tabla, ve la balsa, patalea · come galleta / se dobla dormido · voltea la lata vacía, mira los
  peces · dobla el resorte → anzuelo · abre la cuerda → lanza el sedal · chaleco como cuenco → bebe · gaviota → la agarra →
  sedal → tira → tiburón → bidón · de pie grita → el barco sigue → se sienta · tiende la mano al pescador · sentado en el bote.
  **14/14 claras**, aunque varias son poses clave, no movimiento continuo (§6).

## 5. Subtítulos

18 bloques, 1–2 líneas, posición por toma: arriba en planos abiertos y abajo (`low`) en los cerrados (comida, noche,
resorte, cuerda, lluvia, «delgado») para no tapar caras. E11: ninguna cifra escrita en el mundo (no hay marcas ni rótulos).
Bloque más denso: «Guinness still lists it as the longest» 20 c/s (1,9 s) — en el límite.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Tiburón = poses clave, no animación continua:** una sola toma y una sola cámara, pero agarrar, cebar, el tiburón sobre
   la cubierta y levantar el bidón cambian en un cuadro (4 saltos que detecta el detector). Falta interpolación entre poses
   (gap de herramienta: el puppet no tiene transiciones).
2. **Margen de «sank» 5,6 dB** (objetivo 6): la explosión cae sobre la palabra en el corte.
3. **Paradoja verbal a 2,5 s** (PATRÓN de paradoja tardía, ahora 4 Shorts): los números largos al inicio retrasan el giro.
4. **Plano sobre el hombro del barco:** Poon Lim grande y desenfocado en primer plano; se entiende, pero es el plano menos
   pulido. La grúa final deja el toldo ocupando la mitad baja.
5. **Personajes aún en tarjetas 2D** (mejor construcción, gestos legibles); el océano y la balsa son claramente 3D.
6. **El bote de los pescadores** es genérico (no se representa un tipo de embarcación brasileña concreta, a propósito).
7. **El hundimiento** es breve (2,2 s) y lejano; la tripulación son figuras pequeñas (PATRÓN de personas pequeñas en planos abiertos).
8. **Licencia:** plan gratuito → no monetizar, «| elevenlabs.io».

## 7. Problemas encontrados y correcciones

| Fase | Problema | Corrección |
|---|---|---|
| proyecto | faltaba todo el código de `shorts-caricatura/` y `node_modules` | restauración del commit `06f687ab` (solo lo ausente) + rama de respaldo + `npm ci` |
| investigación | Papers Past (prensa de 1943) devolvió 403 | se usaron uboat.net, Guinness, Gazette y prensa vía citas; afirmaciones débiles fuera |
| guion | marcas talladas (no documentadas) | eliminadas por el usuario; tiempo con luz y desgaste |
| personajes | 4 defectos en la hoja de pruebas | corregidos antes de las tomas |
| fotos r1 | **el océano no se dibujaba** (material sin `DoubleSide`) | corregido |
| fotos r2–r12 | postes y toldo tapando caras; cámara dentro del toldo (cuadro negro); barco fuera de cuadro; bote macizo; Poon fuera de cuadro en el tiburón y el rescate | balsa más hundida, toldo invertido (alto delante), cámaras recolocadas (sobre el hombro calculado sobre la línea barco→Poon), bote abierto con suelo y bancos |
| render v1/v2 | saltos: color de nubes/espuma por umbral de noche, volteo del personaje, cambios de pose | noche continua en cielo, agua, nubes y disco; espejo fijo; postura dormida gradual; de pie desde el inicio del plano del barco |
| audio | «sank» 5,2 dB | explosión −3,9 dB → 5,6 dB |

## 8. Comparación con #007, #008 y #009

| Dimensión | #007 | #008 | #009 | **#010** |
|---|---|---|---|---|
| Hook verbal | 0,45 s | 0,72 / 3,71 s | 0,62 s | 0,62 («133») / 2,54 s («alone») |
| Hook visual | nariz con palomas | bloc STENDEC | remolino | **balsa sola en el océano + grúa al vacío** |
| Duración / ritmo | 44,7 / 2,34 | 46,3 / 2,28 | 48,7 / 2,37 | 48,6 / **2,46 sin editar** |
| Cortes / saltos no planeados | 1 / 0 | 1 / 0 | 1 / 0 | 1 / 4 cambios de pose en acción |
| Cámara en movimiento | >80 | 95 % | 91 % | **94,8 %** |
| Saturación | — | — | 0,28 | **0,37** |
| Entorno | — | Andes | lago + mina | **océano dinámico con 13 luces + clima** |
| Fondo sonoro | 0 interrupciones | 0 | 0 | **0** |

**¿Avance real?** Sí en **entorno y paso del tiempo** (el océano con oleaje real, la balsa que envejece y las 13 luces dan la
sensación de 133 días sin inventar nada), en **color** (saturación 0,28 → 0,37), en **voz** (toma natural sin editar) y en
**objetos en manos** (resorte, anzuelo, chaleco, bidón legibles). **No** en animación continua: el tiburón sigue siendo una
secuencia de poses clave.

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8 | imagen fuerte desde el cuadro 0; giro verbal a 2,5 s |
| 2. Rigor | 9,5 | Guinness literal; afirmaciones débiles fuera; marcas descartadas; sin inventos |
| 3. Narrativa | 8,5 | ~14 revelaciones; el barco que sigue de largo y el remate de Guinness |
| 4. Calidad visual | 8,5 | océano, luz y balsa convincentes; plano sobre el hombro y hundimiento más simples |
| 5. Engagement visual | 8,5 | cada frase con algo nuevo; el lapso día/noche y el tiburón funcionan sin voz |
| 6. Animación de personajes | 7 | gestos legibles y objetos en las manos; poses clave sin transición |
| 7. Cámara | 8,5 | 94,8 %, 8 tipos, 1 corte; sin postes delante de las caras |
| 8. Entornos | 9 | océano dinámico, 13 luces, lluvia, estrellas, costa, desgaste |
| 9. Voz | 7,5 | (sin escucha) natural, sin edición, pronunciación verificada por ASR |
| 10. Mezcla | 8 | (sin escucha) 0 interrupciones, −14,4 / −2,2; «sank» 5,6 dB |
| 11. Efectos | 7,5 | (sin escucha) mar continuo, lluvia, sedal, tiburón; sintetizados |
| 12. Música | 7,5 | (sin escucha) motivo «alone» que se responde en mayor en el rescate; silencio tras «kept going» |
| 13. Subtítulos | 8 | posición por toma, sin cifras duplicadas |
| 14. Técnica | 9 | validación real limpia; 4 saltos explicados |
| **15. General** | **8,2** | media de las 14 áreas (8,21) |

## 10. Portada (E15, CANAL §12b)

| Criterio | Principal «133 DAYS / ON A RAFT» | Alternativa «SHARK VS. / WATER JUG» |
|---|---|---|
| Frases candidatas | 4 valoradas (`_cover_notes.md`); «ALONE AT SEA» rechazada (más amplia que Guinness) | |
| Fidelidad | exacta (Guinness) | exacta (Lennon 2018 / TIFO: recipiente de agua) |
| Palabras / líneas | 5 / 2 | 4 / 2 |
| Color | «133 DAYS» amarillo | «WATER» amarillo, «JUG» rojo |
| Escena propia | toma 1 con cámara de portada | toma 10 con cámara de portada (Poon, bidón y tiburón visibles) |
| 2160x3840; JPG < 2 MB | sí; 0,80 MB | sí; 0,61 MB |
| Legible a 108x192 | **sí** | **sí** |
| MP4 sin cambios / hook intacto | sí / sí | — |

## 11. Recomendación de publicación

Listo para la revisión del usuario. Antes de publicar: escuchar en el celular la explosión bajo «sank», la lluvia bajo
«His life jacket caught rain», la pelea del tiburón y el silencio musical tras «It kept going.». YouTube: VidIQ
(`_vidiq_brief.md`). TikTok: `_publish.md`. Sin monetizar, «| elevenlabs.io». YouTube 12:00, TikTok 15:00 (Bogotá).

## 12. Revisión humana del usuario

(pendiente)
