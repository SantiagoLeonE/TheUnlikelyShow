# E1 — Voigt D: hoja maestra, piezas, rig y pruebas de movimiento

Estado: **E1 COMPLETADO (2026-12-03).** Las dos pruebas fueron aprobadas por el usuario; el piloto final de integración (9 s, espejo) pasó el control de calidad: ver `E1_PILOTO_ESPEJO_INFORME.md`. Línea base visual congelada (LV-1, `../LENGUAJE_VISUAL_V1_CONGELADO.md`; sumas en `../CONGELADO_V1.sha256`). Fase de desarrollo visual cerrada.
ni Shorts anteriores. Sin commit. Sin voz ni créditos.

## Entregables
| Archivo | Qué es |
|---|---|
| `render/E1_hoja_maestra.png` (+ `.svg`) | giro civil y capitán (frente, 3/4, perfil, espalda), 9 expresiones, ojos, bocas, 8 manos ×2, detalles del uniforme, paleta con códigos |
| `render/E1_despiece_rig.png` | piezas separadas del capitán y del civil en 3/4 con sus articulaciones |
| `piezas/<vestuario>_<vista>/*.svg` | 80 piezas independientes (cabeza, cuello, torso, brazos, manos, piernas, sable, zapato…) |
| `piezas/intercambios/*.svg` | 37 piezas de intercambio: cabezas por vista (con y sin gorra), gorras, 16 manos, ojos por expresión |
| `piezas/rig.json` | definición del rig: parámetros, jerarquía, orden de pintura por vista, articulaciones de referencia, expresiones |
| `render/E1_prueba_giro_expresiones.mp4` | 5 s: giro 3/4 → perfil → espalda → frente → 3/4 y ciclo de expresiones en primer plano |
| `render/E1_prueba_interaccion_gorra.mp4` | 4 s en el taller aprobado: duda → anticipación → se pone la gorra → se endereza → orgullo |
| `render/*_hoja.jpg` | hojas de revisión (1 de cada 6 cuadros) |

Regenerar: `node src/sheet.mjs`, `node src/parts.mjs`, `node src/anim.mjs all` (Chrome sin ventana + FFmpeg).

## Cómo funciona el rig
- **Una postura continua `p`** (−1 civil encorvado … +1 capitán erguido) mueve hombros, cuello, cabeza, inclinación y
  rodillas: la transformación del piloto es una sola curva animable.
- **Cuatro vistas** dibujadas a mano por separado con la misma identidad; el cambio de vista se hace en un movimiento
  rápido con aplastamiento previo y estiramiento-asentamiento posterior (cartoon clásico).
- **Brazos y piernas**: tubos dibujados entre articulaciones con cinemática inversa de dos huesos; el codo se elige por
  vista o por acción (fuera, atrás, abajo). **Estiramiento cartoon** controlado (hasta ×1,45) solo cuando la acción lo
  pide (poner la gorra en vista frontal).
- **Expresiones** como números interpolables (párpados, mirada, cejas, bigote, aplastamiento de cabeza); la boca se
  intercambia. Parpadeos y respiración siempre activos.
- **Curvas por acción** (no una duración fija): anticipación `inBack`, llegada `outBack`/`settle` (rebote y
  asentamiento), cambios `snap`; la cabeza va ~3 cuadros detrás del cuerpo (acción superpuesta).

## Validación técnica
- Giro: 1080x1920, 30 fps, 150 cuadros, decodificación completa sin errores. Detector de saltos: 2 saltos = los 2
  cambios de vista planificados declarados; 0 sospechosos.
- Interacción: 1080x1920, 30 fps, 120 cuadros, sin errores; 0 saltos, 0 sospechosos.

## Problemas encontrados y corregidos durante E1
1. Brazos civiles en jarras en la vista frontal (objetivo de reposo mal calculado) → reposo según el largo real del brazo.
2. Visera tapando las cejas → gorra más alta en todas las vistas.
3. Pelo de la nuca como una venda → herradura gris de oreja a oreja.
4. En 3/4 el brazo cruzaba la cara al levantar la gorra (problema geométrico: el hombro cercano está bajo la cara)
   → la colocación se hace **de frente** (giro dentro de la acción) y se vuelve a 3/4 al bajar las manos.
5. Brazos demasiado cortos para subir la gorra sobre la cabeza (proporciones compactas de D) → estiramiento cartoon
   y gorra calculada desde la posición real de las manos.
6. Puño en la cadera sin codo fuera → muñeca más cerca del hombro + codo forzado hacia delante.
7. Resplandor de la lámpara deslavando el capote → el actor se pinta después del resplandor.

## Limitaciones honestas
- Las manos con guante son correctas pero simples; el pulgar del puño aún se lee poco a tamaño pequeño.
- El estiramiento de brazos en la vista frontal es visible (decisión de estilo cartoon); si no gusta, la alternativa es
  una postura con la gorra más baja.
- Sin sonido (no pedido en E1). El espejo con reflejo del personaje: hecho en el piloto de 9 s (`render/E1_piloto_espejo.mp4`).
- La «sorpresa» conserva un instante la gota de sudor de «preocupado» al pasar de una a otra (2–3 cuadros).
- El taller de E0 recibió solo opciones nuevas (actor, perchero vacío, cámara); su imagen aprobada no cambia.
