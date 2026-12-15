# The Unlikely Show #016 — The Great Stink of London — PREPRODUCCIÓN (fase 1)

- **Historia:** I-008 (ruta editorial #016). **Estado:** guion V1 + esta preproducción pendientes de la revisión del usuario.
- **Sin voz, sin créditos, sin personajes ni escenas finales, sin composiciones, sin cambios en `Root.tsx`, LV-1, E0/E1.**
- Investigación: `INVESTIGACION_016_GREAT_STINK_LONDON.md`. Guion: `output/the_unlikely_show_016_great_stink_script_v1.md` (113 palabras).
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
  espuma y lodo en la orilla; reacciones humanas (pañuelos, ventanas, cortinas). **Sin** residuos modernos, sin animales muertos, sin chistes escatológicos.

## 3. Guion visual por escena (tiempos estimados a ~2,5 p/s; se rehacen con la voz real, E7)
| # | Frase | Imagen | Acción | Cámara | Luz | Sonido |
|---|---|---|---|---|---|---|
| A 0–5 s | The river outside Parliament stank so badly… eighteen days. | **Cuadro 0:** desde el agua, el Palacio de Westminster (obras arriba) sobre una orilla de fango; bruma amarillenta; un barquero en primer término tapándose la nariz | el barquero se gira con asco; en la terraza dos parlamentarios se cubren con pañuelos; un oficinista cruza deprisa con un legajo | travelling lateral sobre el agua → leve grúa hacia la terraza | mediodía caliente, cielo blanquecino | agua lenta, gaviotas lejanas, remos, murmullo; música incómoda (pulso tenue) |
| B 5–9 s | London, 1858: flush toilets and old drains poured sewage into the Thames. | **corte esquemático** (se abre desde la calle): una casa con su inodoro → desagüe → alcantarilla de calle → salida al río | flujo animado por tubos (sin flechas sobre personajes); una criada vacía un cubo en la cocina | descenso de cámara a través de la calzada | luz de diagrama sobre papel envejecido | agua en tubos, goteo |
| C 9–12 s | Then a scorching summer left the river reeking. | la orilla con marea baja: bancos de fango brillantes, sol, aire que vibra | una pasajera de vapor se gira y se tapa; un niño en la escalera de agua retrocede | panorámica lenta a lo largo del fango | sol duro, calima | zumbido de calor, chapoteo |
| D 12–16 s | Lawmakers shut their windows; their curtains were reportedly soaked in chemicals. | sala de comisión con vista al río: bancos de madera, estanterías, lámparas de gas | un ujier cierra la ventana gótica con las dos manos; dos asistentes cuelgan una cortina mojada sacada de un cubo; un parlamentario se aparta | travelling interior de la ventana a las cortinas | interior cálido, luz de ventana amarillenta | cierre de ventana, tela mojada, murmullo de sala |
| E 16–19 s | Most experts believed foul air itself spread cholera. | una calle: la bruma entra entre fachadas; un médico con chistera y un caballero con pañuelo; acera elevada, calzada con un cab detenido (E18) | el médico señala el aire, el caballero se cubre; una mujer cierra una contraventana | órbita corta | luz turbia | **silencio musical declarado** tras «cholera.»; viento suave, cascos lejanos |
| F 19–26 s | New sewer plans had stalled… money and power to build them. | la oficina de la Board: mesa con planos, legajo polvoriento de planes rechazados, mapa de Londres en la pared | Bazalgette (respetuoso, ropa de 1858, sin caricatura exagerada) sopla el polvo del legajo, desenrolla el plano con las dos manos; un secretario deja la ley con lacre sobre la mesa | empuje de la ventana al plano | oficina verde oscura, lámpara de gas cálida | papel, lacre, reloj |
| G 26–32 s | Giant tunnels caught the sewage and carried it far downstream… | **corte esquemático 2:** el interceptor paralelo al río corta los desagües antiguos y lleva el flujo hacia el este; transición a la obra real: zanja abierta en la calle con andamios y un túnel de ladrillo | peones cavan con pala, empujan carretillas, colocan ladrillos; un capataz revisa el nivel | descenso desde la calle a la zanja → travelling dentro del túnel | faroles de obra cálidos, polvo en el aire | palas, ladrillos, martillos, agua en el túnel |
| H 32–37 s | When cholera returned in 1866, it struck mainly where the tunnels hadn't reached. | mapa de Londres que se ilumina de oeste a este; un barrio del este queda sombreado (sin cifras) | una mano (Farr, genérico) marca el barrio con un lápiz | empuje sobre el mapa | sepia con luz de lámpara | pluma, música grave |
| I 37–42 s | Built to fight a smell, the tunnels also helped protect drinking water. | una fuente/caño público: una mujer llena una jarra con agua clara → la cámara se eleva sobre el Victoria Embankment (1870) con jardines y la ventana gótica abierta | la mujer bebe/sonríe; un niño abre la ventana (rima con D) | grúa ascendente | atardecer limpio, reflejos en el río | ciudad tranquila, agua limpia, música que se resuelve |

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
Barquero · dos parlamentarios (levita, chistera) · oficinista · criada · pasajera con crinolina · niño · ujier · dos asistentes · médico · caballero ·
**Joseph Bazalgette** (sobrio, ropa de oficina de 1858, sin retrato fiel ni rasgos exagerados; se puede sugerir el bigote ancho conocido de sus retratos,
sin caricaturizar) · secretario · 4 peones (gorra, chaleco, camisa remangada) · capataz · Farr (solo mano y manga) · mujer en la fuente.
Expresiones: asco contenido, incomodidad, preocupación, concentración, alivio, satisfacción tranquila.

## 6. Acciones de cuerpo completo (anticipación → acción → reacción → asentamiento)
remar y girarse · cubrirse con un pañuelo · caminar deprisa con un legajo · vaciar un cubo · retroceder en una escalera · **cerrar una ventana gótica con las
dos manos** · **escurrir y colgar una cortina** · cerrar una contraventana · señalar el aire · soplar polvo · **desenrollar un plano** · dejar un documento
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
- **Efectos clave:** cierre de ventana, cortina mojada, lacre, palas/carretillas, flujo en el túnel. Solo en huecos sin voz cuando puedan tapar palabras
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
Hoja de reparto (X34, 4 vistas + expresiones) · hoja de accesorios (pala, carretilla, cortina, ventana, plano, ley con lacre) · fotos por plano + lista E18 ·
brillo y lectura a 270×480 · detector de saltos · `medir_30fps.py` sin subtítulos · validación real del render · márgenes por palabra (WAV y MP4) ·
continuidad del fondo · subtítulos sin duplicar · portadas (2) con `cover_check.py`.

## 11. Riesgos
| Riesgo | Mitigación |
|---|---|
| Causalidad exagerada («Parliament fixed the sewers») | guion: «rushed a law through»; «had stalled for two years»; «Bazalgette's board got money and power» |
| Cortinas químicas (solo fuentes secundarias) | «reportedly», sin nombrar el compuesto |
| Westminster en obras / sin Embankment en 1858 | verificar las torres antes de dibujarlas; orilla de fango; Embankment solo en el final (1870+) |
| Morbo o escatología | bruma, lodo y reacciones; nada explícito |
| Bazalgette caricaturizado | rasgos sobrios, nariz C, sin exagerar bigote ni gestos |
| E18 en calles | §9 |
| Túnel oscuro ilegible | faroles cálidos, bordes de luz, prueba a 270×480 |
