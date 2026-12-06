# The Unlikely Show #011 — Informe de preproducción (fase 1)

> **Estado final (nota añadida el 2026-12-05):** el usuario aprobó la ruta editorial (2026-12-04) que **asignó Halifax al #011**;
> el guion pasó por v2 y v3, la **v3 se aprobó y se produjo** (`the_unlikely_show_011_halifax_explosion.mp4`) y el Short fue
> **aprobado por el usuario el 2026-12-05**. Lo de abajo es el informe de la fase 1 tal como se entregó. Las afirmaciones
> «slow», «bump», «barely moving», «sin bandera de advertencia» y «gritos no oídos» quedaron **descartadas** (ver la nota de
> `../INVESTIGACION_011_HALIFAX_EXPLOSION.md`).

- **Fecha:** 2026-12-04. **Estado (en la fase 1):** propuesta para revisión. **Nada generado, renderizado, publicado ni confirmado en git.**
- **Historia recomendada:** Halifax Explosion (I-029) — **no asignada**: la decisión es del usuario; `REGISTRO_DE_IDEAS.md` sin cambios.
- Documentos: `../INVESTIGACION_011_HALIFAX_EXPLOSION.md` · `the_unlikely_show_011_halifax_explosion_script.md`.

---

## 1. Estado del repositorio

| Comprobación | Resultado |
|---|---|
| Carpeta | `C:/Users/User/Desktop/TheUnlikelyShow` (raíz del repositorio) |
| Remoto `origin` | `https://github.com/SantiagoLeonE/TheUnlikelyShow.git` (fetch y push) ✔ |
| Rama / HEAD | `main` / `14c6f849` «feat: Se agrego el video piloto para poder empezar con la producción de shorts» |
| Cambios locales previos | solo `m .claude/skills/shorts-animados-3d` (submódulo con contenido modificado, preexistente); no se tocó |
| Archivos nuevos de esta fase | `INVESTIGACION_011_HALIFAX_EXPLOSION.md`, `output/the_unlikely_show_011_preproduction.md`, `output/the_unlikely_show_011_halifax_explosion_script.md` |
| LV-1 | `sha256sum -c piloto_visual/CONGELADO_V1.sha256` limpio en la última comprobación; E0/E1 no se tocaron |

## 2. Documentación revisada

`CLAUDE.md` · `SKILL.md` · `CANAL_THE_UNLIKELY_SHOW.md` (§1–§14) · `piloto_visual/LENGUAJE_VISUAL_V1_CONGELADO.md` ·
`MEMORIA_EVOLUTIVA_CANAL.md` (E1–E16, R1–R9, X1–X39, errores, técnicas, propuestas 1–24, mapa editorial) ·
`REGISTRO_DE_IDEAS.md` (completo) · `HISTORIAL_SHORTS.md` (#009, #010) · auditorías #008 (§6, §7, §12), #009 (§6, §7, §12),
#010 (completa) · #010: guion, notas de portada, índice de la investigación.

Lo que más pesa para el #011 (y cómo se aplica: tabla «Aprendizajes aplicados» del guion):
1. **#010 §6.1**: el tiburón eran poses clave sin transición (4 saltos). → el rig LV-1 anima canales continuos; prohibido
   cambiar una pose en un cuadro salvo los cambios de vista declarados.
2. **Paradoja tardía por cifras** (PATRÓN-4). → primera frase sin números.
3. **Personas pequeñas en planos abiertos** (PATRÓN-6). → planos abiertos solo para escala.
4. **Cámara que atraviesa objetos** (PATRÓN-4). → proyección de recorridos y comprobación por código (X14/X16).
5. **Margen de palabra 5,6 dB** (#010). → el golpe va en el hueco después de la palabra (X21), objetivo ≥ 6 dB.
6. **Brad 2,04–2,46 p/s** (X18, PATRÓN-6). → 114 palabras con una frase prescindible (X24).

## 3. ElevenLabs — verificación (solo lectura, 0 créditos)

| Comprobación | Resultado |
|---|---|
| Nombre de la variable | `ELEVENLABS_API_KEY` (no existen `ELEVEN_API_KEY` ni `XI_API_KEY`) |
| Variable persistente de usuario (Windows) | **presente** |
| Variable persistente de máquina (Windows) | **ausente** |
| Proceso actual de Claude Code | **presente e idéntica** a la de usuario (comparación interna, sin mostrar el valor) → el proceso heredó la clave nueva |
| `GET /v1/user` con la clave del entorno | **200** (autenticación correcta) · usuario: hash `5c9d6638` (SHA-256 del `user_id`, 8 caracteres) |
| `GET /v1/user/subscription` | **200** · `tier: free` · `status: free` · `character_count: 0` · `character_limit: 10000` · `voice_slots_used: 0 / 3` · `billing_period: monthly_period` · sin factura |
| Fecha de renovación | `next_character_count_reset_unix` = 2025-04-04 01:45 UTC → **fecha pasada**: el campo no es fiable en una cuenta sin uso; la fecha real se sabrá tras la primera generación |
| «Créditos» | la API **no devuelve un campo de créditos**: devuelve caracteres (`character_count/limit`). En el plan gratuito, la voz `eleven_v4` consume ≈ 1 crédito por carácter (estimación gratuita del 2026-12-03: 103 caracteres → 103 créditos) |
| Conector MCP (`elevencreative`) | credencial **independiente** (OAuth, sin clave en archivos; reautenticado por el usuario con `/mcp` el 2026-12-03). `account_get_usage`: 0 / 10.000, **misma marca de renovación al segundo** que la API → **la clave del entorno y el conector apuntan a la misma cuenta** (indicio fuerte: la API no expone un identificador común para compararlo directamente) |
| ¿Coherente con los 128 créditos? | **Sí, explicado:** los 128 eran de la cuenta antigua, a la que el conector seguía conectado hasta la reautenticación del 2026-12-03. Desde entonces ambas vías muestran la cuenta nueva |
| Voz | «Hey Its Brad» (`Dslrhjl3ZpzrctukrQSN`) disponible en la cuenta (biblioteca) |
| Coste previsto del #011 | 679 caracteres → ≈ 680 créditos (una generación) de 10.000 |

## 4. Selección editorial — comparación de las tres reservadas

| Criterio (1–10) | Halifax Explosion (I-029) | Harrison Okene (I-030) | Flight 19 (I-031) |
|---|---|---|---|
| 1. Fuerza del hook | 9 «A slow bump caused this explosion.» | 9 «He was found alive inside a sunken ship.» | 8 «Five planes vanished. Then the rescue plane did too.» |
| 2. Comprensión inmediata | 9 | 9 | 7 (navegación, «Triángulo») |
| 3. Sorpresa / contradicción | 9 choque lento → ciudad arrasada; la gente se acercó a mirar | 9 | 7 la parte «misteriosa» tiene explicación oficial |
| 4. Potencial narrativo 35–50 s | 9 cadena causa-efecto completa + giro final (árbol) | 7 situación casi estática (60 h a oscuras) | 7 |
| 5. Potencial visual | 10 puerto, barcos, fuego, explosión, ventisca, tren, árbol | 7 interior inundado y oscuro, un solo espacio | 8 aviones, mar, noche |
| 6. Fuentes fiables | 9 Parks Canada, Maritime Museum, NS Archives, gobierno de NS, Guinness, registro de patrimonio | 7 prensa (ABC, CBS, Global) + empresa DCN; cifras 60/62/72 h | 8 informe de la Navy, NHHC H-Gram 057 |
| 7. Claridad de hechos y desenlace | 8 cifras de víctimas y carga con rangos (se usan redondeadas) | 7 | 5 desenlace abierto («cause unknown») |
| 8. Acciones con personajes | 8 marineros, multitud, socorristas, ferroviarios | 5 un hombre quieto, buzos | 6 pilotos sentados en cabinas |
| 9. Originalidad frente a #008–#010 | 9 desastre urbano histórico, tono de gratitud | 4 **otra supervivencia** justo después de #010 | 3 **otro misterio aéreo** como #008 |
| 10. Riesgo de mito (10 = bajo) | 7 «la mayor explosión antes de la bomba» circula como dogma → se excluye | 7 persona viva, video famoso del rescate (solo estudio) | 4 el «Triángulo de las Bermudas» contamina todo |
| **Total /100** | **87** | **71** | **63** |

**Recomendación:** **Halifax Explosion** para el #011. Confirma la hipótesis del usuario con datos:
- Es la única de las tres que cambia de categoría respecto a #008 (misterio aéreo) y #010 (supervivencia).
- Tiene una cadena causal completa y visible (choque → fuego → deriva → explosión → socorro → gratitud).
- Termina con un dato cálido, verificable y de actualidad (el árbol de Boston Common se enciende cada diciembre).
- Rigor: los hechos que usa el guion están respaldados por fuentes institucionales leídas directamente; lo discutido se
  dejó fuera.

No se propone otra idea del registro: ninguna supera a Halifax en esta matriz sin repetir categoría (Pig War y Citicorp siguen
como candidatas para más adelante).

**Riesgo editorial a vigilar:** es una tragedia con ~2.000 muertos. El tono propuesto es sobrio: no se muestran víctimas ni
heridas, el número se dice una vez y en silencio musical, y el remate es la ayuda y la gratitud, no el espectáculo.

**Calendario:** el 6-dic-2026 es el 109.º aniversario (pasado mañana). La producción completa no conviene apurarla para esa
fecha. El árbol de Boston Common se enciende a principios de diciembre, así que publicar en diciembre sigue siendo oportuno.
Decisión del usuario.

## 5. Hooks propuestos

1. **«A slow bump caused this explosion.»** (elegido: 6 palabras, paradoja ≈ 1,6 s, sin cifras; la imagen la muestra desde el cuadro 0)
2. «Two ships bumped in a harbor, barely moving. Twenty minutes later, a neighborhood was gone.» (giro a ~5 s)
3. «Every year, Nova Scotia sends Boston a Christmas tree. The reason is an explosion.» (gran intriga, pero el cuadro 0 sería un árbol)
4. Rechazados: «biggest explosion before the atomic bomb» (solo es un título de Guinness, no un hecho independiente) y
   «Crowds came to watch… that was the mistake» (culpa a las víctimas).

## 6. Rigor factual (resumen; detalle en la investigación)

- **Leídas directamente:** Parks Canada (backgrounder 2017), Maritime Museum of the Atlantic (2 páginas), Gobierno de Nueva
  Escocia (*Tree for Boston*), Guinness, Canadian Register of Historic Places (*Mont Blanc Anchor Site*).
- **Por buscador:** NS Archives (Remembrance Book), Massachusetts Historical Society, City of Boston.
- **No legibles:** el informe primario de la expedición de Massachusetts (conexión rechazada), Canadian Encyclopedia (solo
  menús), USNI (403). Ningún dato del guion depende solo de ellas.
- **Excluido del guion:** la comparación «mayor antes de las armas nucleares», el desglose de la carga (TNT 200 o 500 t), la
  cita literal de Vince Coleman y que salvara el tren, las cifras de cegados, el tsunami, el alcance del sonido y repartir culpas.
- **Con cautela en el guion:** «almost three thousand tons» (2.653 t métricas = 2.925 t cortas), «about twenty minutes»
  (19,5 min), «nearly two thousand» (1.782–1.951), «more than two miles» (~2,5 millas), «no warning flag» (nivel R: lo dicen
  varias fuentes secundarias; si el usuario prefiere solo nivel D, se cambia por «and almost no one knew», respaldado por
  Parks Canada: «Only handful of naval officers were aware…»).

## 7. Plan narrativo

Hook (0–3 s: resultado absurdo) → contexto (3–8 s: lugar, año, choque lento) → peligro oculto (8–13 s) → la ruptura (13–18 s:
fuego) → ironía (18–27 s: huyen sin ser entendidos; la gente se acerca) → clímax (27–31 s: explosión) → escala (31–35 s:
ancla) → peso (35–38 s: muertos, silencio) → giro (38–43 s: el tren cruza la ventisca) → remate (43–49 s: el árbol que sigue
llegando). Objetos-hilo: el **ancla** (proa → vuelo → nieve) y la **luz** (naranja → blanco → azul → cálida).

## 8. Guion

Ver `the_unlikely_show_011_halifax_explosion_script.md` (texto completo, recuento exacto, traducción, tabla frase por frase,
microrevelaciones). **114 palabras / 679 caracteres; 105 sin la frase 5 (prescindible); 46–56 s, probable ≈ 48–50 s.**

## 9. Plan de tomas (tiempos estimados; se recalculan sobre `words.json`)

| Toma | s (est.) | Línea | Escenario / plano | Cámara | Unión |
|---|---|---|---|---|---|
| T1 | 0,0–2,8 | 1 | columna blanca sobre el puerto, tejados de Richmond en primer plano | grúa hacia atrás muy rápida + «rebobinado» (el humo se recoge) | movimiento continuo |
| T2 | 2,8–7,4 | 2 | the Narrows: Imo y Mont-Blanc; Dartmouth al fondo | travelling lateral a ras de agua | continuo |
| T3 | 7,4–13,3 | 3 | mástil sin bandera → bodega con cajas y barriles | grúa abajo (mástil → escotilla) | continuo |
| T4 | 13,3–18,0 | 4 | cubierta: barril que rueda, chispa, llamas | cámara a ras de cubierta, empuje lento | fundido 8 cuadros |
| T5 | 18,0–21,9 | 5 | bote salvavidas, barco en llamas detrás | sobre el hombro del remero | fundido |
| T6 | 21,9–26,9 | 6 | Richmond: muelle 6 y ladera con casas; espectadores en primer plano desenfocado | órbita lenta tras la multitud | continuo |
| T7 | 26,9–30,5 | 7 | el barco contra el muelle | empuje rápido → **corte duro planeado** a blanco en «exploded» | **corte (1)** |
| T8 | 30,5–35,1 | 8 | columna blanca lejana; el fuste del ancla en arco sobre los tejados | seguimiento del objeto (grúa + paneo) | continuo |
| T9 | 35,1–37,5 | 9 | barrio arrasado en luz gris, sin cuerpos | grúa alta y lenta | fundido |
| T10 | 37,5–42,6 | 10 | estación de Boston de noche → locomotora en la ventisca | travelling lateral junto al tren | barrido |
| T11 | 42,6–45,5 | 11a | 1918: abeto atado a un vagón en la nieve | empuje | fundido |
| T12 | 45,5–48,8 | 11b | Boston Common hoy: el árbol iluminado, gente mirando | grúa hacia arriba por el árbol | final |

Tipos de cámara: grúa (atrás, abajo, arriba), travelling lateral ×2, empuje ×3, órbita, sobre el hombro, seguimiento, barrido → **≥ 8 tipos**, **1 corte duro**.

## 10. Acciones por frase (resumen)

Oficial agarrado a la barandilla con el choque · marinero que mira el mástil vacío y la escotilla · dos marineros que
retroceden del fuego (paso atrás → giro → carrera, continuo) · remo con peso + grito con la mano en la boca · estibador que
señala, niño que trepa a una caja, mujer que limpia el cristal · multitud que se detiene en mitad del gesto antes del corte ·
(ancla: objeto) · (barrio: sin personajes) · enfermera que entrega una caja, médico que sube sujetando el sombrero ·
dos obreros que izan el árbol, niño que mira las luces (asombro → sonrisa).
**Regla:** cada acción tiene anticipación → acción → asentamiento; las manos que sostienen algo (caja, remo, árbol, sombrero)
mantienen el contacto con el mismo cálculo de IK durante toda la toma.

## 11. Personajes requeridos (sistema LV-1)

Ninguna persona real identificable aparece en pantalla (no se nombra a nadie en el guion). Voigt **no** se usa.

| Personaje | Vestuario 1917 (por documentar con fotos de época) | Vistas | Expresiones | Manos |
|---|---|---|---|---|
| Marinero francés (×2 por paleta) | chaquetón oscuro, gorra de marino mercante | 4 | alarma, miedo, esfuerzo, grito, cansancio | agarre (remo), mano en boca, brazo-escudo |
| Oficial en el puente | abrigo de oficial mercante, gorra con visera | 3/4, perfil | alarma, sorpresa | agarre de barandilla |
| Estibador / espectador | gorra plana, chaqueta de trabajo, bufanda | 4 | curiosidad, inquietud, sorpresa | señalar, relajada |
| Mujer espectadora | abrigo largo, sombrero de época | frente, 3/4, espalda | curiosidad, inquietud | plana (cristal) |
| Niño | gorra, abrigo corto, botas | 4 | curiosidad, asombro, alegría (árbol) | agarre (caja), relajada |
| Enfermera de socorro | capa y cofia **sin emblema de la Cruz Roja** (emblema protegido) | 4 | determinación, frío | agarre (caja) |
| Médico | abrigo, sombrero, maletín | 3/4, perfil, espalda | determinación | sombrero, maletín |
| Público de Boston hoy | ropa de invierno moderna (variantes de paleta) | 3/4, espalda | asombro, alegría | relajada |

Hoja de personaje con el kit LV-1 (giro de 4 vistas, 5 expresiones, manos) **dentro de la producción** (X34), no como prueba
visual aislada: es el paso que LV-1 §9 exige para personajes nuevos.

## 12. Escenarios

| Escenario | Capas (fondo · medio · primer plano desenfocado) | Luz | Notas |
|---|---|---|---|
| The Narrows | colinas de Dartmouth y Bedford Basin · los dos barcos · pilotes/cabos | mañana fría de diciembre | barcos de vapor de época dibujados como set (perfil + 3/4) |
| Cubierta del Mont-Blanc | puerto · barriles, escotilla, mástil · cabos | mañana → fuego naranja | humo negro del benzol |
| Bote | barco en llamas · bote y remeros · salpicaduras | contraluz de fuego | |
| Richmond / Pier 6 | ladera de casas de madera · muelle y barco ardiendo · espectadores | naranja sobre frío | ventanas como motivo |
| Explosión | cielo · columna blanca · tejados | destello blanco → gris | sin cuerpos |
| El ancla | ciudad desde arriba → campo nevado | gris | arco legible |
| Barrio arrasado | colinas · casas sin techo · farola doblada | gris azulado, nieve | respeto |
| Estación de Boston | arcos de la estación · tren y andén · nieve en primer plano | noche, faroles cálidos | |
| Árbol 1918 / Boston Common hoy | ciudad · árbol · copos | nieve azul → luces cálidas | cierre |

Saturación reservada al fuego, al árbol y a las luces finales (regla LV-1 §5).

## 13. Integración de LV-1 en la arquitectura actual (propuesta)

**Situación:** la producción (`shorts-caricatura/`, Remotion) usa escenarios Three.js con marionetas en tarjetas (`puppet.ts`).
LV-1 está escrito como kit SVG de JavaScript (`piloto_visual/E1/src/*.mjs` + `E0/src/lib.mjs`), renderizado con Chrome.

**Propuesta A (recomendada): LV-1 nativo en Remotion.**
- Copiar (sin editar los originales) el kit LV-1 a `shorts-caricatura/src/lv1/`, con las sumas de los originales anotadas.
- Nueva composición `Halifax` en `src/videos/halifax/`: cada cuadro compone un `<svg>` por capas (fondo · medio · primer
  plano) con cámara y paralaje por profundidad (la regla del piloto: desplazamiento ∝ Zpared/Z), personajes con el rig E1 y
  `story.ts` cronometrado con `words.json` como en #002–#010.
- Agua, fuego, humo y nieve: SVG procedural (trazos animados, `feTurbulence`/desplazamiento, partículas) en el estilo de
  E0 (relleno plano + sombra recortada + tinta ciruela).
- Ventajas: es exactamente el aspecto aprobado; el rig ya resuelve la continuidad de poses (el fallo del #010); un solo
  sistema de dibujo.
- Riesgos: escenarios exteriores grandes (puerto, explosión) nunca se han hecho en LV-1; coste de render (~0,85 s por cuadro
  → ~21 min para 1.450 cuadros).

**Propuesta B (híbrida):** agua y columna de humo en Three.js (reutilizando el océano de #010) bajo las capas SVG de LV-1.
Más realismo en el agua, pero mezcla dos lenguajes de dibujo (riesgo de que se vea como dos estilos) y la profundidad entre
capas se complica.

**Decisión del usuario requerida.** CANAL §4 dejó la ruta técnica para el plan del #011.

**Herramientas que hay que añadir al rig (no son cambios de diseño):** objetos que giran sobre su propio centro, perfil
izquierdo, objetos sostenidos en la vista de espaldas, ciclo de remo y de carrera, y un comprobador de continuidad. Este
último verifica que todo canal de pose venga de `sample()` con curvas y que el detector de saltos no encuentre cambios de pose
fuera de los cambios de vista declarados.

## 14. Sonido (plan)

- **Fondo continuo:** agua del puerto, gaviotas, motores lejanos → fuego y murmullo de multitud → viento tras la explosión →
  ventisca → tren (vapor, campana, ritmo) → ambiente de ciudad en invierno.
- **Música:** cuerdas graves y piano en registro medio. Se calla en «she» y entra el **silencio musical declarado** hasta
  después de «died», solo con viento. Vuelve cálida con el tren y resuelve en mayor con campanas suaves en el árbol.
- **Efectos clave:** choque metálico sordo («collided»), barril y llamarada, remos, la explosión **en el hueco después de
  «exploded»** (X21; margen ≥ 6 dB), silbido y golpe del ancla, vapor y campana del tren.
- **Mezcla:** estándar #007 AUDIO_REVISED / #009 / #010, con ducking suave y 0 interrupciones medidas (X33). −14 LUFS,
  limitador −2,4 dB, pico real medido en el MP4, prueba de altavoz de celular.

## 15. Portadas (propuesta inicial)

1. **«IT STARTED / WITH A BUMP»** (5 palabras; «BUMP» en rojo): la columna blanca sobre el puerto, con los dos cascos
   pequeños en primer plano.
2. **«WHY BOSTON / GETS THIS TREE»** (5 palabras; «TREE» en amarillo): el árbol iluminado con la columna de 1917 tenue al
   fondo.

Las dos son fieles y no repiten el título (que hará VidIQ). Se valida la lectura a 108x192.

## 16. Riesgos técnicos y visuales

| Riesgo | Mitigación |
|---|---|
| Primer exterior grande en LV-1 (puerto, explosión) | escenarios por capas con punto de fuga declarado; fotos por toma antes del render |
| Explosión que parezca «bonita» o espectacular | destello → corte → columna lejana; ningún personaje herido; silencio musical |
| Personas pequeñas en la escena de la multitud | espectadores en primer plano (plano medio), barco al fondo |
| Barcos de época poco fieles | referencias fotográficas públicas del Mont-Blanc y del Imo, solo para estudio |
| Saltos de pose (#010) | canales continuos + detector + comprobador de continuidad |
| Duración > 50 s | frase 5 prescindible, cortada en un silencio medido |
| Coste de render | 1 cuadro a la vez, nada pesado en paralelo (X15) |
| Emblema protegido (Cruz Roja) | uniformes de enfermera sin emblema |

## 17. Decisiones que requieren aprobación

1. **Historia:** Halifax Explosion para el #011 (frente a Okene y Flight 19).
2. **Guion v1:** texto, la frase 5 prescindible y «no warning flag» (nivel R) o «almost no one knew» (nivel D).
3. **Hook:** «A slow bump caused this explosion.»
4. **Ruta técnica:** A (LV-1 nativo en Remotion) o B (híbrida con agua en Three.js).
5. **Tono y representación:** sin víctimas visibles; sin nombres propios en pantalla.
6. **Portadas:** las dos frases propuestas (se pueden cambiar en la fase de portada).
7. **Calendario de publicación** (aniversario del 6-dic y época del árbol), que decide el usuario.

Tras la aprobación del guion: una sola generación de ElevenLabs (≈ 680 créditos) y producción completa sin más pausas.
