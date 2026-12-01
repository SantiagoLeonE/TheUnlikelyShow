# Auditoría — The Unlikely Show #004 "The Ghost Ship That Kept Showing Up" (S.S. Baychimo)

- **Fecha:** 2026-11-22.
- **Archivo final:** `output/the_unlikely_show_004_baychimo.mp4` (= `shorts-caricatura/out/tus004_final_v4.mp4`, idéntico byte
  a byte).
- **Estado:** terminado y validado; **NO publicado** y **NO monetizar** (narración del plan gratuito de ElevenLabs, ver
  `_publish.md`).
- **Proyecto:** `shorts-caricatura/` · composición `Baychimo` (`src/videos/baychimo/`) · lanzador `RENDERIZAR_TUS004.bat`.
- **Limitación:** Claude no puede escuchar. Voz, mezcla, efectos y música se evalúan con mediciones. **La escucha final
  (incluida la prueba en un celular real) es del usuario**; las notas de audio son provisionales.
- **Puntuación general: 7,6 / 10** (#003 v3: 7,6 · #002: 6,9 · #001: 5,4).

Entregables en `output/` (base `the_unlikely_show_004_baychimo`):
- vídeo: `.mp4`;
- portadas: `_cover.png` (proa de frente en el hielo) y `_cover_ALT.png` (el barco en un canal entre témpanos);
- textos: `_script.md` (con hechos y fuentes), `_publish.md` (título, descripción, hashtags, licencia);
- tiempos y subtítulos: `_subtitles.srt`, `_words.json`;
- audio: `_mix_report.json`, `_narration_raw_elevenlabs.mp3`, `_narration_edited.wav`;
- `_stems/` (voz, música, efectos, ambiente, mezcla).

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / relación / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1415 contados al decodificar = 1415 esperados ✅ |
| Duración | vídeo 47,167 s · audio 47,167 s (sin deriva) ✅ (objetivo 35–50 s) |
| Decodificación completa | sin errores (`ffmpeg -v error`) ✅ |
| Logs de los renders | sin líneas de error en los renders válidos ✅ (ver incidencias) |
| Formato | H.264 `yuv420p` rango limitado BT.709 + AAC 48 kHz estéreo ✅ |
| Negros / congelados | ninguno ✅ |
| Saltos aislados (`detect_glitches.py`) | v1: 4 (511, 566, 1342, 1366) → **final: 0** ✅ |
| Cámaras dentro de objetos (`scripts/check_cameras_004.ts`, cada cuadro: casco, superestructura, chimenea, mástiles, hielo, crestas, choza, paredes del salón) | **0 cuadros** ✅ |
| Cortes duros | **0** (medidor de imagen: 0; revisión: todas las uniones son fundidos suaves o movimientos continuos) ✅ |

**Incidencias de proceso:**
1. **v1 (render completo).** Válido, pero el detector encontró 4 saltos en uniones continuas.
2. **v2 (render completo).** Válido; quedaban 2 saltos.
3. **Re-render parcial, parte A (cuadros 302–693).** El navegador se cerró en el cuadro 406 porque la medición de
   cámara corría a la vez (memoria baja; ya es PATRÓN-4). Relanzado solo, terminó válido.
4. **Parte B (1342–1414) y parte C (511–565).** Válidas. Se empalmaron sobre la v2 (v3 y v4); los empalmes se
   comprobaron con el detector: 0 saltos.

## 2. Narración (ElevenLabs)

- **Voz y créditos:**
  - «Hey Its Brad» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, plan gratuito, texto plano sin etiquetas; una sola
    generación y una sola transcripción, sin reintentos. Scribe estuvo ocupado una vez: no se cobró y se repitió más
    tarde.
  - Créditos: voz 641 + transcripción 454 = **1.095**. Saldo: 4.221 de 10.000 (se renueva el 2026-12-21).
- **Toma:** 49,52 s para **120 palabras** del guion (121 en la transcripción, que separa «fur-trading»): 2,42 p/s
  naturales.
- **Edición selectiva:**
  - Las pausas dramáticas se conservan (0,42–0,60 s) tras «ice…», «crew.», «waited.», «hit.», «gone.», «sunk.»,
    «hadn't.», «afloat.», «her.», «back.», «days.», «ice.» y «vanished.». El resto, a 0,20 s.
  - **Sin tempo (×1,000)**: el usuario pidió no acelerar. Resultado: **46,7 s de habla, 2,60 p/s**.
- **Ritmo por frase:** 2,46–3,76 p/s.
  - Más lentas: «Then she vanished.» 2,46 · «It kept showing up for thirty-eight years with no crew.» 2,56.
  - Más rápidas: «Some of the crew built a hut nearby and waited.» 3,76 · «They thought she'd sunk.» 3,64.
- **Transcripción:** 121/121 palabras coinciden con el guion (idioma 0,993) → pronunciación clara, por medición.
- **Frente a la regla del canal (2,8–3,4 p/s):** queda por debajo (2,60). Se aceptó por la instrucción expresa del
  usuario para #004 («claridad > velocidad; no acelerar»).
- **Paradoja verbal:** «kept showing up» llega a los 3,2 s, fuera del umbral E2 (HIPÓTESIS 1,5 s), porque se respetó el
  orden pedido (abandono → aparece). La paradoja **visual** sí está desde el cuadro 0: barco solo, sin nadie, en el
  hielo.

## 3. Mezcla (medido) — benchmark #002, efectos sutiles por pedido del usuario

| Medida | #004 | #003 v3 | #002 | Objetivo |
|---|---|---|---|---|
| Volumen integrado / pico real del MP4 | **−14,2 LUFS / −1,5 dBTP** (ebur128) · informe −14,1 / −1,8 | −14,3 / −1,0 | −14,2 / −1,2 | −14 / ≤ −1 ✅ |
| LRA | 3,0 LU | 3,3 | 2,3 | ref. 2,5–2,9 (aceptable) |
| Música bajo la voz (banda completa / celular) | 16,6 / 16,9 dB | 16,5 / 18,1 | 16,0 / 18,0 | 12–18 / ≤ 18 ✅ |
| Ambiente bajo la voz (banda completa / celular) | 18,3 / 20,4 dB | 17,2 | 17,0 | discreto ✅ |
| **SFX bajo la voz** | **14,3 dB** | 11,7 | 12,0 | pedido: sutil (más bajo que #003) ✅ |
| Margen por palabra (mín / p10 / mediana) | **7,0 / 8,7 / 12,5 dB** | 6,0 / 7,5 / 11,2 | 6,1 / 7,2 / 10,8 | ≥ 6 ✅ (mejor de los 4) |
| Limitador | −0,46 dB máx. | −5,3 | −3,5 | ✅ (sin transitorios fuertes) |
| Energía < 150 Hz (mezcla) | 18 % (voz 18 %, música 0 %, efectos 10 %, ambiente 2 %) | 15 % | 13 % | la parte grave es la voz de Brad; música sin graves ✅ |

- **Con menos margen** (palabras que quedan más cerca del fondo): «to» 7,0, «for» 7,1, «her» 7,6 dB. Ninguna palabra
  queda bajo los 6 dB de margen.
- **Ambiente:**
  - viento ártico continuo en registro medio (250–2.400 Hz), con ráfagas y un silbido leve;
  - sube en la ventisca y en la tormenta, y desaparece dentro del salón (allí suena apagado a través del casco);
  - agua en los canales del set de deriva.
- **Efectos (todos puntuales y bajos):**
  - crujidos lejanos del hielo y del casco de acero, chasquidos de hielo;
  - la rueda helada que cruje y la lona que aletea;
  - martillo sincronizado con la animación, pasos en nieve seca, patines del trineo;
  - cabos que se tensan, crujido del farol, burbujas en el hueco donde estaba el barco.
  - Sin golpes, estruendos ni barridos en los cortes.
- **Música original:**
  - motivo «fantasma» de 3 notas (caja de música y vibráfono) que vuelve cada vez que el barco reaparece: hook, «She
    hadn't.», «kept coming back», «last seen»;
  - pulsos de cuerda pulsada y pads sin graves (filtro de paso alto a 160 Hz);
  - silencio en la ventisca y en «They thought she'd sunk.»;
  - termina con una sola nota sin resolver.

## 4. Imagen y cámara

- **El barco (un solo modelo en todas las tomas, `makeShip`):**
  - casco de acero negro remachado con arrufo, rojo bajo la flotación y franja blanca;
  - nombre BAYCHIMO en ambas amuras;
  - superestructura blanca en el centro con puente y puente volante (rueda, bitácora, telégrafo);
  - una chimenea beige con la parte de arriba negra, dos mástiles con plumas de carga, jarcia;
  - botes salvavidas en pescantes, escotillas con lona, castillo y casa de popa.
  - Sin elementos modernos. Recreación estilizada a partir de las fotos de época (no es una réplica exacta).
  - **Tres estados, cambiando solo los materiales:** 1931 en servicio · abandonado (escarcha, nieve en cubierta,
    carámbanos) · 1969 oxidado.
- **Sets (3, separados en el mundo):**
  - pack de hielo frente a la costa: hielo con grietas y nieve barrida, crestas de presión de placas rotas, hueco de
    aguanieve alrededor del casco, canal a estribor, costa nevada al fondo, choza de tablones con tejado nevado, cajas,
    barriles, pila de tablones;
  - deriva: canales de agua oscura con témpanos que se deslizan;
  - salón interior: tablones, vigas, ojos de buey, mesa, bancos, farol que se balancea.
- **Luz por acto (7 presets):**
  - día polar frío;
  - sol bajo de octubre de 1931 (cálido contra el hielo azul);
  - ventisca gris azulada que se mezcla con la luz anterior según la densidad;
  - blanco plano tras la tormenta;
  - noche de tormenta con ventanas cálidas;
  - salón a la luz del farol;
  - crepúsculo violeta de 1969.
- **Nieve:** partículas que siguen a la cámara, con viento y densidad por toma; la ventisca y la tormenta, densas.
  - La niebla marina del final son bancos suaves.
  - La tinta del mundo se funde con la niebla (cambio en `ink.ts`). La silueta del barco entre la niebla queda como un
    «fantasma» de líneas grises: se conservó a propósito.
- **Cámara por trayectoria (`scripts/cam_traj_004.ts`, X10), 18 tomas:**
  - 6 laterales, 3 órbitas, 2 alejamientos, 1 grúa, 3 derivas lentas y **3 acercamientos (17 %)**;
  - el hook es una órbita baja de 14°, de proa a amura.
- **Cámara por imagen (`medir_30fps.py` sobre un recorte bajo los subtítulos, mismo método que #002/#003):**
  - **86,6 %** de cuadros con la cámara en movimiento (#003: 84,9 %);
  - 0 cortes, 17 movimientos, duración mediana 73 cuadros (#003: 61);
  - «zoom» en el 72 % de los cuadros: la métrica de imagen vuelve a sobrestimar los acercamientos frente a la
    trayectoria (X10, ahora con 2 Shorts).
- **Checklist frase → acción (X12):** 16 frases; **13 con acción clara, 3 parciales**.

  | Frase | Acción visible | Estado |
  |---|---|---|
  | «They abandoned this ship to the Arctic ice…» | barco solo, de proa, en el hielo; órbita; nieve que vuela; cubierta vacía | ✅ |
  | «It kept showing up for 38 years» | grúa que se aleja del barco a la deriva entre témpanos; la luz barre (paso del tiempo) | ✅ |
  | «With no crew.» | la rueda helada que gira sola en el puente volante vacío | ✅ |
  | «She was the Baychimo, a fur-trading steamer» | el nombre en la amura; tripulantes asomados a la borda; uno tantea el hielo con una pértiga | ✅ |
  | «trapped by sea ice off Alaska in 1931» | grúa: crestas de hielo apretadas contra el casco, el pack alrededor | ✅ |
  | «Some of the crew built a hut nearby and waited.» | uno martillea la choza, dos cargan un tablón, el capitán mira el barco | ✅ |
  | «Then a blizzard hit.» | la nieve se espesa, el barco desaparece en blanco, los hombres corren a la choza | ✅ |
  | «When it cleared, the ship was gone.» | la nieve se asienta: el hueco negro con hielo roto donde estaba | ✅ |
  | «They thought she'd sunk.» | los hombres al borde del hueco; el capitán se quita la gorra | ⚠️ (gesto pequeño) |
  | «She hadn't. A hunter spotted her miles away, still afloat.» | grúa por detrás de una cresta: un cazador inupiat señala; el barco flota a lo lejos | ✅ |
  | «They took what furs they could… and left her» | dos hombres tiran del trineo cargado de pieles, otro detrás; el barco queda atrás | ✅ |
  | «But she kept coming back.» | seguimiento a ras de agua del barco que deriva entre témpanos | ✅ |
  | «Traders tried to tow her free.» | tres comerciantes tiran de cabos tensos hacia la proa; el hielo no la suelta | ⚠️ (dos de ellos se solapan a ratos) |
  | «A group of hunters got trapped on board by a storm, for days.» | tormenta nocturna con ventanas encendidas → dentro: cazadores acurrucados, farol que se balancea, ojos de buey que pasan del día a la noche | ✅ |
  | «She was last seen in 1969, locked in the ice.» | grupo inupiat en primer plano, uno señala el casco oxidado | ✅ |
  | «Then she vanished. No wreck has ever been found.» | la niebla se la traga; al aclarar, solo témpanos y agua; grúa final sobre el océano vacío | ⚠️ (la desaparición la hace la niebla, no un acto visible) |

## 5. Subtítulos

- 20 frases de 1–2 líneas, sin karaoke, **todas arriba (0 cambios de posición)**.
- Caracteres por segundo: mediana ~13, máximo 18,9 («A group of hunters got trapped on board»).
- Sin rótulos de cifras en pantalla: «38», «1931» y «1969» solo aparecen en el subtítulo (E11 ✅). El nombre BAYCHIMO
  es pintura del casco, un objeto del mundo.
- «thirty-eight» se escribe «38» en el subtítulo; «fur-trading» con guion.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Ritmo 2,60 p/s**, por debajo de la regla del canal (2,8–3,4), por la decisión de no acelerar. 46,7 s de habla está
   dentro de 35–50 s.
2. **Paradoja verbal a los 3,2 s** (E2: 1,5 s). La compensa la imagen desde el cuadro 0, pero el hook verbal tarda.
3. **Animación de personajes limitada**, como siempre: tarjetas planas que se giran hacia la cámara.
   - Los comerciantes que «arrastran» miran a la cámara (tiran con el cabo al hombro): se lee, pero no es un esfuerzo
     de remolque espectacular.
   - Quitarse la gorra es un cambio de dibujo, no un gesto animado.
4. **No hay toma del avistamiento de 1962**: se descartó para no mostrar un año que la voz no dice. El «kept coming
   back» lo cubren la deriva y la grúa.
5. **Escala de los personajes en exteriores**: en el hueco y en 1969 los hombres son pequeños o medianos (PATRÓN-2 de
   la memoria, ahora mejor que en #003).
6. **La niebla del final** deja ~0,6 s de blanco casi total: buscado, pero puede leerse como un fundido a blanco.
7. **Audio sin escuchar.** Efectos a 14,3 dB y ambiente a 18,3 dB bajo la voz: puede quedar *demasiado* discreto en un
   altavoz de celular. Hay que comprobarlo de oído.
8. **Licencia:** plan gratuito → no publicar con monetización (`_publish.md`).

## 7. Problemas encontrados y correcciones aplicadas

| Fase | Problema | Causa | Corrección |
|---|---|---|---|
| fotos r1 | casco azul marino, no negro | la «elevación» azul de las sombras del sombreado de dos tonos se suma aunque el color base sea casi negro | material del casco con elevación 0,15 y textura más oscura |
| fotos r1 | crestas de hielo como cubos | bloques gruesos casi rectos | placas finas rotas e inclinadas + cascotes |
| fotos r1 | peine blanco en la flotación | «costra de hielo» dibujada en la textura | eliminada |
| fotos r1 | la bitácora tapaba la rueda | estaba entre la cámara y la rueda | movida a proa de la rueda; telégrafo al costado |
| fotos r1 | choza sin barco; hunter y traders fuera de cuadro; trineo con un hombre gigante | cámaras mal orientadas para 9:16 | **herramienta nueva `scripts/proj.py`** (proyección de puntos al encuadre vertical) y reposicionamiento de cámaras y personajes |
| fotos r1 | barco «dibujado» en la niebla | la tinta solo se mezclaba un 30 % con la niebla y a partir de 60 m | la tinta se funde por completo con la niebla desde su inicio (`ink.ts`) |
| fotos r2 | humo como «ovnis» blancos | soplos opacos en fila contra el cielo | humo eliminado |
| fotos r2 | hombres desenfocados en primer plano | enfoque en el fondo | punto de enfoque por toma (choza, traders, hunter, 1969) |
| v1 | nombre BAYCHIMO rojo oscuro | material con luz; el sol bajo lo oscurecía | pintura sin iluminar, blanco roto |
| v1 | salto choza → ventisca (511) | los porteadores cambiaban de sitio y el tablón desaparecía | mismos personajes en las dos tomas, posiciones continuas |
| v1 | salto ventisca → hueco (566) | la distancia de enfoque saltaba en la unión continua | el enfoque también se interpola en las uniones |
| v1 | saltos 1342 y 1366 (final) | la curva de niebla se reiniciaba; los bancos de niebla en pasos de 1/12 | una sola curva vanish → found; pasos de 1/60 |
| v2 | saltos 511 y 566 restantes | sol y caja de sombras recalculados por toma (las sombras cambiaban de dirección); «respiración» de cámara con fase por toma | las tomas de una cadena continua heredan sol, sombras y respiración de la primera (`rootShot`) → re-render parcial |
| v3 | salto 511 (cambio de color) | gradación «golden» → «day» de golpe | la ventisca mezcla las dos gradaciones con la densidad → re-render parcial 511–565 |
| mezcla | pico real −0,8 dBFS tras AAC | techo del limitador −1,0 antes del códec | techo −1,6 → −1,5 dBTP en el MP4 |

## 8. Comparación con #001, #002 y #003

| Dimensión | #001 | #002 | #003 v3 | #004 | Diferencia (con qué se mide) |
|---|---|---|---|---|---|
| Hook | fecha primero (5) | cadáver en el trono, «dead» 1,27 s (7) | altímetro + alarma, «fuel» 1,54 s (8,5) | barco solo en el hielo desde el cuadro 0; «kept showing up» 3,2 s (8) | imagen igual de fuerte; paradoja verbal más tardía (medido) |
| Precisión histórica | buena | buena, con cautela | buena | **tabla de hechos con confianza; datos en disputa excluidos o sin cifra** («for days», sin Polson) | más rigurosa (proceso) |
| Duración / ritmo | 49,4 s / 2,87 | 49,3 / 2,86 | 50,9 / 2,70 | **47,2 s / 2,60** | dentro de 35–50 s; ritmo más lento (medido) |
| Narración | estirada 7 % | tempo 2,8 % | tempo 5 % | **sin tempo**, pausas 0,42–0,60 | más natural por diseño (sin escucha) |
| Mezcla (margen mínimo por palabra) | 5,0 dB | 6,1 | 6,0 | **7,0** | mejor (medido) |
| SFX bajo la voz | 10,2 | 12,0 | 11,7 | **14,3** | más sutil, como se pidió (medido) |
| Limitador | −0,3 | −3,5 | −5,3 | **−0,46** | sin transitorios agresivos (medido) |
| Cámara en movimiento (imagen) | 72,6 % | 87,4 % | 84,9 % | 86,6 % | similar (medido) |
| Acercamientos por trayectoria | — | — | 11 % | 17 % | similar, variado (medido) |
| Cortes duros | ~10 | 1 | 2 planeados | **0** | mejor (medido + revisión) |
| Saltos aislados en el final | — | — | 2 planeados | **0** | mejor (detector) |
| Cámaras dentro de objetos | — | — | 0 (v2: 25) | **0** | igual (comprobación por código) |
| Escenarios | 1 | 5 | 3 + cabina | 3 + barco con 3 estados + interior | igual de complejos (conteo) |
| Interacción (checklist) | — | — | 11/16 claras | **13/16 claras** | algo mejor (checklist) |
| Subtítulos | 8 cambios | 2 | 0 | 0 | igual (medido) |

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8 | imagen inmediata (barco + hielo + nadie); paradoja verbal a los 3,2 s |
| 2. Historical accuracy | 9 | todo verificado en ≥ 2 fuentes; datos en disputa sin cifras; nada paranormal |
| 3. Storytelling | 8 | progresión pedida completa; giro «She hadn't.» con pausa; final abierto real |
| 4. Visual quality | 7,5 | barco detallado y constante, luz por acto; personajes simples |
| 5. Visual engagement | 7,5 | 18 tomas, ~2,6 s de media; ventisca y niebla como eventos |
| 6. Character animation | 6 | caminar, martillear, tirar, señalar, acurrucarse; sin animación rica de extremidades |
| 7. Camera | 8 | 6 tipos de movimiento, 0 cortes, 0 colisiones |
| 8. Environment | 8 | hielo, crestas, canales, costa, choza, salón; profundidad con niebla |
| 9. Voice | 6,5 | (sin escucha) clara por transcripción; 2,60 p/s, por debajo de la regla |
| 10. Audio mix | 7 | (sin escucha) mejor margen por palabra de los 4 Shorts |
| 11. SFX | 7 | (sin escucha) contextuales y sutiles; riesgo de quedar demasiado bajos |
| 12. Music | 6,5 | (sin escucha) motivo recurrente con sentido; sintetizada, sencilla |
| 13. Subtitles | 8,5 | 0 cambios de posición, sin duplicados, ≤ 19 cps |
| 14. Technical quality | 9 | validación real, 0 saltos, 0 colisiones, pico −1,5 dBTP |
| **15. Overall** | **7,6** | media de las 14 áreas |

## 10. Mejoras, retrocesos y experimentos

- **Mejoras respecto a #003:**
  - efectos mucho más discretos: −2,6 dB respecto a #003 y limitador casi sin trabajar;
  - mejor margen por palabra;
  - 0 cortes duros y 0 saltos aislados en el render final;
  - duración dentro del rango sin acelerar la voz;
  - precisión histórica con tabla de confianza.
- **Retrocesos:**
  - ritmo de la voz más lento (2,60 p/s);
  - la paradoja verbal llega más tarde (3,2 s).
- **Puntos débiles sin resolver:**
  - animación de extremidades;
  - escala de los personajes en los exteriores;
  - la escucha humana del audio.
- **Experimentos nuevos (HIPÓTESIS, no reglas):**
  - **X16:** proyectar puntos al encuadre 9:16 (`proj.py`) antes de renderizar fotos ahorra rondas de cámara.
  - **X17:** las tomas de una cadena continua deben compartir sol, sombras, gradación, enfoque y personajes (`rootShot`).
  - **X18:** guion ~120 palabras con Brad sin tempo → 46–47 s.
  - **X19:** efectos a ~14 dB bajo la voz son «sutiles pero presentes» (pendiente de escucha).

## 11. Recomendación de publicación

- **Técnicamente está listo.** Antes de publicar:
  1. **escuchar** en audífonos y en el altavoz de un celular (sobre todo que los efectos y la música se oigan);
  2. publicar **sin monetización**, con «| elevenlabs.io» en el título (plan gratuito).
- Título recomendado: **The Ghost Ship That Kept Showing Up for 38 Years**.

## 12. Revisión humana del usuario (2026-11-22)

- Lo escuchó en el teléfono: «perfecto».
- Ve **mucha mejora del sonido respecto a #003** y una buena animación.
- Le gustó; sigue considerando **#002 el mejor Short del canal** en conjunto.
- La escucha que quedaba pendiente (voz, mezcla, SFX sutiles) queda **aprobada por el usuario**; X19 pasa a OBS-1
  confirmada.
