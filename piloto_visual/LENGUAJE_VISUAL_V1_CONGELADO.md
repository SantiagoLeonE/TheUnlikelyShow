# Lenguaje visual LV-1 — CONGELADO

- **E1 COMPLETADO (2026-12-03)** tras el piloto final de integración (espejo); la línea base incluye ese piloto.
- **Aprobación:** el usuario aprobó E1 el **2026-12-03** y cerró la fase experimental de desarrollo visual
  (E0 → E1). Lo que describe este archivo es `REGLA` desde esa fecha (memoria E16).
- **Alcance:** cómo se **dibuja, colorea, ilumina y anima** todo lo que aparece en pantalla a partir del Short #011.
  No cambia el idioma, el audio, los subtítulos, el formato, el flujo de trabajo ni las portadas (CANAL §2–§3, §6–§12c).
- **Fuente de verdad:** los archivos de `piloto_visual/E0/` y `piloto_visual/E1/` tal como estaban el 2026-12-03,
  fijados con sumas SHA-256 en `piloto_visual/CONGELADO_V1.sha256` y marcados como solo lectura.
- **Congelado significa:** nadie edita esos archivos. La producción **copia** el kit a `shorts-caricatura/` y lo
  adapta allí. Cualquier cambio de diseño (proporciones, paleta, trazo, rasgos de un personaje aprobado) necesita
  la aprobación del usuario y crea una versión nueva (LV-2), sin tocar LV-1.
- **Comprobar que nada cambió:** `cd piloto_visual && sha256sum -c --quiet CONGELADO_V1.sha256` (sin salida = intacto).

---

## 1. Referencias visuales maestras (las que se comparan en cada QA)

| Archivo | Qué fija |
|---|---|
| `E1/render/E1_hoja_maestra.png` | personaje, proporciones, giro de 4 vistas, 9 expresiones, ojos, bocas, 8 manos ×2, vestuario, paleta |
| `E0/render/E0_taller_D.png` | composición de escenario 9:16 por capas, luz, atmósfera, densidad de detalle, primer plano desenfocado |
| `E1/render/E1_despiece_rig.png` | despiece y articulaciones del rig |
| `E1/render/E1_prueba_interaccion_gorra.mp4` | calidad de actuación: anticipación, acción superpuesta, asentamiento, interacción con un objeto |
| `E1/render/E1_prueba_giro_expresiones.mp4` | cambios de vista y transición entre expresiones |
| `E1/render/E1_piloto_espejo.mp4` | integración completa: taller + Voigt + espejo + cámara con paralaje (9 s) |
| `E0/render/E0_comparativa_ABD_pequena.png` | prueba de lectura en pequeño (600 px de ancho) |

## 2. Trazo y forma

- **Tinta única** `#241726` (ciruela muy oscuro). Nunca negro puro en los contornos de personajes y objetos.
- **Grosor variable por doble pasada:** silueta exterior gruesa (`outer` 13 px en la caja del personaje de
  600x1000) + línea interior fina (`inner` 4,5 px). Cada personaje u objeto principal se dibuja así; las líneas
  interiores nunca son tan gruesas como la silueta.
- **Formas orgánicas** desde puntos de control colocados a mano y suavizados (`smooth()`), con esquinas duras solo
  donde la forma lo pide (puntas de visera, cuellos, botas).
- **Relleno plano + 1–2 sombras de forma recortadas + 1 luz + borde de luz cálido** (`rim` `#fff0c8`, opacidad 0,6)
  del lado de la fuente de luz. Nada de degradados fotográficos ni texturas pintadas sobre los personajes.
- **Grano de papel** sutil (`#grain`) sobre el conjunto; nunca ruido visible a tamaño de celular.

## 3. Personajes

- **Proporción caricatura:** cabeza ≈ **0,39 de la altura total**, cuerpo compacto, manos ×1,1, piernas cortas.
  Todos los personajes nuevos del canal se construyen con esta proporción y este kit; varían silueta, rasgos,
  vestuario y color, no el sistema.
- **Cara:** nariz grande y carnosa, ojos grandes con párpados reales (párpado superior e inferior), cejas gruesas
  que hacen el trabajo expresivo, arrugas/bolsas para dar edad sin infantilizar, orejas salientes. Los rasgos son
  históricos y reconocibles cuando el personaje es real (se estudia su foto, no se copia una ilustración).
- **Siluetas legibles:** cada estado de un personaje se reconoce por su silueta sola (p. ej. civil encorvado vs
  capitán erguido, `E0_voigt_D` silueta). La postura cuenta la historia antes que la cara.
- **Expresiones exageradas** (×1,3 sobre lo natural). «Orgullo» y «mando» se leen como seguridad y autoridad, nunca
  como sueño: ojos abiertos y enfocados, cejas que trabajan. Efectos gráficos permitidos y discretos: gota de sudor,
  líneas de temblor, líneas de grito, vena, destello.
- **4 vistas dibujadas** (frente, 3/4, perfil, espalda) con la misma identidad; nunca se «gira» una vista
  deformando otra.
- **Personaje aprobado — Wilhelm Voigt, propuesta D** (cara de A + ojos de B +30 %): calvo con herradura gris de
  oreja a oreja, bigote de morsa, nariz `#e49a80`. Civil: chaqueta `#4d5668` con remiendo, delantal de zapatero
  `#8e5c37`, pantalón `#544c47`, encorvado, cabeza baja. Capitán: capote `#7f9186` cruzado con botones dorados,
  cuello azul `#24396b` con vivo rojo `#c4342f`, cinturón y hombreras de plata, guantes blancos `#f3efe4`, sable con
  borla al lado izquierdo, gorra (copa `#2c4a88`, banda `#b8302c`, dos escarapelas, visera negra) alta, sin tapar
  las cejas.

## 4. Rig y animación

- **Rig 2D por piezas** (`E1/piezas/rig.json`): cabeza, manos, gorra, sable y prendas son piezas rígidas dibujadas;
  brazos y piernas son **tubos dibujados entre articulaciones** («bendy limbs») con **IK de dos huesos**, codo
  elegido por vista o por acción. Orden de pintura propio por vista.
- **Parámetro de postura continuo** (`p` −1 … +1) para transformaciones de actitud: una sola curva animable mueve
  hombros, cuello, cabeza, inclinación y rodillas.
- **Expresiones como números interpolables** (párpados, mirada, cejas, bigote, aplastamiento de cabeza); la boca se
  intercambia. **Parpadeo y respiración siempre activos**: un personaje en pantalla nunca está congelado.
- **Curvas por acción, nunca una curva fija:** anticipación `inBack`, llegada `outBack`/`settle` (rebote y
  asentamiento), cambios `snap`, esperas que respiran. **Acción superpuesta:** la cabeza va ~3 cuadros detrás del
  cuerpo.
- **Cambio de vista** en un movimiento rápido: aplastamiento previo → cambio → estiramiento-asentamiento. Es el único
  «salto» permitido dentro de una acción y se declara al detector de saltos.
- **Estiramiento cartoon** controlado (hasta ×1,45 del brazo) solo cuando la acción lo pide.
- **Gestos que cruzan la cara se hacen de frente** (o de perfil), no en 3/4 (lección E1 #4).
- Las manos tienen 8 formas por versión (piel y guante): abierta, relajada, plana, puño, agarre, pinza, señalar,
  puño en cadera.

## 5. Escenarios

- **Escenario ilustrado 2.5D por capas** (modelo: `E0_taller_D`): **fondo** (pared, ventana, estantes) ·
  **plano medio** (mueble principal, personaje, objeto-clave) · **primer plano desenfocado** (objetos cortados por el
  encuadre, `blurFG` ≈ 7 px). Profundidad por capas, perspectiva de suelo con punto de fuga y desenfoque, no por
  geometría 3D visible.
- **Luz motivada y cálida** con una fuente reconocible (ventana, lámpara): haz de luz con polvo en suspensión,
  resplandor (`glow`) y sombras de contacto suaves bajo personajes y muebles. El actor se pinta **después** del
  resplandor para no deslavarse (lección E1 #7).
- **Densidad de detalle de época** con texto del mundo en inglés cuando sirva (calendario «1906»), elementos con
  carácter (gato dormido, botas en el estante, espejo) que no compiten con el personaje.
- **Paleta del escenario por historia**, con la misma regla: tonos medios desaturados en el fondo, color saturado
  reservado al personaje y al objeto-clave (la gorra roja/azul es el punto más saturado del taller).
- **Cámara:** encuadre 1080x1920 sobre el escenario por capas, con desplazamientos, acercamientos y paralaje entre
  capas (transform por capa). Siguen vigentes CANAL §5 y E5/E6 (variedad de movimiento, cámara que nunca se detiene,
  mínimo de cortes duros).

## 6. Paleta maestra del personaje aprobado

| Uso | Color | Uso | Color |
|---|---|---|---|
| piel | `#e9b58c` | cuello | `#24396b` |
| nariz | `#e49a80` | vivo / banda | `#c4342f` |
| pelo / bigote | `#d2ccc3` | copa de la gorra | `#2c4a88` |
| chaqueta civil | `#4d5668` | dorado | `#d6a93c` |
| delantal | `#8e5c37` | plata | `#c9ced2` |
| pantalón civil | `#544c47` | guante | `#f3efe4` |
| capote | `#7f9186` | tinta | `#241726` |

## 7. Limitaciones aceptadas al aprobar (se corrigen en producción sin cambiar el diseño)

1. El pulgar del puño se lee poco en tamaño pequeño → reforzar la línea del pulgar en planos lejanos.
2. El estiramiento de brazos en vista frontal es visible (decisión de estilo aceptada).
3. La «sorpresa» arrastra 2–3 cuadros la gota de sudor de «preocupado» → apagar los efectos gráficos al inicio de
   la transición.
4. Espejo con reflejo: **probado en el piloto final de 9 s** (`E1/render/E1_piloto_espejo.mp4`, informe
   `E1/E1_PILOTO_ESPEJO_INFORME.md`): reflejo = dibujo del otro lado escalado alrededor del punto de fuga por
   m = 1/(2r − 1). Pendiente de herramienta: perfil izquierdo en el rig (el perfil reflejado usa el derecho, 8 cuadros).
5. Pendiente factual heredado de E0: confirmar en una fuente de uniformología el tono del capote de 1906 y si el
   uniforme expuesto en Köpenick es original o reconstrucción (afecta a la exactitud, no al estilo).

## 8. Qué sigue vigente y qué cambia frente a las reglas anteriores

- Vigente sin cambios: idioma, voz, ritmo, audio, subtítulos, duración, formato, portada (el texto sigue dibujado por
  código; la imagen de la portada se compone con este lenguaje), memoria acumulativa y QA (E1–E15, detector de
  saltos, validación real del render).
- **CANAL §4** decía «personajes 2D integrados en entornos 3D (Three.js)» y evitaba «fondos 2D planos». LV-1 define
  el **aspecto** (escenario ilustrado por capas con profundidad, luz y atmósfera: no es un fondo plano). La forma
  técnica de llevarlo a `shorts-caricatura/` (escenario por capas en SVG/Remotion, o personajes LV-1 dentro de
  escenarios Three.js) es una decisión del plan técnico de #011; mientras el usuario no la tome, §4 se lee junto
  con este archivo y, si chocan en el aspecto, manda LV-1.
- Las reglas del kit 3D (`cardshade.ts`, `ink.ts` con tinta `#030303`, etc.) siguen siendo válidas solo para los
  Shorts #001–#010 y para cualquier parte 3D que se mantenga; en lo que se vea en pantalla, el aspecto se ajusta a LV-1.

## 9. Cómo se usa en cada Short desde #011

1. Leer este archivo en el paso 0 (después de `CANAL_THE_UNLIKELY_SHOW.md`).
2. Personajes nuevos: hoja de personaje con el kit LV-1 (giro de 4 vistas + 5 expresiones + manos) antes de
   cualquier toma (X34). Voigt D se reutiliza tal cual.
3. Escenarios nuevos: construidos por capas según §5, comparados con `E0_taller_D.png`.
4. QA visual: cada foto de control se compara lado a lado con la hoja maestra y el taller (trazo, proporción,
   paleta, luz, lectura en pequeño). La auditoría incluye un apartado «Fidelidad a LV-1».
