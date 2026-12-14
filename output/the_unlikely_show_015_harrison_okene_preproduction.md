# The Unlikely Show #015 — Harrison Okene — PREPRODUCCIÓN (fase 1)

- **Historia:** I-030 (ruta editorial #015). **Estado (revisión del 2026-12-14):** investigación aprobada; dirección visual aprobada en
  concepto; **guion V2** (`_script_v2.md`, 112 palabras) pendiente de aprobación. **La sección §17 manda** sobre §2–§7 y §10 donde
  difieran (V1 = 116 palabras; el conteo de 114 era un error).
- **Sin voz, sin créditos, sin animación final, sin cambios en `Root.tsx`, LV-1, E0/E1.**
- Investigación: `INVESTIGACION_015_HARRISON_OKENE.md`. Guion: `output/the_unlikely_show_015_harrison_okene_script_v1.md`.
- **Ruta técnica:** LV-1 nativo en Remotion (SVG por capas + rig LV-1, X40, como #011–#014). La producción copiará el módulo de personas
  del #014 (`src/videos/citicorp/people.mjs`, con `drawNose()` C) y `poses.mjs` a `src/videos/okene/`; el kit congelado no se toca.

---

## 1. Evaluación editorial
- **Test del canal:** «Divers searching for bodies found a man alive» (8 palabras) ✔ · persona + objeto identificables (un buzo, una mano,
  un barco hundido) ✔ · resultado inesperado ✔ · se entiende sin conocer el caso ✔ · payoff verificable (DCN, Sea Trucks, Reuters, AP) ✔.
- **Tres preguntas que conecta:** ¿cómo sobrevivió? (aire atrapado + paneles) · ¿cómo lo encontraron? (martillazos + la mano) · ¿por qué no
  podía subir? (presión → casco → campana → cámara).
- **Diferencia con #010 (Poon Lim):** espacio cerrado, oscuridad y rescate técnico frente al océano abierto.

## 2. Hooks (6 criterios × 5 = 30)
Criterios: sorpresa · comprensión sin contexto · objeto/acontecimiento concreto · contradicción · precisión · potencial visual.

| # | Hook | S | C | O | Ct | P | V | Total | Nota |
|---|---|---|---|---|---|---|---|---|---|
| H1 | **A diver was searching a sunken ship for bodies… when a hand grabbed him.** | 5 | 5 | 5 | 5 | 5 | 5 | **30** | resultado en la palabra 12; la imagen lo da en el cuadro 0; fiel a Walker (DCN) |
| H2 | Rescuers thought they'd found another body. Then it grabbed the diver's hand. | 5 | 4 | 5 | 5 | 4 | 4 | 27 | «it» para una persona viva suena frío; «another body» exige contexto |
| H3 | This man spent more than two days inside a sunken ship — and lived. | 3 | 5 | 3 | 3 | 5 | 3 | 22 | correcto, pero cuenta el final y no tiene objeto concreto |
| H4 | He was found alive inside a sunken ship. (referencia de la ruta) | 4 | 5 | 3 | 4 | 5 | 3 | 24 | claro, pero sin la imagen de la mano ni la contradicción de «cuerpos» |
| H5 | Divers came for the dead. One of them was still breathing. | 4 | 4 | 3 | 5 | 4 | 3 | 23 | «one of them» lo trata como un muerto: tono y precisión dudosos |
| H6 | A hand reached out of a sunken tugboat's darkness — and it was warm. | 4 | 4 | 5 | 4 | 1 | 5 | 23 | «warm» no está documentado (Okene tenía mucho frío) → **descartado** |

**Recomendado: H1.** Combina la contradicción (buscaban cuerpos), el objeto (la mano), la acción física (agarra) y la fidelidad a la fuente
de DCN. El mecanismo (la bolsa de aire, la presión) queda oculto para el resto del Short (X26).
**Riesgo:** la palabra de la paradoja («grabbed») cae hacia 3,5 s (E2 pide 1,5 s; PATRÓN-6). Se compensa porque el cuadro 0 ya enseña la
mano en el haz de luz y «bodies» llega hacia 1,4 s.

## 3. Guion visual por frase
Tiempos estimados a ~2,4 p/s; se rehacen con el `words.json` real (E7).

| # | Frase | Imagen | Acción | Cámara | Iluminación | Sonido | Fuente |
|---|---|---|---|---|---|---|---|
| P1 0–4,3 s | A diver was searching a sunken ship for bodies… when a hand grabbed him. | **Cuadro 0:** pasillo invertido (el antiguo techo con sus lámparas abajo, bajo el agua; pasamanos arriba). Sobre el hombro del buzo, el casco desenfocado en primer término (X48). El haz cruza agua turbia con partículas; al fondo, una puerta abierta y **una mano** ya en el borde del haz. | el buzo avanza tirando de su umbilical, ilumina y alarga el brazo hacia la mano. En «grabbed», la mano se cierra sobre su muñeca y él retrocede un palmo (sobresalto contenido, sin gesto de terror). | empuje lento desde el cuadro 0 (X41); micro-sacudida de 4 cuadros en «grabbed» | haz frío de la linterna de casco + contraluz verdoso tenue; resto oscuro pero legible (niveles en §8) | respiración del casco, siseo del gas, crujido del metal; **silencio de 0,5 s** en «bodies…»; un golpe seco y suave en el agarre | AP (Walker); Reuters |
| P2 4,3–7 s | It was the cook, Harrison Okene. Alive. | contraplano: en la bolsa de aire, la cara de Okene entra en el haz, mojada, entornando los ojos; sostiene la mano del buzo. Su rostro y torso fuera del agua, la superficie horizontal a la altura del pecho. | Okene jadea, no suelta la mano; el buzo le apoya la otra mano en el hombro (gesto de calma). | retroceso leve que revela el espacio de aire sobre él | haz de linterna como luz principal, rebote cálido en su cara | nota musical de alivio en «Alive.», goteo, chapoteo | Reuters; DCN |
| P3 7–12,5 s | More than two days earlier, his tugboat had capsized off Nigeria and sunk upside down. | **fundido de rebobinado** a la superficie, antes del amanecer: el Jascon-4 (perfil de AHTS) con el cable de remolque tenso hacia un petrolero lejano; oleaje fuerte. El remolcador escora, vuelca y se hunde **invertido**; la cámara lo sigue por la columna de agua hasta que se asienta en el fondo. | el barco: escora (anticipación) → vuelco → hundimiento → asiento con nube de sedimento; **sin personas visibles en cubierta** | grúa descendente continua (superficie → fondo), giro de cámara mínimo | azul preamanecer en superficie; columna de agua que se oscurece con la profundidad; rayos que se pierden | oleaje, gemido del casco, agua que entra amortiguada, impacto sordo del asiento | Sea Trucks; Reuters |
| P4 12,5–17,5 s | He'd been in the bathroom. In total darkness, he found trapped air. | la cámara entra por el casco (transición en corte transversal) a un baño pequeño: primero un destello de antes (Okene en el baño, la luz parpadea y el cuarto gira); después, a oscuras, **inserto en corte** del compartimento invertido: agua abajo, aire arriba contra el antiguo suelo, superficie horizontal. Okene emerge en la bolsa. | Okene es lanzado contra la pared al girar el cuarto (2 cuadros de giro con desenfoque, sin espejo); luego emerge, tose, se agarra del lavabo volcado sobre su cabeza | movimiento continuo exterior → corte esquemático → interior | apagón; solo la linterna de un chaleco (R: The Nation vía AP) en su mano | crujido metálico, agua que irrumpe, después silencio grave y goteo | Reuters; AP |
| P5 17,5–21,5 s | He pulled panels off the walls to stay above rising water. | camarote contiguo invertido: litera invertida, armario, paneles de pared. | Okene apoya los pies, tira de un panel con las dos manos hasta que cede, lo coloca sobre el armazón con otro; se sube. Un objeto flotante sube junto a una tubería: el agua sube. La linterna parpadea y **se apaga** al final de la frase. | travelling lateral siguiendo el esfuerzo; ligera inclinación | linterna que se debilita; reflejos del agua en el techo-suelo | crujido de panel, salpicaduras, zumbido grave | Reuters |
| P6 21,5–25 s | He heard hammering… and hammered back. | oscuridad casi total (siluetas por un brillo residual del agua). Tres golpes lejanos: Okene alza la cabeza. | busca a tientas, coge un objeto pequeño (el filtro de un dispensador) y golpea el casco tres veces | empuje muy lento hacia su mano | casi negro, legible por bordes de luz fría | tres golpes lejanos «Boom, boom, boom» en el hueco de «hammering…» y tres respuestas al ritmo de su brazo | Reuters |
| P7 25–31 s | He couldn't just swim up. After days under pressure, rising fast could have killed him. | vuelta al presente: Okene y el buzo en la bolsa de aire; la cámara sale por el casco y sube: el pecio invertido, el umbilical que lleva a la **campana** suspendida cerca del fondo; **inserto de profundidad** (X28): columna de agua con la superficie arriba y la campana abajo; un trazo recto hacia la superficie se desvanece. | el buzo lo envuelve en la manguera de agua caliente y le acerca una máscara de oxígeno (AP) | grúa ascendente lenta; inserto lateral | luz cenital azul tenue en el agua abierta; la campana con su luz cálida | latido musical grave; siseo de gas | NatGeo (Denoble); gCaptain (Keenan); AP |
| P8 31–37 s | So divers put a helmet on him and took him up in a diving bell, still under pressure. | el buzo coloca un casco a Okene y le ajusta el arnés; Okene sigue al buzo por el pasillo, agarrado al umbilical; entran en la campana por la escotilla inferior (dos buzos y Okene); la escotilla se cierra; la campana sube por la **misma columna de agua del P3** hacia la luz. | casco (anticipación de levantarlo → colocarlo → ajuste); nadar agarrado; subir a la campana ayudado | seguimiento por el pasillo → grúa ascendente con la campana | de la linterna a la luz cálida del interior de la campana | burbujas moderadas, cabrestante, comunicación metálica breve | Unique Hydra; McDonald; Denoble |
| P9 37–41 s | Then about two more days in a decompression chamber. | cubierta del buque de apoyo al atardecer: la campana se acopla a las cámaras de cubierta (corte esquemático: campana → túnel → cámara). Dentro, luz cálida: Okene envuelto en una manta, sentado en una litera; un técnico mira por el ojo de buey desde fuera. | Okene bebe agua, se recuesta; el técnico ajusta una válvula | travelling por el corte de cubierta → empuje hacia el ojo de buey | interior cálido; luz exterior que pasa de tarde a noche y a mañana una vez, sin parpadeos (X44) | zumbido del sistema, siseo suave de la presión que baja; la música se abre | gCaptain (McDonald); AP |
| P10 41–45 s | He was the only one of twelve to survive. | exterior sobrio: amanecer en el mar, el buque de apoyo pequeño en el horizonte, el agua quieta sobre el lugar del pecio. | Okene, en la cámara, apoya la mano en el cristal del ojo de buey (rima con la mano del P1) → la cámara sale al mar | retroceso continuo de la mano al mar abierto | amanecer cálido y apagado | música que se resuelve en una nota; olas suaves; fin en la última palabra + 0,5 s | DCN; Sea Trucks |

## 4. Primer cuadro
- Vertical 9:16. **Arriba (y 0–30 %):** el antiguo suelo del pasillo, ahora techo, con rejillas y un pasamanos; brillo de la superficie de
  una bolsa de aire lejana. **Centro (y 30–65 %):** el haz cruza el agua turbia y termina en el vano de una puerta, con **la mano** abierta
  dentro del haz (contraste máximo: piel cálida sobre fondo frío). **Abajo (y 65–100 %):** el casco del buzo y su hombro desenfocados,
  el umbilical que serpentea, lámparas del antiguo techo bajo el agua → el tercio inferior lleno (X48).
- Subtítulo arriba (y ≈ 330); nada tapa la mano.

## 5. Escalas (E18) — sistema de unidades común (HIPÓTESIS de diseño, no datos históricos)
| Elemento | Medida de diseño | Nota |
|---|---|---|
| Okene | 1,75 m (proporción LV-1: cabeza 0,39 de la altura) | la caricatura agranda la cabeza, no la estatura del conjunto |
| Buzo | 1,80 m + casco (≈ +0,15 m) | casco ≈ 1,6 × la anchura de su cabeza LV-1 |
| Puerta interior | 1,90 × 0,70 m, umbral 0,15 m | el casco del buzo pasa justo; se agacha |
| Pasillo | 0,95 m de ancho, 2,1 m de alto | el buzo ocupa ~60 % del ancho |
| Baño | ≈ 1,2 × 1,2 m («four foot square», Reuters) | dato de Reuters |
| Bolsa de aire | ≈ 1,2 m de alto al inicio («four foot high», Reuters), se reduce | ver §6 |
| Jascon-4 | eslora ~55 m, manga ~13 m (AHTS costero típico; no verificado) | no se dice ni se escribe |
| Petrolero | ≥ 4× la eslora del remolcador, lejano | solo silueta lejana, la perspectiva decide el tamaño |
| Campana | Ø ≈ 2 m, escotilla inferior Ø ≈ 0,7 m | caben 2 buzos + Okene encogido |
| Cámara de cubierta | Ø ≈ 2 m, longitud ≈ 4 m, ojo de buey Ø ≈ 0,2 m | genérica |
| Buque de apoyo | ≈ 2× la eslora del remolcador | solo en planos lejanos |

## 6. Orientación del barco y geometría del compartimento
- **Un solo modelo** de AHTS con estados (a flote → escorado → invertido sobre el fondo), el mismo en todas las tomas (técnica #004).
  Invertido: la quilla arriba; la proa siempre a la **izquierda** del encuadre en los planos exteriores (continuidad).
- **Interior invertido:** el antiguo suelo está **arriba** (con el inodoro, el lavabo y las patas de los muebles colgando); el antiguo techo
  **abajo**, con lámparas sumergidas. Las puertas tienen el pomo «arriba» y el umbral arriba.
- **La bolsa de aire** está contra el **antiguo suelo** (ahora el punto más alto del baño y del camarote contiguo), limitada por paredes y
  por el umbral superior de la puerta, que actúa como labio que retiene el aire. La **superficie del agua es siempre horizontal**
  (gravedad), aunque la cámara se incline.
- **El agua sube** (la bolsa se encoge) de un plano a otro: marca de nivel por un objeto flotante junto a una tubería.
- **Inserto en corte (P4):** sección del remolcador invertido con el compartimento iluminado: aire (gris cálido) arriba, agua (azul) abajo,
  Okene en la interfase. Sin rótulos (o como mucho «AIR» en el mundo, a decidir en las fotos; E11: el subtítulo no lo duplica).

## 7. Ruta de los buzos, campana y descompresión
1. La campana cuelga junto al pecio (exterior, P7–P8); el umbilical sale de la campana, entra por una abertura del casco y recorre el pasillo.
2. El buzo avanza por el pasillo invertido → puerta del camarote → ve la mano (P1).
3. Asistencia: manguera de agua caliente, máscara de oxígeno (P7), casco y arnés (P8).
4. Okene sigue al buzo por el mismo pasillo hasta la abertura y la campana; entran por la escotilla inferior; se cierra.
5. La campana sube por la columna de agua (la misma del P3) hasta el buque.
6. En cubierta, la campana se acopla al sistema de saturación (túnel de transferencia) → Okene pasa a la cámara.
7. La presión baja poco a poco (aguja abstracta sin cifras, luz del ojo de buey que cambia una vez de noche a día) → P10.

## 8. Dirección artística
- **LV-1:** contorno ciruela `#241726`, doble pasada (exterior 13 px / interior 4,5 px en la caja 600x1000), relleno plano + 1–2 sombras de
  forma + luz + borde cálido; grano sutil; escenarios por capas (fondo · medio · primer plano desenfocado).
- **Paleta:** agua profunda verde-azulada desaturada (`#1d3a44` → `#0c1a20` en el fondo), nunca negro puro; aire de la bolsa gris cálido;
  el color saturado se reserva para la piel de Okene, la mano, el casco amarillo del buzo y la luz cálida de la campana/cámara.
- **Legibilidad en la oscuridad:** brillo mediano de los planos interiores ≥ 0,18 y personajes con borde de luz siempre; prueba a
  270×480 y 108×192. Nada de «habitación azul»: contraste por la luz de la linterna, no por un filtro.
- **Océano:** superficie lejana con luz, columna con rayos que se pierden, partículas en suspensión que derivan con el agua y reaccionan
  al paso del barco y de la campana; sedimento al asentarse el pecio. Burbujas solo donde hay una fuente (casco, campana, regulador).

## 9. Personajes
- **Harrison Okene:** hombre nigeriano de 29 años (rasgos genéricos, no retrato), piel oscura cálida, pelo muy corto, complexión media;
  **nariz C** (E17); en calzoncillos/pantalón corto (Reuters: «wearing only his underpants») representado con pudor (pantalón corto oscuro),
  torso desnudo; después, manta gris. Expresiones: frío (hombros encogidos, mandíbula apretada), alerta, alivio contenido. Sin lágrimas exageradas.
- **Buzo de saturación (2):** traje de agua caliente oscuro, casco amarillo con luz y cámara, arnés, umbilical, guantes; genérico (sin
  marcas ni logotipos). Cara visible a través del visor (nariz C).
- **Técnico de cubierta (1):** mono de trabajo, casco de seguridad, en el ojo de buey (P9).
- **Tripulación:** no aparece en pantalla (tratamiento).

## 10. Acciones (anticipación → acción → reacción → asentamiento)
Avanzar por un pasillo tirando del umbilical · iluminar y barrer · alargar el brazo con cautela · ser agarrado y retroceder · agarrarse a un
lavabo · ser lanzado contra la pared · emerger y toser · arrancar un panel con todo el cuerpo · colocarlo y subirse · alzar la cabeza al oír ·
buscar a tientas · golpear el casco · apoyar la mano en un hombro · aplicar la manguera de agua caliente y la máscara · colocar un casco y
ajustar un arnés · nadar agarrado al umbilical · subir a la campana ayudado · beber, recostarse · ajustar una válvula · apoyar la mano en el cristal.
Natación: brazadas cortas con flotación y deriva, **nunca un ciclo de caminar en el aire**; los cuerpos en el agua tienen inercia y arrastre.

## 11. Cámara
Empujes lineales desde el primer cuadro (X41) · grúa descendente con el barco · grúa ascendente con la campana (rima) · travelling lateral en
el camarote · transición exterior → corte → interior · retroceso final de la mano al mar. Cortes duros: **0–1** (el único posible, el agarre).

## 12. Sonido (propuesta)
- **Ambiente:** submarino grave y discreto, con contenido medio (crujidos, goteo) para el altavoz del celular (E10, R4).
- **SFX clave:** respiración del casco, gas, metal que cruje, golpes de martillo (lejanos) y de respuesta (cercanos), escotilla, cabrestante, siseo de la cámara.
- **Música:** pulso grave y sobrio; **silencio declarado** antes del agarre; nota de alivio en «Alive.»; apertura cálida en la cámara; resolución en la última frase.
- **Mezcla:** voz → SFX/ambiente → música (−12/−18 dB y −5/−10 dB), −14 LUFS, techo −2,4 dB, control de continuidad (X33). Sin efectos de terror.
- Claude no puede escuchar: la escucha final es del usuario.

## 13. E17 y E18
- **E17:** nariz C en Okene, los buzos (visibles tras el visor) y el técnico, en frente, 3/4 y perfil; módulo copiado del #014; sin tocar LV-1.
- **E18 — lista de comprobación (se aplica en las fotos de control y se informa en la auditoría):**
  1. Escala relativa: la tabla §5 en todas las tomas; el buzo y Okene no cambian de tamaño respecto a puertas y pasillos.
  2. Perspectiva: el petrolero y el buque de apoyo son grandes y lejanos; nunca se encogen para caber.
  3. Planos y superficies: en el interior, «suelo» = la superficie sobre la que se apoya cada cuerpo (paneles, litera invertida, agua); en el
     exterior, superficie del mar y fondo marino diferenciados.
  4. Contacto: manos en marcos, paneles, lavabo, umbilical y escotilla con contacto real; el pecio apoyado en el fondo, no flotando.
  5. Oclusión: el buzo delante o detrás de marcos de puerta, nunca atravesándolos; el umbilical pasa por las aberturas.
  6. Separación: ninguna persona dentro de paredes, mamparos o del casco; ningún personaje «encima» del barco en los planos exteriores.
  7. Cámara: el recorrido exterior → interior no crea falsas intersecciones (comprobación por código de las cámaras, X14).
  8. Validación: capturas de cada plano a 9:16 y a 270×480 (pies, manos, superficies de contacto, escalas, oclusiones), con la lista firmada.
  - Además, **agua y gravedad**: la superficie del agua siempre horizontal; ningún personaje de pie «en seco» bajo la línea de agua; burbujas que suben.

## 14. Puerta de pruebas visuales (antes de cualquier toma, X34)
Hoja de control independiente (fase de producción, tras la aprobación): Okene (frente, 3/4, perfil, espalda; frío, alerta, alivio; mojado) ·
buzo (4 vistas; casco con visor y luz; brazos con umbilical) · equipo (casco, arnés, manguera, máscara) · el Jascon-4 (a flote, escorado,
invertido) · compartimento invertido con bolsa de aire · campana (exterior, escotilla, interior) · cámara de descompresión (exterior e interior).
Comprobar: nariz C, proporciones, rig, expresiones, contacto, escala E18, perspectiva, oclusiones, luz, lectura a 108×192 y 270×480.

## 15. Errores que no se repiten
Personajes pequeños o desproporcionados · fondos planos o vacíos · objetos flotando sin motivo (en el agua, solo lo que flota de verdad) ·
personajes quietos varios segundos · el mismo gesto de brazo · pérdida de orientación (proa a la izquierda; interior invertido coherente) ·
espejos (X42) · saltos de escala entre tomas · cuerpos que atraviesan estructuras · interior ilegible por el azul · flashes o parpadeos (X44) ·
cortes de música en pausas no declaradas (X33) · efectos sobre la voz.

## 16. Plan de control de calidad
Fotos por plano (Chrome, misma función que el render) · hoja de reparto · proyección al 9:16 (X16) · comprobación de cámaras por código ·
lista E18 · render con `--concurrency=1` · validación real (cuadros, decodificación completa, log) · detector de saltos · `medir_30fps.py`
sin subtítulos · márgenes por palabra (WAV y MP4) · control de continuidad del fondo · subtítulos sin duplicar · portadas (2) con `cover_check.py`.

---

## 17. Revisión V2 (2026-12-14) — guion visual sincronizado con el guion V2

Cambios respecto al V1: el gancho abre con la mano; la escena del **segundo baño** se desarrolla en imagen; los martillazos no implican
que los buzos lo oyeran; la cámara y la campana son piezas visualmente distintas. Tiempos estimados a ~2,4 p/s (112 palabras), que se
rehacen con el `words.json` real (E7).

### 17.1 Primer plano: la mano (P1, 0–3,6 s · «A hand grabbed a diver searching a wreck for bodies.»)
- **Cuadro 0:** un buzo de saturación avanza por un pasillo inundado e invertido; plano sobre su hombro, con el casco desenfocado en primer
  término y el umbilical en el tercio inferior. El haz de su linterna cruza el agua con partículas hasta el vano de una puerta.
- **La mano** entra en el haz desde el vano: **mano, antebrazo y codo visibles y conectados**, con el hombro y el torso de Okene
  insinuados en la penumbra del vano (borde de luz fría sobre el hombro). Nunca una mano aislada ni cortada por el encuadre a la altura de la muñeca.
- En «grabbed» (≈ 0,6 s) la mano se cierra sobre la muñeca del buzo. Sobresalto **contenido**: el buzo frena, retrocede un palmo, el haz se
  sacude y vuelve a la mano. Sin sangre, heridas ni cuerpos. Sorpresa por una persona viva, no terror.
- Pausa tras «bodies.» (≈ 0,5–0,7 s): la cámara sigue empujando; solo respiración del casco y siseo del gas.

### 17.2 Harrison identificado (P2, 3,6–8,6 s · «That hand belonged to Harrison Okene, the ship's cook. He was alive.»)
- Contraplano siguiendo el brazo: Okene en la bolsa de aire, **cabeza y torso fuera del agua**, la superficie horizontal a la altura del
  pecho; rostro iluminado por la linterna; expresión de **agotamiento y alivio contenido** (párpados pesados, cejas que se relajan, boca entreabierta).
- El buzo sostiene su mano y apoya la otra en su hombro. Nariz C (E17) en ambos (la del buzo, visible tras el visor).
- «He was alive.»: retroceso leve que revela el poco espacio de aire sobre su cabeza.

### 17.3 Vuelco (P3, 8,6–14,5 s · «The tugboat capsized off Nigeria and sank upside down more than two days earlier.»)
- Igual que el V1: fundido de rebobinado a la superficie antes del amanecer; el AHTS con el remolque tenso hacia un petrolero lejano; escora →
  vuelco → hundimiento **invertido** → asiento en el fondo; grúa descendente continua. Sin personas en cubierta. Proa a la izquierda.
- La caída por la columna de agua se interrumpe (fundido de 12 cuadros, X17) para entrar en el interior en el momento del vuelco (17.4).

### 17.4 Primer baño → pasillo → segundo baño (P4, 14,5–19,5 s · «He was swept into a second bathroom, where he found trapped air.»)
Secuencia visual (la voz solo nombra el segundo baño; la imagen cuenta el recorrido):
1. **Primer baño** (luz eléctrica débil, de madrugada): Okene dentro; el cuarto se inclina, la luz parpadea y se apaga.
2. **Vuelco:** el cuarto gira (inclinación de cámara + objetos que caen, 10–14 cuadros con desenfoque de movimiento; sin espejo); entra el agua.
3. **Arrastrado:** la corriente lo saca por la puerta; él se agarra al marco y sale.
4. **Pasillo oscuro:** desplazamiento corto y confuso por el pasillo estrecho (agua revuelta, una luz de emergencia moribunda o ninguna;
   silueta legible por borde de luz). Ningún otro tripulante en pantalla.
5. **Segundo baño**, junto al camarote del oficial (puerta del camarote visible al fondo): el barco **termina invertido** (el lavabo y el
   inodoro quedan arriba; las lámparas, abajo).
6. **Bolsa de aire:** Okene emerge contra el antiguo suelo, ahora la zona más alta; tose y se agarra del lavabo volcado (Reuters).
   **Inserto en corte** (2 s): sección esquemática del compartimento invertido, aire arriba / agua abajo, superficie horizontal, Okene en la
   interfase. Es una reconstrucción esquemática, **no** un plano técnico del Jascon-4.
- La cámara puede inclinarse; **el agua nunca**. Los objetos flotantes (un frasco, una toalla) están en la superficie o se hunden según su
  material; nada flota «en el aire».

### 17.5 Paneles como balsa (P5, 19,5–23,7 s · «He used wall panels as a raft above rising water.»)
- En el camarote contiguo (por la puerta abierta del segundo baño): Okene apoya los pies, agarra un panel de pared con las dos manos, tira
  hasta que cede (anticipación → tirón → cede → retroceso) y lo arrastra al agua; junta dos paneles y **se sube con el pecho y luego las
  rodillas**; los paneles se hunden un poco bajo su peso (contacto real, línea de agua sobre su borde).
- El agua sube: un objeto flotante asciende junto a una tubería entre el inicio y el final del plano.
- La linterna (de un chaleco, R) parpadea y se apaga al final del plano (hilo de luz).

### 17.6 Martillazos (P6, 23,7–27,4 s · «He heard hammering… and struck the hull to answer.»)
1. Oscuridad casi total; tres golpes lejanos y metálicos (en la pausa de «hammering…»). 2. Okene alza la cabeza, se queda quieto, escucha.
3. Busca a tientas, encuentra el **filtro de un dispensador de agua** (cilindro pequeño). 4. Golpea la estructura metálica tres veces, con
todo el brazo; leves vibraciones en la superficie del agua.
- **Sin respuesta del buzo** ni señal de que lo oyó. El montaje pasa al buzo que avanza por otro tramo del pasillo (plano breve, sin sonido de
  respuesta) y vuelve al presente: es contigüidad, no causa.

### 17.7 No podía subir (P7, 27,4–32 s · «He couldn't just swim up; a fast ascent could kill him.»)
- Presente: el buzo aplica la manguera de agua caliente y le acerca la asistencia respiratoria (AP). La cámara sale por el casco y sube: el
  pecio invertido, el umbilical hacia la **campana** suspendida cerca del fondo; **inserto de profundidad** (X28) con la superficie arriba y la
  campana abajo; un trazo recto hacia la superficie se desvanece. Okene nunca sube a nado.

### 17.8 Casco y campana (P8, 32–37,8 s · «Divers fitted him with a helmet and guided him into a pressurized diving bell.»)
- El buzo levanta el casco, se lo coloca y le ajusta el **arnés**; Okene lo sigue por el pasillo agarrado al umbilical; entran en la campana por
  la escotilla inferior; se cierra. La campana sube por la **misma columna de agua** del P3.
- **La campana:** esfera/cilindro compacto con escotilla inferior, luz interior cálida, cabrestante arriba; se lee como **cápsula de transferencia**
  que conserva la presión del fondo (el agua no entra: la superficie del agua queda en la escotilla).

### 17.9 Cámara de descompresión (P9, 37,8–42,4 s · «He then spent about two more days in a decompression chamber.»)
- En cubierta, la campana se acopla al sistema; **corte esquemático: campana → túnel de transferencia → cámara**. La cámara es **otra pieza**:
  cilindro horizontal más largo, fijo a cubierta, con litera, manta, ojo de buey y válvulas; colores distintos a la campana (campana amarilla, cámara blanca/gris).
- Dentro: Okene envuelto en una manta, sentado y luego recostado; un técnico (nariz C) observa por el ojo de buey y ajusta una válvula; luz del
  ojo de buey de tarde → noche → mañana una sola vez (X44). La presión baja «poco a poco»: aguja abstracta sin cifras.

### 17.10 Cierre (P10, 42,4–46 s · «He was the only known survivor of the twelve.»)
- Okene apoya la mano en el cristal del ojo de buey (rima con la mano del P1) → retroceso continuo al mar al amanecer, con el buque de apoyo
  pequeño sobre el lugar del pecio. Sobrio. Ningún símbolo de víctimas ni cifras en pantalla. Fin en la última palabra + 0,5 s.

### 17.11 E17 y E18 (siguen obligatorias)
- **E17:** nariz C en Okene, los dos buzos y el técnico cuando su rostro sea visible; proporción C en frente, 3/4 y perfil; módulo copiado del #014;
  sin tocar LV-1, E0 ni E1.
- **E18:** la tabla §5 sigue vigente. **Parámetros de diseño** (sin dimensión histórica verificada): eslora/manga del AHTS, petrolero, buque de
  apoyo, puerta, pasillo, campana y cámara. **Dato de fuente:** baño ≈ 1,2 × 1,2 m y bolsa de ≈ 1,2 m de alto (Reuters, «four foot»); ~30 m de profundidad.
  Comprobación por plano: Okene respecto al baño; buzo respecto al pasillo (~60 % del ancho); casco respecto a la puerta (pasa agachándose);
  equipo y umbilical por puertas y escotillas sin atravesarlas; campana para 2 buzos + Okene encogido; buque de apoyo **sobre** el pecio
  (vertical de la campana), nunca a su lado en el fondo; manos, pies, cuerpo y herramientas con contacto; oclusión correcta tras mamparos y
  marcos; superficie del agua horizontal y gravedad coherente; nadie atraviesa paredes ni flota sin causa física. Capturas a 9:16 y 270×480 por plano.
