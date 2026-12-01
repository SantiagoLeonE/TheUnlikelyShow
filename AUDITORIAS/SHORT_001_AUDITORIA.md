# Auditoría — The Unlikely Show #001 "The Wave That Wasn't Water"

- **Fecha de auditoría:** 2026-11-21
- **Archivo auditado:** `output/the_unlikely_show_001_molasses_flood.mp4` (render v3)
- **Proyecto fuente:** `shorts-caricatura/` · composición `Molasses` (reutiliza `src/videos/melaza/`)
- **Tipo:** auditoría crítica posterior al render, sin modificar archivos ni volver a renderizar.
- **Limitación:** Claude no puede escuchar audio. Voz y mezcla se evaluaron con mediciones (BS.1770, espectro,
  transcripción, tiempos por palabra). Falta la escucha humana.
- **Puntuación general:** **5,4 / 10**. Prototipo técnicamente correcto; todavía no alcanza el estándar del canal.

---

## 1. Datos técnicos medidos

| Comprobación | Resultado |
|---|---|
| Resolución / relación | 1080x1920, SAR 1:1, DAR 9:16 ✅ |
| FPS / cuadros / duración | 30/1 · 1481 cuadros (contados al decodificar) · 49,367 s ✅ |
| Integridad | `ffmpeg -v error` decodifica todo sin errores ✅ |
| Audio | AAC LC 48 kHz estéreo, 49,367 s, inicio 0,000 (igual que el video) ✅ |
| Negros / congelados / blancos no planeados | ninguno (`blackdetect`, `freezedetect`, `short_qa.py`) ✅ |
| Sincronía | el estallido cae en «split» (cuadro 734 ≈ 24,46 s); subtítulos y tomas salen del mismo `words.json` ✅ |
| Inicio / final | la voz empieza en 0,10 s; termina en 48,94 s; el último cuadro (1480) es el cierre en verano ✅ |
| Formato de píxel | `yuvj420p` (rango completo) 🟡 → mejor `yuv420p` (rango limitado) |
| Volumen | −14,1 LUFS integrado, pico real −1,2 dBTP, LRA 4,3 LU ✅ |

**Error del render v3:** Remotion escribió `Error: FFmpeg quit with code 3221225794` (= `0xC0000142`,
STATUS_DLL_INIT_FAILED: Windows no pudo iniciar un proceso; suele pasar por falta de recursos o memoria). Ocurrió en
la misma sesión en la que el sistema ya había matado un render por poca memoria.
- ¿Afecta al archivo final? **No.** Se verificó: 1481 cuadros, decodificación limpia, último tramo correcto y todos
  los cambios de v3 presentes.
- **Pero Remotion terminó con código 0**, así que un lanzador (`… || goto :error`) lo habría dado por bueno.
  → Hay que validar el render de verdad (cuadros, decodificación, log) sin fiarse del código de salida.

## 2. Mediciones de narración (ElevenLabs)

- Voz «Hey Its Brad – Clear Narrator for Documentary» (`Dslrhjl3ZpzrctukrQSN`), modelo `eleven_v4` con etiquetas.
- Toma original: 2,55 palabras/s (55,4 s). Pausas recortadas a 0,28 s y estirada ×1,07 con rubberband → 2,87 p/s.
- Transcripción (Scribe): 100 % igual al guion, idioma `eng` con 0,97 de confianza → pronunciación clara.

| Frase | p/s | Comentario |
|---|---|---|
| In 1919, a wave tore through Boston… | **2,44** | lenta justo en el hook («1919» ocupa 1,2 s) |
| It wasn't water. | 3,75 | el giro llega en 4,9 s, solo 0,28 s de pausa antes |
| By the harbor stood a giant tank… | **2,49** | lenta mientras la imagen no cambia |
| It leaked so badly… | 3,38 | |
| The company's fix? | 3,41 | |
| They painted it brown… | **4,25** | el chiste va apurado |
| Then one January day… machine-gun fire | 2,76 | |
| The tank split open… 35 miles per hour | 3,07 | |
| Luckily… / Unfortunately… | 3,24 / 2,60 | |
| In the cold winter air… fridge | 3,79 | |
| People who got caught… | 3,20 | |
| The harbor stayed brown… | 3,45 | |
| And on hot days… smells sweet | 3,68 | |

- Pausas: todas entre 0,24 y 0,38 s → se perdieron las pausas dramáticas.

## 3. Mediciones de mezcla

| Medida | Resultado |
|---|---|
| Música bajo la voz (durante la voz, banda completa) | 15,0 dB ✅ |
| SFX bajo la voz | 10,2 dB (en el límite) |
| Margen por palabra voz − fondo | mediana 8,8 · p10 6,8 · mín 5,0 dB (estallido en «open,») |
| Energía < 250 Hz | voz 26 % · **música 86 %** · **SFX 81 %** |
| Simulación de celular (paso alto 250 Hz) | voz −15,3 · **música −36,1 (≈21 dB abajo → casi inaudible)** · SFX −27,2 LUFS |
| Volumen de corto plazo | estable, de −12 a −17 LUFS, sin saltos raros |

## 4. Mediciones de cámara y cortes

- `medir_30fps.py` sobre una copia sin subtítulos: 95 % de cuadros «con movimiento». **Pero casi todo son
  acercamientos lentos**: el informe clasifica los tramos como «acercamiento», con casi ningún desplazamiento lateral
  ni órbita. Con subtítulos el mismo video mide 57 %: los subtítulos fijos sesgan la medición hacia cero.
- Cortes duros medidos: 177–179 (destello planeado), **222, 382, 470, 523, 579, 662, 734, 907, 1156, 1198**
  → unos **10 cortes duros** (antes se reportaron 4 porque el QA no contaba los cambios de toma).

## 5. Subtítulos

- 25 frases; duración mínima 1,07 s, mediana 1,90 s; caracteres por segundo: mediana 15,2, máximo 20,3.
- Posiciones: 13 arriba, 5 en medio, 7 abajo; **8 cambios de posición**, algunos dentro de la misma toma.
- Rápidos: «They painted it brown, so the leaks wouldn't show.» (20,3 cps). Cortos: «It wasn't water.» (1,10 s)
  y «And on hot days,» (1,07 s).
- Duplicación: las cifras «1919», «2.3M GALLONS», «35 MPH» repiten lo que dice el subtítulo.

---

## A. Resumen ejecutivo

1. Técnicamente cumple: 1080x1920 9:16, 30 fps, 1481 cuadros, 49,37 s, se decodifica sin errores, audio
   sincronizado.
2. Corrección del QA anterior: no hay 4 cortes duros sino unos **10**; el 95 % de «cámara en movimiento» es cierto
   numéricamente, pero a la vista es casi solo acercamiento lento.
3. El problema visual más grave: **los personajes casi no actúan** (nadie huye, nadie carga cubetas, nadie rescata
   de forma visible).
4. **La ola no convence**: superficie café lisa, sin cresta, salpicaduras ni destrucción; los paneles del tanque
   parecen rectángulos grises planos (errores).
5. **El hook es débil**: empieza con una fecha; el giro llega en 4,9 s; la primera imagen es estática y ambigua.
6. El guion está bien construido (datos verificados, ironía, escalada); el final es suave.
7. La voz es clara y bien pronunciada, pero el ritmo es irregular, las pausas quedaron aplanadas y nadie la ha
   escuchado.
8. La mezcla cumple en números, pero en el celular la música desaparece (−21 dB) y los SFX son casi solo graves.
9. Los subtítulos son legibles y seguros, pero cambian demasiado de posición y duplican las cifras.
10. Riesgo de proceso: el render terminó «bien» (código 0) pese a un fallo de FFmpeg.

## B. Puntuación

| Área | Nota | Motivo |
|---|---|---|
| Hook | 5 | giro bueno pero tarde; empieza con fecha; imagen estática |
| Narrativa | 7 | estructura sólida e ironía; contexto lento; final suave |
| Visual | 5 | buena base de estilo; ola pobre; mucha pared repetida |
| Cámara | 4 | casi solo acercamientos; ~10 cortes duros; sin desplazamientos ni órbitas |
| Animación | 3 | personajes casi quietos; no hacen lo que dice la narración |
| Narración | 6 | clara; ritmo irregular; pausas aplanadas; sin escucha humana |
| Audio | 5 | cumple en números e impactos bien puestos; en el celular la música desaparece |
| Subtítulos | 7 | legibles y seguros; algunas frases rápidas; duplicación |
| Ritmo | 5 | dos tramos de 5 s sin cambio visual; muy bueno de 24 a 39 s |
| Calidad técnica | 8 | formato perfecto; proceso frágil ante errores; `yuvj420p` |
| Potencial de retención | 4 | predicción por estructura: riesgo en 0–3 s y 7–12 s |
| **General** | **5,4** | |

## C. Top 5 problemas

1. Los personajes no actúan (hook, gotas, ola, rescate).
2. La ola y el estallido no son visualmente convincentes; los paneles planos parecen errores.
3. El hook llega tarde y empieza con una fecha.
4. Cámara de un solo tipo (acercamientos) y unos 10 cortes duros; dos tramos de 5 s con la misma imagen.
5. Mezcla no pensada para el celular: música grave inaudible; SFX de puro grave; falta ambiente de pánico.

## D. Top 5 cosas que funcionan (conservar)

1. Estilo base: personaje plano con contorno ciruela + luz de la escena + tinta en el mundo + desenfoque. El primer
   plano del hombre atrapado (35–39 s) es la mejor toma.
2. Guion: estructura, ironía («The company's fix?», «Luckily… Unfortunately…»), datos verificados con cautela
   («may have», «locals say»).
3. Sincronía de imagen, voz y efectos (estallido en «split», remaches con «machine-gun fire»).
4. Subtítulos: frases de 1–2 líneas, sin karaoke, zona segura, sin tapar caras, `.srt` exportado.
5. Proceso reproducible: re-tiempo con ANCHORS, mezclador con protección de voz por sección y por palabra, QA
   automático, nunca sobrescribe versiones.

## E. Timeline de problemas

| Tiempo | Problema | Sev. | Recomendación |
|---|---|---|---|
| 00:00–00:03 | Empieza con fecha; gente quieta; la ola no se lee como ola | 🔴 | ola en movimiento hacia la cámara + gente huyendo + giro antes de 1,5 s |
| 00:00–00:05 | Paneles grises planos en el cielo (parecen error) | 🟠 | darles grosor, remaches, giro y desenfoque, o quitarlos |
| 00:00–00:05 | «1919» en cifra y en subtítulo a la vez | 🟡 | una sola |
| 00:04,9 | «It wasn't water.» tarde y sin pausa dramática | 🟠 | adelantarlo y dejar 0,5–0,7 s antes |
| 00:05,9–00:07,4 | Aérea de 1,5 s que termina en corte | 🟡 | una sola grúa continua aérea → pie del tanque |
| 00:07,5–00:12,6 | 5 s de la misma pared gris mientras se enumeran datos (riesgo de abandono) | 🔴 | mostrar escala: gente diminuta, comparación visual del volumen, cámara subiendo |
| 00:08–00:13 | Subtítulo cambia de abajo a medio dentro de la toma; cifra duplicada | 🟡 | una posición por toma; no duplicar |
| 00:12,7–00:15,5 | «Took the drips home» sin cubetas ni acción | 🟠 | niños llenando frascos bajo el goteo |
| 00:16,8–00:19 | El chiste va apurado (4,25 p/s; subtítulo a 20 cps) | 🟠 | más lento y con pausa antes del remate |
| 00:17,4 | Salto de corte: mismo encuadre, un poco más cerca (523) | 🟠 | acercamiento continuo o transición con el cambio de color |
| 00:19,3–00:24,4 | 5 s de pared café; «one January day» no muestra día ni frío | 🟠 | plano de calle de invierno con aliento visible y gente, luego remaches |
| 00:24,5–00:30 | La ola es una rampa lisa; la gente no reacciona | 🔴 | cresta, salpicaduras, escombros, huida; daño a vías y casas |
| 00:28–00:30 | «35 MPH» pegado al subtítulo y a los techos | 🟡 | cifra o subtítulo, no los dos |
| 00:30,2 | Corte duro aérea → muelle en cámara lenta (907) | 🟡 | barrido rápido o continuidad de movimiento |
| 00:30,5–00:33 | «Luckily…»: la gente sigue quieta frente a la ola | 🟠 | alguien que frena o se queda pegado en ese momento |
| 00:35–00:39 | Buen primer plano, pero «honey from the fridge» no tiene imagen | 🟠 | plano rápido: cuchara que no sale de la miel fría |
| 00:38,5–00:39,9 | Toma de 1,4 s entre dos cortes duros (1156, 1198) | 🟡 | unir con movimiento continuo |
| 00:40–00:43 | No se entiende que los marineros vienen a rescatar | 🟡 | rescatistas avanzando y hundiéndose |
| 00:43,6–00:45,6 | El «puerto café» es una textura abstracta, no se lee como agua | 🟠 | agua café con barcos y muelle reconocibles + cambio de estación |
| 00:45,7–00:49,4 | Final simpático pero suave; el olor no tiene imagen | 🟡 | volutas de olor, alguien que se detiene a oler, remate visual |
| 00:49,37 | Último cuadro = cierre en verano | 🟢 | mantener |
| Todo | Música inaudible en el celular; SFX solo graves | 🟠 | música en registro medio; SFX con contenido medio-agudo |
| Proceso | Error de FFmpeg con código de salida 0 | 🟠 | validar render independientemente del código |
| Proceso | `yuvj420p` | 🟡 | exportar `yuv420p` |

## F. ElevenLabs

- **Voz:** su descripción es «casual, edgy, reality TV». Puede servir para un canal curioso e irónico, pero se eligió
  entre solo 3 resultados de un filtro estrecho y **nadie la ha escuchado**. No debería fijarse todavía como voz
  del canal.
- **Ritmo:** toma original lenta (2,55 p/s); después de recortar y estirar, 2,87 de promedio pero irregular (2,44 en
  el hook, 4,25 en el chiste).
- **Pausas:** el recorte dejó todas en 0,24–0,38 s; se perdieron las pausas antes de «It wasn't water.»,
  «Unfortunately» y el remate.
- **Naturalidad:** el estiramiento ×1,07 conserva el tono, pero puede dejar pequeños artefactos que no se pueden
  detectar sin escuchar. Las etiquetas (`[sarcastic]`, `[dramatically]`…) no se pudieron evaluar de oído.
- **Pronunciación:** muy buena según la transcripción (100 % coincidente).
- **Mezcla de la voz:** domina siempre (≥ 5 dB sobre el fondo en cada palabra, mediana 8,8 dB).
- **Mantener:** `eleven_v4` con pocas etiquetas; 1 toma por llamada; estimar costo antes; transcripción Scribe para
  los tiempos.
- **Cambiar:**
  1. Prueba ciega de 3–4 voces con el mismo párrafo del hook (~300 caracteres cada una, ~1.200 créditos); la elige
     un humano.
  2. Lograr el ritmo en la generación (frases más cortas, puntuación, `[pause]` en momentos clave; probar
     `eleven_v3` u otro modelo con velocidad), sin estirar más de ±5 % después.
  3. Recorte selectivo de pausas: conservar 0,5–0,8 s antes de los giros.
  4. Ritmo por frase entre 2,6 y 3,6 p/s, sin hook lento.
  5. Licencia: el plan gratuito no permite uso comercial y exige atribución; decidir antes de monetizar.

## G. Cortes duros

| Cuadro / s | Qué pasa | Por qué se siente brusco | Veredicto |
|---|---|---|---|
| 222 / 7,4 | aérea → contrapicado del tanque, a mitad de frase | la aérea duró 1,5 s; salto de altura enorme | 🟠 corregir: grúa continua |
| 523 / 17,4 | abierto → medio en «brown» | mismo sujeto, casi mismo ángulo: salto de corte | 🔴 corregir: acercamiento continuo o transición con el color |
| 662 / 22,1 | pared → primerísimo plano del remache en «popping» | corte de impacto motivado por el sonido | 🟢 aceptable (puede ser el único) |
| 907 / 30,2 | ola aérea → muelle en cámara lenta en «Luckily» | cambio de sección sin puente | 🟡 mejorar: barrido o continuidad de movimiento |

Además hay ~6 cortes duros en cambios de toma (382, 470, 579, 734, 1156, 1198). El de 734 (estallido) se justifica;
los demás deberían ser movimientos continuos o fundidos.

## H. Mejoras para #002

**1. Obligatorio**
- Hook: imagen más fuerte y en movimiento en el cuadro 1; giro antes de 1,5 s; nunca empezar con una fecha.
- Cada acción narrada la hace un personaje en pantalla (correr, cargar, reaccionar, rescatar).
- El evento central se ve convincente (forma, partículas, escombros, reacción).
- Contar todos los cortes duros (también en cambios de toma); objetivo 1–2.
- Ninguna imagen fija > ~3 s sin cambio claro de encuadre o acción.
- Diseñar tomas para la narración final (no estirar animación hecha para otra voz).
- Prueba de mezcla en celular.
- Validar el render (cuadros, decodificación, log) sin fiarse del código de salida.
- Elegir la voz del canal escuchándola.

**2. Recomendado**
- Imagen propia para la comparación cotidiana.
- Al menos 3 tipos de movimiento de cámara; elemento en primer plano en la mayoría de las tomas.
- Música en registro medio (pizzicato, piano, cuerdas); SFX con agudos (crujidos, salpicaduras).
- Ambiente de multitud y pánico en el clímax.
- Una posición de subtítulo por toma; no duplicar cifras.
- Remate final más fuerte; exportar `yuv420p`.

**3. Experimental**
- SFX / música de ElevenLabs para impactos (créditos y licencia).
- Rampas de velocidad en el hook; sacudidas de cámara guiadas por el audio.
- Resaltar la palabra clave en el subtítulo; plan de color por toma.
- Comparar `eleven_v3` y `eleven_v4` con la misma voz.

## I. Reglas permanentes propuestas (no aplicadas en la auditoría)

1. Hook visual en el cuadro 1 + paradoja en el primer 1,5 s; nunca empezar con fecha.
2. Toda acción narrada la ejecuta un personaje en pantalla.
3. Máximo 1–2 cortes duros por Short; el QA los cuenta todos.
4. Al menos 3 tipos de movimiento de cámara; ninguna toma > 3 s solo con acercamiento lento; el movimiento se mide
   sin subtítulos y se revisa a ojo.
5. Narración: no estirar más de ±5 %; pausas de 0,5–0,8 s antes de cada giro; cada frase entre 2,6 y 3,6 p/s.
6. La voz del canal solo se fija con aprobación humana tras escucharla.
7. Mezcla: prueba de altavoz de celular; ahí la música no queda más de 18 dB bajo la voz y los SFX clave se oyen.
8. El render se valida con cuadros, decodificación y log, sin importar el código de salida.
9. La animación se diseña para la narración final; no reutilizar animación estirada más de 1,3×.

(Estado de estas propuestas tras la revisión del usuario: ver `MEMORIA_EVOLUTIVA_CANAL.md`.)
