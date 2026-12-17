# Memoria evolutiva — The Unlikely Show

Lo que hemos aprendido produciendo Shorts, consolidado para que cada Short nuevo aprenda de **todos** los
anteriores. Es corta a propósito: los detalles y las mediciones están en `AUDITORIAS/`. Las reglas fijas del canal
(idioma, estilo, formato, mezcla base, flujo) están en
`.claude/skills/shorts-animados-3d/CANAL_THE_UNLIKELY_SHOW.md`; este archivo no las repite, las complementa.

- **Última actualización:** 2026-12-16 (cierre del #016: aprobado y publicado por el usuario). Antes: 2026-12-15, auditoría del #016.
- **Shorts incluidos:** #001–#015.

---

## 0. Cómo se usa

**Antes de producir un Short nuevo**, lee en este orden:
1. `CLAUDE.md`
2. `.claude/skills/shorts-animados-3d/SKILL.md`
3. `.claude/skills/shorts-animados-3d/CANAL_THE_UNLIKELY_SHOW.md`
4. este archivo
5. `HISTORIAL_SHORTS.md`
6. las auditorías de `AUDITORIAS/` que toquen el tema, el tipo de escena o el problema del Short nuevo
   (como mínimo, las secciones C, E y H de **todas** las auditorías)
7. las referencias iniciales (sección 6)

En el plan del Short nuevo (arriba del `GUION.md`), escribe una sección **«Aprendizajes aplicados»**: qué estándares,
recomendaciones y experimentos de este archivo se aplican y cómo.

**Después de terminar un Short y su auditoría:**
1. Guarda la auditoría completa en `AUDITORIAS/SHORT_NNN_AUDITORIA.md`.
2. Actualiza `HISTORIAL_SHORTS.md`.
3. Actualiza este archivo:
   - suma el Short a los contadores de la sección 4 (errores que se repiten) y la sección 5 (lo que funciona);
   - sube o baja de nivel cada aprendizaje según la evidencia nueva (ver la escala de abajo);
   - registra el resultado de cada experimento de la sección 3;
   - conserva las decisiones anteriores que sigan siendo válidas; si una se abandona, muévela a «Retirado» con su
     motivo, no la borres.
4. Nada se convierte en **REGLA** sin la aprobación del usuario. Las propuestas de regla nueva van en la sección 7.

### Escala de evidencia

| Etiqueta | Significa |
|---|---|
| `OBS-1` | observación de un solo Short |
| `PATRÓN-n` | se repitió en n Shorts |
| `REGLA` | regla permanente aprobada por el usuario (con fecha) |
| `HIPÓTESIS` | idea o umbral pendiente de comprobar; dice cómo se comprueba |

Una `OBS-1` nunca es una regla universal por sí sola. Un umbral numérico nuevo empieza como `HIPÓTESIS`, aunque el
principio detrás ya sea `REGLA`.

---

## 1. Estándares obligatorios para el próximo Short

Aprobados por el usuario el 2026-11-21 a partir de la auditoría #001. El principio es `REGLA`; donde hay números,
el número es `HIPÓTESIS` calibrable.

| # | Estándar | Origen | Cómo se comprueba en el QA |
|---|---|---|---|
| E1 | **Hook visual desde el primer cuadro**: el cuadro 1 ya muestra la imagen más llamativa y en movimiento (no una calle quieta ni un establecimiento). | #001: gente quieta frente a una ola que no se lee (hook 5/10) | foto del cuadro 0 y del segundo 1: ¿se entiende que pasa algo raro sin sonido? |
| E2 | **Paradoja narrativa en los primeros 1,5 s**. Nunca empezar con una fecha o un lugar. | #001: «In 1919…» ocupa 1,2 s; el giro llega en 4,9 s | tiempo de la palabra clave del giro en `words.json` ≤ 1,5 s (`HIPÓTESIS`: 1,5 s) |
| E3 | **Personajes con acciones y reacciones**: toda acción que dice la narración la hace un personaje en pantalla (correr, cargar, empujar, mirar, rescatar). Nada de figurantes quietos en fila. | #001: animación 3/10 | lista frase → acción visible en el plan de tomas; revisión de fotos por frase |
| E4 | **El evento principal es visualmente convincente**: forma legible, partículas, escombros o daño y reacción de la gente. | #001: la ola parecía una rampa lisa; paneles planos parecían errores | foto del clímax: ¿alguien que no conoce la historia entiende qué pasa? |
| E5 | **Variedad de cámara**: varios tipos de movimiento con propósito (desplazamiento, órbita, grúa, acercamiento, alejamiento, barrido). Ninguna toma de más de ~3 s solo con un acercamiento lento. | #001: casi todo eran acercamientos | `medir_30fps.py` sobre copia sin subtítulos (tipos de movimiento) + revisión a ojo. `HIPÓTESIS`: ≥ 3 tipos por Short |
| E6 | **Reducir cortes accidentales**: contar **todos** los cortes duros, también los cambios de toma. Los cambios de lugar se resuelven con movimiento continuo, barrido o fundido; el corte duro se reserva para impactos. | #001: ~10 cortes duros (se reportaron 4) | lista `cortes_en_cuadro` de `medir_30fps.py`. `HIPÓTESIS`: ≤ 2 cortes duros |
| E7 | **Animación diseñada alrededor de la narración definitiva**: primero la voz aprobada y sus tiempos, después las tomas. No estirar una animación hecha para otra voz. | #001: estirar la versión en español frenó la cámara y alargó tramos | proporción entre tiempo de historia y tiempo de salida por toma. `HIPÓTESIS`: entre 0,77 y 1,3 |
| E8 | **Ritmo natural de ElevenLabs**: el ritmo se consigue al generar (texto, puntuación, etiquetas, modelo), no estirando después. | #001: toma a 2,55 p/s, estirada ×1,07; hook a 2,44 p/s y chiste a 4,25 p/s | p/s por frase. `HIPÓTESIS`: cada frase entre 2,6 y 3,6 p/s; estiramiento posterior ≤ ±5 % |
| E9 | **Pausas dramáticas conservadas**: el recorte de pausas es selectivo; se respeta una pausa antes de cada giro. | #001: todas las pausas quedaron en 0,24–0,38 s | huecos en `words.json` antes de los giros marcados en el guion. `HIPÓTESIS`: 0,5–0,8 s |
| E10 | **Prueba de audio en altavoz de celular**: además de la medición normal, una simulación de celular (paso alto ~250 Hz, mono). Ahí la música se oye bajo la voz y los efectos clave se distinguen. | #001: en la simulación, la música quedó 21 dB bajo la voz (casi inaudible); 72–86 % de su energía era grave | `mix_en.py` (o su sucesor) informa niveles de banda completa **y** de celular. `HIPÓTESIS`: música ≤ 18 dB bajo la voz en la simulación |
| E11 | **Subtítulos que no duplican información visual**: si una cifra aparece en pantalla, el subtítulo no la repite a la vez (o viceversa). Una posición de subtítulo por toma, cambiando solo en los cortes. | #001: «1919», «2.3M GALLONS», «35 MPH» duplicados; 8 cambios de posición | revisión de fotos con cifras; conteo de cambios de posición dentro de una misma toma = 0 |
| E12 | **Validación técnica real del render**: número de cuadros = esperado, decodificación completa sin errores (`ffmpeg -v error`), pistas y duración correctas. Nunca fiarse del código de salida de Remotion. | #001: Remotion devolvió 0 después de un fallo de FFmpeg | paso automático del lanzador después de cada render |
| E13 | **Detección de errores de FFmpeg**: buscar `Error`, `FFmpeg quit` y códigos de error en el log del render; si aparecen, verificar el archivo antes de seguir y anotarlo en la auditoría. | #001: `0xC0000142` (fallo al iniciar un proceso, con poca memoria) | búsqueda en el log + E12. Con poca memoria: `--concurrency=2` y cerrar programas |
| E15 | **Portada personalizada en cada Short** (REGLA aprobada por el usuario el 2026-11-23). Es una fase propia después del render final: portada principal y alternativa a 2160x3840, construidas con la escena y los personajes del Short. El texto se dibuja con código, en inglés, con 3–6 palabras en 2 líneas (3 como máximo), blanco con contorno negro y las palabras clave en amarillo o rojo. Se escriben dos frases candidatas y se elige una, fiel a los hechos. Reglas en `CANAL_THE_UNLIKELY_SHOW.md` §12b. | Decisión del usuario (referencia: principio de portadas de un canal de divulgación; no se copia su estilo). Antes, en #001–#005, la portada era un fotograma con un texto mínimo, a 1080x1920. | Sección «Portada» de la auditoría. Hoja de legibilidad `scripts/cover_check.py`: la frase se lee a 108x192. Fidelidad de la frase, 2160x3840, JPG < 2 MB, MP4 sin cambios. |
| E16 | **Lenguaje visual congelado LV-1** (REGLA aprobada por el usuario el 2026-12-03 al aprobar E1 y cerrar la fase experimental). Desde #011, personajes, escenarios, trazo, paleta, luz y animación de personajes siguen `piloto_visual/LENGUAJE_VISUAL_V1_CONGELADO.md`. `piloto_visual/E0/` y `E1/` no se editan (SHA-256 + solo lectura); la producción copia el kit. Cambiarlo requiere aprobación → LV-2. | Piloto visual E0 (4 propuestas, elegida D) → E1 (hoja maestra, 117 piezas, rig, 2 pruebas de movimiento) | `sha256sum -c CONGELADO_V1.sha256` sin errores; apartado «Fidelidad a LV-1» de la auditoría con fotos lado a lado de la hoja maestra y el taller |
| E17 | **Nariz C como estándar desde #014** (REGLA aprobada por el usuario el 2026-12-11, tras aprobar el #013). Todos los personajes humanos usan la nariz C (puente bajo los ojos, ~0,4 del área de la nariz LV-1, punta redondeada, color mezclado 45 % con la piel, fosas discretas, contorno interior fino), tal como se definió en `output/the_unlikely_show_013_nose_refinement_notes.md` y se aplicó en el #013 (`drawNose()` de `src/videos/emu/people.mjs`). Es la única evolución de LV-1 (LV-1.1, solo la nariz): E0, E1, el kit congelado y sus sumas no se tocan; la producción copia el módulo de personas del Short anterior. No agrandarla ni cambiar otros rasgos para compensar. | #011–#012: la nariz A le parecía demasiado grande al usuario (propuesta 25); #013: propuesta C aprobada y producida | hoja de reparto (X34) con la C en todas las vistas; auditoría: apartado «Fidelidad a LV-1» menciona la nariz C |
| E18 | **Coherencia de escala, perspectiva y planos de circulación entre peatones y vehículos** (REGLA aprobada por el usuario el 2026-12-11). En toda escena que combine personas y vehículos (bicicletas, automóviles, camiones, motos, barcos…) la relación espacial debe ser físicamente coherente y comprensible: (1) **escala relativa** con un sistema de unidades común y constante entre planos; (2) **perspectiva**: el tamaño responde a la distancia a la cámara, sin agrandar o reducir objetos para compensar; (3) **planos de suelo** diferenciados: acera, bordillo, calzada, pasos peatonales y carriles cuando existan; (4) **contacto**: pies sobre la superficie peatonal o el suelo que corresponda, ruedas sobre la calzada; (5) **oclusión** definida: un vehículo puede tapar en parte a un peatón si la perspectiva lo justifica, nunca dar la impresión de que la persona está encima del vehículo; (6) **separación**: personas y vehículos no se intersecan ni comparten el mismo espacio visual sin una interacción intencional; (7) **cámara**: los cambios de perspectiva y los movimientos no crean falsas intersecciones; (8) **validación** antes del render final: capturas de cada escena urbana a 9:16 y a tamaño de móvil, revisando pies, ruedas, superficies de contacto, escalas y oclusiones. No basta con que cada elemento esté bien dibujado: la composición debe funcionar como un espacio tridimensional coherente. No obliga a incluir vehículos. | #014: escena urbana ≈ 00:08–00:12 (Lexington Ave.) con peatones que parecían caminar sobre los coches; observación directa del usuario, calificada de grave | fotos de control a 9:16 y a 270×480 de cada plano con personas y vehículos; lista de comprobación de los 8 puntos en la auditoría (apartado «E18»). **#015:** primera aplicación (escena submarina: buzo/pasillo/puerta/campana/cámara); la revisión por plano halló 3 incoherencias de escala antes del render |
| E14 | **La voz del canal se fija escuchándola** (cumplido 2026-11-21: Brad, aprobada para el plan gratuito): una prueba de 3–4 voces la elige un humano; hasta entonces la voz actual es provisional. | #001: elegida entre 3 resultados sin escucharla | registro en `CANAL_THE_UNLIKELY_SHOW.md` §14 con la fecha de aprobación |

## 2. Recomendaciones (aplicar salvo motivo)

| # | Recomendación | Nivel | Nota |
|---|---|---|---|
| R1 | **Mejor integración 2D/3D**: sombra de contacto siempre, personajes que tocan o usan el entorno (se apoyan, se hunden, agarran), elemento en primer plano en la mayoría de las tomas, la luz de la escena y el desenfoque aplicados también al personaje. | OBS-1 | #001 lo logró en luz y desenfoque; faltaron interacción y primer plano |
| R2 | **Imagen propia para la comparación cotidiana** (en #001: «honey from the fridge» no tenía imagen). | OBS-1 | |
| R3 | **Ninguna imagen sin cambio durante más de ~3 s** mientras la voz enumera datos: ilustrar la escala o la cifra. | OBS-1 | #001: dos tramos de 5 s con la misma pared |
| R4 | **Música en registro medio** (pizzicato, piano, cuerdas en 200–2.000 Hz) y **SFX con contenido medio-agudo** (crujidos, salpicaduras, golpes), no solo graves. | OBS-1 | se relaciona con E10 |
| R5 | **Ambiente de multitud y reacción** en el clímax (gritos, pasos, caos). | OBS-1 | |
| R6 | **Remate final con imagen**, no solo con la frase. | OBS-1 | #001: «smells sweet» sin imagen de olor |
| R7 | **Exportar en `yuv420p`** (rango limitado) en lugar de `yuvj420p`. | OBS-1 | evita cambios de color en otras plataformas |
| R8 | **Medir el movimiento de cámara sin subtítulos** (`--props '{"nosubs":true}' --scale=0.25`) y revisarlo también a ojo; el porcentaje de cuadros en movimiento no basta. | OBS-1 | ya está anotado en CANAL §11 |
| R9 | **Separar los chistes**: frase de remate más lenta, con pausa antes (en #001 el chiste iba a 4,25 p/s). | OBS-1 | |

## 3. Experimentos e hipótesis pendientes

| # | Hipótesis / experimento | Cómo se comprueba | Resultado |
|---|---|---|---|
| X1 | La voz «Hey Its Brad» sirve como voz del canal. | prueba ciega de 3–4 voces con el mismo párrafo (~1.200 créditos); decide el usuario | **muestras hechas** (4 voces, 636 créditos, `audio/voice_comparison/`): Brad es la más lenta (2,60 p/s) y con más pausas; Warm Grounded la más fluida (2,96); Michael C. Vincent la más variada en tono; Titan la más rápida. **Resultado: el usuario eligió «Hey Its Brad» como voz del canal durante el plan gratuito (2026-11-21).** |
| X2 | `eleven_v3` o un modelo con velocidad da mejor ritmo que `eleven_v4` + estiramiento. | misma frase, mismos créditos, comparar p/s por frase y escucha | pendiente |
| X3 | SFX o música de ElevenLabs suenan mejor que los sintetizados (y la licencia lo permite). | un impacto y un ambiente generados vs los de `sfx_gen.py`; revisar licencia | pendiente |
| X4 | Una rampa de velocidad en el hook (rápido → normal) mejora el arranque. | foto/vista del primer segundo con y sin rampa | pendiente |
| X5 | Resaltar la palabra clave de cada subtítulo ayuda sin distraer. | dos versiones de una frase | pendiente |
| X6 | Sacudidas de cámara guiadas por el audio (picos de SFX) se sienten más físicas que las manuales. | un impacto con cada método | pendiente |
| X7 | Los umbrales numéricos de la sección 1 (1,5 s, ≤ 2 cortes, 2,6–3,6 p/s, 0,5–0,8 s, ≤ 18 dB en celular, 0,77–1,3×) son los correctos. | comprobarlos en #002 y #003; ajustar con evidencia | #002 los cumplió casi todos (paradoja 1,27 s, 1 corte planeado, música 18,0 dB en celular, animación hecha para la narración). Ajuste propuesto: en 2,6–3,6 p/s se excluyen los golpes de 2–3 palabras («Guilty.» 2,34), que son lentos a propósito; pausas dramáticas 0,42–0,60 s funcionaron en medición. **#003:** paradoja «fuel» a 1,54 s (0,04 s fuera), 1 corte planeado, música 18,1 dB en celular, pausas dramáticas 0,30–0,50 s; **ritmo global 2,70 p/s y 50,9 s** — con Brad (2,34 p/s natural) y tempo ≤ 5 %, 136 palabras no caben en 50 s. **#004:** paradoja verbal a 3,2 s (fuera; la imagen la da en el cuadro 0), 0 cortes, música 16,9 dB en celular, pausas dramáticas 0,42–0,60 s, ritmo 2,60 p/s **sin tempo** (pedido del usuario: claridad > velocidad), frases 2,46–3,76 p/s. **#010:** paradoja verbal a 2,5 s («133» a 0,62 s; los números largos se dicen despacio), 1 corte planeado, música 17,4 dB en celular, pausas 0,43–0,56 s (naturales, sin editar), ritmo 2,46 p/s. **#011:** paradoja «exploded» a 0,50 s (la mejor del canal: resultado en la palabra 3, sin cifras), 1 corte planeado, música 18,0 dB en celular, pausas entre frases 0,49–0,80 s sin editar, 2,23 p/s. |

| X8 | Medir el movimiento sobre un recorte bajo los subtítulos (sin re-render) equivale a medir sin subtítulos. | comparar recorte vs render `nosubs` en el mismo Short | pendiente (en #002 solo se pudo hacer el recorte: el sistema detuvo renders por memoria) |
| X9 | Las uniones continuas (`BLEND`: la cámara sale del último encuadre) eliminan los cortes de salto sin fundidos. | contar cortes duros por QA | **funcionó en #002**: de 5 cortes de salto (v1) a 0 (v2); **#003: 0 cortes de salto**, 1 corte planeado → PATRÓN-2 |
| X10 | La métrica de imagen de `medir_30fps.py` sobreestima los acercamientos cuando el sujeto se mueve hacia la cámara; la trayectoria de la cámara calculada desde `story.ts` es la medida fiable del tipo de movimiento. | comparar ambas en el mismo Short | **#003:** imagen 14/19 «acercamientos» (74 %) vs trayectoria 2/18 tomas (11 %). **#004:** imagen «zoom» en el 72 % de los cuadros vs trayectoria 3/18 acercamientos (17 %) → **PATRÓN-2**, HIPÓTESIS (la métrica de imagen sobrestima los acercamientos) |
| X11 | (Experimento aprobado #003) Cámara diversificada: acercamientos ≤ 50 % + al menos un lateral largo, una órbita, una grúa y un por encima del hombro. | trayectoria + imagen + revisión | **#003:** cumplido por diseño y trayectoria (11 %); los 4 tipos presentes; no cumplido por la métrica de imagen (ver X10) |
| X12 | (Experimento aprobado #003) Interacción personajes–objetos–entorno por frase. | checklist frase → acción visible | **#003:** 11/16 frases con acción clara, 5 parciales (acciones secundarias pequeñas en exteriores). **#004:** 13/16 claras, 3 parciales → PATRÓN-2 (el checklist sirve para diseñar) |
| X13 | La validación técnica + hojas de contacto a 2 cuadros/s no bastan: los fallos de un solo cuadro (saltos de fundido, parpadeo de profundidad, sombras que tiemblan) solo se ven a velocidad real. Un detector de **saltos aislados** cuadro a cuadro (`scripts/detect_glitches.py`) los encuentra. | correr el detector en cada render final y comparar con la revisión humana | **#003:** el usuario vio microcortes en la v2 que la QA no detectó; el detector encontró 3 saltos no planeados en la v2 y 0 en la v3. **#004:** encontró 4 saltos en la v1 (uniones continuas: personajes recolocados, enfoque, sol y sombras, gradación, niebla) que las hojas a 2 cuadros/s no mostraban → 0 en la v4 → **PATRÓN-2**, HIPÓTESIS **#010:** v1 10 saltos (umbral de noche en cielo/espuma/nubes, volteo del personaje, cambios de pose) → v3 5 (1 corte + 4 poses clave del tiburón) → PATRÓN-4. **#011:** v1 23 saltos «escalonados» (zoom de cámara redondeado a 0,01) → v3 0 sospechosos (1 planeado) → PATRÓN-5. **#015:** la copia de control a 0,25 encontró 1 salto (parpadeo binario de una lámpara) → corregido antes del render final; final 0 → PATRÓN-6. |
| X14 | Comprobar por código, cuadro a cuadro, que ninguna cámara entra en el avión, el suelo ni los edificios (`scripts/check_cameras_003.txt`) evita fallos de cámara que las fotos sueltas no muestran. | correr en cada Short antes del render | **#003:** encontró 25 cuadros malos en la v2. **#004:** 0 cuadros desde la primera versión (`scripts/check_cameras_004.ts`: casco, superestructura, mástiles, hielo, crestas, choza, salón) → **PATRÓN-2**, HIPÓTESIS |
| X15 | (Propuestas de Claude tras #003, **pendientes de más evidencia**, el usuario pidió no hacerlas regla todavía) (a) renderizar con 1 cuadro a la vez; (b) medir la cámara por trayectoria además de imagen; (c) limitar las palabras del guion según la velocidad real de la voz. | repetir en #004–#005 **#005:** (a) 3 renders completos a 1 cuadro a la vez, 0 fallos (nada en paralelo); (c) el presupuesto falló por una toma más lenta (ver X18). | #003: (a) 3 renders completos con 1 cuadro a la vez, 0 detenidos por memoria; (b) ver X10; (c) 136 palabras → 50,9 s con Brad. **#004:** (a) 2 completos + 3 parciales con 1 cuadro a la vez: 0 fallos **salvo uno con otra tarea pesada en paralelo** (la medición) → no correr nada pesado durante un render; (b) PATRÓN-2; (c) **120 palabras → 46,7 s sin tempo** (confirma el presupuesto de ~120 con Brad). HIPÓTESIS (siguen sin ser reglas por decisión del usuario) |
| X16 | Proyectar los puntos clave (personajes, barco, objetos) al encuadre 9:16 con un script (`scripts/proj.py`) antes de renderizar fotos ahorra rondas de cámara: el 9:16 deja muy poco ancho (~±13° con fov 44). | contar rondas de fotos por Short | **#004 (OBS-1):** 3 tomas fuera de cuadro en la ronda 1 → resueltas en 1 ronda con proyección. HIPÓTESIS |
| X17 | En una cadena de uniones continuas (BLEND), todo lo que no es la cámara también debe ser continuo: mismos personajes y posiciones, mismo sol y caja de sombras, misma gradación (o mezclada), mismo enfoque, misma curva de niebla y «respiración» de cámara (`rootShot`). | detector de saltos en cada unión BLEND **#005:** confirmado otra vez — dos uniones continuas con cambio de preset de luz (silo → alarma, amanecer → mañana; la segunda también de gradación) saltaban en 1 cuadro; un fundido de 20–24 cuadros con la cámara continua lo resolvió (PATRÓN-2). | **#004 (OBS-1):** 4 saltos en la v1, todos en uniones BLEND por alguna de esas causas → 0 tras unificarlas. HIPÓTESIS. **#006:** salto en una unión continua died → seized porque cambiaban los personajes (dolientes → Khalid) → fundido de 12 cuadros → PATRÓN-3 **#010:** sin uniones BLEND (fundidos); el mismo principio apareció dentro de una toma: un parámetro con umbral (noche > 0,5) cambiaba de golpe colores continuos. |
| X18 | Con Brad, ~120 palabras sin tempo dan 46–47 s (2,42 p/s naturales → 2,60 tras recortar pausas). | duración por Short | **#004:** 120 palabras → 46,7 s de habla. **#005 (en contra):** 122 palabras → 51,9 s (toma manual de Brad a 2,27 p/s brutos → 2,37 tras recortar pausas). La velocidad varía entre tomas: con Brad, presupuesto prudente ~112–115 palabras. HIPÓTESIS (2 observaciones, divergentes) **#006 (en contra otra vez):** 115 palabras → toma de 54,3 s (2,12 p/s brutos, vía conector); con pausas selectivas 50,5 s → hubo que quitar la frase final. Con Brad la velocidad varía 2,12–2,42 p/s: **presupuesto prudente ~105–110 palabras** o un guion con una última frase prescindible. PATRÓN-3 de tomas más lentas de lo previsto. **#008:** 104 palabras → 51,1 s brutos (2,04 p/s, la más lenta) → 46,2 s con pausas selectivas: **cabe sin quitar frases** → PATRÓN-4. **#009:** 114 palabras → 53,5 s brutos (2,13 p/s) → 48,5 s con pausas selectivas: cabe sin quitar frases (justo) → PATRÓN-5; con Brad ~114 palabras es el techo para ≤ 49 s. **#010 (a favor de más palabras):** 118 palabras → 48,2 s **sin editar** (2,46 p/s, la toma más rápida de Brad); con pausas naturales de 0,43–0,56 s. La velocidad de Brad varía 2,04–2,46 p/s entre tomas → PATRÓN-6. **#011:** 110 palabras → 49,68 s **sin editar** (2,23 p/s con pausas; cifras habladas «1917/9:04/1918/1971»); cabe en 50 s con la frase opcional → PATRÓN-7. **#013:** 106 palabras → 44,8 s sin editar (2,38 p/s; frases 2,48–3,31) → PATRÓN-8. **#014:** 106 palabras → 44,1 s sin editar (2,38 p/s) → PATRÓN-9. **#015:** 112 palabras → 40,8 s sin editar (2,76 p/s, la toma más rápida de Brad) → PATRÓN-10; la velocidad de Brad varía 2,04–2,76 p/s. **#016:** 107 palabras → 46,4 s sin editar, **2,32 p/s** (el #015 dio 2,76): Brad varía entre tomas; el rango 2,3–2,8 p/s se mantiene → PATRÓN-11. |
| X20 | Sin Scribe, los tiempos por palabra salen de un ASR local (faster-whisper) alineado con el guion, y **los cortes de pausa se hacen sobre silencios medidos en la forma de onda**, nunca sobre los tiempos del ASR. | comprobar por código que ninguna zona eliminada supera −44 dBFS | **#005 (OBS-1):** los límites de Whisper iban 0,1–0,3 s desplazados; el editor antiguo habría cortado voz (−9 dB). Con silencios medidos: 18 cortes, 0 sobre voz. HIPÓTESIS |
| X21 | Un golpe (explosión) en un hueco corto entre palabras: corte duro y sonido **al terminar la palabra**, y el ataque protegido de la salvaguarda por palabra solo dentro del hueco sin voz. | desfase imagen-sonido ≤ 2 cuadros; margen mínimo por palabra ≥ 6 dB | **#005 (OBS-1):** el corte al inicio de «exploded» dejaba 1,0 s de fuego mudo; la salvaguarda retrasaba el estruendo 0,3 s. Después: 1 cuadro de desfase, explosión 2,5 dB bajo la voz, margen 7,1 dB. HIPÓTESIS. **#006:** cañonazo en el hueco de 0,5 s tras «fire», 2,5 dB bajo la voz, margen mínimo 7,5 dB → PATRÓN-2 **#011:** la explosión en el hueco de 0,74 s tras «watched.»: ataque a nivel completo en el hueco, cola protegida; margen mínimo de palabra 8,7 dB → PATRÓN-3. **#013:** ráfaga en el hueco de 0,51 s tras «fire…» (pausa escrita en el guion) y primer disparo movido al hueco antes de «Rifles»; el fondo sube 6,6 dB en el hueco; margen mínimo 7,1 dB → PATRÓN-4. **#014:** ráfaga de viento en el hueco de 0,39 s tras «corners…» (pausa escrita) → PATRÓN-5. **#015:** tres golpes lejanos en el hueco de 0,51 s tras «hammering…» + silencio musical declarado → PATRÓN-6. **#016:** un pisotón del caballo en el hueco de 0,60 s tras «cholera.» (silencio musical declarado) → PATRÓN-7. |
| X19 | Efectos ~14 dB y ambiente ~18 dB bajo la voz son «sutiles pero presentes» (el usuario pidió efectos más bajos que en #003). | escucha del usuario en celular | **#004:** medido 14,3 / 18,3 dB; **escucha del usuario (2026-11-22): «perfecto» en el teléfono, mucha mejora de sonido frente a #003** → OBS-1 confirmada; repetir en #005 para PATRÓN-2 |
| X22 | Portadas: líneas de 2 palabras y de ~13 caracteres como máximo, y escena elegida por su protagonista visual (cara con expresión + objeto clave legible), no solo por la frase. | hoja `cover_check.py`: la frase se lee a 108x192 | **#005 portadas (OBS-1):** «A 740-TON DOOR / WENT FLYING.» no se leía a 108x192 y mejoró al quitar «A». La ojiva en la cuneta (una forma oscura) no funcionaba aunque «9 MEGATONS IN A DITCH» fuera una frase fuerte. HIPÓTESIS. **#006:** líneas de 2 palabras y protagonista claro (el reloj) → la mejor lectura a 108x192; la imagen lejana con neblina (palacio desde los barcos) no se leía → PATRÓN-2 **#010:** «133 DAYS / ON A RAFT» y «SHARK VS. / WATER JUG» (líneas ≤ 9 caracteres) se leen a 108x192 → PATRÓN-3. **#011:** «IT BURNED / FOR 20 MINUTES» y «WHY BOSTON / GETS THIS TREE» se leen a 108x192 (la segunda con letra más pequeña: líneas de 10–14 caracteres) → PATRÓN-4. |

| X23 | Un **objeto-hilo narrativo** que vuelve a lo largo del Short (en #006 el reloj de la torre: 9:00 → 9:40, 8:00, 8:59 → 9:00, arco de 38 min) da continuidad y un cierre circular, y sirve también de portada. | revisión de la retención y del cierre; ¿se entiende sin voz? | **#006 (OBS-1):** 5 apariciones del reloj; la portada con el reloj se lee mejor que la del palacio. Relacionado con el casquillo de #005. **#007:** nariz/cajón. **#008:** la palabra STENDEC (bloc → bloc → luz sobre el motor; también la portada) → PATRÓN-4 en diseño; retención sin medir. **#009:** el corte transversal (T3 → T14) + la X del mapa → PATRÓN-5 en diseño. HIPÓTESIS **#010:** la balsa como objeto-hilo (hook → desgaste → plano final vacío) → PATRÓN-6 en diseño. **#011:** luz como hilo (naranja → blanco → nieve azul → luces cálidas) + el ancla; diseño, sin medir. |
| X24 | Comprobar la toma de ElevenLabs **antes** de diseñar: con la duración real, decidir pronto qué frase sobra (escribir la última frase como prescindible). | duración real vs prevista | **#006 (OBS-1):** 54,3 s para 115 palabras; la última frase era prescindible y se quitó en un silencio medido. HIPÓTESIS |
| X25 | El **conector de ElevenLabs** (MCP) genera la voz de biblioteca Brad en el plan gratuito (a diferencia de la API REST, que da 402), con estimación previa sin coste. | una generación por Short | **#006 (OBS-1):** estimación 728 créditos → 1 generación correcta en ~1 min. HIPÓTESIS |
| X26 | (Benchmark 2026, patrón en 4 referencias externas) **Primera frase = resultado absurdo con el mecanismo oculto**; el resto del Short explica el mecanismo. | paradoja ≤ 1,5 s y momento en que se revela el mecanismo; retención en YouTube Studio | **#007:** se prueba («Three pigeons… one missile. Their job? Steer it.»). **#008:** «This plane's last message was one strange word: STENDEC. Then it vanished.» — «last message» 0,72 s, la palabra 3,71 s (escrita en pantalla desde 0,5 s). Sin datos de retención. **#009:** «This lake disappeared into a hole.» — «disappeared» 0,62 s; el mecanismo (mina) a 6,4 s; la causa queda abierta. HIPÓTESIS **#010:** «He survived 133 days alone on a raft.» — resultado absurdo; el mecanismo (cómo) ocupa el resto. HIPÓTESIS (sin retención). **#011:** «This ship exploded after burning for nearly twenty minutes.» — resultado en la palabra 3 (0,5 s) y la pregunta abierta. HIPÓTESIS (sin retención). |
| X27 | (Benchmark, 4 refs) **Una micro-revelación cada 3–5 s** con pivote verbal explícito. | contar ideas nuevas por segundo en `words.json`; retención | #007: se prueba (11 en ~46 s). **#008:** ~15 en 46 s. **#009:** 13 en 48 s (cada ~3,7 s). HIPÓTESIS (sin retención medida) **#010:** ~14 revelaciones en 48 s (cada ~3,4 s). **#011:** 14 revelaciones en ~49 s (cada ~3,5 s). |
| X28 | (Benchmark, 2 canales) **Inserto-diagrama aislado** (un objeto sobre fondo liso) explica un mecanismo mejor que un plano general. | ¿se entiende sin voz? revisión del usuario | #007: placa + pico + ala. **#008:** perfil de los Andes, avión real frenado por flechas de viento y fantasma adelantado → PATRÓN-2 en uso; efecto sin medir. **#009:** corte transversal lago → domo → 4 niveles (dos veces) → PATRÓN-3. HIPÓTESIS |
| X29 | (Benchmark, 3 canales) **Texto dentro del mundo** (letreros, sellos, carpetas, calendarios) en vez de rótulos. | fotos; E11 | #007: placa y sellos. **#008:** STENDEC en dos blocs que se escriben en vivo (sin subtítulo duplicado). PATRÓN-2 en uso. **#009:** 9 rótulos del mundo (P-20, 1300 LEVEL, CHARLIE, TO GULF →…); uno duplicaba el subtítulo y se cambió → PATRÓN-3. HIPÓTESIS **#010:** sin texto en el mundo a propósito (no había rótulos reales que mostrar y las marcas se descartaron). |
| X30 | (Benchmark, 3 canales) Narración casi sin silencios y **mezcla más comprimida** (LRA 1,2–1,7 LU frente a nuestros ~3) centrada en 250 Hz–4 kHz. Choca en parte con E9. | LRA y espectro + escucha del usuario | #007: probar LRA ~2–2,5 conservando 2–4 pausas dramáticas. HIPÓTESIS |
| X32 | **Marionetas articuladas** (`puppet.ts`: brazos con IK a objetos, cabeza continua 3/4 → perfil, vista de espaldas automática, cejas y bocas) en vez de tarjetas con dibujos intercambiables. | fotos + visionado del usuario | **#008 (OBS-1):** el operador teclea, escribe y se lleva la mano al auricular; de espaldas no miran a cámara. Lecciones: el gesto se lee **de perfil** (la profundidad no existe en una tarjeta) y el espejo se fija cuando miran casi de frente. **#009:** vistas reales por pose (3/4, perfil completo, frente) + el giro de cabeza limitado por la vista + correr/agacharse; la hoja de pruebas corrigió 2 defectos antes de las tomas → PATRÓN-2. HIPÓTESIS **#010:** objetos sostenidos entre las dos manos (chaleco-cuenco, cuerda abriéndose) y 9 objetos nuevos; los gestos se leen; las transiciones entre poses siguen siendo cortes de un cuadro → PATRÓN-3. |
| X33 | **Control de continuidad del fondo en cada Short** (`sonido/check_audio_008.py`, versión genérica de la revisión de #007): 0 caídas ≥ 10 dB salvo silencios declarados, 0 % < −50 dBFS. | medición automática | **#008 (OBS-1):** detectó un corte de música en el hueco tras «twice.», antes del silencio declarado → corregido. **#009:** 0 interrupciones; además detectó dos tiempos de palabra mal situados (márgenes −15 dB falsos) → PATRÓN-2. HIPÓTESIS **#010:** 0 interrupciones en 19 pausas, caída media 1,5 dB → PATRÓN-3. **#011:** 0 interrupciones en 17 pausas; el fondo sube ligeramente en las pausas (−0,7 dB de caída media) → PATRÓN-4. |
| X34 | **Puerta de pruebas de personajes** antes de cualquier toma (hoja de giro 3/4–perfil–frente–espalda, expresiones, luz, clip de movimiento). | defectos encontrados en la hoja vs en las tomas | **#009 (OBS-1):** 2 defectos corregidos en la hoja (cadera, bola bajo la bota); 0 perfiles rotos en las tomas. HIPÓTESIS **#010:** la hoja corrigió 4 defectos (chaleco sobre la cara, brazos cruzando la cabeza, brazo raro al gritar, resorte ilegible) → PATRÓN-2. **#011:** la hoja de reparto LV-1 (14 looks) corrigió 2 defectos (rodillas arqueadas, arruga) antes de las tomas → PATRÓN-3. **#013:** hojas de reparto + emús + accesorios corrigieron 5 defectos (cuerpo de caja, talón hacia delante, cuello de palo, rifle-puñal, libreta ausente) → PATRÓN-4. **#015:** hoja de 6 looks (casco con visor que deja ver la nariz C) sin defectos bloqueantes; los defectos aparecieron en las fotos de plano (7 rondas) → PATRÓN-5. |
| X35 | **Shader de agua polar con remolino** (nivel, embudo, espiral de espuma, sedimento como uniformes): el evento convincente (E4) sale de un solo objeto reutilizable en 5 tomas. | foto del evento sin voz | **#009 (OBS-1):** se lee «un lago que se va por un agujero» desde el cuadro 0. Trampa: el giro diferencial × tiempo largo crea anillos → tiempo por toma y giro suave. HIPÓTESIS **#010:** océano abierto con oleaje direccional (mismas olas en sombreador y en JS para balsa, bote y restos) → PATRÓN-2 (agua como sombreador reutilizable). Trampa: `ShaderMaterial` sin `side: DoubleSide` → la malla no se dibujaba. |
| X36 | (Análisis VidIQ del usuario, 2026-11-30) #007 ≈ 5.082 vistas el día 1 con protagonista concreto + contradicción + premisa sin contexto + hook breve + mecanismo visual; #004 APV 112,9 %. | estadísticas propias a 48 h y 7 días (vistas, engaged views, APV, retención, compartidos, suscriptores) | **#009** diseñado con esos rasgos (sin cambiar nada aprobado). Sin datos todavía. HIPÓTESIS (no se atribuye el éxito a una sola variable) **#010** diseñado con los mismos rasgos (protagonista concreto, contradicción, hook corto, mecanismo visual). Sin datos. |
| X37 | **El paso del tiempo se cuenta solo con luz, cielo, clima, estado del mar y desgaste** (13 presets + un lapso día/noche que gira el sol y apaga las latas), sin contadores ni marcas (decisión del usuario para #010). | ¿se siente el tiempo sin voz? escucha/visionado del usuario | **#010 (OBS-1):** 13 luces, lapso de 3,3 s con 2,5 ciclos, Poon más delgado al final. HIPÓTESIS |
| X38 | **Plano sobre el hombro calculado sobre la línea objetivo→personaje** (la cámara sigue la recta barco→Poon y se retira d metros) en vez de coordenadas fijas. | fotos | **#010 (OBS-1):** con coordenadas fijas el barco quedaba a 22° del personaje (fuera de cuadro); calculado, ambos en cuadro. HIPÓTESIS |
| X39 | **Todo parámetro que cambia colores o poses dentro de una toma debe ser continuo** (nada de `x > 0.5 ? a : b` en cielo, agua, nubes, sol, postura). | detector de saltos | **#010 (OBS-1):** 4 saltos del v1 venían de umbrales; continuos → 0. HIPÓTESIS |
| X40 | **LV-1 nativo en Remotion** (escena SVG pura por capas con paralaje + rig LV-1; la misma función alimenta fotos rápidas en Chrome y el render final) para un Short completo. | puntuación, saltos, tiempo de render, escucha/visionado del usuario | **#011 (OBS-1):** 1.497 cuadros en 124 s (frente a ~30 min en Three.js); fotos de revisión en ~1 s; 0 saltos de pose; exteriores más sencillos y saturación 0,18. **#012:** 1.203 cuadros en ~2 min por render, 4 renders completos; interiores ricos con el mismo sistema. **PATRÓN-2** **#013:** 1.354 cuadros en ~3,5 min; primer animal articulado (emú) con el mismo kit → PATRÓN-3. |
| X41 | **Precisión de la cámara 2D:** las transformaciones de capa deben ir con 4–5 decimales; redondear el zoom a 0,01 produce saltos escalonados en acercamientos lentos. Con un empuje lento (~2 %/s) desde el inicio de cada toma, la cámara nunca se para. | detector de saltos + `medir_30fps.py` | **#011 (OBS-1):** 23 saltos → 0; cámara 78 % → 84,2 %. **#012:** 79,7 % → 84,1 % al dar recorrido a 4 planos casi quietos. **PATRÓN-2** **#013:** 74,4 % → 89,0 % con recorridos lineales desde el primer cuadro en 7 planos → PATRÓN-3. **#014:** 91,7 % con empujes lineales desde el diseño → PATRÓN-4. **#015:** 84,8 % → PATRÓN-5. **#016:** 54,6 % → 85,8 % al dar recorrido a los planos esquemáticos, la oficina y el mapa → PATRÓN-6. |
| X42 | **Ningún cambio de vista ni de espejo dentro de un plano**: las vueltas de cabeza se hacen con mirada e inclinación; si un personaje debe girar, se corta o se usan las vistas intermedias. | detector de saltos + revisión de giros | **#012 (OBS-1):** 0 giros de un cuadro por diseño en 13 planos (en #011, 1). HIPÓTESIS **#013:** 0 en 15 planos; el camión se da la vuelta solo fuera de cuadro → PATRÓN-2. |
| X43 | **Interiores por capas** (techo en perspectiva, pared con friso, ventana con vista exterior, muebles, primer plano desenfocado, haz de luz con polvo) como escenario principal. | puntuación de entornos / visionado del usuario | **#012 (OBS-1):** entornos 8 (en #011, 7,5). HIPÓTESIS |
| X44 | **Lapsos de tiempo con luz limitada**: variación de brillo ≤ ~0,02 por cuadro (medida con `medir_30fps.py`), ciclos a velocidad constante; los flashes, ≤ 3 por segundo y suavizados. | `medir_30fps.py` (cortes) + fotosensibilidad | **#012 (OBS-1):** 3 ciclos completos rápidos se medían como cortes (0,61 → 0,30 en 0,3 s); suavizado → 0,018/cuadro, 0 cortes. HIPÓTESIS |
| X45 | **Tiempos de palabra: Whisper + forma de onda**, no las marcas de ElevenLabs; refinar con la forma de onda los bloques donde el ASR escribe cifras. | margen por palabra (ventana de la palabra) | **#012 (OBS-1):** ElevenLabs 0,2–0,5 s tarde; «five» caía en la pausa (1,9 dB aparentes) → ataque real, 8,9 dB. HIPÓTESIS **#013:** Whisper oyó el guion completo sin discrepancias; números dichos en palabras → PATRÓN-2. |
| X46 | **Nariz C** (puente bajo los ojos, ~0,4 del área de A, color mezclado con la piel, contorno fino) en todos los personajes de un Short. | revisión del usuario en movimiento y a tamaño de celular | **#013 (OBS-1):** aplicada a 12 looks sin tocar el resto del rostro; se lee pequeña a tamaño de celular. **Aprobada por el usuario solo para #013** (candidata LV-1.1); no es estándar. *(Nota posterior: estado previo a la decisión del usuario del 2026-12-11 → la C es REGLA E17 desde el #014.)* |
| X47 | **Módulo de poses de cuerpo completo** (`poses.mjs`: caminar, rodilla en tierra, apuntar con retroceso, cargar entre dos, entregar, contar, anotar, señalar con el cuerpo) + objetos atados a las muñecas. | conteo de acciones distintas por Short; revisión del usuario | **#013 (OBS-1):** ≈ 16 acciones de cuerpo completo frente a «grupos de pie con un brazo» en #012. HIPÓTESIS |
| X48 | **En vertical, el tercio inferior de un exterior con horizonte medio queda vacío**; el trigo/primer término cercano **nítido** lo llena mejor que una banda desenfocada. | fotos de control | **#013 (OBS-1):** 2 rondas de fotos dedicadas a ello; sigue siendo la principal debilidad visual del Short. HIPÓTESIS |
| X49 | **Interiores-inserto habitados:** cuando un plano se centra en un documento u objeto (periódico, carta, factura), el entorno necesita calidez, objetos secundarios plausibles en varios planos (lámpara, teléfono, carpetas, archivador), una ventana bien resuelta con vista y luz motivada; el objeto principal sigue siendo el foco. | revisión del usuario de los insertos | **#013 (OBS-1, observación del usuario):** la oficina del periódico (≈ 00:28–00:30) se veía vacía, con demasiado muro, poca calidez y una ventana pobre. No es regla. Se aplicará con cuidado en los interiores del #014. **#014:** aplicado en 5 interiores (objetos en varios planos, ventanales con vista, luz motivada) → PATRÓN-2 en diseño; pendiente de la valoración del usuario. |
| X50 | **Posiciones de manos y accesorios calculadas desde el esqueleto** (`K.head`, muñecas, conversión figura↔pantalla con espejo) en vez de coordenadas a ojo. | contactos en las fotos por plano | **#015 (OBS-1):** casco–cabeza, máscara–boca y mano–muñeca coinciden; antes, 4 rondas de fotos con accesorios desplazados o golpes en la dirección del espejo. HIPÓTESIS **#016:** jarra bajo el caño, pañuelos en la nariz y la ley lacrada desde las muñecas; un brazo al límite del alcance dejó la jarra fuera del chorro → acercar al personaje → PATRÓN-2. |
| X51 | **Capa de agua horizontal en pantalla, separada de la sala que gira** (vuelcos, compartimentos invertidos): la gravedad se mantiene aunque la sala y la cámara roten. | fotos + revisión del usuario | **#015 (OBS-1):** primer baño, pasillo y segundo baño. HIPÓTESIS |
| X52 | **Vuelco por proyección de un solo perfil** (altura × cos, cubierta × sen): un único modelo para todos los estados (E18, continuidad). | foto a 90° | **#015 (OBS-1):** continuidad perfecta, pero el instante a ~90° se lee como una barcaza plana durante ~0,5 s → acortar ese tramo o mostrar el giro de popa. HIPÓTESIS |
| X53 | **Edificios en metros** (casas adosadas: planta baja 3,8 m, puerta 2,4 m, pisos 3,2 m; fachadas monumentales a su altura real) con la misma escala px/m que las personas de ese plano. | E18 a tamaño de celular | **#016 (OBS-1):** dibujados a ojo quedaron a escala de juguete (ventanas de ~0,4 m; el Parlamento solo 1,7 veces una persona); en metros, coherentes. HIPÓTESIS |
| X54 | **Segundo plano a otra escala** (fundido) cuando la escala real deja ilegibles a los personajes frente a un edificio o paisaje grande, en vez de agrandarlos. | E18 + legibilidad | **#016 (OBS-1):** el plano A2 de la terraza (170 px/m) hizo legibles a los diputados sin falsear la fachada de ~23 m. HIPÓTESIS |
| X55 | **Fundidos que terminan 1–2 cuadros antes** de que caiga el plano anterior. | detector de saltos | **#016 (OBS-1):** un fundido que acababa al 93 % produjo un salto en f684; terminarlo 1,5 cuadros antes → 0 saltos. HIPÓTESIS |
| X56 | **Cada animal con su propio dibujo** (no reciclar otra especie). | revisión de fotos | **#016 (OBS-1):** la mula del #012 convertida en caballo conservó las orejas y la escala; el caballo nuevo es correcto pero aún rígido. HIPÓTESIS |
| X31 | (Benchmark, 1 canal) Montaje de ~1 s por plano y pregunta final a los comentarios. | — | **no se adopta** (rompe la identidad 2.5D y E6); solo hipótesis. Las portadas de las 4 referencias son fotogramas con subtítulo: su éxito no dice nada sobre E15 |

## 4. Errores que se repiten

Contador por Short. Un error que aparece en 2 Shorts o más se marca como `PATRÓN` y debe atacarse primero.

| Error | Shorts donde apareció | Nivel |
|---|---|---|
| Personajes quietos que no hacen lo narrado | #001 (en #002 mejoró); **#008: marionetas articuladas** (X32) | OBS-1 (en vías de resolverse) |
| Evento principal poco convincente | #001 (en #002 el juicio sí se lee) | OBS-1 |
| Hook que empieza con contexto (fecha o lugar) | #001 | OBS-1 |
| Paradoja verbal tarde (> 1,5 s) aunque la imagen la dé desde el cuadro 0 | #003 (1,54 s), #004 (3,2 s, por el orden pedido), #006 (giro «it was over» a 4,6 s; «war» a 0,29 s), #010 («alone» a 2,5 s: números largos al inicio), #013 («birds» a 2,16 s; «machine guns» a 0,92 s), #014 («brand-new skyscraper» a 3,3 s; «crews opened office walls» a 1,2 s); **#015: resuelto (resultado en la palabra 3, «grabbed» a 0,46 s)** | **PATRÓN-6** (leve; #015 en contra) |
| Cortes duros en los cambios de toma no contados por el QA | #001 | OBS-1 |
| Cámara de un solo tipo (acercamientos) | #001, #002 (15 de 20 tramos medidos en #002); en #003 corregido por diseño (2/18 tomas por trayectoria), aunque la métrica de imagen sigue en 74 % (X10) | **PATRÓN-2** (en vías de resolverse) |
| Tramos de más de 3 s con la misma imagen | #001, #002 (cripta 5–7 s); #003: ninguna toma > 5 s, pero la carrera (4,9 s) es poco variada | **PATRÓN-2** |
| Música y SFX graves inaudibles en el celular | #001 | OBS-1 |
| Cifra en pantalla duplicada por el subtítulo | #001 | OBS-1 |
| Herramienta de render que «termina bien» pese a un error | #001 | OBS-1 |
| El sistema detiene renders por memoria baja | #001, #002, #003 (en #003 incluso con `--concurrency=2`, en el cuadro 1388/1527; con `--concurrency=1` terminó), #004 (re-render parcial con una medición en paralelo; solo, terminó) | **PATRÓN-4** → render con `--concurrency=1`, sin otras tareas pesadas; corregir con re-render parcial |
| Personaje que aparece de golpe al cambiar de toma | #002 | OBS-1 |
| Efecto de capa (oscuridad) que no sigue al fundido | #002 | OBS-1 |
| Personajes / acciones secundarias pequeños en planos abiertos de exteriores | #002 (multitud), #003 (público, extintores, toboganes), #004 (hombres junto al hueco, menos grave), #006 (ultimátum, Rawson y Cave), #009 (cuadrilla de la inclinación, nivel de 1.500 pies), #010 (tripulación del Benlomond en el hundimiento) | **PATRÓN-6** (mejorando; en #010 solo en 1 toma) |
| Guion demasiado largo para la voz (duración > 50 s o ritmo < 2,8 p/s) | #003 (136 palabras con Brad → 50,9 s, 2,70 p/s) ; #005 (122 palabras con una toma lenta de Brad → 52,2 s, 2,37 p/s) ; #006 (115 palabras → 54,3 s brutos; se quitó una frase para quedar en 49,4 s) ; #008 (104 palabras → 46,2 s, 2,28 p/s: la duración ya cabe, el ritmo sigue bajo) ; #009 (114 palabras → 48,5 s, 2,37 p/s: cabe, justo) | **PATRÓN-5** (la duración cabe con ≤ 114 palabras; < 2,8 p/s es la velocidad natural de Brad) |
| Geometría de un set que atraviesa otro set (planos de suelo enormes) | #003 (el césped de la rampa cortaba el avión en altitud) | OBS-1 |
| Fundido entre tomas con salto final (rampa que no llega a 1, o capa de efecto que se apila encima de la toma nueva) | #002 (oscuridad de la celda), #003 v2 (fundidos y capa de cabina) | **PATRÓN-2** |
| Unión continua (BLEND) con salto: algo distinto de la cámara cambia en la unión (personajes recolocados, enfoque, sol y sombras, gradación, curva de niebla) | #004 v1–v3 (4 → 0) | OBS-1 → X17 |
| Silueta de tinta visible dentro de la niebla (la tinta no se mezclaba con la niebla) | #004 fotos | OBS-1 (corregido en `ink.ts`) |
| Casco o material oscuro que se vuelve azul marino por la elevación azul de las sombras | #004 fotos | OBS-1 (elevación por material) |
| Parpadeo de profundidad entre suelos casi coplanares (césped/pista/pintura con cm de separación y plano lejano enorme) | #003 v2 | OBS-1 |
| Sombras que tiemblan (caja de sombras que cambia de tamaño o se mueve sin alinearse a su cuadrícula) | #003 v2 | OBS-1 |
| Público u objetos colocados en sitios físicamente imposibles (gente en la trayectoria del avión, caravanas flotando) | #003 v2 | OBS-1 |
| Interior de un vehículo que se mueve con el vehículo mientras la cámara y los personajes quedan fijos en el mundo | #003 v2 (cabina desplazada ~1 m) | OBS-1 |
| Fallos visibles que la QA dio por buenos y detectó el usuario | #003 v2 | OBS-1 → X13 |
| Cámara que atraviesa un objeto en un movimiento largo en línea recta | #003 (el cierre cruzaba el morro), #006 fotos (muro del patio; seguimiento dentro del palacio: lo detectó `check_cameras_006.ts` antes del render), #009 fotos r1 (cámara dentro de la celosía del derrick y pegada al panel del interruptor) ; #010 fotos (cámara dentro del toldo: cuadro negro; postes delante de las caras) | **PATRÓN-4** → proyectar el recorrido contra la geometría cercana (toldo, postes) antes de las fotos |
| Humo / niebla / nubes que «lavan» el encuadre | #006 fotos r1 (humo del puerto), #008 v1 (nubes de la cabina generadas dentro del fuselaje: velo gris en 4 cuadros) | **PATRÓN-2** → nubes fuera de la geometría y con fundido cerca de la cámara |
| Personaje con la mirada casi frontal que se voltea (el espejo cambia de signo) | #008 v1 | OBS-1 → espejo fijo en esa pose |
| Personaje que pasa por delante de la cámara en una grúa | #008 v2 | OBS-1 → comprobar el recorrido de los personajes contra la cámara |
| Peatones y vehículos con escalas y planos de suelo incoherentes (peatones que parecen caminar sobre los coches) | #014 (escena urbana, observación del usuario) | **REGLA E18** |
| Clave de palabra con la ocurrencia equivocada (`the#3` era «The crew») | #008 fotos r1 | OBS-1 → listar las ocurrencias al escribir `story.ts` |
| Fuente secundaria con un dato erróneo (nombre del sultán en SAHO) | #006 investigación; #009 (64 Parishes afirma la causa como hecho; webs con «1.300 ft» de profundidad) | **PATRÓN-2** → contrastar siempre con ≥ 2 fuentes y con la primaria |
| Tiempos del ASR dentro de microsilencios (palabra de ~0,06 s) que falsean el control de márgenes | #009 («Peigneur», «under») | OBS-1 → revisar palabras < 0,1 s contra la forma de onda antes de mezclar |
| Pico real que sube tras el AAC por encima de −1 dBTP | #004 (−0,8 con techo −1,0), #009 (−0,6 con techo −1,6) ; #010 con techo −2,4: −2,2 dBTP en el MP4 (correcto) | **PATRÓN-2** → techo del limitador −2,4 y medir siempre el MP4 (funcionó en #010) |
| Imagen que puede sugerir una causa no probada (el pozo «entrando» en la sala de la mina) | #009 fotos r3 | OBS-1 → el pozo se dibuja al lado de la sala (proximidad), revisado contra MSHA |
| **Fondo sonoro que se apaga en cada pausa** (la protección de palabras de `mix_00N.py` medía el margen desde 0,35 s antes de cada palabra, dentro del silencio, y hundía ambiente + efectos + 0,7× música) | medido en #002 (caída media 7,1 dB en las pausas), #003 (5,8), #004 (14,0), #005 (24,0), #006 (23,6), #007 v2 (28,6; 18/19 pausas cortadas). Lo detectó el usuario al escuchar #007 en el celular; corregido en `mix_007r.py` (el usuario lo aprobó de oído); **#008: 0 interrupciones medidas** | **PATRÓN-6 → corregido** |
| Cambio de pose de un cuadro dentro de una acción continua (agarrar, levantar, caer) | #009 («poses interpoladas»), #010 (4 en la toma del tiburón); **#011: 0** (rig LV-1 con canales continuos; queda el giro en espejo, fila siguiente) | **PATRÓN-2** → en vías de resolverse con LV-1 |
| Umbral discreto en un parámetro visual continuo (noche > 0,5) que produce saltos | #010 v1 | OBS-1 → X39 |
| Material de sombreador sin `DoubleSide` en una malla vista desde arriba (la malla desaparece) | #010 fotos r1 | OBS-1 |
| Código fuente del proyecto ausente del disco (tras un cambio de `.gitignore` para el push) | #010 (restaurado del commit `06f687ab`) | OBS-1 → respaldar `shorts-caricatura/` sin `node_modules`/`out` |
| Zoom de cámara redondeado (0,01) → saltos escalonados en toda la toma | #011 v1 | OBS-1 → X41 |
| Giro de personaje resuelto con un espejo de un cuadro (los marineros se dan la vuelta para huir) | #011 | OBS-1 (relacionado con «cambio de pose de un cuadro»: LV-1 tiene vistas, falta la transición de giro en el rig de producción) |
| Lapso día/noche con ciclos completos rápidos (parpadeo; riesgo de fotosensibilidad) | #012 v3 | OBS-1 → X44 |
| Cifras habladas que el ASR escribe en número desalinean las palabras («five thousand» → «$5 ,000») | #012 v1 | OBS-1 → X45 |
| Tercio inferior vacío en exteriores verticales (horizonte medio, suelo liso, banda desenfocada) | #013 fotos r1–r2 (mejorado, no resuelto) | OBS-1 → X48 |
| Objeto que desaparece de golpe al cambiar de dueño (caja cargada en el camión) | #013 v2 (detector de saltos) | OBS-1 → traspaso continuo |
| Personaje delante de la boca del arma / brazo que cruza la cara de otro | #013 fotos (oficial ante el cañón; protesta) | OBS-1 |
| Escala incoherente entre personas y equipos/estructuras (campana de 0,8 m frente a personas de 1,75 m; técnico más alto que una cámara de 2 m) | #015 fotos r6 (corregido antes del render gracias a E18) | OBS-1 (bajo REGLA E18) |
| Accesorio o golpe en la dirección contraria por el espejo del personaje (`flip`) | #015 fotos r1–r2 | OBS-1 → X50 |
| Margen de palabra bajo por SFX de respiración/burbujas sobre palabras débiles | #015 mezcla v1 («for» 5,1 dB) | OBS-1 → burbujas solo en las pausas |

## 5. Técnicas que funcionan (conservar)

| Técnica | Shorts | Nivel | Dónde está |
|---|---|---|---|
| Personaje plano con contorno ciruela, iluminado por la escena, con tinta en el mundo y desenfoque por toma | #001 | OBS-1 | `src/videos/melaza/` (`cardshade.ts`, `ink.ts`, `lensblur.ts`) |
| Primer plano del personaje atrapado en el material (reacción + entorno que lo envuelve) | #001 | OBS-1 | toma 8 de #001 (35–39 s) |
| Ironía en dos tiempos: «The company's fix?» / «Luckily… Unfortunately…» | #001 | OBS-1 | `GUION_EN.md` |
| Datos dudosos dichos con cautela («may have», «locals say») | #001 | OBS-1 | CANAL §9 |
| Estallido y efectos sincronizados con la palabra exacta | #001 | OBS-1 | `effects_en.py`, ANCHORS |
| Subtítulos en frases de 1–2 líneas con contorno del estilo de los personajes, fuera de las caras | #001 | OBS-1 | `Molasses.tsx`, `make_subs.py` |
| Mezclador que protege la voz por sección y por palabra | #001 | OBS-1 | `sonido/mix_en.py` |
| Transcripción Scribe para tiempos por palabra (coincidencia del 100 %) | #001 | OBS-1 | |
| Lanzador que nunca sobrescribe versiones | #001–#011 | PATRÓN-11 | `RENDERIZAR_TUS00N.bat` |
| Animación cronometrada por palabras (`T("palabra#n")`): la voz se puede cambiar sin rehacer tomas | #002, #003, #004 | PATRÓN-3 | `src/videos/synod/`, `src/videos/gimli/` (`story.ts` + `timing.ts`) |
| Uniones continuas entre tomas (`BLEND`) + desenfoque que sigue a la cámara | #002, #003, #004 (ahora también enfoque, sol y gradación: X17) | PATRÓN-3 | `story.ts`, `Synod.tsx`, `Gimli.tsx` |
| Luz y color por acto (7 presets) con velas/antorchas que hacen bloom | #002 | OBS-1 | `lights.ts`, `world.ts` |
| Edición de pausas selectiva (conserva las dramáticas) | #002, #003, #004 (sin tempo) | PATRÓN-3 | `sonido/edit_narration_00N.py` |
| Mezcla con prueba de celular y compresor por palabra (incluye música) | #002, #003, #004 | PATRÓN-3 | `sonido/mix_00N.py` |
| Validación real del render dentro del lanzador | #002–#011 | PATRÓN-10 | `scripts/validate_render.py` |
| Cámaras como funciones del tiempo que siguen a un objeto en movimiento (seguimiento del avión, grúa que acaba mirándolo) | #003 | OBS-1 | `src/videos/gimli/story.ts` (`P = V3 \| (t) => V3`) |
| Vehículo construido en código con interior habitable (cabina dentro del morro) para pasar de interior a exterior | #003 | OBS-1 | `src/videos/gimli/world.ts` (`makePlane`) |
| Silencio musical en el momento de la catástrofe (solo viento) antes de la frase clave | #003 | OBS-1 | `sonido/music_003.py`, `sfx_003.py` |
| Objeto-clave legible en primer plano (la nota del combustible se escribe y el error se rodea) | #003 | OBS-1 | `src/videos/gimli/cast.ts` (`slipDraw`) |
| Re-render parcial (`--frames=a-b`) + empalme verificado por diferencia de cuadro y detector de saltos, en vez de repetir el render completo | #003, #004 (3 tramos), #006 (290–330) | PATRÓN-3 | auditoría #003 §1 |
| Hook de instrumentos: primer plano del dato imposible en un objeto del mundo (altímetro 41000, alarma) → reacción de los personajes → plano exterior que revela la escala | #003 v3 | OBS-1 | `src/videos/gimli/story.ts` (`hook`, `altitude`) |
| Corte duro planeado en el instante de un fallo + cambio visible del entorno (pantallas que se apagan, luz que parpadea) | #003 v3 | OBS-1 | `powerout` en `story.ts`/`cast.ts`/`Gimli.tsx` |
| Público en primer plano detrás de una barrera física, con reacción individual (mira, señala, huye) | #003 v3 | OBS-1 | `HEROES` en `cast.ts` |
| Vehículo o barco construido en código como **un solo modelo con estados** (en servicio → abandonado con escarcha → oxidado), cambiando solo materiales: consistencia absoluta entre tomas | #004 | OBS-1 | `src/videos/baychimo/world.ts` (`makeShip`, `setCond`) |
| Paso del tiempo con luz en time-lapse (el sol barre durante «38 years» / «kept coming back») | #004 | OBS-1 | `lapseAt` en `story.ts`, `shotSun` en `world.ts` |
| Partículas de nieve que siguen a la cámara con densidad y viento por toma; ventisca y niebla como **evento** que mezcla dos luces según la densidad | #004 | OBS-1 | `snowMat`, `lightAt` en `world.ts`, `whiteAt` en `story.ts` |
| Motivo musical recurrente atado a la reaparición del sujeto (3 notas) + silencio musical en el giro | #003 (silencio), #004 (motivo + silencio) | PATRÓN-2 (silencio) / OBS-1 (motivo) | `sonido/music_004.py` |
| SFX sutiles por diseño (sin golpes ni barridos; limitador casi sin trabajar) y mejor margen por palabra | #004 | OBS-1 | `sonido/sfx_004.py`, `mix_004.py` |
| Reloj de torre con manecillas y sector de arco animados (objeto-hilo + portada) | #006 | OBS-1 | `src/videos/zanzibar/world.ts` (`clockAt` en `story.ts`) |
| Edificio por crujías con daño individual (oscurecer + derrumbe de plantas altas por umbral) | #006 | OBS-1 | `world.ts` (`bays`, `damageAt`) |
| Barcos de época en código desde un grabado (ILN 1896): casco extruido, chimeneas, palos, vergas, cañones; uno se escora y asienta | #006 | OBS-1 | `world.ts` (`hullGeo`, `buildShips`, `sinkAt`) |
| Golpe sonoro en el hueco sin voz tras la palabra (X21) | #005, #006, #007, #008 | PATRÓN-4 | `mix_006.py` |
| Marioneta articulada 2.5D: IK de dos huesos a objetos, cabeza continua, vista de espaldas automática, pupilas, cejas, bocas, vestuario fijo por personaje | #008 | OBS-1 | `src/videos/stardust/puppet.ts`, `cast.ts` (`puppet()`) |
| Texto del mundo que se escribe en vivo con el mismo horario que un sonido real (bloc + Morse) | #008 | OBS-1 | `story.ts` (`morseOf`, `lettersAt`), `sonido/shots008.py` |
| Silencio declarado: la música sale durante la palabra, un clic en el hueco sin voz, el ambiente sigue | #003, #004, #007, #008, #009, #010, #011 | PATRÓN-7 | `music_008.py`, `sfx_008.py`, `mix_008.py` |
| Estabilidad: plano cercano por toma, suelos separados ≥ 4 cm, caja de sombras fija por toma y alineada a su cuadrícula, efectos que leen la cámara de cada cuadro, mundo actualizado justo antes de dibujar cada capa | #003 v3 | OBS-1 | `world.ts`, `Gimli.tsx` |
| Marioneta con vistas reales por pose (3/4, perfil completo, frente; giro de cabeza limitado por la vista), correr, agacharse, cascos con lámpara | #009 | OBS-1 | `src/videos/peigneur/puppet.ts`, `castlooks.ts`, `CastSheet.tsx` |
| Superficie de agua polar con remolino (embudo, espiral, sedimento) + objetos que siguen la espiral (`surfY`, `spiral`) | #009 | OBS-1 | `peigneur/world.ts`, `sets_lake.ts` |
| Inserto-diagrama en corte transversal (cara pintada sin iluminar + galerías 3D detrás de huecos) | #009 | OBS-1 | `peigneur/sets_mine.ts` |
| Cinta de flujo (canal → lecho → cascada) con espuma que avanza | #009 | OBS-1 | `sets_lake.ts` (`flowMat`, `buildFlow`) |
| Fuente primaria muerta → copia archivada del mismo PDF (Wayback) + OCR local de escaneos | #009 | OBS-1 | `fuentes_009/` |
| Océano dinámico: malla polar que sigue a la cámara + oleaje direccional idéntico en GLSL y en JS (balsa, bote y restos flotan en las olas reales), espuma por cresta, estela de sol/luna, mancha de aceite | #010 | OBS-1 | `poonlim/world.ts` (`seaMat`), `story.ts` (`WAVES`, `seaH`, `raftPose`) |
| Balsa con desgaste paramétrico (tablas, sal, lona rota, algas, cabos) atado al día de la historia | #010 | OBS-1 | `poonlim/sets_sea.ts` (`makeRaft`, `animateSea`) |
| Luz mezclada en tiempo de ejecución entre dos presets (lapso día/noche, anochecer) | #010 | OBS-1 | `poonlim/world.ts` (`mixLight`, `lightOf`) |
| Objeto sostenido entre las dos manos (`span`) y objetos legibles en primer plano (resorte, anzuelo, bidón) | #010 | OBS-1 | `poonlim/puppet.ts` |
| Voz de ElevenLabs sin editar cuando la toma ya cumple duración y pausas | #010, #011 | PATRÓN-2 | `sonido/make_words_010.py` |
| Lenguaje visual LV-1 en producción: escena SVG pura por capas (fondo · medio · primer plano desenfocado) con paralaje por profundidad, rig LV-1 por piezas, personajes nuevos con el mismo sistema | #011 | OBS-1 | `shorts-caricatura/src/videos/halifax/` (`scene.mjs`, `people.mjs`, `sets.mjs`), kit `src/lv1/` |
| Hook en rebobinado: el resultado (columna) desde el cuadro 0 y la imagen «se recoge» hasta el barco en llamas en la palabra que introduce la causa | #011 | OBS-1 | `scene.mjs` (`shotA`) |
| Fotos de revisión en Chrome con la misma función que el render (≈1 s por foto) + hoja de reparto LV-1 | #011 | OBS-1 | `scripts/stills_011.mjs` |
| Reloj musical (pulsación que se acelera) hasta el evento + corte de música en el impacto + silencio declarado en la cifra de víctimas | #011 | OBS-1 | `sonido/music_011.py` |
| Emú articulado (cuerpo desgreñado, cuello emplumado detrás del pecho, IK de dos huesos con talón hacia atrás, 4 estados continuos) + bandada con comportamiento por ave | #013 | OBS-1 | `shorts-caricatura/src/videos/emu/sets.mjs` (`emu`), `scene.mjs` (`emuAt`, `flock`) |
| Vehículo como hilo visual que se va y vuelve sin vídeo invertido (gira fuera de cuadro) | #013 | OBS-1 | `scene.mjs` (`truckDrive`) |
| Silencio musical declarado en el momento del fracaso (ráfaga → «range.»), con viento, polvo y carrera | #013 | OBS-1 | `sonido/music_013.py` |

## 6. Referencias iniciales (complementan a los Shorts propios; no se sustituyen)

| Referencia | Qué aporta | Estado |
|---|---|---|
| `.claude/skills/shorts-animados-3d/referencias/BIBLIA_DE_ESTILO.md` (+ `STYLE_BIBLE_en.md`) | fórmula del guion, formato y estilo medidos en 20 Shorts de referencia | vigente; lo que choca con el canal lo resuelve CANAL |
| `…/referencias/reportes_en/*.md` (movimiento, profundidad, texturas, personajes, luz, contornos, color) | números de la referencia por área | vigente; usar para comparar cada Short por áreas |
| `…/referencias/cuadros/`, `…/referencias/hojas/` | cuadros para comparar el look lado a lado | vigente; solo para estudio |
| `referencias_usuario/How One Cart Stopped an Entire Army.mp4` | referencia aportada por el usuario | analizada 2026-11-21 → `AUDITORIAS/REFERENCIAS_USUARIO_ANALISIS.md` |
| `referencias_usuario/The Instinct That Makes You Crash.mp4` | referencia aportada por el usuario | analizada 2026-11-21 → mismo archivo |
| `referencias_usuario/canales_referencia/weird_little_facts/0{1,2}_*.mp4` (Weird Little Facts, español) | 3D integrado muy cercano a nuestro estilo; hook de resultado absurdo; micro-revelaciones; insertos-diagrama | analizadas 2026-11-24 → `AUDITORIAS/ANALISIS_COMPARATIVO_REFERENCIAS_2026.md` |
| `referencias_usuario/canales_referencia/comandante_porque/0{1,2}_*.mp4` (Comandante Porqué, español) | 2D plano, montaje ~1 s, documentos/mapas/calendarios, cierre circular + pregunta | analizadas 2026-11-24 → mismo archivo |

Las referencias sirven para estudiar ritmo, lenguaje visual, estructura y técnica. Nunca se copian guiones,
personajes, escenas, composiciones ni audio (CANAL §10).

## 7. Propuestas de regla pendientes de aprobación

Propuestas tras #002 (no aplicadas como reglas hasta que el usuario las apruebe):
1. **Cronometrar toda la animación por palabras** de la narración (no por segundos), para poder cambiar la voz sin
   rehacer tomas. Evidencia: #002 (OBS-1).
2. **Renderizar siempre con `--concurrency=2`** en este equipo. Evidencia: 2 renders detenidos por memoria (PATRÓN-2).
3. **Uniones sin fundido = movimiento continuo** desde el último encuadre (nunca un corte de salto). Evidencia: #002
   (5 → 0 cortes de salto).

Actualización tras #003 (siguen pendientes de aprobación):
- La propuesta 1 y la 3 pasan a PATRÓN-2 (funcionaron también en #003).
- La propuesta 2 se corrige: **`--concurrency=1`** (en #003 el sistema detuvo un render incluso con 2; con 1 terminó).
  Evidencia: PATRÓN-3 de renders detenidos.
Decisión del usuario (2026-11-22): las propuestas de concurrencia 1, medición por trayectoria y presupuesto de
palabras **quedan como hipótesis/experimentos (X15)**, no como reglas, hasta tener más evidencia.
4. **Medir la cámara por trayectoria** (desde `story.ts`) además de la imagen, y fijar ambas en el estándar E5.
   Evidencia: X10 (OBS-1, HIPÓTESIS).
5. **Presupuesto de palabras por voz:** palabras ≤ (49 s) × (p/s natural de la voz) × 1,05 antes de gastar créditos;
   con Brad ≈ 120 palabras. Evidencia: #003 (OBS-1).

Tras #004 (propuestas de Claude, **pendientes de aprobación**; no se aplican como reglas):
6. **Continuidad total en las uniones BLEND** (X17): lo que no sea la cámara no puede cambiar en la unión. Evidencia: #004 (OBS-1).
7. **Proyección al encuadre 9:16 antes de las fotos** (X16). Evidencia: #004 (OBS-1).
8. **Nunca correr otra tarea pesada durante un render** (añadido a X15a). Evidencia: PATRÓN-4 de renders detenidos.

Tras #006 (propuestas de Claude, **pendientes de aprobación**; no se aplican como reglas):
9. **Presupuesto de palabras con Brad ~105–110** y la última frase escrita como prescindible (X18, X24). Evidencia: PATRÓN-3 de tomas lentas.
10. **Objeto-hilo narrativo** visible en el hook, en el medio y en el cierre (X23). Evidencia: #005 (casquillo), #006 (reloj) → PATRÓN-2 en diseño, sin medición de retención.

Tras la revisión de audio de #007 (2026-11-24; propuestas de Claude, **pendientes de aprobación y de la escucha del usuario**):
11. **Fondo continuo:** música y ambiente nunca desaparecen en las pausas; ducking suave ligado a la frase (música −3 dB,
    ambiente −2 dB, ataque 150 ms, recuperación 800 ms, sin liberar en pausas < 0,7 s); protección de palabras solo donde
    la voz suena y con tope (música ≤ 2, ambiente ≤ 3, efectos ≤ 12 dB). Base: `sonido/mix_007r.py`. Evidencia: PATRÓN-6.
12. **QA de continuidad obligatoria:** `sonido/compare_audio_007r.py` (o su versión genérica) en cada Short: 0 pausas con
    caída del fondo ≥ 10 dB y 0 % del relato con la mezcla < −50 dBFS, salvo silencios artísticos declarados.
13. **Pausas de la voz:** 0,15–0,20 s dentro de una frase, 0,22–0,30 s entre frases, 0,40–0,55 s solo en giros con
    intención (puntos suspensivos, hueco para un efecto). Evidencia: #007 revisado (OBS-1).

Tras #008 (propuestas de Claude, **pendientes de aprobación**; no se aplican como reglas):
14. **Control de continuidad del fondo** (X33) dentro del lanzador de cada Short. Evidencia: #007 revisado + #008.
15. **Personas articuladas, con los gestos con objetos vistos de perfil** (X32). Evidencia: #008 (OBS-1).
16. **Presupuesto de palabras con Brad ~100–105** (104 → 46,2 s sin tempo). Evidencia: X18 PATRÓN-4.

Tras #009 (propuestas de Claude, **pendientes de aprobación**; no se aplican como reglas):
17. **Puerta de pruebas de personajes obligatoria** antes de producir tomas (X34). Evidencia: #009 (OBS-1) + pedido del usuario para #009.
18. **Techo del limitador −2,4 dB y medición del MP4** (no del WAV) para el pico real. Evidencia: PATRÓN-2.
19. **Revisión de palabras < 0,1 s** del ASR contra la forma de onda antes de mezclar. Evidencia: #009 (OBS-1).
20. **Techo de ~114 palabras con Brad** para ≤ 49 s sin tempo (X18 PATRÓN-5).

Tras #010 (propuestas de Claude, **pendientes de aprobación**; no se aplican como reglas):
21. **Parámetros visuales continuos dentro de una toma** (X39). Evidencia: #010 (OBS-1) + detector de saltos.
22. **Transiciones entre poses de las marionetas** (poses intermedias de 4–8 cuadros) antes de la próxima escena de acción. Evidencia: PATRÓN-2.
23. **Respaldo del código fuente de `shorts-caricatura/`** fuera de `.gitignore` (sin `node_modules`/`out`) o en otro repositorio. Evidencia: #010 (OBS-1, el código casi se pierde).
24. **Narración sin editar cuando la toma cumple** (duración ≤ 50 s y pausas 0,4–0,6 s entre frases). Evidencia: #010 (OBS-1).

Tras #011 (observación del USUARIO, 2026-12-05; **propuesta visual pendiente de evaluación**, no es regla ni cambia LV-1):
25. **Narices menos prominentes.** El usuario aprobó el #011, pero las narices de los personajes le parecen demasiado grandes.
    - **Evaluación prevista en el #012:** una sola hoja comparativa, variante A (nariz LV-1 actual) contra variante B (nariz
      moderadamente menos prominente). Todo lo demás queda igual: cabeza, ojos, boca, contorno, paleta, cuerpo, vestuario y
      expresiones.
    - **Sin aprobación expresa del usuario:** la variante B no entra en producción, y no se tocan E0, E1 ni el kit LV-1 congelado.
    - Si se aprueba, se aplica como parámetro del personaje en la copia de producción, documentado como posible LV-1.1 o LV-2.
    - Evidencia: #011 (OBS-1, opinión del usuario).
    - **2026-12-06 (#012):** hoja A/B entregada (`output/the_unlikely_show_012_nose_AB_sheet.png`; Ann, marido, casera, abogado,
      aviador y granjero en ¾, frente y otra expresión). La B escala la misma pieza ~0,8 sobre su raíz, solo en la copia de
      producción de `people.mjs` (opción `noseB`). El #012 usa la **A**. Pendiente de la decisión del usuario.
    - **2026-12-11 (cierre #012):** el usuario dice que la **A** sigue siendo demasiado grande y estrambótica y **no aprueba la B**;
      pide una nariz claramente más sutil. Evidencia: **PATRÓN-2** (#011 y #012, opinión del usuario). Sigue sin ser regla.
    - **2026-12-11 (#013, fase 1):** propuesta **C** (`output/the_unlikely_show_013_nose_refinement_sheet.png` + `_notes.md`): dibujo
      nuevo, no un escalado — puente que empieza bajo los ojos, ~0,4 del área de A de frente y en 3/4, proyección de perfil ~0,4,
      fosas simplificadas, color mezclado 45 % hacia la piel, contorno interior más fino. Estudio aislado en
      `shorts-caricatura/src/videos/emu/nose_study/`. **No se usa hasta que el usuario la apruebe**; si se aprueba, candidata a
      LV-1.1 (solo la nariz), sin tocar LV-1.
    - **2026-12-11 (#013, producción):** el usuario **aprobó la C para el #013** y se aplicó a todos los personajes (X46). No se declara LV-1.1
      estándar del canal: decisión pendiente tras revisar el resultado final.
    - **2026-12-11 (cierre):** el usuario aprobó la C **para todos los Shorts desde el #014** → REGLA E17. Propuesta cerrada.
26. **Dos medidas del margen por palabra y el pico medido en el MP4.**
    - Los informes deben decir siempre la etapa (WAV o MP4) y el método del margen: ventana de 400 ms o ventana de la palabra.
    - Las comparaciones entre Shorts solo valen con el mismo método.
    - Evidencia: #011 (OBS-1; reconciliación `output/the_unlikely_show_011_halifax_explosion_audio_reconciliation.md`).

Tras el cierre de #012 (observaciones del USUARIO, 2026-12-11; **no son reglas**, nivel indicado):
27. **Repertorio de acciones y cuerpo completo.** El usuario quiere más acciones, movimiento de cuerpo completo, gestos y expresiones,
    interacción con objetos, naturalidad de posturas y secundarios con movimiento propio. La auditoría #012 §6.1 ya lo señalaba
    (grupos de pie que gesticulan con un brazo). Evidencia: **PATRÓN-2** (auditorías #011 §6 y #012 §6 + opinión del usuario).
    Aplicación en #013: lista de acciones nuevas en la preproducción §11 (carrera de animales, rodilla en tierra, bajar de un
    vehículo, cargar entre dos, apuntar, contar dinero, protesta con acciones distintas).
28. **Anatomía y proporciones, iluminación, riqueza de escenarios, transiciones, cámara y hook**: el usuario pide seguir mejorándolos.
    Evidencia: OBS-1 (opinión del usuario tras #012; sin defecto medido concreto). Se revisarán en la auditoría #013 con fotos.

## 7b. Mapa editorial aprobado (decisión del usuario, 2026-11-23)

**Identidad editorial:** **"Wait… this actually happened?"** — historias reales y verificables, sorprendentes o
difíciles de creer, comprensibles sin mucho contexto, visuales, con curiosidad desde el primer segundo, completas en
35–50 s, para una audiencia global de habla inglesa. **De cualquier país, época o tema** (no solo EE. UU.). Es una
brújula, no una fórmula rígida: se puede experimentar con historias diferentes.

| Short | Historia aprobada | Hook / concepto |
|---|---|---|
| #005 | Accidente del misil Titan II, Damascus, Arkansas (1980) | «A dropped tool blew up a nuclear missile.» |
| #006 | Anglo-Zanzibar War (1896) | «The War That Lasted 38 Minutes.» |
| #007 | Project Pigeon | «The U.S. military built a missile steered by pigeons.» |
| #008 | Star Dust (1947) | «This plane vanished in 1947. The mountain gave it back.» |
| #009 | Lake Peigneur (1980) | «This lake disappeared into a hole.» |
| #010 | Poon Lim | «He survived 133 days alone on a raft.» |

- Aprobadas: no se sustituyen sin autorización del usuario. #006–#010 se investigan cuando les toque.
- **Ideas reservadas** (sin número): Halifax Explosion 1917 (verificar la comparación «antes de las armas nucleares»),
  Harrison Okene 2013 (~60 h en una bolsa de aire; hay grabaciones del rescate), Flight 19 (y el avión de rescate).
- Detalle y estados: `REGISTRO_DE_IDEAS.md`.

**Horario de publicación (decisión del usuario, 2026-11-24; sustituye YouTube 19:30):** zona `America/Bogota` (UTC-5); **YouTube Shorts 12:00**, **TikTok 15:00** (exactamente 3 h después). Registrado en CANAL §12c. Claude nunca publica ni programa.

**Preferencias de audio del usuario (2026-11-23):** el audio de **#002 y #004 es el estándar**. #003 v3 mejoró la imagen,
pero sus efectos eran demasiado intensos y la voz sonaba algo distinta. → Voz Brad con los mismos ajustes que #002,
efectos sutiles y breves (nivel #004), la voz siempre dominante.

## 8. Retirado

Ninguno.

## Registro de cambios

- 2026-12-16 (cierre #016) — **#016 aprobado y publicado por el usuario** (confirmado el 16-dic-2026; fecha exacta de publicación y plataforma no
  especificadas). Nota 7,9/10, mediciones, guion y MP4 sin cambios. Sin aprendizajes ni reglas nuevas.

- 2026-12-15 — Incorpora #016 (`AUDITORIAS/SHORT_016_AUDITORIA.md`, 7,9/10; producido, pendiente de revisión del usuario). Guion V2 consolidado por el usuario y
  aprobado por Claude por delegación expresa. E18 aplicada desde el diseño: 3 errores propios corregidos antes del render (mula reciclada como caballo,
  edificios a escala de juguete, diputados ilegibles → plano a otra escala). X18 (PATRÓN-11), X21 (PATRÓN-7), X41 (PATRÓN-6), X50 (PATRÓN-2); X53–X56 nuevos
  (HIPÓTESIS). Sin reglas nuevas. Sin cambios en LV-1, E0, E1, E17, E18 ni en `src/Root.tsx` (entrada propia `src/index016.ts`).

- 2026-12-14 (cierre #015) — **#015 aprobado por el usuario**; publicación prevista el 15-dic-2026 (sin confirmar). Valoración general: «un buen video», seguir mejorando
  en todos los aspectos (observación general, no es regla). Nota 8,1/10 y mediciones sin cambios. Sin reglas nuevas.

- 2026-12-14 — Incorpora #015 (`AUDITORIAS/SHORT_015_AUDITORIA.md`, 8,1/10; producido; aprobado después por el usuario): primera producción con E18 aplicada desde el
  diseño (3 incoherencias de escala corregidas antes del render); paradoja a 0,46 s (la racha de paradoja tardía se rompe); X13 (PATRÓN-6), X18 (PATRÓN-10),
  X21 (PATRÓN-6), X34 (PATRÓN-5), X41 (PATRÓN-5); X50–X52 nuevos (HIPÓTESIS); 3 errores nuevos (OBS-1). Sin reglas nuevas. Sin cambios en LV-1, E0, E1, E17.

- 2026-12-11 (cierre #014) — **#014 aprobado por el usuario; pendiente de publicación** (8,2/10 sin cambios). Observación directa del usuario: escena
  urbana ≈ 00:08–00:12 con escala, contacto y profundidad incoherentes entre peatones y coches → **nueva REGLA E18** (aprobada por el usuario).
  Sin cambios en LV-1, E0, E1 ni E17.

- 2026-12-11 — Incorpora #014 (`AUDITORIAS/SHORT_014_AUDITORIA.md`, 8,2/10): primera producción con E17 (nariz C); X18 (PATRÓN-9), X21 (PATRÓN-5),
  X41 (PATRÓN-4), X49 (PATRÓN-2 en diseño) con datos de #014; paradoja tardía → PATRÓN-6. Sin reglas nuevas.

- 2026-12-11 (#014, revisión consolidada) — guion V2 del #014 en revisión; geometría estructural corregida en la investigación (seis módulos de
  ocho pisos); notas antiguas sobre la nariz C marcadas como estado previo a E17. Sin reglas nuevas.

- 2026-12-11 (revisión #013) — #013 **producido y aprobado por el usuario; pendiente de publicación** (fecha y plataforma sin confirmar).
  Observación visual del usuario sobre la oficina del periódico (≈ 00:28–00:30) → X49 (OBS-1). Sin reglas nuevas.

- 2026-12-11 — **Nueva REGLA E17 (aprobada por el usuario): la nariz C es el estándar de todos los Shorts desde el #014** (LV-1.1, solo la nariz).
  Propuesta 25 cerrada. Sin cambios en E0/E1 ni en el kit congelado.

- 2026-12-11 (cierre #013) — **#013 aprobado por el usuario** («perfecto»), incluida la nariz C en el vídeo; lo publicará el usuario.
  Se mantiene sin declarar LV-1.1 como estándar: la nariz C para el #014 requiere la decisión expresa del usuario. Sin reglas nuevas.

- 2026-12-11 — Incorpora #013 (`AUDITORIAS/SHORT_013_AUDITORIA.md`, 8,1/10), primera producción con la **nariz C** (aprobada solo para este
  Short): X18 (PATRÓN-8), X21 (PATRÓN-4), X34 (PATRÓN-4), X40/X41 (PATRÓN-3), X42/X45 (PATRÓN-2) con datos de #013; X46–X48 nuevos (nariz C,
  módulo de poses de cuerpo completo, tercio inferior en exteriores verticales), HIPÓTESIS; paradoja tardía → PATRÓN-5; 3 errores nuevos y
  3 técnicas nuevas (OBS-1). Sin reglas nuevas. Sin cambios en auditorías anteriores.

- 2026-12-11 — **Cierre del #012:** aprobado y **publicado por el usuario** (plataforma y fecha no registradas; resultado «muy bueno»;
  la nota 8,1/10 y las mediciones no cambian; MP4 verificado sin cambios). Propuesta 25 (narices) → PATRÓN-2: la A no satisface y la B
  no se aprueba; propuesta C en el #013. Observaciones del usuario 27 (repertorio de acciones, PATRÓN-2) y 28 (iluminación, escenarios,
  transiciones, cámara, hook; OBS-1). Fase 1 del #013 (investigación, guion V1, nariz C). Sin reglas nuevas.

- 2026-12-06 — Incorpora #012 (`AUDITORIAS/SHORT_012_AUDITORIA.md`, 8,1/10), segundo Short en LV-1: X40 (LV-1 nativo en Remotion)
  y X41 (precisión y empuje de la cámara) → PATRÓN-2 (#011 + #012: render de ~2 min, cámara 84,2 % / 84,1 %); X42–X45 nuevos
  (sin cambios de vista dentro del plano, interiores por capas, lapsos con luz limitada, tiempos con Whisper + forma de onda),
  HIPÓTESIS; 2 errores nuevos (OBS-1); propuesta 25 con la hoja A/B entregada (pendiente). Brad: 104 palabras en 39,8 s (2,6 p/s,
  frases cortas) → dato para X18. ElevenLabs: el contador pasó de 0 a 584 con el #012; los 682 del #011 nunca aparecieron.
  Sin reglas nuevas. Sin cambios en auditorías anteriores.

- 2026-12-05 (cierre #011) — Revisión humana del #011: **aprobado por el usuario**. Mejora notable en la animación de personajes;
  el usuario ve potencial en LV-1; las narices le parecen demasiado prominentes → propuesta 25 (pendiente, comparación A/B en el #012).
  Reconciliación del audio del #011: −2,2 dBTP es el MP4 y −2,6 el WAV; margen mínimo 8,7 dB (ventana de la palabra) frente a
  6,9 dB (400 ms) → propuesta 26.
  Créditos de ElevenLabs: el contador de la cuenta sigue en 0 tras la generación de 682 créditos; se planifica de forma prudente
  (auditoría #011 §12b).
  Sin reglas nuevas.

- 2026-12-05 — Incorpora #011 (`AUDITORIAS/SHORT_011_AUDITORIA.md`, 8,1/10), **primer Short en el lenguaje visual LV-1** (E16):
  X7, X13 (PATRÓN-5), X18 (PATRÓN-7), X21 (PATRÓN-3), X22 (PATRÓN-4), X23, X26, X27, X33 (PATRÓN-4), X34 (PATRÓN-3) con datos de #011;
  X40 (LV-1 nativo en Remotion) y X41 (precisión y empuje de la cámara 2D) nuevos, HIPÓTESIS; cambio de pose de un cuadro → 0 en #011;
  2 errores nuevos (OBS-1: zoom redondeado, giro en espejo); 4 técnicas nuevas; voz sin editar → PATRÓN-2. Sin reglas nuevas.
  Sin cambios en auditorías anteriores.

- 2026-12-03 — **Fase de desarrollo visual cerrada.** El usuario aprobó E1 (Voigt D: hoja maestra, rig, pruebas de giro
  e interacción con la gorra). Nuevo estándar **E16: lenguaje visual congelado LV-1** (`piloto_visual/LENGUAJE_VISUAL_V1_CONGELADO.md`;
  169 archivos fijados en `piloto_visual/CONGELADO_V1.sha256`, solo lectura). Pointer añadido en CANAL §4 y `CLAUDE.md`.
  El piloto de 9 s previsto tras E1 no se hizo. Pendiente: ruta técnica de LV-1 en `shorts-caricatura/` (decisión del plan de #011).
  Sin cambios en auditorías anteriores.

- 2026-12-01 — Incorpora #010 (`AUDITORIAS/SHORT_010_AUDITORIA.md`, 8,2/10): X7, X13 (PATRÓN-4), X18 (PATRÓN-6: Brad 2,04–2,46 p/s), X22 (PATRÓN-3), X23, X26, X27, X29, X32 (PATRÓN-3), X33 (PATRÓN-3), X34 (PATRÓN-2), X35 (PATRÓN-2), X36 con datos de #010; X37–X39 nuevos (tiempo con luz, plano sobre el hombro calculado, parámetros continuos), HIPÓTESIS; paradoja tardía → PATRÓN-4; personas pequeñas → PATRÓN-6; cámara que atraviesa objetos → PATRÓN-4; cambio de pose de un cuadro → PATRÓN-2; 3 errores nuevos (OBS-1, incl. el código fuente ausente); 5 técnicas nuevas; propuestas 21–24 pendientes. Sin cambios en auditorías anteriores.

- 2026-11-30 — Incorpora #009 (`AUDITORIAS/SHORT_009_AUDITORIA.md`, 8,1/10): X18 → PATRÓN-5; X23/X26–X29 con datos de #009; X32 → PATRÓN-2; X33 → PATRÓN-2; X34–X36 nuevos (puerta de pruebas, agua con remolino, análisis VidIQ), todos HIPÓTESIS; personas pequeñas → PATRÓN-5; cámara que atraviesa objetos → PATRÓN-3; pico real tras AAC → PATRÓN-2; fuente secundaria errónea → PATRÓN-2; 2 errores nuevos (OBS-1); 6 técnicas nuevas; propuestas 17–20 pendientes. Nuevo flujo de metadatos (decisión del usuario): YouTube por VidIQ, Claude prepara el brief factual y el paquete de TikTok. Sin cambios en auditorías anteriores.

- 2026-11-26 — Incorpora #008 (`AUDITORIAS/SHORT_008_AUDITORIA.md`, 7,8/10): X18, X23, X26–X29 con datos de #008; X32 (marionetas articuladas) y X33 (control de continuidad) nuevos, HIPÓTESIS; fondo que se apaga → corregido; guion largo → PATRÓN-4 con matiz; nubes/niebla que lavan → PATRÓN-2; 3 errores y 3 técnicas nuevas; propuestas 14–16 pendientes. Sin cambios en auditorías anteriores.

- 2026-11-24 — Revisión de audio de #007 a petición del usuario (`output/the_unlikely_show_007_project_pigeon_AUDIO_REVISED_informe.md`): causa principal = protección de palabras de la mezcla que apagaba el fondo en las pausas (PATRÓN-6, presente desde #002); pausas de la voz 0,33 → 0,25 s de media; 18 → 0 interrupciones. Propuestas 11–13 pendientes de aprobación.
- 2026-11-24 — Benchmark de 3 canales (RicksClips, Weird Little Facts, Comandante Porqué; 6 videos) → `AUDITORIAS/ANALISIS_COMPARATIVO_REFERENCIAS_2026.md`. X26–X31 nuevos, todos HIPÓTESIS (no se cambia ninguna regla). Referencias añadidas a §6.

- 2026-11-24 — Incorpora #006 (`AUDITORIAS/SHORT_006_AUDITORIA.md`, 7,5/10): X17, X18, X20, X21, X22 con datos de #006 (X17 → PATRÓN-3; X20, X21, X22 → PATRÓN-2); X23–X25 nuevos (HIPÓTESIS); guion largo para la voz → PATRÓN-3; paradoja tardía → PATRÓN-3; personajes pequeños → PATRÓN-4; 2 errores nuevos (OBS-1); 4 técnicas nuevas; propuestas 9–10 pendientes; nuevo horario de publicación (decisión del usuario). Sin cambios en auditorías anteriores.

- 2026-11-23 — **Nuevo estándar E15: portada personalizada obligatoria** (decisión del usuario). Integrado en `CLAUDE.md`, `SKILL.md` y `CANAL_THE_UNLIKELY_SHOW.md` (§11 paso 12b, §12 y §12b nuevo). Primera aplicación: dos propuestas para #005, ya terminado; el MP4 no se ha tocado. Las auditorías anteriores no se han modificado: #001–#005 se produjeron sin este requisito. Detalle en `AUDITORIAS/SHORT_005_PORTADA.md`.

- 2026-11-23 — Mapa editorial #005–#010 aprobado por el usuario, identidad «Wait… this actually happened?», 3 ideas reservadas y preferencia de audio #002/#004 (§7b). Sin cambios en auditorías anteriores.
- 2026-11-22 — Incorpora #004 (`AUDITORIAS/SHORT_004_AUDITORIA.md`): X7, X10, X12, X13, X14 y X15 con datos de #004 (X10, X12, X13 y X14 → PATRÓN-2); X16–X19 nuevos (HIPÓTESIS); renders detenidos por memoria → PATRÓN-4; paradoja verbal tardía → PATRÓN-2; 3 errores nuevos (OBS-1); 5 técnicas nuevas; propuestas 6–8 pendientes de aprobación.

- 2026-11-21 — Creación. Incorpora la auditoría #001 (`AUDITORIAS/SHORT_001_AUDITORIA.md`).
- 2026-11-21 — Incorpora #002 (`AUDITORIAS/SHORT_002_AUDITORIA.md`) y el análisis de las referencias del usuario;
  X1 con muestras, X7 con datos, X8–X9 nuevos; 3 patrones (PATRÓN-2); 3 propuestas de regla en §7.
- 2026-11-21 — #002 terminado (v3 validado). X1 cerrado: el usuario eligió «Hey Its Brad» para el plan gratuito (E14
  cumplido). Lección de proceso: relanzar renders largos solo con autorización y con `--concurrency=2`.
- 2026-11-22 — Revisión mayor v3 de #003 tras la revisión humana del usuario (auditoría §12): X13–X15 nuevos
  (detector de saltos aislados, comprobación de cámaras por código, propuestas de Claude registradas como hipótesis
  por decisión del usuario); fundidos con salto → PATRÓN-2; 6 errores nuevos (OBS-1); 4 técnicas nuevas (OBS-1).
- 2026-11-21 — Incorpora #003 (`AUDITORIAS/SHORT_003_AUDITORIA.md`): X7 con datos de #003, X9 → PATRÓN-2, X10–X12
  nuevos (métrica de cámara por trayectoria; resultados de los 2 experimentos aprobados); renders detenidos por
  memoria → PATRÓN-3; personajes pequeños en exteriores → PATRÓN-2; 5 técnicas nuevas (OBS-1); propuestas de regla
  actualizadas (concurrencia 1, medición por trayectoria, presupuesto de palabras por voz).
