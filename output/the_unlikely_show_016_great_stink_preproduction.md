# The Unlikely Show #016 — The Great Stink of London — PREPRODUCCIÓN (actualizada al guion V2)

- **Historia:** I-008 (ruta editorial #016). **Estado:** concepto aprobado por el usuario (revisión consolidada 2026-12-14); escenas ajustadas al
  guion V2 (`output/the_unlikely_show_016_great_stink_script_v2.md`). La versión de fase 1 queda en el historial de Git (commit 821bc1d8).
- LV-1, E0/E1 y el kit congelado intactos.
- Investigación: `INVESTIGACION_016_GREAT_STINK_LONDON.md`. Guion: V2 (107 palabras); V1 conservado.
- **Ruta técnica prevista:** LV-1 nativo en Remotion (SVG por capas + rig LV-1, X40), copiando a `src/videos/stink/` el módulo de personas del #015
  (`drawNose()` C) y `poses.mjs`; ampliando poses de cuerpo completo (§6).

## 1. Aprendizajes aplicados (cómo se verán)
| De | Qué aprendimos | Cómo se aplica aquí |
|---|---|---|
| #015 | paradoja en la palabra 3–5 (0,46 s) | «stank» en la palabra 5 (~1,2 s); el cuadro 0 ya es el Parlamento junto al río con el aire espeso y gente tapándose la nariz |
| #015 | E18 desde el diseño encontró 3 errores antes del render | tabla de escalas común (§4) + lista E18 por plano urbano (§9) + fotos a 270×480 en cada ronda |
| #014 (obs. grave) | peatones «encima» de los coches | calle con **acera elevada, bordillo y calzada** separados; carruajes siempre en la calzada, más lejos que la acera en el encuadre o tapando correctamente; nada en la misma capa sin plano de suelo |
| #013 (obs.) / #014 | interiores vacíos / habitados | Comisión y Board: madera, bancos, estanterías, lámparas de gas, papeles, mapas, ventanas góticas con vista, cortinas |
| #013 | exteriores ricos; tercio inferior vacío (X48) | primer término nítido: barandilla de piedra, barro de la orilla con objetos, adoquines con charcos; el sujeto en la mitad baja |
| #015 | poses rígidas, paso del casco torpe | acciones de cuerpo completo con anticipación → acción → reacción → asentamiento; posiciones de manos y objetos desde el esqueleto (X50) |
| #015 | escenas oscuras poco legibles en el celular | el túnel con faroles de obra cálidos y bordes de luz; brillo medio ≥ ~0,30 |
| #015 | instante de transición ilegible (vuelco) | superficie → subsuelo con un **corte esquemático que se abre** (capa de calle que se levanta), no deformaciones |
| #009/#014 (X28) | insertos-diagrama claros | 2 cortes: «antes» (casa → desagüe → río) y «después» (interceptor paralelo al río que corta los desagües) |
| #006/#011 (X23) | objeto-hilo | **el río** y una **ventana gótica** del Parlamento: cerrada por el olor (frase 4) → abierta al final (frase 9) |

## 2. Dirección artística
- **Londres vivo en 1858:** ladrillo londinense amarillo y hollín, piedra de Portland, adoquines, faroles de gas, hansom cabs, carros, vapores de río,
  barcazas, chimeneas, carteles de comercio (texto del mundo en inglés, sin cifras habladas), árboles en una plaza.
- **El Parlamento:** fachada gótica perpendicular del Palacio de Westminster junto al agua, **con obras** (la Torre del Reloj y la Torre Victoria se
  completaron hacia 1859–60: **verificar en la producción** con una fuente fiable antes de dibujar las torres; por defecto, andamios discretos en lo alto y
  sin esfera iluminada). En 1858 **no existe el Victoria Embankment**: la orilla es de fango y escaleras de agua. El puente de Westminster estaba en obras
  (verificar; por defecto, fuera de encuadre).
- **Paleta por acto:** mediodía de calor (amarillos sucios, cielo blanquecino, río ocre-verdoso con brillos aceitosos) → interiores cálidos de madera y gas
  → la Board (verde oscuro y latón) → túnel (ladrillo naranja con faroles) → 1866 (mapa sepia) → final al atardecer (azules limpios, río con reflejos).
  Nada de marrón uniforme.
- **El olor visible (con moderación):** una capa de bruma amarillenta que se ondula desde el río, partículas en el aire caliente, reflejos rotos en el agua,
  espuma y lodo en la orilla; reacciones humanas (pañuelos, ventanas). **Sin** residuos modernos, sin animales muertos, sin chistes escatológicos.

## 3. Guion visual por escena — V2 (tiempos reales se fijan con la voz, E7)
| # | Frase V2 | Imagen | Acción | Cámara | Luz | Sonido |
|---|---|---|---|---|---|---|
| A | The river beside Parliament stank so badly that lawmakers passed a sewer bill in eighteen days. | **Cuadro 0:** desde el agua, la fachada fluvial del Palacio (encuadre parcial; torres con andamio, **sin esfera de reloj**), orilla de fango expuesta, escaleras de agua; bruma tenue y baja que sale **del río** (calor), nunca humo de chimenea ni nube amarilla sobre la ciudad | barquero en primer término se gira con asco; en la terraza dos parlamentarios con pañuelos; un oficinista cruza deprisa con un legajo | travelling lateral sobre el agua → leve grúa a la terraza | mediodía caliente | agua lenta, remos, murmullo; pulso incómodo |
| B | Old drains were built for rainwater, but flush toilets sent sewage through them. | **corte esquemático** en 4 pasos legibles: 1 inodoro de cisterna → 2 desagüe de la casa → 3 alcantarilla antigua de la calle (con rejilla de lluvia: primero cae lluvia) → 4 salida al Támesis | primero corre agua de lluvia azul por la red; luego entra el flujo marrón desde el inodoro por el mismo camino hasta el río; un único recorrido, sin tubos cruzados | descenso a través de la calzada | diagrama sobre papel envejecido | lluvia, cisterna, agua en tubos |
| C | Summer heat and low water made the stench worse. | orilla con el río bajo: bancos de fango brillantes, línea de agua alta marcada en el muro, sol, aire que vibra | una pasajera de vapor se tapa; un niño en la escalera de agua retrocede | panorámica lenta por el fango | sol duro | zumbido de calor, chapoteo |
| D | Inside Parliament, lawmakers shut the windows. | sala de comisión con vista al río: madera, bancos, estanterías, ventanas góticas, cortinas (secas, decorado), lámparas de gas, papeles | **acción principal:** un ujier cierra la ventana gótica con las dos manos; un parlamentario se tapa y vuelve a su papel. **Sin cortinas mojadas ni químicos** | travelling interior hacia la ventana | interior cálido | cierre de ventana, murmullo |
| E | Many doctors still blamed foul air for cholera. | calle victoriana con acera elevada, bordillo y calzada (cab con caballo enganchado, E18); bruma muy sutil que sube del río al fondo | un médico señala el aire; un caballero y una mujer se cubren la cara. **Sin microbios, sin olor antropomorfo** | órbita corta | luz turbia | viento suave, cascos lejanos; silencio musical declarado tras «cholera.» |
| F | Interceptor plans had stalled for two years. / The law gave the Metropolitan Board of Works power and funding. | oficina de la Board: mesa, mapa de Londres en la pared, planos de interceptores, legajo polvoriento de planes anteriores (sellos de rechazo sin texto), secretario, reloj, tintero | Bazalgette (ingeniero jefe) sopla el polvo del legajo y desenrolla el plano; luego el secretario deja la ley lacrada sobre la mesa de la Board. **Ni bolsa de dinero ni Bazalgette solo**: la ley va a la institución | empuje lento hacia la mesa | verde oscuro + latón, gas cálido | papel, lacre, reloj |
| G | The Board built giant tunnels to carry sewage downstream, away from central London. | **corte esquemático 2:** el interceptor paralelo al río recoge los desagües antiguos antes del río y lleva el flujo **marrón** hacia el este, fuera de cuadro; luego la obra: zanja abierta y túnel de ladrillo | peones: excavar, transportar ladrillos, empujar carretilla, colocar ladrillos; capataz con nivel; ingeniero revisa un plano. **Sin depuradora; el agua no sale limpia** | descenso calle → zanja → travelling en el túnel | faroles de obra cálidos | palas, ladrillos, martillos |
| H | When cholera returned in 1866, it hit mainly districts not yet connected. | mapa esquemático (no cartografía exacta): la red se ilumina de oeste a este; **un área** del este queda sin conectar y sombreada; parte del este sí conectada | una mano marca el área con lápiz | empuje sobre el mapa | sepia | pluma, música grave |
| I | Built amid fears of poisoned air, the sewers helped protect drinking water. | **fuente pública de agua potable** (caño de hierro), independiente del río: una mujer llena una jarra; **nadie bebe del Támesis**; luego **corte temporal explícito** (fundido + cartela «LATER» en el mundo, sin cifra) a la orilla con el **Victoria Embankment** posterior | la mujer llena la jarra y sonríe; la ventana gótica abierta (rima con D) | grúa ascendente tras el salto | atardecer limpio | ciudad tranquila, resolución musical |

**Notas de Westminster (§4 del brief):** en 1858 nada de Victoria Embankment; Torre del Reloj sin reloj funcionando (el reloj arrancó en 1859) y con
andamio; el nuevo puente de Westminster en obras (1854–62) → fuera de encuadre. Si un elemento no se puede verificar: encuadre parcial.

## 4. Escalas comunes (E18) — parámetros de diseño, no datos históricos
| Elemento | Medida de diseño |
|---|---|
| Adulto | 1,70 m (LV-1: cabeza 0,39 de la altura) |
| Chistera | +0,18 m |
| Hansom cab | 2,3 m de alto, ruedas Ø 1,7 m; caballo 1,6 m a la cruz, enganchado por las varas |
| Acera | 0,15–0,2 m sobre la calzada; bordillo de piedra visible |
| Farol de gas | 3,0 m |
| Puerta de casa / ventana gótica | 2,4 m / 3,5 m |
| Túnel interceptor (obra) | Ø 2,5–3 m (los mayores; diseño) — una persona de pie cabe con holgura |
| Barco de vapor del río | 30–40 m (lejano) |

## 5. Personajes (todos con nariz C, E17)
Barquero · dos parlamentarios (levita, chistera) · oficinista · pasajera con crinolina · niño · ujier · médico · caballero ·
**Joseph Bazalgette** (sobrio, ropa de oficina de 1858, sin retrato fiel ni rasgos exagerados; se puede sugerir el bigote ancho conocido de sus retratos,
sin caricaturizar) · secretario · 4 peones (gorra, chaleco, camisa remangada) · capataz · Farr (solo mano y manga) · mujer en la fuente.
Expresiones: asco contenido, incomodidad, preocupación, concentración, alivio, satisfacción tranquila.

## 6. Acciones de cuerpo completo (anticipación → acción → reacción → asentamiento)
remar y girarse · cubrirse con un pañuelo · caminar deprisa con un legajo · vaciar un cubo · retroceder en una escalera · **cerrar una ventana gótica con las
dos manos** · cerrar una contraventana · señalar el aire · soplar polvo · **desenrollar un plano** · dejar un documento
con lacre · **cavar con pala** · **empujar una carretilla** · colocar ladrillos con paleta · revisar un nivel · marcar un mapa · llenar una jarra · abrir una ventana.
Nuevo para este Short: transiciones entre poses interpoladas en 6–10 cuadros (lección #010/#015) y posiciones de manos calculadas desde el esqueleto (X50).

## 7. Cámara y transiciones
Travelling lateral sobre el agua (A) · descenso a través de la calzada hacia el corte (B) · panorámica por el fango (C) · travelling interior (D) · órbita
corta en la calle (E) · empuje en la oficina (F) · descenso calle → zanja → túnel (G) · empuje en el mapa (H) · grúa ascendente final (I).
Transiciones: fundidos con cámara continua donde cambia el lugar; las del subsuelo con el corte esquemático que se abre/cierra (sin instantes ilegibles).
Objetivo de movimiento > 80 % sin forzarlo; 0–1 cortes duros.

## 8. Sonido (propuesta)
- **Ambiente:** ciudad victoriana (cascos y ruedas de hierro sobre adoquín, pregones lejanos, campanas), agua del Támesis (lenta, chapoteo en el fango),
  interior parlamentario (murmullo, madera, papel), oficina (reloj, pluma), obra (palas, ladrillos, martillos, agua corriendo en el túnel), final (ciudad
  tranquila, gaviotas).
- **Efectos clave:** cierre de ventana, lacre, palas/carretillas, flujo en el túnel. Solo en huecos sin voz cuando puedan tapar palabras
  débiles (lección #015).
- **Música:** incomodidad (pulso tenue, cuerdas pulsadas) → tensión (crescendo hasta «spread cholera.» + silencio declarado) → actividad de ingeniería
  (ritmo de trabajo) → resolución cálida al final. Música 12–18 dB y efectos ~11–16 dB bajo la voz; −14 LUFS; ducking suave en pausas, fondo continuo (X33).

## 9. E17 y E18
- **E17:** nariz C en todos los humanos (frente, 3/4, perfil); módulo copiado del #015; LV-1 intacto.
- **E18 — lista por plano urbano con personas y vehículos/embarcaciones (A, C, E, I):**
  1. escala común (§4) en todo el plano; 2. tamaño según distancia a cámara (vapores y cabs lejanos más pequeños, nunca encogidos para caber);
  3. planos de suelo: acera elevada con bordillo, calzada, orilla de fango, escaleras de agua, superficie del río; 4. contacto: pies en acera/orilla/escalón,
  ruedas en la calzada, caballo enganchado por las varas, barcos en el agua con línea de flotación; 5. oclusión definida (un cab delante de la acera tapa
  piernas, nunca un peatón «encima» de un vehículo); 6. separación: nadie dentro de vehículos o barcos sin acción; 7. cámara: travellings y grúas
  revisados para que no creen falsas intersecciones; 8. validación: fotos a 9:16 y 270×480 de cada plano, revisando pies, ruedas, cascos de caballo,
  líneas de flotación y oclusiones.

## 10. Plan de control de calidad
Hoja de reparto (X34, 4 vistas + expresiones) · hoja de accesorios (pala, carretilla, ventana, plano, ley con lacre) · fotos por plano + lista E18 ·
brillo y lectura a 270×480 · detector de saltos · `medir_30fps.py` sin subtítulos · validación real del render · márgenes por palabra (WAV y MP4) ·
continuidad del fondo · subtítulos sin duplicar · portadas (2) con `cover_check.py`.

## 11. Riesgos
| Riesgo | Mitigación |
|---|---|
| Causalidad exagerada («Parliament fixed the sewers») | V2: «passed a sewer bill»; «Interceptor plans had stalled»; la ley da poder y fondos a la **Metropolitan Board of Works** |
| Cortinas químicas (solo fuentes secundarias) | fuera de la narración y de la imagen (V2); quedan solo en la investigación como R |
| Westminster en obras / sin Embankment en 1858 | encuadre parcial, andamios, sin reloj; orilla de fango; Embankment solo tras el salto temporal del final |
| Depuradora implícita | flujo marrón en el interceptor y en la salida; ningún agua «limpia» saliendo de los túneles |
| Agua potable del río | fuente/caño independiente; nadie bebe del Támesis |
| Morbo o escatología | bruma, lodo y reacciones; nada explícito |
| Bazalgette caricaturizado | rasgos sobrios, nariz C, sin exagerar bigote ni gestos |
| E18 en calles | §9 |
| Túnel oscuro ilegible | faroles cálidos, bordes de luz, prueba a 270×480 |
