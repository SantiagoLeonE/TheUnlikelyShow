# Auditoría — Short #015 · Harrison Okene (Jascon-4, Nigeria, 2013)

- **Archivo final:** `output/the_unlikely_show_015_harrison_okene.mp4` (41,1 s, 1.234 cuadros).
- **sha256:** `9fa6e2fe633112317c78e1b090210d7d65499ca61a248122d29e5e2a5b1a7551`.
- **Historia:** ruta editorial #015, idea I-030. **Guion:** V2 aprobado por el usuario (`output/the_unlikely_show_015_harrison_okene_script_v2.md`, 112 palabras);
  V1 conservada (116 palabras; el conteo inicial de 114 era un error).
- **Lenguaje visual:** LV-1 + **nariz C (REGLA E17)**; primera producción con la **REGLA E18** aplicada desde el diseño.
- **Fuente editable:** `shorts-caricatura/src/videos/okene/` (`scene.mjs`, `sets.mjs`, `people.mjs`, `poses.mjs`, `cover.mjs`, `castsheet.mjs`; composiciones
  `Okene` y `OkeneCover`). Lanzador `RENDERIZAR_TUS015.bat`. Fotos `scripts/stills_015.mjs` + hojas `scripts/sheet_015.py`. Sonido `sonido/*_015.py`.
- **Estado:** **producido y aprobado por el usuario; publicación prevista para el 15 de diciembre de 2026** (sin confirmar que se haya publicado). Claude no puede escuchar.

## 1. Técnica (medido sobre el MP4 final)
| Control | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo |
| Cuadros | 1.234 = 1.234 esperados; decodificación completa; 0 negros, 0 congelados; log limpio |
| Detector de saltos | **0 sospechosos** (en la copia de control apareció 1, el parpadeo binario de la lámpara en f441 → hecho continuo antes del render final) |
| Cámara en movimiento | **84,8 %** (copia sin subtítulos), 0 cortes duros; `medir_30fps` marca f444 como «corte»: es la lámpara que se apaga dentro del plano (cambio de luz planeado) |
| Giros de un cuadro | 0 por diseño (X42) |
| Render | ~3 min el completo; 1 render completo + 2 copias de control sin subtítulos a 0,25 |

## 2. Narración
- Una sola generación (Brad, `eleven_v4`, conector): estimación **621 = 621 créditos**. Contador 1.906 → 2.527 / 10.000 (quedan 7.473). El contador no
  reflejó el gasto en la primera consulta posterior; sí en la siguiente.
- Toma sin editar: 40,8 s; 2,76 p/s con pausas (la toma más rápida de Brad hasta ahora); pausas entre frases 0,48–0,57 s; pausa tras «bodies.» 0,57 s y en
  «hammering…» 0,51 s.
- Whisper oyó el guion completo salvo **«Okene» → «O 'Keen»**: Brad lo dice en dos sílabas. La pronunciación correcta no está documentada; queda para la
  escucha del usuario (sin segunda toma, por regla).

## 3. Mezcla (medido)
| Medida | #015 | Objetivo |
|---|---|---|
| Sonoridad / pico | **MP4 −14,4 LUFS / −1,3 dBTP** · LRA 2,1 LU (WAV −14,3 / −2,6) | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 16,5 / 18,0 / 13,1 dB | 16–18 / ~17 / 12–16 |
| Celular (HP 250 Hz) | música 17,9 dB | ≤ 18 |
| Margen mínimo por palabra | **7,9 dB** (400 ms, MP4); 6,4 dB (informe de mezcla, WAV) | ≥ 6 |
| Continuidad del fondo | 14 pausas, **0 interrupciones** | 0 |
| Silencio musical declarado | dentro de «hammering…» → «struck» (golpes lejanos + ambiente) | 1 recurso |
| Golpe en hueco (X21) | 3 golpes lejanos en el hueco de 0,51 s tras «hammering…» | — |

## 4. Imagen, personajes y cámara
- **14 planos:** la mano (pasillo invertido e inundado, buzo y haz; el brazo vivo de Okene sale de la puerta y agarra la muñeca) → la bolsa de aire (cabeza y
  torso fuera del agua, línea de agua horizontal) → el remolcador en remolque estático, vuelca, flota invertido y se hunde hasta el fondo (un solo modelo,
  la cámara lo acompaña) → primer baño (la sala gira, la lámpara muere, entra el agua) → pasillo oscuro → segundo baño invertido, el lavabo volcado, la
  tarjeta en corte esquemático → camarote: arranca un panel, lo pone en el agua y sube a la balsa; la linterna muere → oscuridad: 3 golpes, el filtro,
  3 golpes de respuesta → oxígeno y agua caliente → pecio + campana + tarjeta de profundidad → el casco → la campana (escotilla, sube) → cubierta: campana
  acoplada a la cámara; dentro, la manta y el manómetro → la cara en el ojo de buey → la cámara en cubierta y el mar al amanecer.
- **Personajes:** Okene (genérico, nariz C), 2 buzos con visor que deja ver la cara, técnico. Expresiones sobrias: frío, cansancio, alivio contenido.
- **Cámara:** empujes lineales desde el primer cuadro (X41), grúa descendente con el barco, grúa ascendente con la campana (rima), retroceso final.

## 5. Subtítulos
23 frases, banda alta (y = 330), sin cifras en pantalla (E11). La mano del gancho queda en la banda media.

## 6. Observaciones críticas (lo que sigue flojo)
1. **Mitad del vuelco (≈ 9,6–10,2 s):** la proyección del perfil al girar (altura × cos, cubierta × sen) produce durante ~0,5 s una forma de «barcaza plana»
   con la cubierta vista desde arriba; se entiende por el antes y el después, no por ese instante.
2. **Animación:** las poses siguen siendo de marioneta: la natación es un cuerpo rotado con patada leve; el casco que pasa por delante de los cuerpos en H1
   resulta torpe; el salto al agua del pasillo (D1b) es abstracto.
3. **Interiores oscuros:** legibles (brillo medio 0,30) pero el gancho y los golpes dependen de la luz de la linterna; a tamaño de celular la cara de Okene en la
   puerta se lee poco (la mano y el brazo sí).
4. **Oclusión del gancho:** el cuerpo de Okene recortado por el marco se ve casi entero dentro del vano (piernas incluidas); se lee como «de pie en la puerta»
   más que flotando.
5. **El pico real del MP4 (−1,3 dBTP)** es más alto que en #011–#014 (−2,2/−2,4); dentro del límite.
6. **Los golpes lejanos** se adelantaron 0,03–0,07 s en el sonido tras la imagen; el temblor de la chapa en pantalla (2 px) quedó con los tiempos originales.
7. **Sin escucha:** no sé cómo suenan la respiración del buzo, los golpes ni la música en un celular, ni si «Okene» suena bien.

## 7. Problemas encontrados y correcciones
| Etapa | Problema | Corrección |
|---|---|---|
| hoja de reparto | — | 6 looks × 6 vistas/expresiones; nariz C en todas; sin defectos bloqueantes |
| fotos r1 | buzo tapando la mano; personajes solapados en la bolsa; tarjeta en la zona de la interfaz; pasillo ilegible; casco y golpe mal situados (espejo) | gancho rehecho; separación; tarjeta más alta; golpe hacia el casco (adelante en espejo); posiciones desde la cabeza real (`K.head`) |
| fotos r2–r5 | gancho: casco de espaldas gigante → mano agarrando el casco → manos separadas por alcance | composición lateral: el brazo de Okene se resuelve hacia la muñeca real del buzo |
| fotos r6–r7 (E18) | campana ~0,8 m frente a personas de 1,75 m; técnico más alto que la cámara de 2 m; interior de cámara demasiado alto; la cámara se adelantaba al barco | campana Ø ≈ 2 m; técnico a escala; Okene ×1,2 en la cámara; la cámara sigue al barco; en G2 la campana más cerca de la cámara (perspectiva) |
| copia de control | parpadeo binario de la lámpara (salto f441) | apagado continuo 0,17 s (X39/X44) |
| mezcla v1 | «for» 5,1 dB (burbujas del buzo) | burbujas solo en las pausas; motivo final más suave → mínimo 6,4 / 7,9 dB |

## E18 — coherencia espacial (lista de 8 puntos)
1. **Escala:** tabla común (preproducción §5: parámetros de diseño, no datos históricos). Pasillo 0,95 × 2,1 m; puerta 1,9 m; baño ≈ 1,2 m (dato Reuters);
   campana Ø ≈ 2 m; cámara Ø ≈ 2 m. 2. **Perspectiva:** en G2 la campana (2 m) se acerca a la cámara en lugar de agrandarla junto al pecio (55 m); petrolero
   y buque de apoyo grandes y lejanos. 3. **Planos/superficies:** agua horizontal en pantalla; fondo marino distinto de la superficie; tablas sobre el agua.
4. **Contacto:** mano–muñeca, manos–lavabo, manos–panel, filtro–chapa, casco–cabeza (el accesorio coincide con el casco dibujado), máscara–boca.
5. **Oclusión:** Okene recortado por el marco de la puerta; personas ocultas por la campana al pasar la escotilla. 6. **Separación:** nadie atraviesa
   paredes ni la campana. 7. **Cámara:** ningún recorrido cruza estructuras (comprobado en fotos por plano). 8. **Validación:** hojas a 270×480 en 7 rondas
   y fotogramas del MP4 final (`shorts-caricatura/out/oke_final/sheet_final.jpg`).

## 8. Comparación con #013 y #014
| Aspecto | #013 | #014 | **#015** |
|---|---|---|---|
| Duración / palabras | 45,1 s / 106 | 44,4 s / 106 | **41,1 s / 112** |
| Paradoja verbal | 2,16 s | 3,3 s | **0,46 s («grabbed»)** |
| Cámara en movimiento | 89,0 % | 91,7 % | **84,8 %** |
| Cortes / saltos | 0 / 0 | 0 / 0 | **0 / 0** |
| Margen mínimo (400 ms, MP4) | 7,1 | 9,2 | **7,9** |
| Sonoridad / pico MP4 | −14,3 / −2,2 | −14,1 / −2,4 | **−14,4 / −1,3** |
| E18 | — | defecto (obs. usuario) | **aplicada desde el diseño** |

## 9. Puntuación (0–10)
| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | la mano en el haz desde el cuadro 0; «grabbed» a 0,46 s; la cara de Okene se lee poco en pequeño |
| 2. Rigor | 9,5 | sin 72 h, sin causa, «only known survivor», segundo baño, campana ≠ cámara |
| 3. Narrativa | 8,5 | contradicción → mecanismo → segunda etapa técnica → cierre sobrio |
| 4. Calidad visual | 7,5 | interiores invertidos legibles; vuelco a mitad poco claro; exteriores sencillos |
| 5. Engagement visual | 8 | se entiende sin sonido (tarjetas, línea de agua, campana) |
| 6. Animación de personajes | 7 | acciones con objetos; natación y paso del casco rígidos |
| 7. Cámara | 8 | 84,8 %, grúas con rima, sin cortes |
| 8. Entornos | 8 | océano por capas, pecio, bolsa, cubierta |
| 9. Voz | 7,5 | (sin escucha) sin editar, pausas conservadas; «Okene» pendiente |
| 10. Mezcla | 8 | (sin escucha) 0 interrupciones, márgenes ≥ 6; pico −1,3 |
| 11. Efectos | 7,5 | (sin escucha) golpes en el hueco, respiración en pausas |
| 12. Música | 7,5 | (sin escucha) silencio declarado, motivo que se resuelve |
| 13. Subtítulos | 8 | arriba, sincronizados, sin duplicados |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos |
| **15. General** | **8,1** | media de las 14 áreas (8,07) |

## 10. Portada (E15, CANAL §12b)
1. **Frases:** «ALIVE INSIDE / A SUNKEN SHIP» (principal) y «2+ DAYS IN / AN AIR POCKET» (alternativa). Principal: contradicción inmediata sin cifra y la imagen
   más fuerte (la mano en el haz).
2. **Verificación:** hallado vivo dentro del pecio hundido e invertido (DCN; armadora). «2+ days» = más de dos días (≈ 58–60 h hasta el hallazgo); nunca 72 h.
3. **Palabras / líneas:** 4 / 2 y 6 / 2. 4. **Legibilidad:** `output/the_unlikely_show_015_harrison_okene_cover_check.jpg`; ambas se leen a 108x192.
5. **Tamaño:** 2160x3840; JPG 0,39 y 0,44 MB. 6. **MP4 sin cambios.** 7. **El gancho no se modifica.** Composiciones propias (`OkeneCover`), sin fotogramas de terceros.

## 11. Recomendación de publicación
Aprobada por el usuario; publicación prevista el 15-dic-2026. **No monetizar**; «| elevenlabs.io». YouTube: **PENDING VIDiQ** (`_vidiq_brief.md`). TikTok: `_publish.md`.
Horario: YouTube 12:00 / TikTok 15:00 (Bogotá). Claude no publica.

## 12. Revisión humana del usuario
**2026-12-14: APROBADO por el usuario para publicación**; publicación prevista para el **15 de diciembre de 2026** (no confirmada todavía). Valoración general: «un buen video», con la indicación de **seguir mejorando en todos los aspectos** (observación general, no es regla ni señala un defecto concreto). La nota (8,1/10), la duración (41,1 s), las mediciones, el SHA-256, el guion V2, los créditos y la aplicación de E17/E18 no cambian; MP4 y portadas sin cambios.

Antes de la revisión: Puntos sugeridos: 1) pronunciación de «Okene»; 2) el gancho a tamaño de celular (¿se lee la mano como de una persona viva?); 3) el instante a mitad
del vuelco; 4) la pausa y los golpes de «hammering…»; 5) la respiración del buzo y la mezcla en el celular; 6) portadas.

## 13. Aprendizajes (observaciones, no reglas)
- **OBS-1:** con el resultado en la palabra 3 («A hand grabbed…») la paradoja llega a 0,46 s: la mejor del canal; rompe la racha de paradoja tardía (PATRÓN-6).
- **OBS-1:** E18 aplicada desde el diseño (tabla de escalas + revisión por plano) encontró 3 incoherencias de escala antes del render (campana, técnico, cámara).
- **OBS-1:** las posiciones de manos y accesorios calculadas desde el esqueleto (`K.head`, muñecas) eliminan los desajustes de contacto (casco, máscara, mano–muñeca).
- **OBS-1:** una capa de agua horizontal en pantalla, separada de la sala que gira, mantiene la gravedad coherente en los vuelcos.
- **OBS-1:** la proyección del perfil para el vuelco ahorra un segundo modelo pero deja un instante ilegible a 90°.
- X18 → PATRÓN-10 (112 palabras → 40,8 s sin editar, 2,76 p/s: la toma más rápida de Brad). X21 → PATRÓN-6 (golpes en el hueco). X41 → PATRÓN-5.
- **Código fuente:** sigue sin respaldo en GitHub (`shorts-caricatura/` ignorado; solo `Root.tsx`); el #015 se suma al código solo local.
