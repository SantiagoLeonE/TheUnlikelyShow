# Investigación — Short #017 · Mars Climate Orbiter (1999)

- **Ruta editorial:** #017, idea **I-004** (`RUTA_EDITORIAL_SHORTS_011_020.md`). Historia y orden sin cambios.
- **Fecha:** 2026-12-16 · **Estado:** fase 1 (investigación, dirección visual y guion V1). Sin voz, sin créditos de ElevenLabs.
- **Fuente principal:** NASA, *Mars Climate Orbiter Mishap Investigation Board — Phase I Report* (10-nov-1999), leído completo en texto
  (extraído del PDF oficial con `pdftotext`; páginas citadas por la numeración del informe).
- **Niveles de respaldo:** **D** = directamente documentado en fuente primaria (NASA/JPL) · **P** = respaldado por varias fuentes fiables ·
  **R** = interpretación o reconstrucción que exige cautela.

---

## 1. Resumen ejecutivo

Mars Climate Orbiter (MCO) despegó el 11-dic-1998 para ser «el primer satélite meteorológico interplanetario» y el repetidor de radio de
Mars Polar Lander. Durante los 9,5 meses de crucero, la nave disparaba a menudo pequeños propulsores para descargar el momento angular
acumulado en sus ruedas de reacción (eventos **AMD**, *Angular Momentum Desaturation*). Cada disparo empujaba un poco la trayectoria, y el
equipo de navegación de JPL (California) modelaba esos empujones con los datos de un archivo, el **archivo AMD**, que generaba en tierra el
programa **SM_FORCES** («small forces») del lado de operaciones de la nave (Lockheed Martin Astronautics, Colorado).

La especificación de interfaz (**SIS**) exigía que el impulso de los propulsores viniera en **newton-segundos (N·s)**. El programa de tierra
lo entregó en **libras-fuerza-segundo (lbf·s)**. El software de navegación leyó los números como si fueran métricos y **subestimó el efecto de
cada disparo en un factor de 4,45** (1 lbf = 4,45 N). El software de a bordo hacía la cuenta en métrico y estaba bien: el error estaba solo en
tierra. Como los AMD fueron 10–14 veces más frecuentes de lo previsto (panel solar asimétrico), los errores pequeños se acumularon.

Hubo señales: desde abril de 1999 los navegantes vieron datos anómalos y discrepancias entre soluciones de órbita, pero se trataron de manera
informal (correo electrónico) y no se resolvieron. La maniobra de contingencia TCM-5 se discutió de palabra y no se ejecutó. El 23-sep-1999
la nave encendió el motor de inserción, pasó tras Marte **49 s antes de lo previsto** y no volvió a dar señal. La reconstrucción posterior dio un
paso más cercano de **57 km**, frente a **226 km** planeados (~170 km más bajo) y un mínimo de supervivencia de **80 km**. La junta concluye
que la nave **se destruyó en la atmósfera o salió de nuevo a órbita solar**.

La causa raíz oficial es una sola (unidades en el archivo de tierra); las causas contribuyentes son ocho, casi todas organizativas. NASA lo
resumió así (Weiler, 30-sep-1999): el problema no fue el error, sino que los sistemas de control no lo detectaran.

## 2. Cronología

| Fecha (UTC salvo indicación) | Hecho | Fuente | Nivel |
|---|---|---|---|
| 1993 | NASA inicia el programa Mars Surveyor; JPL centro líder | MIB p. 9 | D |
| 1995 | Se definen MCO y Mars Polar Lander (MPL) (Mars Surveyor '98); Lockheed Martin Astronautics (Denver) contratista principal | MIB p. 9 | D |
| 11-dic-1998, 18:45:51 UTC | Lanzamiento de MCO, Delta II 7425, Complejo 17A, Cabo Cañaveral | Press kit p. 6; MIB p. 9; JPL | D |
| 3-ene-1999 | Lanzamiento de MPL | MIB p. 9 | D |
| dic-1998 → abr-1999 | Los archivos AMD no se usan en la determinación de órbita por errores de formato y de cuaterniones; los navegantes reciben **correos** del contratista con la hora de cada AMD y modelan los empujones por su cuenta | MIB pp. 17–18 | D |
| abr-1999 | Primeros archivos AMD con formato correcto; «casi inmediatamente (en una semana)» se ve que indican **subestimación** de las perturbaciones | MIB p. 18 | D |
| primavera–verano 1999 | Preocupación a nivel de trabajo por discrepancias entre soluciones de navegación; residuos Doppler de los AMD «solo informados informalmente» | MIB p. 13 | D |
| aproximación | Tres esquemas de órbita; las soluciones solo-Doppler indican sistemáticamente un paso más cercano; **no se resuelven** | MIB p. 13 | D |
| 8-sep-1999 | Se calcula la TCM-4 para un primer periapsis de **226 km** (segundo de 210 km para el aerofrenado) | MIB p. 13 | D |
| 15-sep-1999 | Se ejecuta la TCM-4 | MIB p. 13 | D |
| 15–22-sep-1999 | La navegación estima que el periapsis bajó a **150–170 km** | MIB p. 13 | D |
| 23-sep, ~1 h antes de MOI | Con datos de seguimiento más precisos, periapsis «tan bajo como **110 km**»; mínimo superviviente **80 km** | MIB p. 13 | D |
| 23-sep, poco antes de MOI | Se discute **de palabra** pedir la TCM-5; nunca se ejecuta | MIB p. 19 | D |
| 23-sep, 09:00:46 UTC | Encendido del motor principal (MOI); quemado previsto de 16–17 min (motor de 640 N) | MIB p. 13; press kit pp. 6, 16 | D |
| 23-sep, 09:04:52 UTC | Pérdida de señal por ocultación tras Marte, **49 s antes de lo previsto**; no se recupera tras los 21 min de ocultación previstos | MIB p. 13 | D |
| 23–25-sep-1999 | Intentos exhaustivos de recuperar la señal, sin éxito | MIB p. 13 | D |
| 23-sep-1999 | JPL: nave «believed to be lost due to a suspected navigation error»; aproximación aparente de ~60 km frente a ~150 km previstos; mínimo superviviente estimado 85 km | JPL release 99-080 | D (cifras preliminares) |
| 27-sep-1999 | Navegantes e ingenieros de la nave discuten discrepancias de modelado de Δv | MIB p. 13 | D |
| 29-sep-1999 | Se descubre que los Δv de las «small forces» estaban bajos por un factor **4,45** (lbf·s en vez de N·s) | MIB p. 13 | D |
| 30-sep-1999 | JPL/NASA: una transferencia de información entre el equipo de la nave (Colorado) y el de navegación (California): un equipo usó unidades inglesas y el otro métricas | JPL release 99-083 / NASA 99-113 | D |
| 15-oct-1999 | NASA crea la Mishap Investigation Board (presidente: Art Stephenson, director de Marshall) | MIB p. 15 | D |
| 18–22-oct-1999 | Reuniones de la junta en JPL | MIB p. 15 | D |
| 10-nov-1999 | Informe de Fase I (causa raíz + 8 causas contribuyentes + recomendaciones para MPL) | MIB | D |
| 3-dic-1999 | Llegada de Mars Polar Lander (se perdió por otra causa; fuera de esta historia) | MIB p. 6 (fecha prevista) | D (fecha) |

## 3. El error técnico, explicado

1. **Por qué había disparos pequeños.** La nave mantenía su orientación con ruedas de reacción («flywheels»). La presión de la luz solar sobre
   el **único panel solar, asimétrico** respecto al cuerpo, cargaba esas ruedas de momento; para descargarlas se disparaban propulsores pequeños:
   un **evento AMD**. Fueron **10–14 veces más frecuentes** de lo que esperaba el equipo de navegación (MIB pp. 6, 20). Se había previsto un giro
   diario de 180° («barbecue mode») para compensarlo; se eliminó del plan y ese cambio **no se comunicó** a los navegantes (MIB p. 20). — D
2. **Por qué importaban.** Cada disparo cambia un poco la velocidad (Δv) y, por tanto, la trayectoria. Modelar esas «small forces» es «crítico»
   para conocer la trayectoria (MIB p. 17). — D
3. **El archivo.** Tras cada AMD, la telemetría bajaba a tierra, la procesaba el programa **SM_FORCES** y el resultado se guardaba en el
   **archivo AMD**, que usaba el equipo de navegación de JPL. Contenía, entre otras cosas, el **«impulse bit»** (impulso por pulso de cada
   propulsor) y el tiempo de disparo, con los que se calcula el Δv (MIB p. 17). — D
4. **Las unidades.** La **SIS** (Software Interface Specification del proyecto MSOP) exigía **N·s**. El programa de tierra escribió **lbf·s**. La
   SIS «no se siguió» (MIB p. 16). Los navegantes asumieron, como decía el requisito, que los datos eran métricos (MIB p. 6). — D
5. **El factor 4,45.** 1 libra-fuerza = 4,45 newtons. Al leer lbf·s como N·s, cada impulso parecía **4,45 veces más pequeño** (≈ 22 %: «menos de
   un cuarto»). La junta: el procesamiento «underestimated the effect on the spacecraft trajectory by a factor of 4.45» (MIB p. 16) y «the small
   forces ΔV's … was low by a factor of 4.45» (p. 13). Lo subestimado fue el **efecto de los disparos AMD** (impulso → Δv → trayectoria), **no** una
   distancia ni una conversión de kilómetros a millas. — D
6. **A bordo estaba bien.** «The AMD software installed on the spacecraft used metric units for the computation and was correct… Mismodeling only
   occurred in the ground software.» (MIB p. 17). — D
7. **Por qué no se vio.** (a) Durante los primeros 4 meses los archivos no se usaban (formato) y se trabajó con correos y estimaciones propias; (b) el
   Doppler solo mide el movimiento a lo largo de la línea Tierra–nave, y el empuje de los AMD era **casi perpendicular** a esa línea: el error
   sistemático quedó «present but undetected»; (c) ese empuje también era perpendicular a la trayectoria y la fue bajando hacia Marte (MIB p. 18);
   (d) los navegantes no sabían hasta mucho después del lanzamiento que la propia nave calculaba y enviaba esos Δv: compararlos con el
   seguimiento «might have uncovered the units problem» (MIB p. 21). — D
8. **Acumulación.** Muchos AMD × un error sistemático pequeño en cada uno → «small errors being introduced in the trajectory estimate over the
   course of the 9-month journey» (MIB p. 7). — D

**Diferencia con el Gimli Glider (#003):** en Gimli, unas personas cargaron combustible con un factor de densidad equivocado (kg frente a libras),
una sola vez, el mismo día. En MCO el error estaba **dentro de un archivo de software entre dos organizaciones**, fue **invisible** para el
seguimiento por radio, se repitió en **cada empujón** durante meses, y el software de a bordo era correcto. El guion lo cuenta como «empujones
que cuentan de menos y se acumulan», no como «una conversión mal hecha».

## 4. Causa raíz y causas contribuyentes

**Causa raíz (única, MIB p. 16):** «the failure to use metric units in the coding of a ground software file, "Small Forces," used in trajectory
models». Definición usada (NPG 8621): la primera acción o falta de acción de la cadena que podía controlarse sistemáticamente.

**Causas contribuyentes (8, MIB pp. 7, 17–24):**
1. Modelado de los cambios de velocidad de la nave no detectado (incluye la poca observabilidad Doppler).
2. El equipo de navegación no conocía a fondo la nave (control de actitud; llegó poco antes del lanzamiento, no participó en las pruebas del
   software de tierra ni en las revisiones de diseño PDR/CDR).
3. **TCM-5 no ejecutada** (contingencia prevista para subir el periapsis; se pidió de palabra; sin análisis, pruebas ni criterios de decisión; el
   calendario de MOI a bordo tenía prioridad; preocupación por el calendario de aerofrenado y el apoyo a MPL; «criticality … not fully understood»).
   **Es contribuyente, no causa raíz.**
4. Ingeniería de sistemas que no gestionó bien el paso de desarrollo a operaciones (p. ej. la eliminación del «barbecue mode» no comunicada).
5. Comunicación insuficiente entre elementos del proyecto; navegación «somewhat isolated»; uso del correo en lugar del proceso formal de
   anomalías **ISA** (Incident, Surprise, Anomaly) → el problema «slipping through the cracks» (p. 21).
6. Personal de navegación insuficiente (MSOP llevaba 3 misiones a la vez; MCO con un jefe de equipo y un navegante).
7. Formación insuficiente (nave, ISA, seguimiento de la SIS, pruebas de extremo a extremo del software de tierra).
8. Verificación y validación que no cubrió el software de tierra (la SIS existía pero no se usó; no consta prueba de extremo a extremo ni V&V
   independiente).

Observaciones adicionales (no causales según la junta): margen de trayectoria para MOI que se fue erosionando; revisiones independientes sin
navegación; planificación de contingencias (TCM-5) sin criterios Go/No-Go (MIB pp. 25–26).

**Reparto de responsabilidad:** la junta no culpa a una persona. El error lo introdujo el software de tierra del lado de la nave, pero las
causas que impidieron detectarlo son del sistema (JPL y contratista, gestión, procesos). Weiler (NASA): «The problem here was not the error, it
was the failure of NASA's systems engineering, and the checks and balances in our processes to detect the error.» (30-sep-1999). Stone (JPL):
«Our inability to recognize and correct this simple error has had major implications.»

## 5. Consecuencias y pérdida de la misión

- **Trayectoria esperada:** primer periapsis 226 km tras MOI; segundo 210 km para empezar el aerofrenado (MIB p. 13). El press kit (sep-1999)
  preveía: motor 16–17 min, pasar tras Marte 5 min después del encendido y reaparecer 26 min después (hora recibida en Tierra 2:01 → 2:06 → 2:27
  PDT); órbita inicial de 12–17 h; aerofrenado hasta noviembre; órbita final circular de 421 km.
- **Desviación hallada:** reconstrucción con los Δv corregidos → periapsis **57 km**, «judged too low for spacecraft survival» (MIB p. 14).
  Resumen ejecutivo: «approximately 170 kilometers lower than planned» (≈ 105 millas). Mínimo superviviente: **80 km** (MIB p. 13).
- **Llegada:** encendido 09:00:46 UTC; todo nominal hasta la ocultación a las 09:04:52 UTC, **49 s antes** de lo previsto (la nave estaba más baja
  y desapareció antes tras el planeta). Nunca volvió la señal.
- **Por qué se perdió la señal:** la ocultación tras Marte **estaba prevista**; lo anómalo fue que llegara antes y que la nave no reapareciera.
- **Destino oficial:** «MCO either was destroyed in the atmosphere or re-entered heliocentric space after leaving Mars' atmosphere» (MIB p. 7).
  Las páginas actuales de JPL/NASA Science dicen que «burned up in Mars' atmosphere»: es la versión resumida; la junta deja las dos opciones.
  **Nunca aterrizó ni se estrelló como tal en la superficie por lo documentado.**
- **Misión:** se perdió la ciencia del clima (PMIRR, MARCI) y el repetidor previsto para MPL; MPL usaría Mars Global Surveyor como repetidor
  (MIB p. 11). Carl Pilcher (NASA, 23-sep): «This is not necessarily science lost; it is science delayed.»

## 6. Datos y cifras confirmados

| Dato | Valor | Fuente | Nivel |
|---|---|---|---|
| Lanzamiento | 11-dic-1998, Delta II 7425, LC-17A Cabo Cañaveral | Press kit; MIB; JPL; NASA Science | D |
| Pérdida | 23-sep-1999 | MIB; JPL | D |
| Crucero | 9,5 meses («9-month journey» en el resumen) | MIB pp. 7, 10; press kit | D |
| Objetivo | «first interplanetary weather satellite» + relé de MPL | MIB p. 6; press kit p. 3 | D |
| Instrumentos | PMIRR (radiómetro infrarrojo), MARCI (cámara de color) | Press kit; JPL | D |
| Bus | 2,1 m alto × 1,6 m ancho × 2 m fondo | Press kit p. 19 | D |
| Panel solar | una sola ala de 3 paneles, 5,5 m de punta a punta | Press kit pp. 6, 20; MIB p. 10 | D |
| Antena de alta ganancia | plato de 1,3 m, **plegada en crucero**, se desplegaría en la órbita de cartografía | Press kit pp. 18, 20 | D |
| Durante MOI | panel solar **plegado** (1:41 a. m.), desplegado tras reaparecer | Press kit p. 13 | D |
| Masa al lanzamiento | 629 kg (338 kg seca + 291 kg combustible) | Press kit; MIB p. 11 | D |
| Motor principal | 640 N (hidracina + tetróxido de nitrógeno); propulsores 4 × 22 N y 4 × 0,9 N | Press kit p. 20 | D |
| Distancia recorrida | 669 millones de km (416 millones de millas) | Press kit p. 6 | D |
| AMD más frecuentes | 10–14 veces lo esperado | MIB pp. 6, 20 | D |
| Unidades | SIS: N·s; entregado: lbf·s | MIB p. 16 | D |
| Factor | 4,45 (1 lbf = 4,45 N) | MIB pp. 13, 16, 17 | D |
| Periapsis planeado / estimado / real | 226 km / 150–170 km (semana) y 110 km (1 h antes) / 57 km | MIB pp. 13–14 | D |
| Mínimo superviviente | 80 km (MIB); 85 km (estimación de JPL del 23-sep) | MIB p. 13; JPL 99-080 | D (diferencia documentada) |
| Diferencia | ~170 km más bajo de lo planeado (≈ 105 millas) | MIB p. 7 | D |
| Encendido / pérdida de señal | 09:00:46 / 09:04:52 UTC; 49 s antes de lo previsto | MIB p. 13 | D |
| Coste (Mars '98, ambas naves) | 193,1 M$ desarrollo + 42,8 M$ operaciones = 235,9 M$ (sin lanzadores ni DS2) | Press kit p. 6 | D |
| Coste con lanzadores | 327,6 M$ (añade 91,7 M$ de lanzamiento) | secundarias (Wikipedia, NSTA, Guinness…) | P (suma coherente con el press kit) |
| «Nave de 125 M$» | cifra de prensa (IEEE Spectrum) sin desglose | secundaria | R → **no se usa** |

## 7. Mitos, simplificaciones y afirmaciones a evitar

| Afirmación popular | Problema | Formulación segura |
|---|---|---|
| «Confundieron kilómetros y millas» / «pulgadas y centímetros» | Falso. Eran **libras-fuerza-segundo frente a newton-segundos** (impulso). El comunicado de 1999 habla de «inches, feet and pounds» como ejemplo genérico | «one file used pounds instead of metric» + «pound-seconds / newton-seconds» |
| «Lockheed usaba unidades imperiales y la NASA métricas» | Simplifica: la regla del proyecto era métrico; un programa de tierra no la siguió; a bordo era métrico | «one team's software» frente a «the navigators» |
| «Un error de conversión en la nave» | El software de a bordo era correcto; el error estaba en tierra | «the error was on the ground» (si se usa) |
| «Un solo error tonto lo destruyó todo» | Hubo una causa raíz y **8 contribuyentes**; varios controles fallaron | «The error wasn't the problem. Missing it was.» (Weiler) |
| «Culpa de un ingeniero / un becario» | No documentado; la junta habla de procesos | nunca nombrar ni insinuar culpables individuales |
| «La TCM-5 lo habría salvado» / «causa de la pérdida» | Es causa **contribuyente**; no sabemos si habría bastado | no se narra; como mucho, imagen de una opción no tomada |
| «Se estrelló en Marte» / «aterrizó» | La junta: destruida en la atmósfera **o** de vuelta a órbita solar | «It never called home again» / «was never heard from again» |
| «Se quemó en la atmósfera» (JPL actual) | Una de las dos opciones de la junta | no afirmarlo como hecho; la imagen: la nave entra en la bruma y la señal se corta |
| «Pasó a 57 km del suelo» como hecho medido | Es una **estimación posterior** | «about a hundred miles too low» (≈ 170 km por debajo de lo planeado) |
| «Costó 125 / 193 / 327 millones» sin matizar | Cifras de alcance distinto | no se usa coste en la narración |
| «Nadie lo notó» | Sí lo notaron: anomalías desde abril y discrepancias Doppler, tratadas de manera informal | «Doubts surfaced, but only in emails.» |

## 8. Afirmaciones del guion V1 y sus fuentes

| # | Frase | Fuente | Nivel | Matiz |
|---|---|---|---|---|
| 1 | NASA lost a spacecraft at Mars because one file used pounds instead of metric. | MIB p. 16 (causa raíz: archivo de tierra en unidades inglesas en vez de métricas); JPL 99-083 | D | «pounds» = libra-fuerza·segundo, aclarado en la frase 4; «because» = causa raíz (las contribuyentes van en 7 y 10) |
| 2 | Mars Climate Orbiter was built to study Martian weather. | MIB p. 6 («first interplanetary weather satellite»); press kit p. 3 | D | también era relé de MPL (se ve en imagen, no se narra) |
| 3 | Tiny thruster bursts kept it steady; each one nudged its path. | MIB pp. 6, 17 (AMD: disparos para descargar las ruedas; cada uno cambia la velocidad) | D / R leve | «kept it steady» simplifica «mantener las ruedas de reacción en su rango» (control de actitud) |
| 4 | One team's software reported those nudges in pound-seconds. | MIB pp. 16–17 (SM_FORCES → archivo AMD en lbf·s); JPL 99-083 (equipo de la nave, Colorado) | D | «nudges» = impulso (impulse bit) de los disparos |
| 5 | The navigators expected metric newton-seconds, as the rules required. | MIB pp. 6, 16 (SIS exigía N·s; los modeladores asumieron métrico) | D | «the rules» = la especificación de interfaz (SIS) |
| 6 | So each nudge counted as under a quarter of its real size. | MIB pp. 13, 16 (factor 4,45 → 1/4,45 ≈ 0,22) | D | se habla del efecto calculado del disparo, no de la nave |
| 7 | The errors piled up for months. Doubts surfaced, but only in emails. | MIB p. 7 (errores pequeños acumulados); p. 13 (residuos «only informally reported»); p. 21 (e-mail en lugar del ISA) | D | el correo no es «la causa»: es parte de la causa contribuyente 5 |
| 8 | In September 1999, it fired its engine and slipped behind Mars. | MIB p. 13 (09:00:46 encendido; 09:04:52 ocultación, 49 s antes) | D | la ocultación estaba prevista; lo anómalo fue el adelanto |
| 9 | It was about a hundred miles too low. It never called home again. | MIB p. 7 («approximately 170 kilometers lower than planned» ≈ 105 mi); p. 13 (señal no recuperada) | D | «about»; la cifra exacta es una reconstrucción |
| 10 | NASA's verdict? The error wasn't the problem. Missing it was. | Weiler, NASA Associate Administrator, JPL 99-083 / NASA 99-113 (30-sep-1999); coherente con MIB p. 7 | D (cita parafraseada) | es la valoración de un alto cargo de NASA, no el texto de la junta; por eso «NASA's verdict» con cita abreviada fiel |

## 9. Bibliografía

| Fuente | Entidad | Fecha | Tipo | URL |
|---|---|---|---|---|
| Mars Climate Orbiter Mishap Investigation Board — Phase I Report | NASA (MIB, presidente A. Stephenson) | 10-nov-1999 | primaria, informe oficial | https://discovery.larc.nasa.gov/PDF_FILES/MCO_report_2.pdf (copia idéntica en LLIS: https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf) |
| Mars Climate Orbiter Arrival Press Kit | NASA / JPL | sep-1999 | primaria, kit de prensa | https://www.jpl.nasa.gov/news/press_kits/mcoarrivehq.pdf |
| «Mars Climate Orbiter Team Finds Likely Cause of Loss» (99-083) | NASA / JPL | 30-sep-1999 | primaria, comunicado | https://www.jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss/ (texto también en https://nssdc.gsfc.nasa.gov/planetary/text/mco_pr_19990930.txt, NASA 99-113) |
| «NASA's Mars Climate Orbiter Believed to Be Lost» (99-080) | NASA / JPL | 23-sep-1999 | primaria, comunicado (datos preliminares) | https://www.jpl.nasa.gov/news/nasas-mars-climate-orbiter-believed-to-be-lost |
| Mars Climate Orbiter (misión) | NASA / JPL | página actual | primaria, ficha | https://www.jpl.nasa.gov/missions/mars-climate-orbiter/ |
| Mars Climate Orbiter (misión) | NASA Science | act. 15-sep-2025 | primaria, ficha | https://science.nasa.gov/mission/mars-climate-orbiter/ |
| NASA Lessons Learned 641 y 916 | NASA LLIS | — | primaria | https://llis.nasa.gov/lesson/641 · https://llis.nasa.gov/lesson/916 — **no se pudieron leer** (página dinámica); el PDF adjunto a la 641 es el mismo informe de Fase I (leído) |
| Coste Mars Surveyor '98 (327,6 M$) | Wikipedia «Mars Surveyor '98»; NSTA case study; Guinness | — | secundarias | https://en.wikipedia.org/wiki/Mars_Climate_Orbiter · https://www.guinnessworldrecords.com/world-records/101255-most-expensive-metric-imperial-conversion-error |
| «Why the Mars Probe went off course» | IEEE Spectrum | 1999 | secundaria (cifra de 125 M$) | https://spectrum.ieee.org/why-the-mars-probe-went-off-course |
| Physics Today, «Mars Climate Orbiter lost» | AIP | 1999 | secundaria (confirma «170 km») | https://physicstoday.aip.org/news/mars-climate-orbiter-lost |

## 10. Dudas o contradicciones no resueltas

1. **Altitud mínima superviviente:** 85 km (JPL, 23-sep, preliminar) frente a 80 km (junta). → Se usa la de la junta; no se narra.
2. **Aproximación real:** ~60 km (JPL, 23-sep) frente a 57 km (junta, reconstrucción). → «about a hundred miles too low» (diferencia frente a lo
   planeado, de la junta), sin dar la altitud final.
3. **Destino:** «burned up» (fichas actuales de NASA/JPL) frente a «destruida o en órbita solar» (junta). → La narración no lo decide.
4. **Duración del viaje:** 9 meses (resumen de la junta, JPL) frente a 9,5 meses (cuerpo del informe, press kit). → «for months» en el guion.
5. **Autor exacto del SM_FORCES:** el informe dice «small forces software development team» sin nombrarlo; el comunicado sitúa el lado
   inglés en el «spacecraft team in Colorado» (Lockheed Martin Astronautics). → «One team's software» (no se nombra a la empresa en la voz).
6. **Lessons Learned 641/916:** no se pudieron leer en línea; su contenido sobre TCM-5 se cubre con el informe de Fase I (pp. 19, 25–26).
   Tampoco se leyó el informe de Fase II (procesos, 2000): no se necesita para el guion.
7. **Coste:** tres cifras con alcances distintos (125 M$ prensa; 235,9 M$ press kit para dos naves sin lanzadores; 327,6 M$ con lanzadores).
   → No se usa en la narración ni en la portada.
8. **«Kept it steady»:** la descarga de momento no estabiliza directamente; permite que las ruedas sigan controlando la orientación. Es una
   simplificación aceptable (R leve); alternativa más literal si el usuario la prefiere: «Tiny thruster bursts kept its spinning wheels in check».
