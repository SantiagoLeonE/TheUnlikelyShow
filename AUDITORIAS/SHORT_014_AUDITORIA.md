# Auditoría — Short #014 · Citicorp Center (Nueva York, 1978)

- **Archivo final:** `output/the_unlikely_show_014_citicorp.mp4` (44,4 s, 1.331 cuadros).
- **sha256:** `4507351b5f27e30b44715e649c272460aaa8b1c98196a0caed1a87d3ac582f2c`.
- **Historia:** ruta editorial #014, idea I-018. **Guion:** V2 aprobado por el usuario (`output/the_unlikely_show_014_citicorp_script_v2.md`); V1 conservada.
- **Lenguaje visual:** LV-1 + **nariz C (REGLA E17)** en todos los personajes.
- **Fuente editable:** `shorts-caricatura/src/videos/citicorp/` (`scene.mjs`, `people.mjs`, `poses.mjs`, `sets.mjs`, `cover.mjs`, `castsheet.mjs`;
  composiciones `Citicorp` y `CiticorpCover`). Lanzador `RENDERIZAR_TUS014.bat`. Fotos `scripts/stills_014.mjs`. Sonido `sonido/*_014.py`.
- **Estado:** **producido y aprobado por el usuario. Pendiente de publicación** (plataforma y fecha sin confirmar). Claude no puede escuchar.

## 1. Técnica (medido sobre el MP4 final)
| Control | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo |
| Cuadros | 1.331 = 1.331 esperados; decodificación completa; 0 negros, 0 congelados; log limpio |
| Detector de saltos | **0 sospechosos** |
| Cámara en movimiento | **91,7 %**, 0 cortes duros |
| Giros de un cuadro | 0 por diseño (X42) |
| Render | ~3,5 min por versión; 3 renders completos + 1 copia sin subtítulos |

## 2. Narración
- Una sola generación (Brad, `eleven_v4`): **656 créditos** (estimación 656). Contador 1.250 → 1.906 / 10.000.
- Sin editar: 44,08 s; 2,38 p/s con pausas; pausas entre frases 0,35–0,81 s. Whisper reconoce el guion completo.

## 3. Mezcla (medido)
| Medida | #014 | Objetivo |
|---|---|---|
| Sonoridad / pico | **MP4 −14,1 LUFS / −2,4 dBTP** · LRA 2,7 LU | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 15,8 / 17,6 / 13,8 dB | 16–18 / ~17 / 12–16 |
| Margen mínimo por palabra | **9,2 dB** (400 ms, MP4); 6,9 dB (informe de mezcla, WAV) | ≥ 6 |
| Continuidad del fondo | 15 pausas, **0 interrupciones** | 0 |
| Silencio musical declarado | ráfaga tras «corners…» → «So welders» (viento y crujido) | 1 recurso |
| Golpe en hueco (X21) | ráfaga de viento en el hueco de 0,39 s tras «corners…» | — |

## 4. Imagen, personajes y cámara
- **15 planos:** oficina de noche (pared abierta, unión atornillada con sus diagonales, recinto de contrachapado, soldador y ayudante) → la
  **misma oficina al amanecer** (pared cerrada, tablero y estantería, la empleada deja el café y enciende la lámpara) → Lexington Ave. con la
  torre (grúa) → la base: columna a mitad de fachada, esquinas en voladizo, St. Peter's bajo la esquina → planta (4 columnas que se iluminan
  una a una) → despacho del ingeniero → unión soldada frente a atornillada → el ingeniero calcula → **corte de 6 módulos de 8 pisos con
  chevrones**, viento frontal y diagonal, la unión que pulsa → el ingeniero se afloja la corbata → fachada nocturna con ventanas de soldadura →
  la placa sobre la unión → sala del mapa con teletipo: Ella sube desde Cape Hatteras → gira mar adentro (alivio, el ingeniero se sienta) →
  despacho de 2019: informe «SIMILAR BUILDING MODEL», maqueta genérica que gira de 45° a 0°, la torre real por la ventana.
- **Interiores habitados (X49):** cinco interiores con objetos en varios planos (lámpara, teléfono de disco, planos, regla T, maqueta, archivador,
  tablero, estantería, plantas, ventanales con vista urbana) y luz motivada (noche azul de soldadura, amanecer cálido, tarde, tormenta, atardecer).
- **Acciones:** soldar arrodillado, sostener una placa con las dos manos, caminar con un café y dejarlo, encender la lámpara, comparar un plano con
  una foto y tocarlo con el lápiz, escribir de pie en la mesa de dibujo, aflojarse la corbata, señalar el mapa con todo el brazo, apoyarse en la
  mesa, sentarse aliviado, girar una maqueta, anotar en una libreta, peatones que caminan.
- **Cámara:** empujes lineales desde el primer cuadro (X41), grúa calle → corona, travelling bajo el voladizo, transiciones maqueta → diagrama.

## 5. Subtítulos
19 frases en inglés, arriba (y = 330); «200» solo en el subtítulo; texto del mundo no hablado.

## 6. Observaciones críticas (lo que sigue flojo)
1. **Paradoja verbal tardía:** «crews opened office walls» a 1,2 s, pero «brand-new skyscraper» llega a 3,3 s (E2 ≤ 1,5 s); la imagen da la soldadura
   nocturna desde el cuadro 0.
2. **Animación:** algunas poses siguen siendo rígidas (el ayudante sostiene la placa con los brazos algo cruzados delante de su cara en un tramo;
   peatones con ciclo simple); menos acciones complejas que en el #013.
3. **Exteriores:** la calle es correcta pero sencilla (edificios de rectángulos con ventanas); la torre de noche se lee como silueta.
4. **Diagramas:** claros pero planos (papel cuadriculado con trazos); la flecha de viento diagonal es una sola línea.
5. **Mapa del huracán:** etiquetas pequeñas; se lee la espiral pero no los nombres a tamaño de celular.
6. **La maqueta de 2019** es genérica a propósito (no es el Citicorp), lo que puede restar reconocimiento.
7. **Sin escucha:** no sé cómo suenan la soldadura sintetizada, la ráfaga ni la música en un celular.

## 7. Problemas encontrados y correcciones
| Etapa | Problema | Corrección |
|---|---|---|
| fotos r1 | gancho con la unión pequeña al borde; pared del amanecer vacía; voladizo e iglesia ilegibles (vecinos y peatones delante); placa flotando sobre operarios; brazo del colega cruzando al ingeniero | unión y soldadura al centro; tablero, estantería, reloj, cuadro y perchero; sin vecinos delante, iglesia bajo la esquina; unión a la altura de las manos; posiciones invertidas en el mapa |
| fotos r2 | chevrones dibujados como «U»; recuadro de planta bajo los subtítulos | V rectas; recuadro desplazado |
| render v1 | informe de 2019 flotando, maqueta oculta; empleada cortada | atril, maqueta visible con la mano; escritorio y llegada desplazados |
| render v2 | cuadro 0 sin soldadura encendida | soldadura activa desde el cuadro 0 |

## 8. Comparación con #012 y #013
| Aspecto | #012 | #013 | **#014** |
|---|---|---|---|
| Duración / palabras | 40,1 s / 104 | 45,1 s / 106 | **44,4 s / 106** |
| Cámara en movimiento | 84,1 % | 89,0 % | **91,7 %** |
| Cortes / saltos | 0 / 0 | 0 / 0 | **0 / 0** |
| Margen mínimo (400 ms, MP4) | 7,9 | 7,1 | **9,2** |
| Sonoridad / pico MP4 | −14,3 / −2,4 | −14,3 / −2,2 | **−14,1 / −2,4** |
| Nariz | A | C | **C (E17)** |
| Interiores habitados | salón | oficina vacía (obs. usuario) | **5 interiores con objetos y luz motivada** |

## 9. Puntuación (0–10)
| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8 | soldadura nocturna en el cuadro 0; «brand-new skyscraper» a 3,3 s |
| 2. Rigor | 9,5 | V2 corregida (sin estudiante, sin colapso, «similar tower», «worried him»); geometría de 6 módulos |
| 3. Narrativa | 8,5 | rima noche/día, mecanismo claro, tensión del huracán, giro de 2019 |
| 4. Calidad visual | 8 | interiores cálidos y habitados, torre fiel; exteriores aún sencillos |
| 5. Engagement visual | 8 | se entiende sin sonido gracias a los diagramas |
| 6. Animación de personajes | 7,5 | acciones con objetos; algunas poses rígidas |
| 7. Cámara | 8,5 | 91,7 %, grúa y travellings motivados, sin cortes |
| 8. Entornos | 8 | 5 interiores + calle + diagramas; calle sencilla |
| 9. Voz | 7,5 | (sin escucha) sin editar, pronunciación verificada |
| 10. Mezcla | 8,5 | (sin escucha) 0 interrupciones, −14,1 / −2,4, margen 9,2 dB |
| 11. Efectos | 7,5 | (sin escucha) soldadura, ráfaga en el hueco, teletipo, lluvia |
| 12. Música | 7,5 | (sin escucha) motivo de la torre, silencio declarado, alivio |
| 13. Subtítulos | 8 | arriba, sincronizados, sin duplicados |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos |
| **15. General** | **8,2** | media de las 14 áreas (8,18) |

## 10. Portada (E15, CANAL §12b)
1. **Frases candidatas:** «200+ JOINTS. / ONE HURRICANE.» y «NEW SKYSCRAPER, / FIXED AT NIGHT». Principal: la primera (líneas cortas, se lee mejor a
   108x192, tensión inmediata); alternativa: la segunda.
2. **Verificación:** placas sobre más de 200 uniones (LPC) — «200+»; Ella se acercó con la obra sin terminar (NIST; Morgenstern) — la imagen muestra
   la tormenta sin daños. «Fixed at night» = soldadura nocturna (NIST; Morgenstern). Se evita «secret» (hubo comunicado).
3. **Palabras / líneas:** 4 / 2 y 4 / 2.
4. **Legibilidad:** `output/the_unlikely_show_014_citicorp_cover_check.jpg`; ambas se leen a 108x192 (la principal con más claridad).
5. **Tamaño:** 2160x3840; JPG 0,56 y 0,45 MB.
6. **MP4 sin cambios.** 7. **El hook no se modifica.**

## 11. Recomendación de publicación
Lista para la revisión del usuario. **No monetizar**; «| elevenlabs.io». YouTube: **PENDING VIDiQ** (brief). TikTok: paquete en `_publish.md`.
Horario: YouTube 12:00 / TikTok 15:00 (Bogotá). Claude no publica.

## 12. Revisión humana del usuario
**Aprobado por el usuario** (Short completo). La nota (**8,2/10**) y las mediciones no cambian; el MP4 se conserva tal como se entregó
(sha `4507351b…`).

### 12.1 Observación directa del usuario — escala y profundidad en la escena urbana (≈ 00:08–00:12)
Defecto **grave** en el plano de Lexington Ave. (captura aportada por el usuario en la conversación):
- peatones y automóviles con proporciones visuales incoherentes;
- separación acera / calzada insuficientemente definida;
- los pies de los personajes coinciden visualmente con las superficies de los vehículos;
- la composición hace parecer que los peatones **caminan sobre los automóviles**;
- la perspectiva y la profundidad no dejan claro qué está delante y qué detrás.

Causa técnica (diagnóstico de Claude): peatones (y ≈ 1830–1850) y coches (y ≈ 1910–1990) se dibujaron en la misma capa con escalas
independientes (personas k ≈ 0,6, coches k ≈ 0,85–0,9) y sin un plano de acera propio delante de la calzada; la grúa de cámara mezcló esas
alturas. El vídeo queda **aprobado tal como está**; el aprendizaje se convierte en la **REGLA E18** (memoria §1), aprobada por el usuario.

Puntos sugeridos originalmente para la revisión: rima noche/amanecer; claridad de los diagramas; ráfaga y silencio; interiores (aprendizaje X49); portadas.

## 13. Aprendizajes (observaciones, no reglas)
- **OBS-1:** los interiores con objetos en varios planos y luz motivada se aplicaron en los cinco interiores (X49 → PATRÓN-2 en diseño).
- **OBS-1:** la rima noche/día con el mismo encuadre explica «reparación discreta» sin texto.
- **OBS-1:** diagramas en continuidad (planta → corte → unión) permiten explicar una estructura en ~10 s.
- X41 → PATRÓN-4 (91,7 % con empujes lineales). X21 → PATRÓN-5 (ráfaga en el hueco). X18 → PATRÓN-9 (106 palabras → 44,1 s).
- Paradoja verbal tardía → PATRÓN-6 (leve).
