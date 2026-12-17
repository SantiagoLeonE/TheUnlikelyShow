# The Unlikely Show #017 — Mars Climate Orbiter (1999) — PREPRODUCCIÓN (corregida para el guion V2)

- **Historia:** I-004 (ruta editorial #017). **Estado:** dirección visual **aprobada en concepto por el usuario** (revisión consolidada 2026-12-16) con
  seis ajustes, aplicados aquí; guion V2 (`output/the_unlikely_show_017_mars_climate_orbiter_script_v2.md`) pendiente de revisión. La versión de la
  fase 1 queda en el historial de Git. Nada producido; `src/Root.tsx` sin tocar.
- LV-1, E0/E1 y el kit congelado intactos. Nariz C (E17) y E18 desde el diseño.
- Investigación (aprobada): `INVESTIGACION_017_MARS_CLIMATE_ORBITER.md`.
- **Ruta técnica prevista (tras la aprobación):** LV-1 nativo en Remotion (SVG por capas + rig LV-1, X40), copiando a `src/videos/mco/` el módulo de
  personas del #016 (`src/videos/stink/people.mjs`, `drawNose()` C sin tocar), con entrada propia `src/index017.ts` / `src/Root017.tsx` como en el #016.
  La nave, Marte, el campo de estrellas y los insertos son piezas **nuevas** de este Short (nada reciclado de animales ni vehículos anteriores: X56).

## 0. Cambios respecto a la fase 1 (revisión del usuario, 2026-12-16)
| # | Ajuste pedido | Qué cambia en este documento |
|---|---|---|
| A | La tarjeta AMD no puede sugerir una etiqueta «lbf·s» que alguien ignoró | La tarjeta AMD solo lleva **números sin unidades** (lo documentado: valores producidos en lbf·s donde el formato exigía N·s). «lbf·s» aparece solo como **anotación gráfica externa** para el espectador (fuera del mundo: trazo de rotulador sobre el cuadro, color ámbar). La especificación con «N·s» se muestra **aparte**, como documento del mundo. Ya no hay plano de «esquina que nadie mira» (§2.3, escenas A, D, E, F, J; portada A) |
| B | El formulario ISA es conceptual | Se dibuja como **representación del procedimiento formal** (una bandeja/ventana «REPORT ANOMALY» genérica), sin pretender reproducir un documento histórico (§2.4, escenas G y J) |
| C | La trayectoria ámbar es una reconstrucción | Rotulada en la dirección visual como **trayectoria reconstruida** (cálculo posterior con los datos corregidos), no telemetría medida en cada instante; la separación sigue creciendo de forma progresiva (§2.2) |
| D | Nave según el press kit | Tabla de §2.5 confirmada punto por punto: bus 2,1 × 1,6 × 2 m; una sola ala de 3 paneles, 5,5 m; antena de alta ganancia guardada en crucero; ala recogida antes de la inserción; motor principal separado de los propulsores pequeños |
| E | Pérdida sin explosión, restos ni impacto | Escenas H–I: ocultación tras Marte, señal plana, la línea ámbar se desvanece en la franja de atmósfera sin fogonazo; un único corte duro y silencio musical declarado |
| F | Portadas | Concepto cerrado: principal «ONE FILE / LOST A SPACECRAFT», alternativa «100 MILES / TOO LOW», reserva «ONE FILE / PROBE LOST» si la principal no se lee a 108×192; sin PNG/JPG todavía (§10) |

## 1. Aprendizajes aplicados (cómo se verán)
| De | Qué aprendimos | Cómo se aplica aquí |
|---|---|---|
| #015 / #016 | paradoja en las primeras palabras (0,46 s) frente a gancho lento (1,3–5,3 s) | «lost» ≈ 0,4 s; el cuadro 0 ya es la nave rozando Marte con las dos trayectorias separadas |
| #003 (ruta) | parentesco con el Gimli Glider | el hilo es la **acumulación** de empujones mal contados, no una conversión de un día; ningún plano de calculadora ni de repostaje |
| #006/#011 (X23) | objeto-hilo | **trayectoria doble** (punteada cian = la prevista; sólida ámbar = la reconstruida) + **tarjeta de datos AMD** que viaja de sala en sala |
| #009/#014/#016 (X28) | insertos claros pero planos | un inserto por idea, con profundidad (papel con sombra, luz de pantalla), sin fórmulas; flechas comparadas en vez de ecuaciones |
| #013 obs. / #014 (X49) | interiores vacíos / habitados | dos salas de 1999 con identidad propia (Colorado nocturna y nevada; California soleada con palmeras), objetos en tres planos, luz de monitor + lámpara + ventana |
| #016 (X41) | cámara al 54,6 % en planos esquemáticos | todos los insertos con recorrido lineal desde el cuadro 0; el espacio con deriva continua (paralaje de estrellas); medición temprana con copia sin subtítulos |
| #016 obs. 4 | ciclos mecánicos | ninguna acción repetida a la vista: anticipación → acción → reacción → asentamiento |
| #016 obs. 6 | silueta rara de espaldas | personajes en 3/4 o perfil para los gestos con objetos (X32); de espaldas solo de paso |
| #015 | escenas oscuras ilegibles en el celular | el espacio no es negro: fondo azul-violeta profundo con nebulosidad suave; nave con sol duro + relleno de Marte; brillo medio ≥ 0,30 |
| #016 (X53/X54) | escala en metros; plano a otra escala cuando la real es ilegible | nave 2,1 m + ala 5,5 m frente a Marte (6.779 km): la escala real se cuenta con **planos separados** (nave de cerca / Marte con la nave como punto de luz), nunca agrandando la nave junto al planeta |
| #016 (X55) | fundido que acaba cuando cae el plano anterior → salto | todos los fundidos terminan 1–2 cuadros antes |
| #015/#016 (X50) | accesorios desde el esqueleto | taza, hojas, auriculares, tarjeta y ratón colocados desde las muñecas |

## 2. Dirección artística
- **Dos mundos que no se tocan:** el **espacio** (silencioso, frío, preciso: azules violáceos, el oro de las mantas térmicas, el ocre de Marte) y la
  **Tierra de 1999** (cálida, humana: moqueta gris, CRT beige, papel continuo, tazas, post-its, pizarras). Los empujones ocurren allí y se cuentan aquí.
- **Sin logotipos ni insignias reales** (ni de NASA ni de empresas) en la nave ni en las salas: ropa y salas genéricas de 1999. Las ciudades se
  sugieren por el paisaje de la ventana y un mapa de pared, no con cartelas.
- **Paleta por acto:** gancho (Marte, ámbar contra azul profundo) → crucero (sol blanco duro, sombras azules) → Colorado (noche, luz de monitor
  verde-cian, nieve en la ventana) → California (tarde dorada, persianas) → aproximación (Marte llena el cuadro, luz rasante) → final (amanecer frío).

### 2.1 Dos capas de texto (para no inventar nada del archivo)
1. **Texto del mundo** (lo que existió o pudo existir): números en pantallas y en la tarjeta AMD **sin unidades**; la carpeta «SOFTWARE INTERFACE
   SPECIFICATION» con la línea «IMPULSE: N·s»; nombres genéricos de programa en pantalla («SM_FORCES», «AMD FILE») en tipografía de terminal.
2. **Anotación para el espectador** (explicación, no historia): trazos tipo rotulador ámbar dibujados **sobre** el cuadro, fuera de la perspectiva del
   mundo, con la etiqueta **«lbf·s»** junto a los números generados en tierra y, cuando hace falta, **«N·s»** en cian junto a la especificación. Se
   animan como un subrayado/flecha de explicación (como el lápiz de un profesor), aparecen con la palabra que nombran y salen al acabar la frase.
   No llevan sombras del mundo ni los toca ningún personaje.
   (Matiz sobre la regla base «nada de flechas encima de los personajes»: las anotaciones nunca van sobre personajes, solo junto a números u objetos.)

### 2.2 Trayectoria doble
- **Punteada cian = trayectoria prevista** (la que calculaban los navegantes con los datos de los archivos).
- **Sólida ámbar = trayectoria reconstruida**: la que la investigación calculó **después**, con los empujones corregidos. No es telemetría medida en
  cada instante; se dibuja como lo que es: una línea que «se revela» (trazo que crece con un brillo suave), no como un rastro registrado.
- Cada empujón deja un «tic» en la ámbar; la separación entre ambas **crece de forma progresiva** a lo largo del Short (escenas C → G → I), y en el
  final la punteada pasa alta sobre Marte mientras la ámbar se hunde en la franja de atmósfera.
- Siempre los mismos colores y grosor: se reconoce sin audio.

### 2.3 Tarjeta AMD (objeto-hilo)
- Ficha/hoja de impresora de 1999 con el rótulo «AMD» y una **columna de números sin unidades**. Representa los datos del archivo, no su formato
  real (no se inventan campos ni etiquetas).
- La verdad que debe entenderse: los **valores** salieron del software de tierra en lbf·s; la especificación pedía N·s; el software de navegación los
  procesó como N·s. La tarjeta **no lleva ninguna etiqueta de unidades que alguien pudiera leer o ignorar**.
- El espectador recibe la diferencia por las anotaciones de §2.1 (ámbar «lbf·s» en Colorado / cian «N·s» en la especificación de California).

### 2.4 El procedimiento ISA (representación conceptual)
- Se representa el **procedimiento formal de anomalías** que no se usó como una bandeja de entrada vacía rotulada «ANOMALY REPORTS» y, en pantalla,
  una ventana genérica «REPORT ANOMALY» que se cierra sin enviar. Es una **imagen del procedimiento**, no la reproducción de un formulario histórico;
  no se dibujan campos ni logotipos que pretendan ser reales.

### 2.5 La nave (diseño propio basado en el press kit de llegada, sep-1999)
| Pieza | Press kit | Cómo se dibuja | ✔ |
|---|---|---|---|
| Bus | 2,1 m alto × 1,6 m ancho × 2 m fondo; módulos de propulsión y de equipos apilados | caja en perspectiva con mantas térmicas doradas y negras, costuras y cinta; radiadores blancos en una cara | ✔ |
| Panel solar | **una sola ala** de **3 paneles**, 5,5 m de punta a punta, a un lado (asimétrica) | ala azul oscura de 3 paneles con retícula fina, articulada al bus; aletas de aerofrenado | ✔ |
| Antena de alta ganancia | plato de 1,3 m, **guardado durante el crucero** | plato replegado contra el bus en todos los planos (no se despliega en este Short) | ✔ |
| Motor principal | 640 N, tobera bajo el módulo de propulsión | tobera cónica central; **la única** que da llama (azulada) en la inserción | ✔ |
| Propulsores pequeños | 4 × 22 N y 4 × 0,9 N, separados del motor | pequeñas toberas en las esquinas; solo «puffs» de gas blanquecino breves, nunca llama | ✔ |
| Antes de la inserción | ala **recogida** («solar array stowed», 1:41 a. m. hora recibida) | gancho y escena H con el ala plegada; crucero (B, C, G1) con el ala extendida | ✔ |
**Evitar:** cohete completo durante el viaje, rover, platillo, nave genérica, dos alas simétricas, antena desplegada. Las ilustraciones oficiales de
NASA/JPL solo como **referencia de forma** (no se copian ni se calcan).

### 2.6 Marte
Disco ocre con casquete polar norte tenue (llegada sobre el hemisferio norte), nubes de hielo y una tormenta de polvo sugeridas (el objetivo
meteorológico), **franja de atmósfera** fina y luminosa en el limbo. Marte nunca aparece junto a una nave «grande»: cuando la nave está cerca, Marte
es fondo desenfocado o la nave es un punto de luz con su estela.

## 3. Guion visual por escena — V2 (tiempos reales se fijan con la voz, E7)
| # | Frase V2 | Imagen | Acción principal | Cámara | Transición | Luz / paleta | Sonido | Debe entenderse sin audio |
|---|---|---|---|---|---|---|---|---|
| A | NASA lost a spacecraft at Mars because one file used pounds instead of metric. | **Cuadro 0:** la nave (ala recogida) cruza el limbo de Marte en diagonal; bajo ella la **sólida ámbar** se hunde hacia la franja de atmósfera mientras la **punteada cian** pasa alta; en primer término, desenfocada, la **tarjeta AMD** (números sin unidades) gira | la nave enciende el motor principal; con «pounds» aparece junto a la tarjeta la **anotación ámbar «lbf·s»** y, con «metric», una cian «N·s» tachada que no corresponde | travelling lateral siguiendo a la nave + leve giro; la tarjeta con paralaje fuerte | fundido-barrido a la nave en crucero (rebobinado, como el gancho del #011) | luz rasante ámbar de Marte, relleno azul | motor grave lejano, zumbido de datos | una nave junto a Marte va demasiado baja; hay datos con unidades que no encajan |
| B | Mars Climate Orbiter studied Martian weather. | crucero: la nave con el ala de 3 paneles extendida en un campo de estrellas profundo; Marte pequeño y lejano, con nubes y una tormenta de polvo en su disco | la nave gira despacio para apuntar el ala al sol | órbita corta alrededor de la nave (revela el ala única) | continuo hacia C | sol blanco duro, sombras azules | tono de espacio, pulso suave | una nave de ciencia camino de Marte para mirar su tiempo |
| C | Tiny thruster bursts unloaded its reaction wheels, nudging its path. | vista «fantasma» del bus (cubierta semitransparente) con **tres ruedas de reacción** girando; rayos de sol tenues empujan el ala asimétrica | las ruedas se aceleran → 2 toberas pequeñas dan un «puff» → las ruedas se frenan; con cada puff, un tic en la ámbar, que se separa un pelo de la punteada | acercamiento a las ruedas → retroceso para ver las dos líneas | la ámbar «sale» de la escena y se convierte en la línea de una gráfica en un monitor (match-cut por forma) | contraluz de sol | siseo corto de gas en cada puff (en huecos), zumbido de ruedas | pequeños disparos «descansan» las ruedas y apartan la ruta |
| D | Ground software reported those nudges in pound-force seconds. | **Sala de operaciones (Colorado, noche):** consolas con CRT, sillas, impresora matricial con papel continuo, pizarra con un esquema de la nave, mapa de EE. UU. en la pared, ventana con montañas nevadas, tazas, post-its | una ingeniera ejecuta «SM_FORCES»; en la pantalla sale una columna de números (sin unidades) y se genera la **tarjeta AMD**; **anotación ámbar «lbf·s»** junto a la columna con «pound-force seconds»; ella pulsa enviar, gira la silla y coge su café | travelling lateral por la fila de consolas, empuje a la pantalla | la tarjeta sale de la pantalla y cruza el mapa de pared (Colorado → California), fundido con cámara continua | verde-cian de monitor + lámpara cálida; nieve azul | zumbido de sala, teclado, impresora (en hueco) | el software de tierra produce números en libras-fuerza·segundo |
| E | Navigators expected metric newton-seconds, as the rules required. | **Sala de navegación (California, tarde):** persianas, palmeras y colinas por la ventana, estaciones de trabajo, carpetas, gráficas impresas, planta, reloj | la tarjeta llega a la pantalla de un navegante; a su lado, la carpeta «SOFTWARE INTERFACE SPECIFICATION» abierta en «IMPULSE: N·s» (texto del mundo); **anotación cian «N·s»** junto a ella; el programa de navegación carga los números de la tarjeta **como N·s** | empuje sobre el hombro del navegante hacia pantalla y carpeta | match-cut: los números se convierten en dos flechas | dorada rayada por las persianas | aire acondicionado, ratón, papel | la norma decía N·s y el programa trató los números como N·s |
| F | Each nudge therefore counted as less than a quarter of its real effect. | **inserto:** papel milimetrado con sombra; el empujón **real** (flecha ámbar larga, nave en miniatura) y el que **calcula el ordenador** (flecha cian, menos de un cuarto de larga) | la flecha cian se encoge desde la longitud real hasta ~22 %; queda un hueco ámbar sin contar | empuje lento lateral sobre el papel | el papel se pliega y se convierte en la vista de la trayectoria | lámpara cálida | «tic» seco al encogerse | lo calculado es mucho menos que lo real |
| G | The errors piled up for months. Warnings surfaced, but were never formally logged. | **1)** espacio: puff tras puff, la ámbar y la punteada se separan cada vez más (el sol cambia de ángulo, Marte crece) · **2)** sala de California: el navegante compara dos impresiones que no coinciden, las comenta con la jefa de navegación de pie junto a su mesa; en pantalla abre la ventana conceptual «REPORT ANOMALY» y la **cierra sin enviar**; la bandeja «ANOMALY REPORTS» sigue vacía | 1) separación progresiva · 2) sostiene las dos hojas a contraluz, frunce el ceño, se las enseña a la jefa, ella se encoge de hombros pensativa; él vuelve al teclado | 1) deriva lateral larga con paralaje · 2) acercamiento al escritorio | fundido con cámara continua; de 2 a H, la ventana muestra la noche con Marte (punto rojo) | 1) sol que gira · 2) atardecer → noche (lapso ≤ 0,02/cuadro, X44) | tictac acumulativo, teclado, música que tensa | el error crece; lo notan, pero no se eleva formalmente |
| H | In September 1999, it fired its engine and slipped behind Mars. | Marte llena la parte baja del cuadro; la nave (ala **recogida**) llega sobre el hemisferio norte | enciende el **motor principal** (llama azulada) y se oculta tras el limbo; inserto pequeño de la sala: la línea de señal **se aplana** | grúa que acompaña a la nave y se queda mirando el limbo vacío | **corte duro planeado** (el único) a la línea plana en el instante de la ocultación | luz rasante, limbo brillante | motor grave; **clic** de pérdida de señal en el hueco tras «Mars.» + **silencio musical declarado** (X21) | la nave desaparece tras Marte y la señal se corta |
| I | Its path passed about a hundred miles too low. It never called home again. | **inserto lateral esquemático:** curva de Marte, franja de atmósfera luminosa, la punteada cian alta y la **ámbar reconstruida** pasando **dentro** de la franja · luego **la sala**: personas de pie, auriculares en la mano, reloj, traza vacía | la ámbar entra en la franja y **se desvanece** sin fogonazo, sin restos y sin llegar a la superficie; en la sala, un navegante se quita los auriculares despacio y otra persona se sienta | empuje lento en el inserto; retroceso lento en la sala | fundido largo | inserto: ámbar sobre azul; sala: luz de monitores fría | ambiente de sala casi en silencio | la ruta pasó muy por debajo de la prevista; nadie volvió a oír la nave |
| J | NASA's takeaway? The error wasn't the problem. Failing to catch it was. | la **tarjeta AMD** sobre el escritorio junto a la carpeta de especificación («N·s») y la bandeja «ANOMALY REPORTS» vacía; amanecer en la sala | una mano deja la tarjeta junto a la carpeta; por última vez, las anotaciones **ámbar «lbf·s»** (junto a la tarjeta) y **cian «N·s»** (junto a la carpeta) aparecen lado a lado y se apagan | grúa ascendente que se aleja del escritorio, sale por la ventana al cielo del amanecer y termina en Marte con la **punteada** que nunca se cumplió (cierre circular) | — (última palabra = último cuadro + cola mínima) | amanecer frío | nota final, resolución menor contenida | el error se podía haber atrapado |

**Elemento recurrente (X23):** la trayectoria doble en A, C, G1, I y J; la tarjeta AMD en A, D, E y J; las anotaciones lbf·s / N·s en A, D, E y J.

## 4. Escalas comunes (E18 adaptada) — parámetros de diseño
| Elemento | Medida de diseño | Fuente |
|---|---|---|
| Adulto | 1,70 m (LV-1: cabeza 0,39 de la altura) | LV-1 |
| Bus de la nave | 2,1 × 1,6 × 2,0 m | press kit |
| Ala solar | 5,5 m de punta a punta (una sola ala, 3 paneles) | press kit |
| Plato de alta ganancia | Ø 1,3 m, guardado | press kit |
| Rueda de reacción (vista fantasma) | Ø ~0,3 m (diseño, esquemática) | diseño |
| Marte | diámetro 6.779 km; atmósfera como franja esquemática en el inserto I | dato general / esquema |
| Consola / mesa | 0,75 m de alto; monitor CRT 0,4 m; silla 0,9–1,1 m | diseño |
| Puerta / techo | 2,1 m / 2,7 m | diseño |
| Impresora matricial | 0,6 m de ancho sobre mesa | diseño |
Regla de presentación: **la nave y Marte nunca comparten plano a una escala que mienta.** Cerca de la nave: Marte como fondo lejano. Marte entero: la
nave como punto con estela. En los insertos la escala es esquemática y se ve que lo es (papel, retícula, vista fantasma).

## 5. Personajes (todos con nariz C, E17)
Genéricos, sin identidades reales (no se representa a personas concretas de JPL ni de Lockheed Martin):
- **Ingeniera de operaciones** (Colorado): jersey, auriculares, gafas, coleta.
- **Colega de operaciones**: camisa de cuadros, barba corta.
- **Navegante** (California, protagonista humano): camisa de manga corta, corbata floja, gafas, 40 años.
- **Jefa de navegación**: blazer, lápiz detrás de la oreja.
- **Dos operadores** de fondo en la escena de la pérdida.
Expresiones: concentración, duda, preocupación contenida, tensión, silencio. **Sin culpa ni villanos.**

## 6. Acciones de cuerpo completo (anticipación → acción → reacción → asentamiento)
teclear y pulsar enviar · girar la silla y alcanzar una taza · arrancar papel continuo · caminar con hojas · sentarse frente a la pantalla ·
**sostener dos impresiones a contraluz y compararlas** · enseñárselas a una compañera de pie · encogerse de hombros pensativa · abrir y cerrar una
ventana de software · **ponerse de pie despacio** · quitarse los auriculares · apoyar las manos en la mesa · dejar una tarjeta sobre el escritorio.
Manos y objetos desde el esqueleto (X50); transiciones interpoladas de 6–10 cuadros; sin cambios de vista dentro del plano (X42); ningún ciclo
repetido a la vista.

## 7. Cámara y transiciones
Travelling lateral con la nave (A) · órbita corta (B) · acercamiento/retroceso en la vista fantasma (C) · travelling por las consolas (D) · empuje por
encima del hombro (E) · empuje lateral en el papel (F) · deriva larga con paralaje + acercamiento al escritorio (G) · grúa que se queda en el limbo (H) ·
empuje en el inserto + retroceso en la sala (I) · grúa ascendente escritorio → ventana → Marte (J).
Transiciones: match-cuts por forma (trayectoria ↔ gráfica; números ↔ flechas), la tarjeta que cruza el mapa, fundidos con cámara continua
(terminando 1–2 cuadros antes, X55); **un solo corte duro planeado** (H). Movimiento continuo desde el primer cuadro de cada plano (X41); medición
temprana sin subtítulos; objetivo > 80 %.

## 8. Sonido (propuesta)
- **Ambiente:** espacio = tono tenue de diseño (muy bajo); salas = aire acondicionado, zumbido de CRT, teclados, ratón, impresora matricial, papel;
  exterior lejano (Colorado: viento suave; California: pájaros al atardecer).
- **Efectos clave:** zumbido de ruedas de reacción, puffs (en huecos), «tic» de cada empujón, impresora, envío de datos, motor de inserción, **clic
  de pérdida de señal** en el hueco tras «slipped behind Mars.», auriculares sobre la mesa.
- **Música:** pulso electrónico preciso → se desajusta poco a poco con la acumulación → tensión hasta «behind Mars» → **silencio musical declarado**
  (solo el ambiente de la sala) → resolución menor y sobria.
- Música 12–18 dB y efectos ~11–16 dB bajo la voz; −14 LUFS; techo −2,4 dB; **música en el celular ≤ 18 dB** (#016 quedó en 18,4); fondo continuo
  sin huecos (X33).

## 9. E17 y E18
- **E17:** nariz C en todos los humanos (frente, 3/4, perfil); módulo copiado del #016; LV-1 intacto. Hoja de reparto (X34) antes de los planos.
- **E18 (lista por plano):** 1) escala común (§4); 2) tamaño por distancia (estrellas y Marte lejos, nave cerca; personas del fondo más pequeñas);
  3) planos de suelo en las salas (moqueta, patas apoyadas, sombras de contacto); 4) contacto: manos en teclado, taza, hojas, tarjeta, auriculares;
  5) oclusión clara: la nave tapada por el limbo al ocultarse (no atravesándolo); monitores delante de caras solo si se justifica; 6) separación:
  nadie atraviesa mesas ni sillas; 7) cámara: grúas y travellings sin cruzar monitores, lámparas ni la nave; 8) validación: fotos a 9:16 y 270×480 de
  cada plano.

## 10. Portadas — concepto cerrado (E15, CANAL §12b; sin PNG/JPG en esta fase)
| | Principal (A) | Alternativa (B) |
|---|---|---|
| **Frase** | **«ONE FILE / LOST A SPACECRAFT»** (5 palabras, 2 líneas; «ONE FILE» en amarillo) · **reserva** «ONE FILE / PROBE LOST» (4 palabras) si la principal no se lee a 108×192 (X22: «LOST A SPACECRAFT» = 17 caracteres) | **«100 MILES / TOO LOW»** (4 palabras, 2 líneas; «TOO LOW» en rojo) |
| **Composición** | la nave grande en primer término, inclinada hacia Marte, motor principal encendido, ala recogida; la **tarjeta AMD** (números sin unidades) delante, abajo a la izquierda, con la **anotación ámbar «lbf·s»** a su lado y un anillo amarillo; Marte enorme abajo con la franja de atmósfera; texto en el tercio superior sobre degradado oscuro | inserto lateral cinematográfico: curva de Marte abajo, punteada cian alta y **ámbar reconstruida** hundida en la franja; la nave como silueta con resplandor suave donde la línea entra en la franja (sin explosión); a un lado, pequeña, la cara del navegante (reacción contenida) |
| **Verificación** | causa raíz de la junta: archivo de software de tierra en unidades inglesas (MIB p. 16); la nave se perdió | ≈ 170 km (≈ 105 mi) más bajo de lo planeado (MIB p. 7); «100 MILES» redondea a la baja |
| **Riesgo** | «ONE FILE» es la causa raíz textual; las contribuyentes quedan en el vídeo | sin contexto no dice por qué; cifra reconstruida |
Elección provisional: **A**. Ambas se comprobarán con `cover_check.py` a 216×384 y 108×192. Texto dibujado con `CoverText.tsx`; la portada no entra
en el vídeo ni retrasa el gancho.

## 11. Plan de control de calidad
Hoja de reparto (X34) + hoja de la nave en 4 vistas (ala extendida / recogida; antena guardada) comprobada contra §2.5 · fotos por plano + lista E18 ·
**comprobación de las dos capas de texto** (ningún «lbf·s» como texto del mundo; anotaciones fuera de personajes y legibles a 270×480) · brillo
(espacio ≥ 0,30) · detector de saltos · `medir_30fps.py` sin subtítulos, desde la primera versión · validación real del render (cuadros,
decodificación, log) · márgenes por palabra (WAV y MP4) · continuidad del fondo · subtítulos en la banda alta: el subtítulo dice «pound-force
seconds» mientras la anotación muestra «lbf·s» (no es una cifra duplicada, pero se comprobará que no compitan; E11) · portadas con `cover_check.py`.

## 12. Riesgos
| Riesgo | Tipo | Mitigación |
|---|---|---|
| Convertirlo en «km frente a millas» o en una calculadora | histórico | unidades exactas en voz e imagen; sin conversiones en pantalla |
| Sugerir una etiqueta de unidades que alguien ignoró | histórico | tarjeta sin unidades; «lbf·s» solo como anotación al espectador; especificación «N·s» aparte (§2.1, §2.3) |
| Presentar el ISA como documento histórico concreto | histórico | representación conceptual del procedimiento (§2.4) |
| Presentar la línea ámbar como telemetría | histórico | rotulada como reconstrucción; se «revela», no se registra (§2.2) |
| Culpar a una empresa o persona | histórico / ético | «ground software», personajes genéricos, sin logotipos; frase final sobre el sistema |
| Presentar la TCM-5 como causa | histórico | fuera de la narración y de la imagen |
| Afirmar que ardió / se estrelló | histórico | la línea se desvanece en la franja; sin fogonazo, restos ni impacto; voz: «never called home again» |
| «studied» leído como si la nave hubiera hecho ciencia | histórico | señalado en el guion V2 con alternativa; decisión del usuario |
| Parecido con el #003 | editorial | hilo de acumulación; sin repostaje ni cálculo a mano |
| Nave genérica / dos alas / antena desplegada | visual | §2.5 contra el press kit; hoja de la nave |
| Espacio negro e ilegible en el celular | visual | fondo azul-violeta, luz dura + relleno, prueba a 270×480 |
| Escala nave–Marte engañosa | visual (E18) | §4: nunca juntos a escala falsa; insertos esquemáticos |
| Salas o insertos con cámara lenta → < 80 % | técnico | recorridos desde el cuadro 0 (X41); medir pronto |
| «pound-force seconds» / «newton-seconds» mal pronunciados o transcritos | técnico | sin segunda toma (regla); subtítulos con el texto del guion |
| Brad lento (> 49 s) | técnico | frase prescindible señalada en el guion V2 |
| Música en el celular > 18 dB | técnico | registro medio; comprobar en la mezcla |
