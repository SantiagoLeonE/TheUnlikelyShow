# Auditoría — Short #011 · Halifax Explosion (6-dic-1917)

- **Fecha:** 2026-12-05. **Archivo final:** `output/the_unlikely_show_011_halifax_explosion.mp4`
  (sha256 `ca027c0383d577ddd1c8d9d45e7406d11b155ad5334364191cef55c86f3ec479`).
- **Primer Short producido con el lenguaje visual congelado LV-1.** Composición `Halifax` (`shorts-caricatura/src/videos/halifax/`),
  portadas `HalifaxCover`, kit LV-1 copiado literalmente en `src/lv1/` (sumas de los originales en `src/lv1/ORIGEN_LV1.sha256`;
  `piloto_visual/` intacto).
- **Guion:** v3 aprobado por el usuario (2026-12-05), 110 palabras. Historia de la ruta editorial #011 (I-029).
- **Voz:** conector ElevenCreative, Brad (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, **una generación** (682 créditos de la cuenta
  nueva: quedan ≈ 9.318 de 10.000), **sin editar**.
- **Publicación:** no publicado ni programado. Plan gratuito → **no monetizar**, «| elevenlabs.io». YouTube 12:00 / TikTok 15:00 (Bogotá).
- **Escucha:** Claude no oye; la escucha final de voz y mezcla es del usuario.

---

## 1. Técnica (medido)

| Medida | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p` (tv), AAC 48 kHz estéreo |
| Duración / cuadros | 49,90 s / **1.497 = esperados**; decodificación completa, 0 errores, log limpio |
| Negros / congelados | 0 / 0 (v2: 0,5 s congelado a 4,43 s → corregido) |
| Detector de saltos (cuadro completo + detector del proyecto) | **0 sospechosos**; 1 planeado (el destello, cuadro 757) |
| Cámara en movimiento (copia sin subtítulos) | **84,2 %**, 17 movimientos, **1 corte duro** (planeado) |
| Brillo / contraste / saturación | 0,50 / 0,16 / **0,18** (paleta apagada de LV-1; #010 en Three.js: 0,37) |
| Render | **124 s** para 1.497 cuadros (Remotion, 4 a la vez) — en Three.js: ~0,64 s/cuadro (#001) y ~30 min para 1.527 cuadros con 1 a la vez (#003); 0 fallos de memoria |

## 2. Narración

| Medida | Resultado |
|---|---|
| Toma | 49,68 s, 110 palabras, **2,23 p/s con pausas**, sin editar (la frase opcional del ancla se conservó: la toma no pasó de 50 s) |
| Pausas | 19; entre frases 0,49–0,80 s (media 0,60) |
| Paradoja / hook verbal | «exploded» empieza a **0,50 s**; la pregunta («after burning for nearly twenty minutes») a 1,3 s — **cumple E2 por primera vez desde #009** |
| Pronunciación | ASR sin pista: transcribe exactamente el guion («At 904», «December 8th», «Pier 6», «Halifax Harbor») |

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED / #009 / #010

| Medida | Resultado | Objetivo |
|---|---|---|
| Sonoridad / pico real (MP4) | **−14,3 LUFS / −2,2 dBTP**, LRA 2,8 LU | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 16,0 / 17,7 / 15,2 dB | 12–18 / ~17 / 12–16 |
| Celular (HP 250 Hz, mono) | música 18,0 dB bajo la voz | ≤ 18 (justo) |
| Margen mínimo por palabra | **8,7 dB** (mediana 13,6) | ≥ 6 → **cumplido** (#010: 5,6) |
| Continuidad del fondo | **0 interrupciones**; caída media en pausas −0,7 dB | 0 |
| Explosión | en el hueco sin voz de 0,74 s tras «watched.» (X21); ataque a nivel completo ahí, cola protegida | ninguna palabra tapada |
| Silencio musical declarado | «Nearly two thousand people died.» (viento y fuego lejano siguen) | 1 |

## 4. Imagen, personajes y cámara

- **14 tomas** (13 escenas + el andén/la ventisca divididos), 11 fundidos, 1 rebobinado (hook), **1 corte duro** (destello).
- **Mundo LV-1 por capas (2.5D):** puerto de Halifax con Dartmouth, dos vapores de 1917 (Mont-Blanc entrando, Imo saliendo),
  corte transversal de la bodega que se llena, buque de guerra gris, cubierta con barriles y combustible que se extiende,
  bote salvavidas, Richmond y el muelle 6, la columna de la explosión, la onda de choque que daña casa por casa, el vuelo del
  fuste del ancla sobre la ciudad hasta la finca, las ruinas con la primera nieve, la estación de Boston de noche, el tren en la
  ventisca hasta el amanecer, el abeto de 1918 sobre un vagón, Boston Common hoy con el árbol que se enciende.
- **Personajes nuevos LV-1 (puerta X34 dentro de la producción):** 14 «looks» con el mismo sistema (cabeza 0,39, doble tinta
  ciruela, rig por piezas con IK de brazos y piernas, expresiones interpolables, parpadeo y respiración): marineros, oficial,
  oficiales navales, estibador, mujer, niño, enfermera (sin emblema de la Cruz Roja), médico, obreros y público actual.
- **Acciones por frase (X12):** 10/10 frases con acción visible: el oficial se agarra con la sacudida · el oficial con prismáticos
  y el compañero que se gira inquieto · los marineros retroceden del fuego y huyen · los remeros con ciclo de remo continuo ·
  el niño se sube a una caja, un hombre señala · la caja pasa de la enfermera al médico, que sube al vagón · los obreros atan el
  árbol y uno despide el vagón · el niño mira las luces y sonríe.
- **Animación continua (prioridad del usuario por #010 §6.1):** todos los canales de pose salen de curvas por clave; **0 saltos
  de pose detectados** (en #010 había 4). Una excepción: los dos marineros se dan la vuelta para huir con un espejo de un cuadro
  (19,7 s), disimulado por el retroceso; los detectores no lo marcan, pero no es una transición real.

## 5. Subtítulos

18 bloques, 1–2 líneas, estilo del canal, posición por toma (arriba, centro, abajo) dentro de la zona segura. Ninguna cifra
escrita en el mundo (E11). «Pier 6» en el subtítulo. El bloque bajo de la toma del puente cubre el abrigo del oficial, no la cara.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Escala y riqueza de los decorados exteriores:** el puerto, el ancla y las ruinas son correctos pero más sencillos que la
   taberna de E0 o el océano de #010. Hay cielos amplios y vacíos en el ancla, y bloques de agua lisa en la colisión.
2. **Saturación 0,18:** es la paleta apagada aprobada en LV-1, pero en un celular puede verse algo gris frente a los Shorts 3D.
3. **Los barcos:** se leen como vapores de época, pero son genéricos (el Mont-Blanc y el Imo no se distinguen por rasgos
   históricos concretos, a propósito, por falta de referencia verificada).
4. **La explosión** es una columna con onda de choque y polvo: cumple E4 y el respeto (sin víctimas), pero las casas dañadas son
   muchas piezas pequeñas iguales.
5. **Giro de los marineros** con un espejo de un cuadro (ver §4).
6. **Personas pequeñas:** evitado en casi todo (planos medios); en las ruinas no hay personas, por decisión de respeto.
7. **Sin escucha:** no sé cómo suenan la explosión sintetizada ni el aplauso del final en un celular.

## 7. Problemas encontrados y correcciones

| Fase | Problema | Corrección |
|---|---|---|
| reparto (X34) | rodillas arqueadas; arruga en la mujer | segmentos de pierna proporcionados al reposo; líneas de edad opcionales |
| fotos r1 | columna pequeña y con «agujero»; barcos diminutos; mitad inferior vacía; oficial agarrando a la altura de la cabeza; bodega ilegible; árbol de 1918 fuera de cuadro | columna grande; barcos ×1,7; agua hasta el borde; manos en la barandilla; corte transversal del barco completo; árbol rotado al vagón |
| fotos r2–r4 | derrame como alfombra; barriles tapados; bote lejano; barco oculto por la gente; tren que sale de cuadro; médico flotando en la ventisca; locomotora mirando a sus vagones; ancla cayendo en el agua | derrame oscuro y brillante desde un barril volcado; barriles a la izquierda; bote cerca; hueco en la multitud; andén y ventisca separados con fundido; locomotora reflejada; aterrizaje en tierra |
| render v1 | 23 saltos «escalonados» en tomas enteras | **zoom redondeado a 0,01 en la transformación de capa** → precisión de 5 decimales |
| render v1 | cajas que aparecen de golpe; salto de luz en el rebobinado | caída dentro del corte; valor continuo |
| render v1/v2 | congelados; cámara 78 % | deriva continua + empuje ~2 %/s desde el inicio de cada toma; aproximación lineal de los barcos → 84,2 % |
| portada A | el texto tapaba la tapa de la columna | columna más baja, entera bajo la frase |

## 8. Comparación con #008, #009 y #010

| Dimensión | #008 | #009 | #010 | **#011** |
|---|---|---|---|---|
| Motor visual | Three.js + tarjetas | Three.js + marionetas | Three.js + marionetas | **LV-1 SVG por capas (2.5D) + rig LV-1** |
| Hook verbal (palabra clave) | 0,72 / 3,71 s | 0,62 s | 0,62 / 2,54 s | **0,50 s** |
| Duración / ritmo | 46,3 / 2,28 | 48,7 / 2,37 | 48,6 / 2,46 | 49,9 / 2,23 (sin editar) |
| Cortes / saltos no planeados | 1 / 0 | 1 / 0 | 1 / 4 (poses) | **1 / 0** |
| Cámara en movimiento | 95 % | 91 % | 94,8 % | 84,2 % |
| Saturación | — | 0,28 | 0,37 | 0,18 |
| Margen mínimo por palabra | — | 7,8 | 5,6 | **8,7** |
| Render (1.500 cuadros aprox.) | Three.js, 1 cuadro a la vez (#003: ~30 min) | ídem | ídem | **2 min** |

**¿Avance real?**
- **Sí en animación de personajes** (0 saltos de pose, gestos continuos con peso), **en el hook verbal** (el mejor del canal),
  **en la mezcla** (margen 8,7 dB) y **en el flujo de producción** (render unas 15 veces más rápido que #003, iteración por fotos en segundos).
- **No en riqueza de entorno ni en color:** los decorados LV-1 de exteriores son más sencillos que los mundos 3D de #009/#010
  y la paleta es más apagada.

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | la columna desde el cuadro 0, «exploded» a 0,5 s, rebobinado claro |
| 2. Rigor | 9,5 | v1→v3 quitó «slow», la bandera y los gritos; todo nivel D; respeto a las víctimas |
| 3. Narrativa | 8,5 | 14 revelaciones; el giro final del árbol |
| 4. Calidad visual | 7,5 | LV-1 coherente y limpio; exteriores sencillos, cielos vacíos |
| 5. Engagement visual | 8 | cada frase con imagen propia; se entiende sin sonido |
| 6. Animación de personajes | 8 | continua, 0 saltos; repertorio de acciones aún corto; el giro de los marineros |
| 7. Cámara | 8 | 84,2 %, varios tipos (grúa, travelling, seguimiento, órbita del ancla, empujes), 1 corte |
| 8. Entornos | 7,5 | muchos decorados nuevos y legibles; menos detalle que E0 |
| 9. Voz | 7,5 | (sin escucha) natural, sin editar, pronunciación verificada |
| 10. Mezcla | 8,5 | (sin escucha) 0 interrupciones, −14,3 / −2,2, margen 8,7 dB |
| 11. Efectos | 7,5 | (sin escucha) explosión en el hueco, vidrio, tren; sintetizados |
| 12. Música | 7,5 | (sin escucha) reloj que se acelera, corte en la explosión, silencio declarado, respuesta en mayor |
| 13. Subtítulos | 8 | posición por toma, sin cifras duplicadas |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos, render de 2 min |
| **15. General** | **8,1** | media de las 14 áreas (8,14) |

## 10. Portada (E15, CANAL §12b)

| Criterio | Principal «IT BURNED / FOR 20 MINUTES» | Alternativa «WHY BOSTON / GETS THIS TREE» |
|---|---|---|
| Frases candidatas | 5 valoradas (`_cover_notes.md`); «IT STARTED WITH A BUMP» rechazada (dato R) | |
| Fidelidad | exacta (Parks Canada: 20 min de fuego) | exacta (Gobierno de NS: 1918, retomado en 1971) |
| Palabras / líneas | 5 / 2 | 5 / 2 |
| Escena propia | columna sobre el puerto, barco, tejados y espectadores de espaldas | Boston Common, árbol iluminado, niño que mira, columna fantasma de 1917 |
| 2160x3840; JPG < 2 MB | sí; 0,55 MB | sí; 0,56 MB |
| Legible a 108x192 | sí | sí (letra más pequeña) |
| MP4 sin cambios / hook intacto | sí / sí | — |

## 11. Recomendación de publicación

Listo para la revisión del usuario. Antes de publicar, escuchar en el celular:
- la explosión tras «watched.»;
- el silencio bajo «Nearly two thousand people died.»;
- el tren en la ventisca;
- el aplauso suave al encenderse el árbol.

Mirar también la saturación en el celular. YouTube: VidIQ (`_vidiq_brief.md`). TikTok: `_publish.md`. Sin monetizar,
«| elevenlabs.io». YouTube 12:00, TikTok 15:00 (Bogotá).

## 12. Revisión humana del usuario

(pendiente)
