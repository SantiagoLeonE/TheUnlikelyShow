# Auditoría — The Unlikely Show #003 "The Jet That Ran Out of Fuel at 41,000 Feet" (Gimli Glider)

Fecha: 2026-11-21 (revisión mayor v3: 2026-11-22, ver §12) · Archivo final: `output/the_unlikely_show_003_gimli_glider.mp4`
(**v3**; la v2 queda en `_PREVIOUS.mp4`) · Estado: **terminado, NO publicado** (misma condición de licencia de ElevenLabs que #002). Claude no puede escuchar: la escucha final (voz,
mezcla, prueba en celular real) es del usuario. Las notas de audio y voz son provisionales.

Entregables en `output/`:
- vídeo: `.mp4` (final v2) y `_v1_cierre_previo.mp4` (versión anterior, conservada);
- `_cover.png`, `_subtitles.srt`, `_script.md`, `_words.json`, `_mix_report.json`;
- narración: `_narration_raw_elevenlabs.mp3` y `_narration_edited.wav`;
- `_stems/` (voz, música, efectos, ambiente, mezcla);
- `_publish.md` (YouTube + TikTok + licencia).

Lanzador: `shorts-caricatura/RENDERIZAR_TUS003.bat`.

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / relación / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1527 contados al decodificar = 1527 esperados ✅ |
| Duración | vídeo 50,9 s · audio 50,9 s ⚠️ (objetivo 35–50 s: +0,9 s, ver §2) |
| Decodificación completa | sin errores ✅ |
| Log del render | sin líneas de error ✅ |
| Formato de color | `yuv420p`, rango limitado, BT.709 ✅ |
| Negros / congelados | ninguno ✅ |
| Validación | `scripts/validate_render.py` (también en `RENDERIZAR_TUS003.bat`) |
| Incidencias de proceso | 1.º render completo detenido por el sistema por memoria baja en el cuadro 1388/1527 (con `--concurrency=2`); relanzado con permiso del usuario con `--concurrency=1` → completo. El cierre se corrigió después renderizando **solo los cuadros 1360–1526** y empalmándolos (diferencia media en el cuadro de empalme 0,15/255: invisible) |

## 2. Narración (ElevenLabs)

- **Voz y toma:**
  - Voz «Hey Its Brad» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, plan gratuito, 2026-11-21; una sola generación, sin
    reintentos.
  - Toma original de 58,0 s para 136 palabras: **2,34 p/s**. Brad es una voz lenta.
- **Edición selectiva:**
  - Se conservan las pausas dramáticas (0,30–0,50 s, tras «feet», «kilograms», «other», «glider», «Gimli»,
    «collapsed», «survived», «nickname»); el resto, a 0,20 s.
  - Tempo ×1,05, el límite de E8. Resultado: 50,45 s de habla, **2,70 p/s**, por debajo del objetivo de
    2,8–3,4 p/s.
  - El objetivo de ritmo ni el de duración (≤ 50 s) se pueden alcanzar sin pasar el límite de tempo ni regenerar la
    narración (unos 857 créditos). Decisión: aceptar 50,9 s y documentarlo. El guion aprobado no se tocó.
- **Ritmo por frase:** 1,3–4,4 p/s.
  - Más lento en los golpes: «July 1983.» 1,31 · «Sixty-nine people, one giant glider.» 1,99 · «The nose gear
    collapsed, and all 69 people survived.» 2,33.
  - Más rápido en: «It took off with less than half the fuel it needed.» 4,38.
- **Transcripción Scribe:** 136/136 palabras coinciden con el guion → pronunciación clara, por medición.
- **Créditos #003:** 857 (narración) + 532 (transcripción) = 1389. Saldo ≈ 5316/10 000, que se renueva el
  2026-12-21.

## 3. Mezcla (medido)

| Medida | #003 | #002 | #001 | Objetivo |
|---|---|---|---|---|
| Volumen integrado / pico real | −14,3 LUFS / −1,0 dBFS (ebur128) · informe −14,2 / −1,2 dBTP | −14,2 / −1,2 | −14,1 / −1,2 | −14 / ≤ −1 ✅ |
| LRA | 3,3 LU | 2,3 | 4,3 | referencias 2,5–2,9 (aceptable) |
| Música bajo la voz (banda completa) | 16,4 dB | 16,0 | 15,0 | 12–18 ✅ |
| Música bajo la voz (simulación de celular) | 18,1 dB | 18,0 | 21 | ≤ 18 ⚠️ (+0,1, en el límite) |
| Ambiente bajo la voz | 17,3 dB | 17,0 | — | discreto ✅ |
| SFX bajo la voz | 11,6 dB | 12,0 | 10,2 | 5–10 ⚠️ (el compresor por palabra los baja; prioridad: palabras) |
| Margen por palabra (mín / p10 / mediana) | 6,0 / 7,5 / 11,2 dB | 6,1 / 7,2 / 10,8 | 5,0 / 6,8 / 8,8 | ≥ 6 ✅ |
| Energía < 150 Hz (mezcla) | 15 % | 13 % | (música 72 %) | ref. 10–11 % (aceptable; es la voz) |
| Limitador | −5,0 dB máx. | −3,5 | −0,3 | ⚠️ más alto que #002: vigilar transitorios (chime / crunch) |

- **Diseño del sonido:**
  - Los motores son un silbido de turbina más aire en registro medio.
  - El momento sin motores lo carga el **viento**, con la música en silencio entre «Then the other.» y «Sixty-nine».
  - Efectos puntuales: alarma de dos tonos, bolígrafo, golpecitos al indicador en blanco, motores apagándose, hélice
    de emergencia (RAT), coches con efecto Doppler, chirrido de neumático, crujido del tren delantero, raspado,
    toboganes, extintores, aplausos.
- **Música original:** suspense → curiosidad que se agria → pulso → silencio → colchón aéreo → motivo esperanzador
  → ostinato irónico → tensión → golpe → alivio → remate.

## 4. Imagen y cámara

- **Sets (3 + cabina):**
  - el cielo sobre un mar de nubes (el avión fijo, las nubes y el suelo se desplazan);
  - el aeropuerto de salida (rampa, camión de combustible, pista de despegue, terminal, torre);
  - Gimli (pista convertida en circuito con valla central, coches, caravanas, público, lago).
  - El 767 está hecho en código y estilizado (fuselaje, alas en flecha, motores con ventilador, deriva roja sin
    logos, tren que se pliega y que colapsa, RAT), con una cabina real dentro del morro (panel, pantallas, pedestal
    con la pantalla FUEL QTY en blanco, asientos, ventanas).
- **Luz por acto:** cabina violeta con alarma roja y ámbar → atardecer dorado-violeta en altitud → día limpio en el
  aeropuerto → atardecer dorado en Gimli (el aterrizaje real fue de tarde) → día luminoso «25 años después».
- **Cámara, experimento 1 (≤ 50 % de acercamientos):** la medición da dos resultados que no coinciden.
  - **(a) Herramienta de imagen** (`medir_30fps.py`, sobre un recorte sin subtítulos, el mismo método que #002):
    84,9 % de cuadros en movimiento (#002: 87,4 %). Movimientos: **14 «acercamientos»**, 4 alejamientos, 1 paneo; es
    decir, 74 % de acercamientos (#002: 75 %). Duración mediana 61 cuadros. Con esta métrica la **meta no se cumple**.
  - **(b) Trayectoria real de la cámara** (calculada desde `story.ts`, nueva): 18 tomas.
    - Acercamientos de cámara: **2** (copiloto, escala ×1,42; cierre, ×2,57) = **11 %**. Si se cuenta el aterrizaje
      (la cámara casi fija y el avión acercándose), 3 = 17 %.
    - Seguimiento lateral largo ✅: el planeo (33 m), el aeropuerto (48 m) y el despegue y el avión de lado (siguen
      al avión).
    - Órbita ✅: motores (76°), cálculo (74°), «25 años» (28°).
    - Grúa ✅: carrera (+11 m), supervivientes (+10,8 m), altitud.
    - Por encima del hombro ✅: el hook (detrás de los pilotos hacia el panel) y los indicadores (pantalla FUEL QTY →
      capitán).
  - **Conclusión:** la meta se cumple **por diseño y por trayectoria**, pero no con la métrica de imagen. Esa métrica
    confunde «el sujeto se acerca o crece en cuadro» (el avión que llega en la carrera, el avión de lado y el
    aterrizaje) con un acercamiento de cámara. → nueva HIPÓTESIS X10 en la memoria: medir la cámara desde la
    trayectoria del código.
- **Cortes duros:** **1, planeado** («The nose gear collapsed»).
  - El detector marca 31 «cortes»; revisados cuadro a cuadro, son fundidos previstos, cambios de subtítulo y
    barridos rápidos continuos: 731→733 (motor → planeo), 896→903 (capitán → copiloto), 1301→1304 (aterrizaje →
    supervivientes) y el cierre.
  - En v1 el cierre atravesaba el morro del avión (1488–1505): **corregido en v2**.
- **Experimento 2 (interacción), checklist por frase:** 16 frases, **11 con acción clara y 5 parciales**.

  | Frase | Acción visible | Estado |
  |---|---|---|
  | Hook | alarma parpadeando, los pilotos se miran (cambian expresión y mirada) | ✅ |
  | «because pounds… kilograms» | la nota del combustible se escribe letra a letra (7682 L × 1,77 lb/L = 13 597 kg) | ✅ |
  | «July 1983. Brand-new 767» | seguimiento a lo largo del avión; el copiloto caminando se ve poco | ⚠️ |
  | «gauges weren't working» | pantalla FUEL QTY «- - -» en primer plano → capitán serio golpeando | ⚠️ (el brazo apenas se ve) |
  | «calculate by hand» | operario con portapapeles y copiloto señalando, asintiendo | ✅ |
  | «used the number for pounds» | se rodea en rojo «1.77 lb/L» | ✅ |
  | «took off…» | despegue, rotación, tren que se pliega | ✅ |
  | «one engine died. Then the other.» | ventiladores que se frenan, humo, sacudidas | ✅ |
  | «Sixty-nine people. One giant glider.» | avión en planeo; la RAT sale, muy pequeña | ⚠️ |
  | «captain flew gliders for fun» | manos en el volante que gira; pasa de serio a sonrisa | ✅ |
  | «co-pilot knew… Gimli» | el copiloto se gira, señala y sonríe | ✅ (el brazo, breve) |
  | «racetrack… car race» | coches corriendo y frenando, público que mira y señala | ⚠️ (público pequeño) |
  | «flew the jet sideways» | el avión de lado (giro + alabeo), el público corre | ✅ |
  | «nose gear collapsed» | el morro cae, chispas, raspado, sacudida | ✅ |
  | «all 69 survived» | pasajeros por el tobogán, corredores con extintores, público saludando | ✅ / ⚠️ (los extintores pequeños) |
  | Cierre | los dos pilotos saludando junto al avión | ✅ |

  Interacciones pedidas:
  - manos en el volante ✅;
  - copiloto señalando ✅;
  - público que huye ✅ (a escala pequeña);
  - toboganes ✅;
  - corredores con extintores ⚠️ (están y rocían, pero se ven pequeños).

## 5. Subtítulos

- 27 frases, 1–2 líneas, sin karaoke, todas arriba (0 cambios de posición, E11).
- Velocidad: caracteres/s mediana ~15, máximo 19,6.
- Las cifras dichas («41,000», «1983», «767», «25») aparecen solo en el subtítulo; no hay rótulos de cifras. La nota
  del combustible es un objeto del mundo, no un rótulo.
- «69» se escribe «Sixty-nine» como en el guion, y «nearby: Gimli» con dos puntos.

## 6. Observaciones críticas (lo que sigue flojo)

1. **Duración 50,9 s y 2,70 p/s:** Brad es lenta y el límite de tempo (5 %) no alcanza. Para una historia de 136
   palabras con esta voz, el guion debería tener unas 120 palabras.
2. **La carrera** (32,8–37,7 s, 4,9 s) es la toma más débil: público y coches pequeños, avión lejano. La tensión
   «avión sobre la gente» no se ve tan cerca como merece.
3. **Escala de los personajes en exteriores:** fuera de la cabina y la rampa, los personajes salen pequeños
   (público, extintores, toboganes).
4. **El avión en luz dorada se ve lavanda/azul** en sus caras en sombra: estilizado, pero menos «blanco» que en el
   día.
5. **Detalles de modelado:** se ve una costura entre el morro y el fuselaje en algunos planos cercanos, y la cabina
   tiene volúmenes oscuros simples.
6. **Medición de cámara contradictoria** (ver §4): hace falta una métrica de trayectoria estándar.
7. **Audio sin escuchar;** limitador a −5 dB en transitorios.
8. **Licencia del plan gratuito:** la publicación sigue pendiente (ver `_publish.md`).

## 7. Problemas encontrados y correcciones aplicadas

| Render / fotos | Problema | Causa | Corrección |
|---|---|---|---|
| fotos v1 | cámara del hook dentro del panel; asientos tapando a los pilotos | cámara entre el panel y la caja; asientos delante del plano de las tarjetas | hook por encima del hombro desde detrás de los asientos; asientos más bajos y retrasados |
| fotos v1 | alas invisibles desde arriba | caras de las alas con la orientación al revés | materiales de alas y deriva de doble cara |
| fotos v1–v2 | verde que cortaba la cabina y el avión en altitud | el césped de 3 km de la rampa (x = 600) atravesaba el set del cielo (x = 0) | sets separados: cielo 0, rampa 5000, Gimli 10 000 |
| fotos v1 | mar de nubes ralo; motores vistos por detrás, sin ventilador | textura muy transparente; órbita trasera; nacela cerrada | capa de nubes más densa; órbita frontal; nacela abierta con el ventilador visible |
| fotos v1 | «letrero con piernas» (la nota sobre el operario) | encuadre bajo | encuadre cerrado a la altura de la nota |
| fotos v2 | el capitán no sujeta el volante | el modo «sentado» ignoraba los objetos de las manos | las manos sentadas aceptan volante y señalar; se dibuja una sola rueda |
| fotos v2 | texto FUEL QTY invertido | coordenadas de textura de la pantalla | se invierte la V |
| fotos v2 | toboganes en el origen del mundo | matriz del avión sin actualizar al calcular la puerta | `updateMatrixWorld` antes de colocar los toboganes |
| preview | despegue: la cámara dentro del avión estacionado | pista a 40 m del avión de la rampa | pista de despegue a 300 m |
| preview | copiloto: final casi negro; Gimli invisible | cámara mirando el panel por debajo del parabrisas | toma lateral sobre el copiloto que señala (Gimli se ve en la toma siguiente) |
| preview | carrera: pista vacía | cámara al otro lado de la pista | grúa desde detrás del público, con los coches cruzando |
| preview | evacuación lejana | cámara junto al morro | cámara junto al tobogán trasero |
| render v1 | proceso matado por memoria (1388/1527) | memoria del sistema | relanzado con permiso, `--concurrency=1` |
| final v1 | el cierre atravesaba el morro; los pilotos aparecían en el último medio segundo | trayectoria recta que cruzaba el avión | pilotos y cámara del lado derecho; re-render parcial 1360–1526 y empalme → **v2** |

## 8. Comparación con #001 y #002

| Dimensión | #001 | #002 | #003 | Diferencia (con qué se mide) |
|---|---|---|---|---|
| Técnica | 1481 cuadros, `yuvj420p`, error oculto | 1480, `yuv420p`, validado | 1527, `yuv420p`, validado; empalme verificado | igual de sólida (medido) |
| Hook | fecha primero (5/10) | cadáver en el trono, «dead» a 1,27 s | cabina con alarma desde el cuadro 1; «fuel» a 1,54 s | similar; paradoja 0,04 s fuera de E2 (medido) |
| Narración | 2,87 p/s, pausas aplanadas | 2,86 p/s, tempo 2,8 % | **2,70 p/s**, tempo 5 % (límite) | peor en ritmo (medido); pausas dramáticas conservadas |
| Duración | ~49 s | 49,3 s | **50,9 s** | +0,9 s fuera de rango (medido) |
| Personajes | genéricos | vestuario propio | pilotos (gorra con banda dorada, bigote), operario, corredores con casco, público variado | igual de propios (revisión) |
| Animación / interacción | 3/10 | acciones por frase (5/10) | volante, señalar, portapapeles, extintores, toboganes, carrera; 11/16 frases con acción clara | mejor (checklist) |
| Cámara | 72,6 % en movimiento; acercamientos dominantes | 87,4 %; 75 % de acercamientos (imagen) | 84,9 %; 74 % «acercamientos» (imagen), **11 % por trayectoria**; lateral, órbita, grúa y por encima del hombro presentes | mejor en variedad (diseño + trayectoria); la métrica de imagen no lo refleja |
| Cortes duros | ~10 | 1 planeado | 1 planeado | igual (revisión cuadro a cuadro) |
| Iluminación | día uniforme | 7 presets | 5 presets + alarma emisiva | similar (revisión) |
| Escenarios | 1 | 5 | 3 + cabina + avión 3D | más complejos (conteo) |
| Música (celular) | 21 dB, inaudible | 18,0 dB | 18,1 dB | igual (medido) |
| Efectos y ambiente | graves constantes | registro medio, 12 dB | registro medio, 11,6 dB; silencio dramático con viento | similar (medido) |
| Subtítulos | 8 cambios de posición, cifras duplicadas | 2 cambios | **0 cambios**, sin duplicados | mejor (medido) |
| Ritmo de tomas | tramos de 5 s | 18 tomas, ~2,7 s | 18 tomas, ~2,8 s; ninguna > 5 s | similar (conteo) |
| Calidad visual | 5/10 | 7/10 | 7/10 (cabina y avión fuertes; exteriores de Gimli con figuras pequeñas) | similar (revisión) |

## 9. Puntuación

| Área | Nota |
|---|---|
| Hook | 7,5 |
| Narrativa | 8 |
| Visual | 7 |
| Cámara | 7,5 |
| Animación | 6 |
| Narración | 6 (provisional, sin escucha; 2,70 p/s) |
| Audio | 6,5 (sin escucha) |
| Subtítulos | 8,5 |
| Ritmo | 7 |
| Calidad técnica | 8,5 |
| Potencial de retención | 6,5 (predicción por estructura) |
| **General** | **7,0** |

## 10. Recomendaciones para #004

- **Guion de unas 120 palabras** con la voz Brad: a 2,34 p/s naturales más un 5 % de tempo, eso da unos 48 s.
  Comprobarlo antes de gastar créditos: palabras / 2,45 ≤ 49 s.
- **Personajes grandes en los exteriores:** cuando hay público o acción secundaria, una toma cercana a la altura de
  la gente (p. ej. un aficionado que señala en primer plano con el avión detrás).
- **Medir la cámara por trayectoria** (el script de medición de esta auditoría) además de la imagen, y fijar ambas
  métricas en el estándar.
- **Renderizar con `--concurrency=1`** (este Short terminó así sin incidencias; con 2, el sistema lo mató) y
  corregir errores locales con un **re-render parcial** (`--frames=a-b`) y un empalme verificado, en vez de repetir
  el render completo.
- **Revisar los transitorios en la mezcla** (limitador a −5 dB): bajar la alarma y el crujido 2–3 dB.


## 12. Revisión mayor v3 (2026-11-22) — tras la revisión humana del usuario

El usuario vio la v2 y señaló problemas que la auditoría anterior **no detectó**: la v2 pasaba la validación técnica
(decodificación, cuadros) pero tenía fallos visibles. Esta sección documenta qué se encontró, por qué se escapó y qué
se cambió. Créditos de ElevenLabs gastados en la v3: **0** (misma narración, misma música; solo efectos sintetizados).

### 12.1 Problemas señalados por el usuario y causa real encontrada

| Tramo | Lo que vio el usuario | Causa encontrada (medida o reproducida) |
|---|---|---|
| 00:32–00:38 | microcortes / glitches | (1) **fundidos con salto final**: la rampa lineal terminaba en 0,89 de opacidad y el 11 % restante desaparecía de golpe; (2) **la capa de oscuridad de las tomas de cabina se dibujaba por encima de la toma nueva** durante el fundido (orden de apilado del navegador) → la imagen nueva salía oscurecida y «saltaba» al terminar; (3) **conflicto de profundidad** entre césped y pista (2 cm de separación con la cámara viendo hasta 9 km); (4) coches de carrera que **se teletransportaban** al dar la vuelta |
| 00:32–00:38 | personas bajo la trayectoria del avión | el público estaba de pie **sobre la pista** (x −17…−21 m; la pista mide ±23 m y el ala ±23,6 m) |
| 00:32–00:38 | «ventanas» u objetos fuera de lugar | las caravanas eran cajas azuladas **flotando a 0,4 m del suelo**, desenfocadas en primer plano |
| 00:32–00:38 | entorno que no parece una pista en emergencia | composición vacía: pasto plano, público como puntos, avión diminuto |
| 00:44–00:48 | pista y pasto con cortes / el terreno «salta» | (1) **caja de sombras que cambiaba de tamaño cada cuadro** (dependía de la distancia de cámara) → las sombras temblaban; (2) **sol muy bajo y detrás del avión** (elevación 9°): la sombra del avión cubría casi todo el suelo, con manchas iluminadas que se movían; (3) el mismo conflicto de profundidad del terreno |

Otros fallos encontrados por la revisión propia de la v3 (no señalados por el usuario):
- **La cabina se desplazaba casi 1 m** respecto a la cámara y los pilotos cuando el avión giraba (la cabina está a 22 m
  del pivote): en la v2 el capitán y el copiloto ya tenían el panel desalineado al cabecear el avión.
- **El desenfoque no conocía la distancia real de la cámara** (usaba valores de cámara fijos de cuando se creó el
  efecto): en la v2 el sujeto enfocado quedaba algo blando. Corregido; ahora decodifica la profundidad con la cámara
  de cada cuadro.
- **La luz de una capa se aplicaba a la otra** durante los fundidos (uniformes globales actualizados en la fase de
  render de React): corregido actualizando el mundo justo antes de dibujar cada lienzo.
- **Toma del cálculo (v2):** la órbita de la cámara **entraba en la cabina del camión de combustible** (cuadros
  371–394). **Unión aterrizaje → evacuación (v2):** la cámara **rozaba por debajo del ala** (cuadro 1306). Ambos los
  encontró una comprobación nueva de trayectorias (`scripts/check_cameras_003.txt`).
- En tierra, el panel mostraba «ALT 41000» y la alarma de combustible: ahora el panel en tierra muestra 800 ft y sin
  alarma.

### 12.2 Cambios realizados

**Hook (0–3,5 s), reconstruido:**
- Cuadro 1: primer plano del instrumento del capitán con **«41000» de altitud**, y la luz roja de alarma parpadeando
  encima.
- Barrido al EICAS central con **«FUEL PRESS L R»** en ámbar.
- La cámara retrocede entre los dos pilotos, que se giran y se miran con cara de susto (tres luces de alarma
  parpadeando).
- Al decir «at 41,000 feet», plano exterior en grúa que se aleja hasta dejar el avión diminuto sobre el mar de nubes:
  la altura se ve.
- La cifra «41000» del instrumento no coincide en el tiempo con el subtítulo «at 41,000 feet»; se respeta E11.

**«Then the other.» (23,3–24,3 s), toma nueva:**
- **Corte duro planeado** a la cabina.
- Al pararse el segundo motor, **las pantallas se apagan**: es un hecho real, el 767 perdió la energía eléctrica
  principal.
- La luz parpadea (6 cuadros), los pilotos pasan de preocupados a horrorizados y hay una sacudida de cámara.
- En el sonido, un golpe eléctrico seco y el zumbido de cabina que se apaga, en lugar de la segunda alarma.
- El avión guiña hacia el motor muerto en el plano exterior (empuje asimétrico).

**Despegue (aeropuerto de salida):**
- Pista con bordes, eje, umbral y zona de toma de contacto.
- Luces de borde de pista; calle de rodaje del lado de la cámara con eje amarillo y luces azules.
- Letreros de calle de rodaje, manga de viento animada, carros de equipaje.
- 4 hangares, línea de árboles y colinas lejanas.
- Césped menos saturado, con franjas de corte.

**Gimli, reconstruido:**
- Pista vieja de hormigón con grietas, marcas desgastadas, barras de umbral y el número «32» pintado.
- Público **detrás de una valla a 5 m del borde de la pista**, fuera de la trayectoria del avión (x ≤ −31 m).
- 7 carpas, 9 coches de espectadores, 4 caravanas **apoyadas en sus ruedas**.
- **Banderas que ondean**, dos hangares de la antigua base aérea y una torre.
- La pista de carreras (valla central, línea de salida, pilas de neumáticos, árbol de luces) **empieza más allá del
  punto donde se detiene el avión**.
- Los coches de carrera circulan en un solo sentido, sin teletransportarse, y frenan al ver el avión.
- Los corredores esperan en boxes, al otro lado de la pista.
- La toma de la carrera empieza junto a tres aficionados en primer plano, que se giran, miran arriba y uno señala.
  Luego la grúa baja la mirada hacia la pista con el jet entrando.

**Aterrizaje:**
- Cámara a ras de pista con público corriendo en primer plano.
- Humo de neumáticos en el tren principal al tocar.
- Polvo y chispas en el raspado del morro, sacudidas más fuertes.
- El sol de Gimli sube de 9° a 17°, y en la evacuación entra de lado: la sombra ya no cubre el primer plano.

**Estabilidad de imagen:**
- Precisión de profundidad por toma: plano cercano 0,03 m en cabina, 0,1–0,15 en los primeros planos y 0,5 en
  exteriores.
- Terreno a −0,12 m, pintura a +0,04 m.
- Caja de sombras fija por toma y alineada a su cuadrícula.
- Fundidos con curva suave que llega al 100 % y capas aisladas.

### 12.3 Antes / después (medido)

| Medida | v2 | v3 |
|---|---|---|
| Saltos aislados en la imagen (detector nuevo `scripts/detect_glitches.py`, ignora la franja de subtítulos) | 4 (725, 1154, 1247, 1365); 3 no planeados | **2, ambos planeados** (700 corte de corriente, 1247 aterrizaje) |
| Cámaras dentro del avión, el suelo o edificios (`check_cameras_003`) | 25 cuadros (cálculo + unión bajo el ala) | **0** |
| Público dentro de la trayectoria del avión | sí (sobre la pista) | **no** (tras la valla) |
| Objetos flotando (caravanas) | sí | **no** |
| Cortes duros | 1 planeado | 2 planeados (impacto del corte de corriente + impacto del aterrizaje; E6 ≤ 2 ✅) |
| Duración / cuadros | 50,9 s / 1527 | **50,9 s / 1527** (sin acelerar la voz ni añadir frases) |
| Mezcla | −14,2 LUFS / −1,2 dBTP; música 16,4 (18,1 celular); SFX 11,6; margen mín. 6,0 | −14,2 LUFS / −1,2 dBTP (ebur128: −14,3 / −1,0 dBFS); música 16,5 (18,1 celular); ambiente 17,2; SFX 11,7; margen mín. 6,0 dB; limitador −5,3 dB |
| Cámara por trayectoria | 2/18 tomas de acercamiento | 2/19 tomas de acercamiento de cámara (copiloto, cierre); el «acercamiento» de la toma de lado y del aterrizaje es el avión que llega, no la cámara |

### 12.4 Validación final (v3)

- `validate_render.py`: 1080x1920, 9:16, 30 fps, `yuv420p`, 1527/1527 cuadros, decodificación completa sin errores,
  log limpio, vídeo y audio de 50,9 s, sin negros ni congelados → **OK**.
- Detector de saltos: solo los 2 cortes planeados. Comprobación de cámaras: 0 cuadros problemáticos.
- Inspección visual por tramos (hojas cada 0,5 s y cuadros sueltos):
  - 00:00–00:08 hook ✅;
  - 00:25–00:32 capitán y copiloto ✅;
  - 00:32–00:38 aproximación ✅;
  - 00:38–00:44 aterrizaje ✅;
  - 00:44–00:48 evacuación ✅ (suelo estable);
  - cierre ✅.
- Audio y subtítulos sincronizados: misma narración, mismos tiempos por palabra; los subtítulos salen de `words.json`.
- **Archivo principal reemplazado:** `output/the_unlikely_show_003_gimli_glider.mp4` es la v3, verificada byte a byte
  contra el render validado. Respaldo: `_PREVIOUS.mp4` (v2) y `_v1_cierre_previo.mp4` (v1). Portada nueva y la
  anterior en `_cover_PREVIOUS.png`.

### 12.5 Lo que sigue flojo (sin ocultar)

1. **Duración 50,9 s:** no cambia; la voz no se aceleró ni se regeneró, como se pidió. Queda 0,9 s por encima de 50 s.
2. **La toma de la carrera** sigue mostrando el jet pequeño: llega desde lejos por la geometría real de la
   aproximación. La tensión la cargan ahora el público en primer plano y la grúa.
3. **Efectos de sonido** a 11,7 dB bajo la voz, más discretos que el objetivo de 5–10, porque la protección de las
   palabras manda. El limitador trabaja −5,3 dB en transitorios. **Claude no puede escuchar:** la prueba final de
   audio es del usuario.
4. **Fallos que solo vio el humano:** la v2 se dio por buena con la validación técnica y una revisión de hojas a 2
   cuadros por segundo, que **no muestra parpadeos de un cuadro**. → Nuevas herramientas en el QA: detector de saltos
   aislados y comprobación de trayectorias de cámara.

### 12.6 Puntuación v3

Hook 8,5 · narrativa 8 · visual 8 · cámara 8 · animación 6,5 · narración 6 (sin escucha) · audio 6,5 (sin escucha) ·
subtítulos 8,5 · ritmo 7,5 · técnica 9 · retención 7,5 (predicción) → **General 7,6** (v2: 7,0).
