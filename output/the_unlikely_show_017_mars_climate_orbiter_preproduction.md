# The Unlikely Show #017 — Mars Climate Orbiter (1999) — PREPRODUCCIÓN (fase 1, guion V1)

- **Historia:** I-004 (ruta editorial #017). **Estado:** fase 1, pendiente de la revisión del usuario. Nada producido; `src/Root.tsx` sin tocar.
- LV-1, E0/E1 y el kit congelado intactos. Nariz C (E17) y E18 desde el diseño.
- Investigación: `INVESTIGACION_017_MARS_CLIMATE_ORBITER.md`. Guion: `output/the_unlikely_show_017_mars_climate_orbiter_script_v1.md` (109 palabras).
- **Ruta técnica prevista (tras la aprobación):** LV-1 nativo en Remotion (SVG por capas + rig LV-1, X40), copiando a `src/videos/mco/` el módulo de
  personas del #016 (`src/videos/stink/people.mjs`, `drawNose()` C sin tocar), con entrada propia `src/index017.ts` / `src/Root017.tsx` como en el #016.
  La nave, Marte, el campo de estrellas y los insertos son piezas **nuevas** de este Short (nada reciclado de animales ni vehículos anteriores: X56).

## 1. Aprendizajes aplicados (cómo se verán)
| De | Qué aprendimos | Cómo se aplica aquí |
|---|---|---|
| #015 / #016 | paradoja en las primeras palabras (0,46 s) frente a gancho lento (1,3–5,3 s) | «lost» ≈ 0,4 s; el cuadro 0 ya es la nave rozando Marte con las dos trayectorias separadas (el resultado visible antes de explicar) |
| #003 (ruta) | parentesco con el Gimli Glider | el hilo es la **acumulación** de empujones mal contados, no una conversión de un día; ningún plano de «calculadora» ni de surtidor |
| #006/#011 (X23) | objeto-hilo | **la trayectoria doble** (punteada fría = la que creen; sólida cálida = la real) + **la tarjeta de datos AMD** que viaja de sala en sala y acaba en un escritorio |
| #009/#014/#016 (X28) | insertos claros pero planos | un inserto por idea, con profundidad (papel con sombra, luz de pantalla), sin fórmulas; flechas comparadas en vez de ecuaciones |
| #013 obs. / #014 (X49) | interiores vacíos / habitados | dos salas de 1999 con identidad propia (Colorado nocturna y nevada; California soleada con palmeras), objetos en tres planos, luz de monitor + lámpara + ventana |
| #016 (X41) | cámara al 54,6 % en planos esquemáticos | todos los insertos con recorrido lineal desde el cuadro 0; el espacio con deriva continua (paralaje de estrellas) |
| #016 obs. 4 | ciclos mecánicos | ninguna acción repetida a la vista: cada gesto con anticipación → acción → reacción → asentamiento |
| #016 obs. 6 | silueta rara de espaldas | personajes en 3/4 o perfil para los gestos con objetos (X32); de espaldas solo de paso |
| #015 | escenas oscuras ilegibles en el celular | el espacio no es negro: fondo azul-violeta profundo con nebulosidad suave; la nave con luz de sol dura + relleno de Marte; brillo medio ≥ 0,30 |
| #016 (X53/X54) | escala en metros; plano a otra escala cuando la real es ilegible | nave 2,1 m + ala 5,5 m frente a Marte (6.779 km): la escala real se cuenta con **planos separados** (nave de cerca / Marte con la nave como un punto de luz), nunca agrandando la nave junto al planeta |

## 2. Dirección artística
- **Dos mundos que no se tocan:** el **espacio** (silencioso, frío, preciso: azules violáceos, el oro de las mantas térmicas, el ocre de Marte) y la
  **Tierra de 1999** (cálida, desordenada, humana: moqueta gris, CRT beige, papel continuo, tazas, post-its, pizarras). La historia es el hueco entre
  ellos: los empujones ocurren allí y se cuentan aquí.
- **Lenguaje gráfico del error:** la **trayectoria prevista** es una línea punteada cian; la **real**, una línea sólida ámbar. Cada empujón de los
  propulsores deja un «tic» ámbar y la sólida se aparta un pelo de la punteada. En el final, la punteada pasa alta sobre Marte y la sólida se hunde
  en la franja de la atmósfera. Siempre los mismos colores y el mismo grosor: se reconoce sin audio.
- **La tarjeta AMD:** una ficha de datos dibujada como tarjeta/hoja de impresora (no un icono moderno de archivo) con una columna de números y la
  etiqueta de unidades en una esquina («lbf·s»). En California la tarjeta llega **sin** que nadie mire la esquina; la especificación abierta dice «N·s».
  Texto del mundo en inglés, mínimo, legible a 270×480 solo donde importa (la etiqueta de unidades).
- **Sin logotipos ni insignias reales** (ni de NASA ni de empresas) en la nave ni en las salas: ropa y salas genéricas de 1999. Los rótulos de ciudad
  aparecen como texto del mundo discreto (un mapa en la pared, el paisaje en la ventana), no como cartelas.
- **Paleta por acto:** gancho (Marte al amanecer orbital, ámbar contra azul profundo) → crucero (sol blanco duro, sombras azules) → Colorado (noche,
  luz de monitor verde-cian, nieve en la ventana) → California (tarde dorada, persianas que rayan la luz) → aproximación (Marte llena el cuadro,
  luz rasante) → final (amanecer en la sala, luz fría y quieta).

### 2.1 La nave (diseño propio basado en el press kit de llegada, sep-1999)
| Pieza | Referencia | Cómo se dibuja |
|---|---|---|
| Bus | caja de 2,1 m alto × 1,6 m ancho × 2 m fondo; dos módulos apilados (propulsión abajo, equipos arriba) | caja en perspectiva con mantas térmicas doradas y negras, costuras y cinta; radiadores blancos en una cara |
| Panel solar | **una sola ala** de 3 paneles, 5,5 m de punta a punta, a un lado (asimétrica: clave de la historia) | ala azul oscura de celdas con retícula fina, articulada al bus; aletas de aerofrenado en el extremo |
| Antena de alta ganancia | plato de 1,3 m, **plegado en crucero** | plato replegado contra el bus en todos los planos (no se despliega nunca en este Short) |
| Motor principal | 640 N, tobera bajo el módulo de propulsión | tobera cónica; llama azulada en la inserción |
| Propulsores | 4 × 22 N y 4 × 0,9 N | pequeñas toberas en las esquinas; «puffs» de gas blanquecino breves (no llamas) |
| Durante la inserción | ala **plegada** (press kit: «solar array stowed» antes del encendido) | gancho y frase 8 con el ala recogida; crucero con el ala extendida |
**Evitar:** cohete completo durante el viaje, rover, platillo, nave genérica de ciencia ficción, dos alas simétricas, antena desplegada.
Fuente de imagen para el modelado: las ilustraciones oficiales de NASA/JPL de MCO solo como **referencia de forma** (no se copian ni se trazan).

### 2.2 Marte
Disco ocre con casquete polar norte tenue (llegó sobre el hemisferio norte), nubes de hielo y una tormenta de polvo sugeridas (el objetivo
meteorológico), **franja de atmósfera** fina y luminosa en el limbo. Escala: Marte nunca aparece junto a una nave «grande»; cuando la nave está cerca,
Marte es fondo desenfocado o la nave es un punto de luz con su estela.

## 3. Guion visual por escena — V1 (tiempos reales se fijan con la voz, E7)
| # | Frase | Imagen | Acción principal | Cámara | Transición | Luz / paleta | Sonido | Debe entenderse sin audio |
|---|---|---|---|---|---|---|---|---|
| A | NASA lost a spacecraft at Mars because one file used pounds instead of metric. | **Cuadro 0:** la nave (ala plegada) cruza el limbo de Marte de abajo arriba en diagonal; bajo ella la línea sólida ámbar se hunde hacia la franja de atmósfera mientras la punteada cian pasa alta; en primer término, desenfocada, la **tarjeta AMD** gira con «lbf·s» legible | la nave enciende el motor (llama) y la línea ámbar «gana» peso; con «pounds» la tarjeta pasa por delante y se ve la etiqueta | travelling lateral siguiendo a la nave + leve giro; la tarjeta con paralaje fuerte | fundido-barrido a la nave en crucero (rebobinado «9 meses antes», X: hook en rebobinado del #011) | luz rasante ámbar de Marte, relleno azul | motor grave lejano (estilizado), zumbido de datos | una nave junto a Marte va **demasiado baja** y hay una tarjeta con unidades |
| B | Mars Climate Orbiter was built to study Martian weather. | crucero: la nave con el ala extendida en un campo de estrellas profundo; Marte pequeño y lejano, con nubes y una tormenta de polvo visibles en su disco | la nave gira despacio para apuntar el ala al sol | órbita corta alrededor de la nave (revela el ala única) | continuo hacia C | sol blanco duro, sombras azules | tono de espacio, pulso suave de música | una nave de ciencia de verdad camino de Marte |
| C | Tiny thruster bursts kept it steady; each one nudged its path. | detalle de la nave: rayos de sol tenues que empujan el ala asimétrica (líneas finas de luz); 2 toberas pequeñas en una esquina | 2–3 «puffs» blancos breves; con cada uno, un tic ámbar en la trayectoria, que se separa un pelo de la punteada | acercamiento a las toberas → retroceso para ver las dos líneas | la línea ámbar «sale» de la escena y se convierte en la línea de una gráfica en un monitor (match-cut por forma) | contraluz de sol | siseo corto de gas en cada puff (en huecos), tictac sutil | pequeños disparos mueven la nave y su ruta se aparta |
| D | One team's software reported those nudges in pound-seconds. | **Sala de operaciones (Colorado, noche):** dos filas de consolas con CRT, sillas de oficina, papel continuo saliendo de una impresora matricial, pizarra con un esquema de la nave, mapa del sistema solar en la pared, ventana con montañas nevadas y luces lejanas, tazas, post-its | una ingeniera teclea, la pantalla muestra la columna «IMPULSE … lbf·s»; pulsa enviar, gira la silla y alcanza su café; un colega al fondo arranca una hoja de la impresora | travelling lateral a lo largo de la fila de consolas, empuje a la pantalla | la **tarjeta AMD** sale de la pantalla y vuela por un mapa de EE. UU. de pared (Colorado → California) — fundido con cámara continua | verde-cian de monitor + lámpara cálida; nieve azul en la ventana | zumbido de sala, teclado, impresora matricial (en hueco) | un equipo envía datos con «lbf·s» |
| E | The navigators expected metric newton-seconds, as the rules required. | **Sala de navegación (California, tarde):** persianas, palmeras y colinas secas por la ventana, mesas con estaciones de trabajo, carpetas, gráficas de trayectoria impresas, planta, reloj de pared | la tarjeta aterriza en la pantalla de un navegante; a su lado, un archivador abierto «SOFTWARE INTERFACE SPECIFICATION» con «N·s» subrayado; el programa carga los números y **la esquina con «lbf·s» se queda fuera** (nadie la mira) | empuje sobre el hombro del navegante hacia la pantalla y la carpeta | match-cut: los números de la pantalla se convierten en dos flechas | luz dorada rayada por las persianas | aire acondicionado, ratón, papel | otro equipo espera «N·s» y lee los números sin la etiqueta |
| F | So each nudge counted as under a quarter of its real size. | **inserto:** sobre fondo de papel milimetrado con sombra, el empujón **real** (flecha ámbar larga, con la nave en miniatura) y el que **dibuja el ordenador** (flecha cian, menos de una cuarta parte de larga) | la flecha cian se encoge desde la longitud real hasta ~22 %; queda un hueco ámbar sin explicar | empuje lento lateral sobre el papel | el papel se pliega y se convierte en la vista de la trayectoria | luz de lámpara cálida | «tic» seco al encogerse | lo que el ordenador cree es mucho menos que lo real |
| G | The errors piled up for months. Doubts surfaced, but only in emails. | **1)** espacio: la nave sigue; puff tras puff, la sólida y la punteada se separan cada vez más (lapso: el sol cambia de ángulo, Marte crece) · **2)** sala de California: el navegante compara dos impresiones que no coinciden (una gráfica con residuos), escribe un correo en la pantalla; un formulario **«ISA — INCIDENT, SURPRISE, ANOMALY»** en la bandeja: lo mira y lo deja | 1) la separación crece sin pausa; 2) sostiene dos hojas una sobre otra a contraluz, frunce el ceño, teclea, duda con el formulario y vuelve al teclado | 1) deriva lateral larga con paralaje de estrellas · 2) acercamiento al escritorio | fundido con cámara continua; de 2 a H, la ventana de la sala muestra el cielo nocturno con Marte (punto rojo) | 1) sol que gira · 2) atardecer → noche (lapso suave ≤ 0,02/cuadro, X44) | tictac acumulativo; teclado; música que tensa | el error crece; alguien lo nota pero no da la alarma formal |
| H | In September 1999, it fired its engine and slipped behind Mars. | Marte llena la parte baja del cuadro; la nave (ala **plegada**) llega sobre el hemisferio norte | enciende el motor (llama azulada) y se oculta tras el limbo; en un monitor de la sala (inserto pequeño), la línea de señal **se aplana** | grúa que acompaña a la nave y se queda mirando el limbo vacío | **corte duro planeado** (el único) a la línea de señal plana en el instante del ocultamiento | luz rasante, limbo brillante | motor grave; **clic** de pérdida de señal en el hueco tras «Mars.» + **silencio musical declarado** (X21) | la nave desaparece tras Marte y la señal se corta |
| I | It was about a hundred miles too low. It never called home again. | **inserto lateral esquemático:** la curva de Marte, la franja de atmósfera luminosa, la punteada cian alta y la sólida ámbar **dentro** de la franja, con un resplandor tenue (sin explosión ni restos) · luego **la sala**: navegantes y operadores de pie, auriculares en la mano, reloj de pared, la traza vacía | la sólida entra en la franja y se desvanece; en la sala, un navegante se quita los auriculares despacio; otra persona se sienta | empuje lento en el inserto; retroceso lento en la sala | fundido largo | inserto: ámbar sobre azul; sala: luz de monitores fría | ambiente de sala casi en silencio, aire acondicionado | la ruta real iba muy por debajo de la prevista; nadie volvió a oír la nave |
| J | NASA's verdict? The error wasn't the problem. Missing it was. | la **tarjeta AMD** sobre el escritorio junto al formulario ISA sin rellenar y la carpeta de especificación; amanecer en la sala vacía | una mano deja la tarjeta y la esquina «lbf·s» queda a la vista; la carpeta «N·s» al lado | grúa ascendente que se aleja del escritorio, sale por la ventana al cielo del amanecer y termina en Marte con la **línea punteada** que nunca se cumplió (cierre circular del gancho) | — (última palabra = último cuadro + cola mínima) | amanecer frío | nota final de la música, resolución menor contenida | el error estaba a la vista; el fallo fue no verlo |

**Elemento recurrente (X23):** la trayectoria doble aparece en A, C, G1, I y J; la tarjeta AMD en A, D, E y J. Ambos conectan el dato de la sala con la
ruta de la nave.

## 4. Escalas comunes (E18 adaptada) — parámetros de diseño
| Elemento | Medida de diseño | Fuente |
|---|---|---|
| Adulto | 1,70 m (LV-1: cabeza 0,39 de la altura) | LV-1 |
| Bus de la nave | 2,1 × 1,6 × 2,0 m | press kit |
| Ala solar | 5,5 m de punta a punta (una sola ala) | press kit |
| Plato de alta ganancia | Ø 1,3 m, plegado | press kit |
| Marte | diámetro 6.779 km; atmósfera dibujada como franja (esquemática, sin escala) en el inserto I | dato general / esquema |
| Consola / mesa | 0,75 m de alto; monitor CRT 0,4 m; silla 0,9–1,1 m | diseño |
| Puerta / techo | 2,1 m / 2,7 m | diseño |
| Impresora matricial | 0,6 m de ancho sobre mesa | diseño |
Regla de presentación: **la nave y Marte nunca comparten plano a una escala que mienta.** Cerca de la nave: Marte como fondo lejano. Marte entero: la
nave como punto con estela. En los insertos la escala es esquemática y se ve que lo es (papel, retícula).

## 5. Personajes (todos con nariz C, E17)
Genéricos, sin identidades reales (no se representa a personas concretas de JPL ni de Lockheed Martin):
- **Ingeniera de operaciones** (Colorado): jersey, auriculares, gafas, coleta.
- **Colega de operaciones**: camisa de cuadros, barba corta.
- **Navegante** (California, protagonista humano): camisa de manga corta, corbata floja, gafas, 40 años.
- **Jefa de navegación**: blazer, lápiz detrás de la oreja.
- **Dos operadores** de fondo en la escena de la pérdida.
Expresiones: concentración, duda, preocupación contenida, tensión, silencio. **Sin culpa ni villanos**; ninguna cara de «error tonto».

## 6. Acciones de cuerpo completo (anticipación → acción → reacción → asentamiento)
teclear y pulsar enviar · girar la silla y alcanzar una taza · arrancar papel continuo de la impresora · caminar con hojas · sentarse frente a la
pantalla · **sostener dos impresiones a contraluz y compararlas** · escribir un correo · coger un formulario, mirarlo y dejarlo · cruzar los brazos ·
**ponerse de pie despacio** · quitarse los auriculares · apoyar las manos en la mesa · dejar una tarjeta sobre el escritorio.
Posiciones de manos y objetos desde el esqueleto (X50); transiciones interpoladas de 6–10 cuadros; sin cambios de vista dentro del plano (X42).

## 7. Cámara y transiciones
Travelling lateral con la nave (A) · órbita corta (B) · acercamiento/retroceso a las toberas (C) · travelling por las consolas (D) · empuje por encima
del hombro (E) · empuje lateral en el papel (F) · deriva larga con paralaje + acercamiento al escritorio (G) · grúa que se queda en el limbo (H) ·
empuje en el inserto + retroceso en la sala (I) · grúa ascendente escritorio → ventana → Marte (J).
Transiciones: match-cuts por forma (línea de trayectoria ↔ gráfica; números ↔ flechas), tarjeta que vuela por el mapa, fundidos con cámara continua
(terminando 1–2 cuadros antes, X55); **un solo corte duro planeado** (H, pérdida de señal). Objetivo > 80 % de cuadros en movimiento.

## 8. Sonido (propuesta)
- **Ambiente:** espacio = tono tenue (no hay sonido real: se trata como «diseño», muy bajo); salas = aire acondicionado, zumbido de CRT, teclados,
  ratón, impresora matricial, papel; exterior lejano (Colorado: viento suave; California: algún pájaro al atardecer).
- **Efectos clave:** puffs de propulsor (siseo corto, en huecos), «tic» de cada empujón, impresora, envío de datos, motor de inserción, **clic de pérdida
  de señal** en el hueco tras «slipped behind Mars.», quitarse los auriculares.
- **Música:** pulso electrónico suave y preciso (tiempo de reloj) → se desajusta poco a poco con la acumulación (un patrón que se desplaza) → tensión
  hasta «behind Mars» → **silencio musical declarado** (solo el ambiente de la sala) → resolución menor y sobria en el final.
- Música 12–18 dB y efectos ~11–16 dB bajo la voz; −14 LUFS; techo −2,4 dB; música en el celular ≤ 18 dB; fondo continuo (X33).

## 9. E17 y E18
- **E17:** nariz C en todos los humanos (frente, 3/4, perfil); módulo copiado del #016; LV-1 intacto. Hoja de reparto (X34) antes de los planos.
- **E18 (lista por plano):** 1) escala común (§4) en cada plano; 2) tamaño por distancia (estrellas y Marte lejos, nave cerca; en las salas, personas
  del fondo más pequeñas); 3) **planos de suelo** en las salas (moqueta, patas de sillas y mesas apoyadas, sombras de contacto); 4) **contacto**:
  manos en teclado, taza, hojas, formulario, auriculares; pies en el suelo; 5) **oclusión** clara: monitores delante de caras solo si se justifica,
  la nave tapada por el limbo de Marte al ocultarse (no «atravesándolo»); 6) separación: nadie atraviesa mesas ni sillas; la nave no toca la franja de
  atmósfera salvo en el inserto esquemático; 7) cámara: grúas y travellings revisados para no cruzar monitores, lámparas ni la nave; 8) **validación**:
  fotos a 9:16 y 270×480 de cada plano.

## 10. Portadas — concepto previo (E15, CANAL §12b)
| | Principal (A) | Alternativa (B) |
|---|---|---|
| **Frase** | **«ONE FILE / LOST A SPACECRAFT»** (5 palabras, 2 líneas; «ONE FILE» en amarillo) | **«100 MILES / TOO LOW»** (4 palabras, 2 líneas; «TOO LOW» en rojo) |
| **Composición** | la nave en primer término, grande, inclinada hacia Marte en diagonal, con el motor encendido; la **tarjeta AMD** delante, en la esquina inferior izquierda, con «lbf·s» rodeado por un anillo amarillo; Marte enorme abajo con la franja de atmósfera brillando; texto en el tercio superior sobre degradado oscuro | inserto lateral «cinematográfico»: curva de Marte abajo, punteada cian alta y línea ámbar hundida en la atmósfera, la nave como silueta con resplandor justo donde la línea entra en la franja; a un lado, en pequeño, la cara del navegante en la ventana de la sala (reacción contenida) |
| **Verificación** | causa raíz de la junta: un archivo de software de tierra en unidades inglesas (MIB p. 16); la nave se perdió | ≈ 170 km (≈ 105 millas) más bajo de lo planeado (MIB p. 7): «100 MILES» redondea a la baja, fiel |
| **Riesgo** | «ONE FILE» simplifica las causas contribuyentes (es la causa raíz textual) | sin contexto no dice por qué; la cifra es una reconstrucción («about») |
Elección provisional: **A** (curiosidad inmediata + objeto concreto, no repite el título). Ambas se comprobarán a 108×192 con `cover_check.py`
(X22: líneas de ≤ 13 caracteres; «LOST A SPACECRAFT» tiene 17, así que se probará también la reserva «ONE FILE. / PROBE LOST.»,
4 palabras, por si la principal no se lee a 108×192). El texto se dibuja con `CoverText.tsx`; la portada no entra en el vídeo ni retrasa el gancho.

## 11. Plan de control de calidad
Hoja de reparto (X34) + hoja de la nave en 4 vistas (ala extendida/plegada) · fotos por plano + lista E18 · brillo y lectura a 270×480 (espacio ≥ 0,30)
· detector de saltos · `medir_30fps.py` sin subtítulos · validación real del render (cuadros, decodificación, log) · márgenes por palabra (WAV y MP4) ·
continuidad del fondo · subtítulos en la banda alta sin duplicar la etiqueta «lbf·s»/«N·s» del mundo en el mismo instante (E11: el subtítulo dice
«pound-seconds»; la pantalla muestra «lbf·s»: no es una cifra duplicada, pero se comprobará que no compitan) · portadas con `cover_check.py`.

## 12. Riesgos
| Riesgo | Tipo | Mitigación |
|---|---|---|
| Convertirlo en «km frente a millas» o en una calculadora | histórico | unidades exactas en voz e imagen; sin conversiones en pantalla |
| Culpar a una empresa o persona | histórico / ético | «one team's software», personajes genéricos, sin logotipos; frase final sobre el sistema |
| Presentar la TCM-5 como causa | histórico | fuera de la narración; no se dibuja |
| Afirmar que ardió / se estrelló | histórico | resplandor tenue y desvanecimiento en el inserto; voz: «never called home again» |
| Parecido con el #003 | editorial | hilo de acumulación y empujones; sin escena de repostaje ni cálculo a mano |
| Nave genérica o con dos alas / antena desplegada | visual | hoja de la nave con el press kit; ala plegada en inserción |
| Espacio negro e ilegible en el celular | visual | fondo azul-violeta, luz dura + relleno de Marte, prueba a 270×480 |
| Escala nave–Marte engañosa | visual (E18) | regla §4: nunca juntos a escala falsa; insertos claramente esquemáticos |
| Planos de sala con cámara lenta → < 80 % | técnico | recorridos desde el cuadro 0 (X41); medir pronto |
| «newton-seconds»/«pound-seconds» mal pronunciados o mal transcritos | técnico | sin segunda toma (regla); los subtítulos mantienen el texto del guion |
| Brad lento (> 49 s) | técnico | frase prescindible señalada en el guion |
| Música en el celular > 18 dB | técnico | registro medio, comprobar en la mezcla |
