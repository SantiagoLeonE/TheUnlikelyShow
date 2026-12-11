# Auditoría — Short #012 · Ann Hodges, meteorito de Sylacauga (30-nov-1954)

- **Archivo final:** `output/the_unlikely_show_012_ann_hodges.mp4` (40,1 s, 1.203 cuadros).
- **sha256:** `cc983c79ca48e23d19d6124493420752f7ddffc645ae16904593d3e6261e41a1`.
- **Historia:** ruta editorial #012, idea I-024.
- **Guion:** V2 revisado, aprobado por el usuario (`output/the_unlikely_show_012_ann_hodges_script_v2.md`). La v1 queda como histórica.
- **Lenguaje visual:** LV-1 congelado, segundo Short. Narices: **variante A** (la aprobada); la B solo está en la hoja comparativa.
- **Fuente editable:** `shorts-caricatura/src/videos/hodges/` (`scene.mjs`, `people.mjs`, `sets.mjs`, `cover.mjs`, `castsheet.mjs`;
  composiciones `Hodges` y `HodgesCover`). Lanzador `RENDERIZAR_TUS012.bat`. Fotos `scripts/stills_012.mjs`. Sonido `sonido/*_012.py`.
- Claude no puede escuchar: la escucha final de voz, mezcla, golpes y música es del usuario.

## 1. Técnica (medido sobre el MP4 final)

| Control | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo, subtítulos integrados |
| Cuadros | 1.203 contados = 1.203 esperados; decodificación completa sin errores; 0 negros, 0 congelados; log limpio |
| Detector de saltos a cuadro completo | **0 sospechosos**; 3 planeados (los flashes de los fotógrafos) |
| Cámara en movimiento | **84,1 %** de los cuadros, 16 movimientos, 0 cortes duros |
| Render | ~2 min por versión; 4 renders completos (v1–v4) |
| Giros de un solo cuadro | **0 por diseño**: ningún personaje cambia de vista ni de espejo dentro de un plano |

## 2. Narración

- **Una sola generación** con Brad (`eleven_v4`, conector MCP): **584 créditos** (estimación previa 584; 575 caracteres del guion).
- Sin editar: 39,76 s; 2,6 palabras/s con pausas (en el #011, 2,23). Pausas entre frases de 0,4–0,65 s.
- **Pronunciación verificada por ASR** (Whisper sin pista): reconoce el guion completo; «Ann Hodges», «NASA», «U.S.»,
  «Smithsonian» y «meteorite» correctos. Solo escribe «$5,000» en cifras.
- **Hallazgo:** las marcas de tiempo que devuelve ElevenLabs llegan **0,2–0,5 s tarde** respecto a la forma de onda
  («gone.» a 30,32 s cuando el silencio empieza a 29,87 s). Se usaron solo como referencia; la base es Whisper + forma de onda.
- **Corrección de alineación:** el bloque «five thousand dollars» (ASR «$5 ,000») se repartía a partes iguales y dejaba «five» en
  la pausa anterior (margen aparente de 1,9 dB). Ahora se detecta el ataque real en la forma de onda (21,46 s).

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED / #009–#011

| Medida | #012 | Objetivo |
|---|---|---|
| Sonoridad / pico | **MP4 −14,3 LUFS / −2,4 dBTP** (WAV −2,6) · LRA 2,8 LU | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 15,9 / 17,8 / **16,3** dB | 16–18 / ~17 / 12–16 |
| Margen mínimo por palabra | **7,9 dB con los dos métodos** (400 ms: «it»; ventana de la palabra: «A») | ≥ 6 |
| Continuidad del fondo | 0 interrupciones; 0 % del habla bajo −50 dBFS | 0 |
| Silencio musical declarado | toda la frase final; queda el ambiente de la sala; una nota suave al terminar | 1 recurso, 2 bordes |

Nota (propuesta 26): se informan la etapa (MP4 y WAV) y los dos métodos del margen.

## 4. Imagen, personajes y cámara

- **Escenario principal:** el salón de 1954 por capas.
  - Techo de tablas en perspectiva con vigas, pared empapelada con friso y zócalo, ventana con cortinas.
  - A través de la ventana: los pinos, la carretera y el **cartel del Comet Drive-In** (solo detalle visual).
  - Muebles: cuadro, sofá, colcha de retales, radio de consola, calentador de gas encendido y alfombra.
  - Luz: haz con polvo en suspensión y luz por el agujero.
- **Otros escenarios:**
  - porche;
  - exterior de 1954, con pinos en dos planos, valla, buzón, postes con cables, cúmulos y el autocine;
  - **corte de la casa a dos aguas**, que enlaza con un fundido el exterior y el interior;
  - salón de noche con flashes;
  - patio de escuela con helicóptero tipo H-19;
  - cocina con calendario y lapso de tiempo;
  - museo de Alabama, de madera cálida;
  - camino de arcilla roja con carro y mulas;
  - sala de mármol de la Smithsonian, fría.
- **Lo que corrige del #011:**
  - **Interiores ricos:** era la principal debilidad (auditoría #011 §6).
  - **Cielos con nubes dibujadas.**
  - **Ningún giro de un solo cuadro.**
- **Acciones con anticipación, ejecución, reacción y asentamiento:**
  - Ann pasa de dormida a golpeada y luego se incorpora con la mano en la cadera y mira la piedra.
  - La casera señala el techo y luego el suelo.
  - El aviador camina con la caja y el otro la recibe.
  - La mula se espanta (cabeza arriba, orejas atrás, paso atrás, se calma) y el granjero tira de las riendas y mira la piedra.
  - El marido lee una carta.
- **Trayectoria del meteorito (techo → radio → Ann):**
  - en el gancho, a tiempo real;
  - en el corte de la casa, a cámara lenta y trazada con una línea discontinua.
  - Sin fuego dentro de la sala, sin sangre y sin lesiones visibles.
- **Cámara:** grúa del tejado a la radio, paneo hasta Ann, empujes lentos, seguimiento del carro y el fundido del exterior al
  corte. Transformaciones con 5 decimales (X41).

## 5. Subtítulos

- 17 frases en inglés, 1–2 líneas, arriba (y = 330) en todos los planos; las caras y acciones van más abajo.
- «$5,000» solo en el subtítulo; ninguna cifra en la imagen.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Personajes sentados y de pie con poco repertorio.**
   - Muchas escenas son grupos de pie que gesticulan con un brazo.
   - El rig no tiene un ciclo de caminar convincente (el aviador camina con un ciclo corto) ni un gesto de sentarse propio.
   - Ann tumbada se resuelve rotando la figura entera y cubriéndola con la colcha: funciona, pero no es una pose de rig.
2. **Los golpes no caen en huecos sin voz.** La toma solo deja 0,47 s después de «napped.». El techo, la radio y la colcha suenan
   bajo las palabras y la protección de palabras los baja (efectos a 16,3 dB, en el límite del rango).
3. **Los flashes** son un destello real (3 en 2,2 s, suavizados a 0,30); es el único efecto de luz a pantalla completa.
4. **Escala de las figuras secundarias** (visitantes de museo de espaldas, fotógrafo cortado en el borde): correctas pero rígidas.
5. **Narices:** la variante A sigue siendo prominente en los perfiles; la hoja A/B queda para la decisión del usuario.
6. **El lapso de tiempo** perdió fuerza al suavizarlo por fotosensibilidad (dos ciclos suaves en vez de tres marcados).

## 7. Problemas encontrados y correcciones

| Etapa | Problema | Causa | Corrección |
|---|---|---|---|
| fotos | zapato que asoma de la colcha con Ann tumbada | piernas sentadas rotadas con el cuerpo | mezcla de piernas rectas (tumbada) a sentadas |
| fotos | mulas como llamas y granjero gigante | dibujo y escala | mula redibujada y escalas nuevas |
| fotos | helicóptero tapado; caja invisible | puesta en escena | helicóptero más alto y grande; caja oliva más grande |
| fotos | el brazo de la casera le cruza la cara | objetivos de IK demasiado lejanos | objetivos más cortos y separación mayor |
| v1 | el corte de la casa no parecía un tejado | tejado plano | tejado a dos aguas con el agujero sobre la radio |
| v1 | «five» con 1,9 dB de margen | alineación (bloque «$5 ,000» repartido a partes iguales) | ataque real en la forma de onda |
| v3 | «cortes» a 28,2–28,4 s; parpadeo | lapso día/noche demasiado brusco (brillo 0,61 → 0,30 en 0,3 s) | 2 ciclos suaves a velocidad constante (≤ 0,018 por cuadro) |
| v3 | cámara al 79,7 % | 4 planos casi quietos | más recorrido → 84,1 % |
| v1–v3 | flashes muy blancos | 0,42 | 0,30 |

## 8. Comparación con #009, #010 y #011

| Aspecto | #009 | #010 | #011 | **#012** |
|---|---|---|---|---|
| Lenguaje visual | Three.js | Three.js | LV-1 | **LV-1** |
| Duración / palabras | 48,7 s | 48,6 s | 49,9 s / 110 | **40,1 s / 104** |
| Cámara en movimiento | — | — | 84,2 % | **84,1 %** |
| Cortes / saltos no planeados | — | 1 / 4 | 1 / 0 | **0 / 0** (3 flashes planeados) |
| Giros de un cuadro | — | — | 1 (marineros) | **0** |
| Margen mínimo por palabra | — | 5,6 (palabra) | 8,7 (palabra) / 6,9 (400 ms) | **7,9 / 7,9** |
| Sonoridad / pico MP4 | — | — | −14,3 / −2,2 | **−14,3 / −2,4** |
| Interiores | — | — | casi ninguno | **salón, cocina, dos museos** |

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8,5 | techo que estalla en el cuadro 0, «hit» a 0,76 s; la demanda llega a los 4 s |
| 2. Rigor | 9,5 | V1 → V2 → V2 revisada; todo nivel D; sin 500 $, sin «únicos», sin juicio |
| 3. Narrativa | 8,5 | paradoja clara, escalada, contraste de destinos, cierre seco |
| 4. Calidad visual | 8 | interiores ricos y cálidos; exteriores con capas; aún algo plano en los grupos |
| 5. Engagement visual | 8 | una imagen propia por frase; se entiende sin sonido |
| 6. Animación de personajes | 7,5 | continua y sin giros de un cuadro; repertorio de acciones corto |
| 7. Cámara | 8 | 84,1 %, grúa, paneo, seguimiento y fundido a juego, sin cortes |
| 8. Entornos | 8 | 9 decorados distintos y legibles; el salón por capas es el mejor del canal |
| 9. Voz | 7,5 | (sin escucha) natural, sin editar, pronunciación verificada; algo rápida |
| 10. Mezcla | 8,5 | (sin escucha) 0 interrupciones, −14,3 / −2,4, margen 7,9 dB |
| 11. Efectos | 7 | (sin escucha) golpes bajo las palabras, efectos en el límite del rango |
| 12. Música | 7,5 | (sin escucha) figura irónica, corte en el tejado, tic que se frena, silencio final |
| 13. Subtítulos | 8 | arriba, sin cifras en la imagen |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos no planeados, QA de fotosensibilidad |
| **15. General** | **8,1** | media de las 14 áreas (8,14) |

## 10. Portada (E15, CANAL §12b)

- **Principal «A METEORITE / HIT HER»:**
  - plano bajo en el salón: la piedra rompe el techo dentro de un haz de luz y Ann mira hacia arriba bajo la colcha;
  - «HIT HER» va en rojo.
- **Alternativa «WHO OWNS / THIS ROCK?»:**
  - la piedra brilla sobre un taburete entre la casera (con su abogado) y Ann, con la casa del techo remendado detrás;
  - «THIS ROCK?» va en amarillo.
- 2160x3840; los JPG pesan 0,53 y 0,61 MB; las dos se leen a 108x192 (`_cover_check.jpg`).
- Las dos frases son ciertas y no repiten el título. Notas en `_cover_notes.md`.

## 11. Recomendación de publicación

- Listo para la escucha del usuario.
- **No monetizar** (voz del plan gratuito). Añadir «| elevenlabs.io» al título o al texto.
- Título, descripción y etiquetas de YouTube: **PENDING VIDiQ** (brief `the_unlikely_show_012_vidiq_brief.md`).
- Paquete de TikTok listo en `_publish.md`. Horario: YouTube 12:00 y TikTok 15:00 (Bogotá); Claude no publica.

## 12. Revisión humana del usuario

**Actualización 2026-12-11 — cierre del #012 (la nota 8,1/10 y las mediciones de arriba no cambian):**
- El usuario **aprobó** el Short y **lo publicó**. Plataforma y fecha de publicación: no registradas.
- Valoración del usuario: resultado **muy bueno**; la evolución visual es positiva, pero quedan aspectos por mejorar.
- No consta una escucha individual de cada punto de audio de abajo; la aprobación es del Short completo.
- **Narices:** la variante **A** (la del vídeo) **no le satisface**: siguen siendo demasiado grandes y estrambóticas. La **B no está
  aprobada**. Se pide una nariz claramente más sutil → propuesta **C** en el #013 (`output/the_unlikely_show_013_nose_refinement_sheet.png`).
- **Animación y personajes:** quiere seguir mejorando repertorio de acciones, movimiento de cuerpo completo, gestos y expresiones,
  interacción con objetos, anatomía y proporciones, secundarios, naturalidad de posturas, iluminación, riqueza de escenarios,
  transiciones, cámara y calidad del hook (coincide con §6.1 y §6.4).
- Integridad verificada el 2026-12-11: sha256 del MP4 = `cc983c79…41a1` (igual que arriba); E0/E1 y el kit LV-1 intactos.

Texto original (2026-12-06) — Pendiente. Puntos para su escucha y visionado:
1. voz y ritmo (2,6 p/s);
2. golpes del gancho y del corte de la casa bajo las palabras;
3. flashes;
4. silencio musical final;
5. hoja A/B de narices (`output/the_unlikely_show_012_nose_AB_sheet.png`).

## 12b. Créditos de ElevenLabs (2026-12-06)

| Dato | Valor |
|---|---|
| Antes de generar (`account_get_usage`) | 0 / 10.000 (renovación 2027-01-04) |
| Estimación (`estimate_only`) | 584 |
| Informado por la generación | **584** |
| Contador de la cuenta después | **584 / 10.000** |
| Lectura | el contador sí refleja el #012; los **682 del #011 nunca aparecieron** en él |
| Disponible | **9.416 según la cuenta**; 8.734 si los 682 del #011 se descontaran más tarde (cálculo prudente) |

## 13. Aprendizajes frente al #011 (observaciones, no reglas)

- **OBS-1: diseñar sin cambios de vista dentro del plano elimina el giro de un cuadro.** Las vueltas de cabeza con mirada e
  inclinación bastan en planos de 2–4 s.
- **OBS-1: los interiores por capas** (techo, pared, ventana con vista, muebles, primer plano desenfocado, haz de luz) dan más
  riqueza que los exteriores del #011 con el mismo kit.
- **OBS-1: un lapso día/noche con ciclos completos rápidos parpadea.** `medir_30fps.py` lo detecta como cortes. Conviene limitar
  la variación de brillo por cuadro.
- **OBS-1: las marcas de tiempo de ElevenLabs llegan tarde** (0,2–0,5 s); para la sincronía, Whisper + forma de onda.
- **OBS-1: las cifras habladas rompen la alineación del ASR** («five thousand» → «$5 ,000»); hace falta refinarla con la forma de
  onda antes de medir márgenes.
- **OBS-1: Brad leyó 104 palabras en 39,8 s** (2,6 p/s), más rápido que en el #011 (2,23). Las frases cortas aceleran la lectura;
  el presupuesto de palabras depende del tipo de frase.
- **OBS-1: el fundido exterior → corte de la casa**, con el tejado en la misma posición, hace legible la trayectoria sin texto.
