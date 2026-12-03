# E0 — Propuestas de Wilhelm Voigt y taller (piloto visual, separado de producción)

Estado: **APROBADO por el usuario el 2026-12-03 y CONGELADO (LV-1, ver `../LENGUAJE_VISUAL_V1_CONGELADO.md`).** Antes: para revisión del usuario. No toca `shorts-caricatura/`, `Root.tsx`, reglas ni ramas. Sin commit.

## Entregables (`render/`)
- `E0_comparativa_ABC.png` — las 3 propuestas lado a lado, civil + capitán, misma escala.
- `E0_voigt_A.png`, `E0_voigt_B.png`, `E0_voigt_C.png` — hoja por propuesta: civil, capitán, 5 expresiones
  (cansado, preocupado, sorpresa, orgullo, mando), silueta, paleta, notas.
- `E0_taller.png` — composición 1080x1920 del taller (escenario conceptual, no afirmación histórica) con la propuesta A.
- Cada PNG tiene su `.svg` fuente vectorial.

### Ronda 2 — propuesta D (A+B), pedida por el usuario
- `E0_voigt_D.png` — hoja de D: civil, capitán, 5 expresiones, silueta, paleta.
- `E0_comparativa_ABD.png` — A, B y D, civil + capitán, misma escala y mismo suelo; `E0_comparativa_ABD_pequena.png`
  es la misma imagen a 600 px de ancho (prueba de lectura en pequeño).
- `E0_taller_D.png` — el taller aprobado, sin cambios, con D en lugar de A.
- D = cara de A (nariz, bigote de morsa, orejas, contorno variable) + ojos de B (+30 %), cabeza ~0,39 de la altura,
  cejas más gruesas, expresiones ×1,3, patas de gallo y bolsas para que los ojos grandes no lo vuelvan infantil.
  Civil: más encorvado, cabeza baja, zapato gastado en la mano. Capitán: pecho fuera, barbilla alta, puño en la cadera
  con el codo abierto, mirada «por encima de la nariz» (párpado inferior subido).
- Regenerar: `node src/build.mjs D`.

## Cómo se regenera
`node src/build.mjs all` (Chrome sin ventana convierte el SVG a PNG). Código: `src/lib.mjs` (trazo de grosor variable:
pasada de silueta gruesa + piezas con línea interior fina), `src/voigt.mjs` (cabezas, cuerpos, vestuario, expresiones),
`src/taller.mjs` (escenario por capas: fondo · plano medio · primer plano desenfocado).

## Referencias usadas (dominio público, solo estudio)
- Foto policial de Voigt, 26-oct-1906 (Commons «Wilhelm Voigt 1906 10 26.jpg»): calvo, mechones grises, nariz grande,
  bigote caído, orejas salientes, arrugas profundas.
- Retrato con uniforme (Commons «Wilhelm Voigt22.jpg») y uniforme expuesto en el ayuntamiento de Köpenick (Commons
  «Hauptmann von Koepenick - Uniform.jpg»): capote gris verdoso cruzado, cuello azul con vivo rojo, puños con vivo rojo,
  cinturón plateado, sable con borla, guantes blancos, gorra con copa azul y banda roja.
- Pendiente para la hoja maestra: confirmar en una fuente de uniformología el tono exacto del capote de 1906 y si el
  expuesto es original o reconstrucción.

## Limitaciones conocidas de E0
- Una sola vista (3/4) por estado; frente, perfil y espalda van en la hoja maestra tras elegir propuesta.
- Manos simples (puños enguantados poco detallados); la ceja del ojo lejano a veces roza el puente de la nariz.
- El brazo cercano del capitán cruza el pecho algo rígido.
- El espejo del taller muestra un reflejo simplificado (ventana); el reflejo del personaje llega en el piloto.
