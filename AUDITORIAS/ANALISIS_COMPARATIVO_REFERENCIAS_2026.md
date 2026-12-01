# Análisis comparativo de referencias 2026 — RicksClips · Weird Little Facts · Comandante Porqué

- **Fecha:** 2026-11-24 (antes de producir el Short #007).
- **Uso:** material privado de estudio. No se copian guiones, personajes, voces, música, efectos ni portadas (CANAL §10).
  Los originales no se modificaron (solo lectura con FFmpeg).
- **Material de trabajo:** `analysis/referencias_2026/<wlf1|wlf2|cp1|cp2>/` — `decode.txt`, `loud.txt`, `espectro.json`,
  `silencios.txt`, `escenas.txt`, `asr.json` (transcripción con tiempos por palabra, faster-whisper local),
  `primeros3s/` (10 cuadros/s) + `primeros3s_hoja.jpg`, `hoja_NN.jpg` (2 cuadros/s del video completo),
  `medida/` (`medir_30fps.py`, todos los cuadros), `portadas/` (miniatura pública). Script: `analizar_ref.py`.
- **Limitación:** Claude no oye. El sonido se describe con mediciones (sonoridad, espectro, silencios, envolvente) y
  con la transcripción; timbre, emoción y calidad de la música quedan **sin evaluar de oído**.

## 0. Inventario

| Ref | Canal | Archivo | Título (público) | Dur. | Formato | Decodificación |
|---|---|---|---|---|---|---|
| RC1 | RicksClips | `referencias_usuario/How One Cart Stopped an Entire Army.mp4` | (mismo) | 66,8 s | 720x1280, 30 fps | analizada el 2026-11-21 (`REFERENCIAS_USUARIO_ANALISIS.md`) |
| RC2 | RicksClips | `referencias_usuario/The Instinct That Makes You Crash.mp4` | (mismo) | 59,4 s | 720x1280, 30 fps | idem |
| WLF1 | Weird Little Facts | `…/weird_little_facts/01_mas_visto.mp4` | «Hizo 82 AGUJEROS en una tabla… y ganó la batalla🏹» | 75,3 s | 720x1280, 30 fps, AAC 44,1 k | completa, 0 errores, 2257 cuadros |
| WLF2 | Weird Little Facts | `…/weird_little_facts/02_segundo_mas_visto.mp4` | «Le prohibieron el VINO y se puso a vender LADRILLOS🍇» | 41,0 s | idem | completa, 0 errores, 1227 cuadros |
| CP1 | Comandante Porqué | `…/comandante_porque/01_mas_visto.mp4` | «¿Por qué Hitler premió al espía español que lo engañó?» | 75,1 s | idem | completa, 0 errores, 2250 cuadros |
| CP2 | Comandante Porqué | `…/comandante_porque/02_segundo_mas_visto.mp4` | «¿Por qué el sobrino de Hitler luchó contra él?» | 72,8 s | idem | completa, 0 errores, 2181 cuadros |

Los cuatro videos nuevos están **en español** (canales con país «Spain» en YouTube). RicksClips: no se localizó otro
material ni informe adicional en el proyecto; se reutiliza el análisis del 2026-11-21 sin tocar los archivos.
Faltantes: ninguno.

## 1. Datos públicos (consulta 2026-11-24, página pública de YouTube; sin vidIQ ni servicios de pago)

| Canal | Suscriptores | Vistas totales | Videos | Creado | País |
|---|---|---|---|---|---|
| Weird Little Facts (`@WeirdLittleFactsydk`) | 22,2 K | 34.322.778 | 23 | **28-oct-2026** | Spain |
| Comandante Porqué (`@ComandantePorqué`) | 8,63 K | 8.840.978 | 31 | **28-oct-2026** | Spain |
| RicksClips | no consultado en esta ronda | — | — | — | — |

| Video | Publicado | Vistas | Me gusta | Comentarios* | Me gusta / vistas |
|---|---|---|---|---|---|
| WLF1 | 15-nov-2026 | 9.512.078 | 220.098 | 209 | 2,3 % |
| WLF2 | 15-nov-2026 | 6.706.013 | 212.413 | 455 | 3,2 % |
| CP1 | 31-oct-2026 | 2.261.922 | 97.330 | 525 | 4,3 % |
| CP2 | 2-nov-2026 | 920.896 | 35.255 | 213 | 3,8 % |

\* El número de comentarios sale de un campo de la página (`contextualInfo`) que parece el contador de comentarios; no
verificado de otra forma.

**Lectura prudente:**
- Ambos canales tienen **menos de un mes**. Los dos videos de WLF suman 16,2 M de 34,3 M (47 %); los de CP, 3,2 M de
  8,8 M (36 %). Son **virales atípicos**, no el rendimiento habitual del canal.
- WLF1 y WLF2 tienen 9 días; CP1 24 días. No hay serie histórica de vistas accesible sin herramientas de pago.
- **No se conoce la retención** (no se infiere de las vistas). **No se conocen los ingresos**; no se buscaron
  estimaciones de terceros de pago. Ninguna estimación pública fiable apareció en la búsqueda.
- Fuente: `youtube.com/channel/<id>/about` y `youtube.com/watch?v=<id>` (HTML público), 2026-11-24.

## 2. Mediciones técnicas

| Medida | RC1 | RC2 | WLF1 | WLF2 | CP1 | CP2 | Nuestro #006 |
|---|---|---|---|---|---|---|---|
| Volumen / LRA / pico | −14,1 / 2,9 / −2,0 | −14,0 / 2,5 / −2,1 | −14,1 / **1,2** / −1,4 | −14,0 / **1,2** / −1,3 | −14,0 / 1,6 / −0,6 | −14,0 / 1,7 / −1,3 | −14,2 / 3,1 / −1,4 |
| Silencios > 0,25 s (−35 dB) | 0 | 0 | **0** | **0** | **0** | 1 | varios (pausas dramáticas) |
| Espectro < 150 / 150–250 / 250–4k / > 4k Hz | 10 % / — / 41 % | 11 % / — / 45 % | 7 / 8 / **82** / 3 | 5 / 9 / **84** / 3 | 12 / 34 / 52 / 3 | **27 / 32 / 40** / 2 | 16 / 18 / 58 / 9 |
| Palabras / habla | — | — | 236 / 73,8 s | 139 / 40,5 s | 225 / 74,7 s | 224 / 71,7 s | 109 / 48,8 s |
| Ritmo (p/s, español) | ~3,7 | — | **3,20** | **3,43** | **3,01** | **3,12** | 2,24 (inglés) |
| Cámara en movimiento (% cuadros) | 91,6 | 83,2 | 85,6 | 78,5 | 81,5 | 45,1 | (> 80 por diseño) |
| Plano mediano (entre cortes/barridos) | ~2 s (1 corte duro) | ~1–2 s | 2,2 s (19 planos) | 3,0 s (12) | **0,9 s (74 planos)** | 1,3 s (55) | 2,7 s (18 tomas) |
| Brillo / contraste / saturación | 0,43/0,20/0,41 | 0,43/0,20/0,29 | 0,48/0,21/0,46 | 0,57/0,28/0,52 | 0,48/0,22/0,38 | 0,48/0,24/0,41 | — |

Notas: el ritmo en español no se compara 1:1 con inglés (más sílabas por palabra). La métrica de imagen de
`medir_30fps.py` cuenta barridos y destellos como «cortes» y sobrestima los acercamientos (memoria X10); los planos de WLF
se contaron agrupando eventos de corte consecutivos y se revisaron a ojo en las hojas.

## 3. Análisis individual

### WLF1 — «Hizo 82 agujeros en una tabla… y ganó la batalla» (75 s)
Estilo: **muy cercano al nuestro** — personajes 2D de cabeza grande con contorno grueso, dentro de escenarios 3D con
sombras, profundidad, cámara móvil.
- **Cuadro 0:** el protagonista en primer plano con la **tabla agujereada** (el objeto absurdo) delante y el ejército
  enemigo detrás. Premisa entera en una imagen: objeto raro + amenaza. Flechas que cruzan el fondo desde 0,8 s.
- **Primera frase (0–5,1 s):** «Hizo 82 agujeros en una tabla de madera mientras un ejército entero se acercaba a su
  fortaleza». Absurdo + amenaza; **se oculta el porqué** (¿para qué la tabla?), que no se revela hasta 63 s.
- **1–5 s:** la cámara deriva y se acerca sin cortes (un solo movimiento de 146 cuadros), el ejército se mueve, aparece
  un estandarte; nunca una imagen quieta.
- **Escalada por micro-sorpresas** (cada 4–6 s): los demás afilan espadas y él perfora (5–9 s) · el comandante incrédulo
  mira a través de la tabla como si fuera un rallador (11,5 s, chiste visual) · «la cosa se puso más rara» (14 s) ·
  flechas con mecha en cada agujero (16–23 s) · todas las mechas en una cuerda (24–25 s) · prohíbe tocarla, manotazo
  (27–31 s) · diluvio nocturno, se tumba encima (32–41 s) · asalto (41–50 s) · «pero él seguía esperando» (49 s) · los
  enemigos apretados (50–55 s) · **revelación** (55–66 s) · lanzamiento (66–70 s) · remate (70–74 s).
- **Explicar lo difícil:** a 64 s **aísla una sola flecha-cohete sobre cielo liso** y la corta como un diagrama (cuerpo,
  pólvora, mecha); se entiende en 1 s sin palabras.
- **Cambios de luz por acto:** día → **noche con lluvia** (32–41 s) → mañana del asalto → sol con rayos en la ignición.
- **Interacción personaje–objeto constante:** perfora, clava, ata, aparta, se tumba encima, enciende.
- **Cierre:** «con tantos enemigos amontonados, no falló ni uno» sobre la multitud alcanzada → el video termina en la
  última palabra. Remate lógico que responde la pregunta del principio (pago completo del curiosity gap).
- **Sonido (medido):** mezcla muy comprimida (LRA 1,2), 0 silencios, 82 % de la energía en 250 Hz–4 kHz: diseñada para
  el altavoz del teléfono. Narración continua; diálogos cortos de personajes en otra voz (11,8 s, 38 s).

### WLF2 — «Le prohibieron el vino y se puso a vender ladrillos» (41 s)
- **Cuadro 0:** letrero en el mundo «VINO PROHIBIDO» + policía + vendedor con ladrillos morados. **Paradoja verbal a los
  0–3,1 s** y giro extra «y se hizo de oro» a 4,2 s (monedas que llueven).
- **Ritmo de revelaciones:** contexto (ley seca, 4–7 s) · broma del vecino (7–10 s) · los ladrillos morados se venden
  (10–14 s) · el agente abre uno (14–16 s) · «era uva prensada» (16 s) · «y eso sí era legal» (20 s) · la etiqueta
  (21–25 s) · **la advertencia que es una receta** (25–31 s) · réplica «No, agente. Es una advertencia» (33–35 s) · miles
  de casas «siguieron la advertencia al pie de la letra» (35–40 s).
- **Recursos visuales:** texto **dentro del mundo** (letreros, etiqueta «ADVERTENCIA»); **calendario 3 → 18 → 21** para
  el paso del tiempo (28–30 s); tachado rojo sobre el frasco; rayos de luz en el momento clave.
- Más «2D teatral» que WLF1 (sets frontales tipo escenario), con planos más largos (3 s) y muchas expresiones.
- **Cierre irónico** con la frase-gancho invertida; termina en la última palabra.

### CP1 — «¿Por qué Hitler premió al espía español que lo engañó?» (75 s)
Estilo: **2D vectorial plano** (no 3D), personajes de cabeza redonda, sets frontales. Edición muy rápida.
- **Cuadro 0:** el espía guiñando un ojo, con bandera británica y águila alemana a los lados (dos bandos en un cuadro).
- **Primera frase (0–5,3 s):** «Este español recibió una medalla de Hitler y otra del rey de Inglaterra **por la misma
  mentira**». Doble paradoja; la imagen cambia **3 veces en 3 s** (espía → Hitler y la medalla → palacio británico).
- **Mecánica de retención:** un plano nuevo cada **~0,9 s** con barridos con desenfoque; cada frase tiene su imagen.
  **Mapas con ruta animada** (Madrid → Londres, 14–15 s), **documentos legibles** (informe escrito con una guía
  turística, 18–19 s), **calendarios** para saltos de tiempo (19–20 s, 60–65 s), palabras clave del subtítulo en rojo.
- **Micro-revelaciones** cada 3–5 s: lo rechazan 3 veces → espía nazi → no va a Inglaterra → informes inventados → los
  ingleses lo contratan → 27 espías que no existen → el Día D → 21 divisiones esperando → Cruz de Hierro → medalla
  británica (**vuelve el hook a 56 s**) → finge su muerte → lo encuentran vivo 35 años después.
- **Cierre:** callback con el objeto-hilo (la guía turística en sus manos) + «se inventó 27 espías… y también su propia
  muerte» + **pregunta al público** («¿Héroe o mentiroso profesional? Déjalo en comentarios»).
- **Sonido (medido):** LRA 1,6, 0 silencios, más energía en 150–250 Hz (34 %) que WLF: voz más grave/cálida. Pico −0,6
  dBFS (más agresivo que nuestro −1 dBTP).

### CP2 — «¿Por qué el sobrino de Hitler luchó contra él?» (73 s)
- **Cuadro 0:** acción pura — un sanitario de la Marina de EE. UU. salta entre explosiones (0–1,5 s).
- **Revelación por objeto a 4–6 s:** primer plano de la **placa de identificación** «U.S. NAVY · WILLIAM P.» y un dedo
  que destapa «**HITLER**». **Pantalla partida** tío / sobrino (2,5–3,5 s).
- Etiquetas de lugar y fecha **dentro del mundo** («LIVERPOOL 1911», «BERLÍN 30 ENERO 1933»), árbol familiar como
  tablón con fotos, buzón con el apellido tachado y repintado (cambio de nombre en un objeto, 60–61 s), certificado de
  nacimiento como remate («Adolf» en rojo, 69 s).
- **Cierre:** objeto-revelación + tarjeta con la pregunta «¿Héroe o aprovechado? Déjalo en comentarios».

### RC1 / RC2 — RicksClips (resumen del análisis del 2026-11-21)
Personajes grandes en cuadro, acciones desde el primer cuadro, objetos que cuentan la historia, luz por acto, un
seguimiento continuo de 21 s, 1 corte duro, mezcla −14 LUFS sin silencios y con poco grave, remate final con imagen
fuerte.

## 4. Comparación por áreas

### 4.1 Hooks
| | Imagen del cuadro 0 | Primera frase | Premisa entendida | Qué se oculta |
|---|---|---|---|---|
| RC1 | personajes actuando | (inglés) | ~2 s | — |
| WLF1 | objeto absurdo + amenaza | absurdo + amenaza | ~3 s | **para qué** sirve la tabla (pago a 63 s) |
| WLF2 | letrero + objeto raro | paradoja en 3 s + giro a 4 s | ~3 s | **cómo** el ladrillo es vino (pago a 17–31 s) |
| CP1 | protagonista + dos bandos | doble paradoja | ~5 s | **cómo** engañó a ambos (pago 41–56 s) |
| CP2 | acción (explosión) | identidad oculta | ~6 s (revelación por objeto) | **por qué** luchó contra su tío |

Patrón: la primera frase **enuncia el resultado absurdo** y oculta el mecanismo; el resto del video es la explicación
del mecanismo en pequeñas revelaciones. Ninguno empieza con fecha o lugar (coincide con nuestro E2).

### 4.2 Animación y dirección visual
- **Nunca una imagen quieta:** WLF mueve la cámara (deriva, órbita, grúa, barridos) y el fondo (ejército, flechas, lluvia);
  CP casi no mueve la cámara pero **cambia de plano cada ~1 s** y anima el objeto del plano (papel que cae, dedo que
  destapa, línea que se dibuja). Dos estrategias distintas para el mismo fin.
- **Personajes que actúan con objetos:** perforar, atar, apartar una mano, tumbarse, firmar, sostener la placa, levantar
  un tubo de ensayo. Expresiones exageradas y legibles (ojos muy abiertos, sudor, sonrisa de lado, guiño).
- **Primeros planos de caras** cada pocos segundos (CP: la cara ocupa 1/2 del alto; WLF: 1/3).
- **Insertos explicativos aislados:** un solo objeto sobre fondo liso (flecha-cohete de WLF1; documentos y mapas de CP).
- **Texto en el mundo** (letreros, placas, calendarios, etiquetas), no rótulos sueltos.
- **Luz por acto:** WLF1 noche con lluvia; CP1 noche lluviosa en la huida, atardecer al «desaparecer».

### 4.3 Sonido
- **Narración continua sin silencios > 0,25 s** en los cuatro (también en RicksClips). Ritmo 3,0–3,4 p/s en español.
- **Mezcla muy comprimida** (LRA 1,2–1,6 LU frente a nuestros 3,1) y **centrada en 250 Hz–4 kHz** (82–84 % en WLF).
- **Voces de personajes** breves (WLF: «¿Vamos a luchar contra ellos o a rallar queso?», «No, agente. Es una
  advertencia») como pattern interrupt. *Para nosotros:* no se pueden inventar diálogos de personas reales (Skinner).
- Música y efectos: no evaluables de oído; la envolvente y el espectro indican música y efectos presentes pero sin picos
  sobre la voz.

### 4.4 Narrativa
- **Densidad:** 139–236 palabras en 41–75 s; una micro-revelación cada **3–5 s**.
- **Pivotes explícitos:** «Pero la cosa se puso todavía más rara», «Hasta que…», «Pero él seguía esperando».
- **Cierre circular:** la última frase **reformula el hook** o el objeto del principio vuelve (CP1: la guía; WLF2: la
  «advertencia»; WLF1: los 82).
- **CTA final** solo en CP (pregunta binaria a los comentarios).

### 4.5 Portadas y packaging
- **Ninguna de las cuatro usa portada diseñada**: la miniatura pública es un **fotograma del video con el subtítulo
  quemado** (`portadas/hoja_portadas.jpg`). En Shorts el feed reproduce el video; la portada importa en el canal y en
  búsqueda. Su éxito no prueba nada sobre portadas — ni a favor ni en contra de nuestra regla E15.
- **Títulos:** WLF = **afirmación con resultado absurdo** con 1–2 palabras en MAYÚSCULAS + emoji («Hizo 82 AGUJEROS…
  y ganó la batalla»). CP = **pregunta «¿Por qué…?»** con una contradicción (premió al que lo engañó; el sobrino contra el
  tío). El título repite la promesa de la primera frase: **portada (fotograma) = título = primer segundo**.

## 5. Conclusiones

### A. Patrones observados en varias referencias (≥ 2 canales)
1. **Primera frase = resultado absurdo, mecanismo oculto** (WLF1, WLF2, CP1, CP2; también RicksClips).
2. **Una micro-revelación cada 3–5 s** con un pivote verbal explícito (WLF1, WLF2, CP1, CP2).
3. **Objeto clave legible que vuelve al final** (WLF1 tabla, WLF2 etiqueta, CP1 guía, CP2 placa/certificado) — coincide
   con nuestro X23 (reloj de #006).
4. **Texto dentro del mundo** (letreros, etiquetas, calendarios, placas) en vez de rótulos (WLF2, CP1, CP2).
5. **Insertos explicativos aislados** para lo técnico (WLF1 flecha-cohete; CP1 mapas y documentos).
6. **Personajes que actúan con objetos y caras grandes y expresivas** (los tres canales).
7. **Narración sin silencios, mezcla comprimida y centrada en medios** (los tres canales).
8. **Cierre que reformula el hook** y termina en la última palabra (WLF1, WLF2, CP1).

### B. Recursos de un solo video
- Cambio de luz a noche con lluvia como «acto de espera» (WLF1).
- Calendario que cuenta días (WLF2) / años (CP1) — en CP1 y CP2 también, así que es casi patrón en CP.
- Pantalla partida para dos personajes enfrentados (CP2).
- Revelación tapando/destapando una palabra en un objeto (CP2 placa, buzón).
- Pregunta binaria a los comentarios (CP1, CP2 — mismo canal: un solo creador).

### C. Hipótesis que requieren experimentación (no son reglas)
- **H1:** una micro-revelación cada ≤ 5 s mejora la retención frente a nuestra media actual (~6–8 s por idea).
- **H2:** reducir los silencios largos (pausas ≤ 0,35 s salvo 1–2 dramáticas) y comprimir más la mezcla (LRA ~2) hace el
  Short más «continuo» sin perder claridad. Choca con nuestro E9 (pausas dramáticas): probar con medida.
- **H3:** un inserto aislado tipo diagrama (objeto sobre fondo liso) explica un mecanismo mejor que un plano general.
- **H4:** cambiar el encuadre cada 1,5–2,5 s (cortes o barridos) sin perder el 3D continuo da más energía que
  nuestras tomas de 2,7 s de media.
- **H5:** el título-pregunta «Why…?» frente a la afirmación absurda: no se puede comparar sin datos propios.
- **H6:** una pregunta final a los comentarios sube la interacción; riesgo: alarga el cierre y puede sentirse genérica.

### Diferencias entre creadores
- WLF: 3D integrado, cámara continua, chistes visuales, planos de 2–3 s → lo más cercano a nuestra identidad.
- CP: 2D plano, montaje de ~1 s, documentos/mapas/calendarios, CTA → más «explicador», menos cine.
- RicksClips: 3D con seguimientos largos, menos cortes, más cine.

### Qué NO debemos copiar
- Personajes, diseños, sets, chistes, frases («la cosa se puso todavía más rara»), estructura idéntica de un video,
  tarjetas de CTA ni la paleta de CP.
- **Diálogos inventados de personas reales** (WLF los usa con personajes semihistóricos; nosotros no — Skinner no dice
  nada que no esté documentado).
- El montaje de 0,9 s de CP: rompe nuestra identidad cinematográfica 2.5D y multiplica los cortes duros (E6).
- Picos de −0,6 dBFS (nuestro límite es −1 dBTP).
- El exceso de licencia histórica para el chiste.

### Transferible a The Unlikely Show (sin perder identidad)
Hook con resultado absurdo + mecanismo oculto; micro-revelaciones cada 3–5 s; objeto-hilo; insertos-diagrama aislados;
texto en el mundo; personajes que manipulan objetos con caras grandes; luz por acto; cierre circular; mezcla con más
medios y algo más comprimida.

## 6. Recomendaciones para el Short #007 (por impacto × viabilidad)

1. **Hook = imagen y frase del resultado absurdo en < 1 s:** corte transversal de la nariz del misil con tres palomas y
   la primera palabra «pigeons» antes de 1 s («Three pigeons… one missile. Their job? Steer it.»). Mecanismo oculto
   hasta la mitad. *(Patrón A1; alto impacto, viable.)*
2. **Una micro-revelación cada 3–5 s** (guerra → Skinner → picotear barcos → cabina en la nariz → lente → el misil gira →
   ¿por qué tres? → demostración perfecta → risas → cancelado → revivido → nunca voló). *(A2.)*
3. **Inserto-diagrama aislado** para el mecanismo: la placa translúcida con el barco, el pico que la golpea y el
   ala/misil que gira, sobre fondo liso, sin palabras técnicas. *(A5, H3.)*
4. **Objeto-hilo: la nariz de tres palomas** en el hook, en el centro (montaje, demostración) y al final (en una caja /
   vitrina, sin afirmar dónde está hoy). *(A3, X23.)*
5. **Caras grandes y acción con objetos:** Skinner sostiene la paloma, da el grano, coloca a la paloma en la cámara;
   primeros planos del ojo y del pico; los científicos que contienen la risa. *(A6; ataca nuestro PATRÓN «animación de
   personajes limitada».)*
6. **Texto en el mundo** en vez de rótulos: placa «PROJECT PIGEON» en la caja, sello «CANCELLED 1944», carpeta «ORCON
   1948–1953». Sin duplicar el subtítulo (E11). *(A4.)*
7. **Mezcla:** mantener el estándar #002/#004 que el usuario aprobó, pero probar LRA ~2–2,5 y más energía en medios
   (picoteos, aleteos, clics de mecanismo en 1–4 kHz). Pausas dramáticas solo 2 (antes de «Steer it» y de «and they
   laughed»). *(A7, H2; viable, prudente.)*
8. **No** adoptar todavía la pregunta a comentarios ni el montaje de 1 s: quedan como hipótesis H4/H6.

## 7. Notas de CP2

- 224 palabras en 71,7 s (3,12 p/s); pivote «¡Y funciona!» a ~13 s, «Pero él quiere más» (pivotes explícitos, patrón A2).
- Cámara casi fija (45 % de cuadros con movimiento): CP2 compensa con un plano nuevo cada 1,3 s y objetos animados.
- Espectro más grave (27 % < 150 Hz): música o voz con más cuerpo; aun así LRA 1,7 y −14 LUFS.
- Cita al protagonista con cautela («Según contó…»): buen ejemplo de afirmación dudosa marcada como tal (coincide con
  nuestro CANAL §9).
