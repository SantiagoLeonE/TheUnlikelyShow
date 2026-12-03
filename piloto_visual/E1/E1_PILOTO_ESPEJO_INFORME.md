# E1 — Piloto final de integración (9 s): Voigt y el espejo

Estado: **terminado y validado** (2026-12-03). Sin voz, sin créditos, sin commit. No toca `shorts-caricatura/`,
`Root.tsx`, reglas ni Shorts anteriores; los 169 archivos aprobados de E0/E1 siguen idénticos
(`sha256sum -c CONGELADO_V1.sha256` sin diferencias).

## Entregables
| Archivo | Qué es |
|---|---|
| `render/E1_piloto_espejo.mp4` | el piloto: 1080x1920, 30 fps, 270 cuadros, 9,00 s, H.264 yuv420p |
| `render/E1_piloto_espejo_hoja.jpg` | hoja de revisión (1 de cada 9 cuadros) |
| `render/E1_piloto_espejo_qa.json` | informe de la validación técnica |
| `src/piloto.mjs` | la escena (importa el taller de E0 y el rig de E1 sin modificarlos) |
| `src/qa_piloto.py` | validación: flujo, cuadros, decodificación completa, negros, congelados, saltos en el cuadro completo |

Regenerar: `cd src && node piloto.mjs` (≈4 min, Chrome sin ventana + FFmpeg) · fotos sueltas: `node piloto.mjs stills 0 99 180` ·
control: `python src/qa_piloto.py render/E1_piloto_espejo.mp4 270 99,180,188`.

## La secuencia
| Cuadros | Acción | En el espejo |
|---|---|---|
| 0–56 | De espaldas, encorvado, la gorra en la mano izquierda; un suspiro hunde los hombros (peso) y se recupera | su cara: duda, mira la gorra y luego se mira a los ojos; parpadeo |
| 56–99 | Anticipación (se hunde), sube la gorra con las dos manos por encima de la cabeza; la gorra se endereza en el camino | la cara sigue la gorra hacia arriba; se ven la gorra y los guantes |
| 99–124 | La gorra aterriza (aplastamiento de contacto), las manos la asientan y bajan | ojos medio cerrados al contacto, luego neutro |
| 124–176 | La postura salta de civil a capitán con rebote; la cabeza va 3 cuadros detrás; puño izquierdo a la cadera | **sorpresa → orgullo** con destello, en primer plano (la cámara entra al espejo) |
| 176–198 | Giro hacia la cámara: anticipación, espalda → perfil → frente, con aplastamiento y estiramiento | el reflejo gira a la vez: cara → perfil → **espalda con gorra** |
| 198–270 | De frente, orgulloso; mirada de mando con media sonrisa y vuelta al orgullo | su espalda y el puño en la cadera, del mismo lado |

## Cómo está hecho el espejo
- **Geometría tomada del propio taller.** Las tablas del suelo de E0 convergen en el punto de fuga (540, 620); la base de la
  pared está en y = 1190. Un punto del suelo a la altura de pantalla y tiene una profundidad proporcional a 1/(y − 620).
  El espejo está plano en la pared del fondo: la imagen de un objeto a profundidad Z está a 2·Zpared − Z. En pantalla, el
  reflejo de Voigt es **su propio dibujo escalado alrededor del punto de fuga por m = 1/(2r − 1)**, con
  r = Zpared/Zactor = 1,749 → **m = 0,400**. El tamaño de Voigt (1,144) sale de la misma regla que la prueba de la gorra
  de E1 (1,06 a y = 1542): misma estatura en el mundo.
- **El otro lado del personaje.** De espaldas → el espejo muestra su frente; de frente → su espalda; el dibujo se refleja
  izquierda-derecha alrededor de su eje, así que el sable, la mano con la gorra y el puño en la cadera quedan **del mismo
  lado de la pantalla** que en el actor (como en un espejo real). La mirada y las cejas se reflejan igual.
- **Misma pose cuadro a cuadro.** El reflejo se calcula en cada cuadro con la misma postura, expresión, parpadeo,
  respiración, aplastamientos, gorra y muñecas (reflejadas) que el actor: no hay una segunda animación que se pueda
  desincronizar.
- **Oclusión y profundidad.** El reflejo se recorta al óvalo del cristal; el actor real tapa el borde derecho del espejo;
  el **perchero** (que está entre Voigt y la pared) se refleja con su propia escala (0,470) y queda **delante** del reflejo
  de Voigt. El reflejo es algo más oscuro, verdoso y suave (cristal viejo, 0,7 px de desenfoque); se conservan los brillos
  del cristal y el aro de sombra de E0 por encima.
- **Luz.** El reflejo no lleva el borde de luz del rig: ese borde sigue a la luz real del lado del actor, y al reflejar el
  dibujo quedaría del lado contrario. Sin él, el reflejo no contradice la luz de la escena.
- **Paralaje 2.5D.** Durante el acercamiento al espejo la cámara se desplaza de lado: cada profundidad se mueve en
  proporción a Zpared/Z (actor +0,749·s, reflejo −0,30·s, perchero reflejado −0,265·s respecto a la pared). Así la cabeza
  real se aparta y deja ver la cara del reflejo. Comprobado por cálculo: en los 270 cuadros, **0 cuadros** con los zapatos
  visibles mientras hay desplazamiento (no patina sobre la alfombra).

## Lo que hubo que resolver (sin tocar los archivos aprobados)
1. **El rig no dibuja una gorra en las manos en la vista de espaldas.** Se dibuja con las mismas piezas aprobadas
   (`capOnly`) y la misma fórmula de colocación, y los brazos y guantes se vuelven a pintar encima (piezas del propio rig),
   igual que el rig pinta los brazos después de la cabeza.
2. **La gorra giraba alrededor del centro de la cabeza** (fórmula del rig para objetos en las manos): con giros grandes se
   salía del cuadro. Se convierte el centro deseado de la gorra al parámetro del rig para que gire sobre sí misma.
3. **Salto de la gorra al aterrizar.** El centro de la gorra sostenida queda a 18·s bajo las manos, que en el cuadro del
   contacto coincide exactamente con el de la gorra puesta (cabeza − 94·s).
4. **La gorra colgada se salía por el borde derecho** → pasa a la mano izquierda (lado abierto del encuadre).
5. **Perfil cortado por el borde en el giro** → la cámara se abre antes del giro.
6. **Zapatos visibles durante el paralaje** (93 cuadros, hasta 13 px) → paralaje más tardío y encuadre final más alto → 0.
7. **Arranque demasiado quieto** → suspiro con peso (postura, rebote y cabeza retrasada).

## Control de calidad (versión final)
- 1080x1920, 30/1 fps, yuv420p, **270 cuadros contados = 270 esperados, 9,00 s**, decodificación completa **sin errores**,
  0 cuadros negros, 0 pares congelados.
- Detector de saltos sobre el **cuadro completo** (el del proyecto ignora el tercio superior por los subtítulos, y aquí el
  espejo está arriba): **0 saltos aislados**, incluidos los cambios de vista declarados (180, 188) y el contacto (99). El
  detector del proyecto también da 0.
- Revisión visual: hoja general, tira del giro (170–200, cada 2 cuadros) y hoja de recortes del espejo en 16 momentos
  clave. Coherencia del personaje (proporciones, vestuario, paleta, gorra) igual que en la hoja maestra; mano, sable y
  puño del mismo lado en actor y reflejo; reflejo siempre dentro del cristal; perchero delante del reflejo.

## Limitaciones que quedan
1. **Perfil reflejado (8 cuadros, 180–187):** el reflejo de un perfil debería mostrar su lado izquierdo (el sable cerca);
   el rig solo tiene el perfil derecho, así que se usa ese. Casi todo queda tapado por la cabeza real y dura 0,27 s.
2. El espejo muestra detrás de Voigt la pared de enfrente que pintó E0 (una ventana), no una vista inversa completa del
   taller.
3. El paralaje separa actor, reflejo y pared; el resto del taller (banco, primer plano desenfocado) se mueve como un solo
   bloque, como en E0 (no se modificó su estructura).
4. El borde de luz del reflejo se quita en lugar de recalcularse.
5. El palo del perchero reflejado roza la mejilla del reflejo al principio: es geométricamente correcto, pero un
   director podría preferir mover el perchero en producción.
6. Sin sonido (no se pidió).

## Para producción (no son cambios de diseño)
- Añadir al rig: gorra en las manos en la vista de espaldas, giro de objetos sobre su propio centro, y un perfil
  izquierdo (para reflejos y giros completos).
- La fórmula del espejo (escala alrededor del punto de fuga con m = 1/(2r − 1)) sirve para cualquier espejo o superficie
  reflectante plana en una pared de fondo, en cualquier escenario por capas con punto de fuga conocido.

## Valoración final
El sistema visual está **listo para producción real**: escenario, personaje, rig, expresiones, gorra, cámara, paralaje y
un reflejo geométricamente coherente funcionan juntos en una escena continua de 9 s sin saltos. Lo que falta son
mejoras de herramienta (las de arriba), no decisiones de estilo. Riesgo principal para un Short real: el coste de
render (~0,85 s por cuadro en este equipo, ≈ 21 min para 50 s) y que cada personaje nuevo necesita su hoja con el kit LV-1.
