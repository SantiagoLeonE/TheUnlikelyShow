# Auditoría — The Unlikely Show #002 "The Pope Who Put a Dead Man on Trial"

- **Fecha:** 2026-11-21 · **Archivo final auditado:** `output/the_unlikely_show_002_cadaver_synod.mp4`
  (= `shorts-caricatura/out/tus002_v3.mp4`, render v3 relanzado con autorización del usuario y validado). La auditoría
  inicial se hizo sobre v2 (`_PREVIEW_v2.mp4`, conservado); §11 recoge la verificación de v3.
- **Proyecto:** `shorts-caricatura/` · composición `Synod` (`src/videos/synod/`), construida desde cero para la
  narración final (E7); reutiliza el motor del canal (tinta, desenfoque, gradación, tarjetas iluminadas, `toon.ts`).
- **Limitación:** Claude no puede escuchar. Voz y mezcla se evalúan con mediciones; la escucha es del usuario.
- **Puntuación general: 6,9 / 10** (#001: 5,4).

---

## 1. Técnica (medido)

| Comprobación | Resultado |
|---|---|
| Resolución / relación / FPS | 1080x1920, 9:16, 30 fps ✅ |
| Cuadros | 1480 contados al decodificar = 1480 esperados ✅ |
| Duración | vídeo 49,333 s · audio 49,333 s ✅ |
| Decodificación completa | sin errores (`ffmpeg -v error`) ✅ |
| Log del render | sin líneas de error (escaneo de `Error` / `FFmpeg quit`) ✅ |
| Formato de color | `yuv420p`, rango limitado, BT.709 ✅ (en #001 era `yuvj420p`) |
| Negros / congelados | ninguno ✅ |
| Validación | `scripts/validate_render.py` (nuevo, E12/E13), también dentro del lanzador `RENDERIZAR_TUS002.bat` |
| Incidencia de proceso | el render v3 fue detenido por el sistema (memoria baja); v1 y v2 terminaron bien con `--concurrency=2` |

## 2. Narración (ElevenLabs)

- Voz «Hey Its Brad» (`Dslrhjl3ZpzrctukrQSN`), `eleven_v4`, plan gratuito, 2026-11-21. **El usuario la eligió como voz
  del canal durante el plan gratuito** tras la comparación de 4 voces (`audio/voice_comparison/`, experimento X1).
- Toma original 53,92 s (2,58 p/s). Edición selectiva: pausas dramáticas conservadas (0,42–0,60 s después de
  «trial.», «defendant?», «Another pope.», «verdict?», «Tiber.», «dead.»), el resto a 0,28 s; tempo ×1,028 (2,8 %,
  dentro del ±5 % de E8). Resultado: 49,0 s, **2,86 p/s**.
- Ritmo por frase: 2,1–4,1 p/s (más lento en los golpes: «Another pope.» 2,64 · «Guilty.» 2,34 · «It backfired.»
  2,14; más rápido en las acumulaciones: «The verdict?» 4,1). Dentro de 2,6–3,6 en 10 de 18 frases: los extremos son
  golpes cortos de 2–3 palabras, intencionales.
- Transcripción Scribe: 139/139 palabras correctas, idioma 0,996 → pronunciación clara (por medición).
- Pendiente: escucha humana (naturalidad, artefactos del tempo, etiquetas `[sarcastic]` / `[dramatically]`).

## 3. Mezcla (medido)

| Medida | #002 | #001 | Objetivo |
|---|---|---|---|
| Volumen integrado / pico real | −14,2 LUFS / −1,2 dBTP | −14,1 / −1,2 | −14 / ≤ −1 ✅ |
| LRA | 2,3 LU | 4,3 LU | referencias 2,5–2,9 ✅ |
| Música bajo la voz (banda completa) | 16,0 dB | 15,0 | 12–18 ✅ |
| Música bajo la voz (simulación de celular) | **18,0 dB** | **21 dB (casi inaudible)** | ≤ 18 (E10) ✅ |
| Ambiente bajo la voz | 17,0 dB | (mezclado con SFX) | discreto ✅ |
| SFX bajo la voz | 12,0 dB | 10,2 | más bajos, como pidió el usuario |
| Margen por palabra (mín / p10 / mediana) | 6,1 / 7,2 / 10,8 dB | 5,0 / 6,8 / 8,8 | ≥ 6 ✅ |
| Energía < 150 Hz (mezcla) | **13 %** | música 72 % / SFX 76 % | referencias 10–11 % ✅ |
| Limitador | −3,5 dB en un solo pico de voz (5,29 s, «In 897») | −0,3 | aceptable, vigilar |

## 4. Imagen y cámara

- **Sets (5):** nave de la basílica (suelo de mármol con cenefa, columnas con arcos, ábside dorado, estrado, trono,
  bancos, atril, candelabros, estandartes, puertas reales), cripta (lápida que se levanta), Tíber (puente, fortaleza,
  agua en movimiento), celda (ventana con barrotes, puerta que se cierra), estudio de Juan IX. Recreaciones
  estilizadas, no reconstrucciones.
- **Luz por acto:** corte cálida de velas → cripta fría con antorchas → atardecer → noche azul con rayo de luna →
  amanecer frío → luz dorada → luz de día.
- **Personajes con vestuario propio y constante:** Formoso (rojo/blanco, tiara, piel de cadáver estilizada, ojos
  cerrados), Esteban VI (capa roja, mitra), el diácono (azul, rollo), obispos (mitras), guardias (casco), monjes,
  romanos, Juan IX (blanco, solideo). 
- **Acciones (E3):** Esteban entra y mira la tumba con sorna, los cavadores levantan la losa, un asistente pone la
  tiara, el diácono camina nervioso y el cadáver se le recarga encima, Esteban señala y acusa, el tribunal se
  sobresalta, un guardia quita la tiara, se tacha el decreto, el fardo cae al río, la multitud con antorchas entra,
  Esteban retrocede, la puerta de la celda se cierra y la vela se apaga (todo implícito, sin violencia), lo sacan del
  río, la procesión lo lleva, Juan IX escribe, sella y mira a cámara.
- **Movimiento de cámara (medido sobre un recorte sin subtítulos, mismo método para ambos):** **87,4 %** de cuadros en
  movimiento (#001: 72,6 %); movimientos: 15 acercamientos, 4 alejamientos, 1 paneo; duración mediana de un
  movimiento 58 cuadros (#001: 13). Tipos usados por diseño: grúa (corte → revelación del tribunal), seguimiento
  lateral (cripta), seguimiento del diácono, órbita (Esteban), paneo rápido (diácono → Esteban), contrapicado.
- **Cortes:** cortes duros reales = **1 planeado** («Guilty.») + 1 accidental en v2 (cuadro 1163, fin de la oscuridad
  de la celda al cambiar de toma; corregido para v3). Las uniones sin fundido ya son movimientos continuos (antes
  eran 5 cortes de salto en v1).

## 5. Subtítulos

- 29 frases, 1–2 líneas, sin karaoke, en la zona segura. Duración 0,70–2,67 s; caracteres/s mediana ~15, máximo 20,9
  («They cut off the three fingers»).
- **Posición por toma:** arriba en todo el Short salvo «canceled his papacy» (abajo, sobre el atril): 2 cambios de
  posición en total, ninguno dentro de una toma (E11). Sin cifras duplicadas (no hay rótulos de cifras).

## 6. Observaciones críticas (lo que sigue flojo)

1. **La animación sigue siendo limitada:** los personajes actúan con poses, expresiones y desplazamientos, pero sin
   animación de extremidades rica (no hay manos que agarren, ni tirones de la cuerda en la recuperación).
2. **Movimiento de cámara aún dominado por acercamientos** (15 de 20 tramos medidos).
3. **Algunas tomas siguen siendo estáticas en contenido:** la cripta (5–7 s) muestra la tumba antes de que entre
   Esteban; el río tiene al fardo pequeño en cuadro.
4. **El paneo rápido diácono → Esteban (0,45 s)** puede sentirse brusco: hay que verlo a velocidad real.
5. **La multitud** entra en plano general y se ve pequeña.
6. **El fardo sin cuerda** en la recuperación: la acción de jalar se entiende poco.
7. **La voz es provisional** y no ha sido escuchada por un humano.
8. **La licencia del plan gratuito** impide confirmar la publicación (ver paquete de publicación).

## 7. Problemas encontrados y correcciones aplicadas

| Render / fotos | Problema | Causa | Corrección |
|---|---|---|---|
| fotos v1 | cripta casi negra, tumba fuera de cuadro | luz fría muy baja y cámara mal dirigida | preset `crypt` más luminoso, 4 antorchas, nueva trayectoria |
| fotos v1 | tiara flotando lejos de la cabeza | altura de cabeza sentada mal estimada (1,3 m, no 1,75 m) | altura de la tiara y de la cámara |
| fotos v1 | subtítulo «mid» encima de la mano | posición por toma | la toma de la mano pasa a «high» |
| fotos v1 | río: cielo tapado, agua negra; recuperación: el fardo tapado por el muelle | edificios cerca del puente; agua iluminada; cámara sobre el muelle | skyline alejado, agua sin iluminación teñida por la luz del cielo, cámara sobre el agua |
| fotos v1 | puertas invisibles al abrirse | pared trasera sin hueco | pared con vano real y luz exterior |
| fotos v1 | Esteban sin reacción propia | faltaba plano | toma nueva «panic» |
| v1 | 5 cortes de salto (359, 448, 529, 646, 1400) | tomas sin fundido con cámaras distintas | uniones continuas: la cámara parte de la anterior (`BLEND`) y el desenfoque la sigue |
| v1 | cripta: 5 s solo con la tumba; atril estorba al diácono; cara final baja | tiempos y posiciones | Esteban entra antes; atril reubicado; reencuadre final |
| v2 | el diácono aparece de golpe (529); la oscuridad de la celda se apaga de golpe al cambiar de toma (1163) | personaje ausente en la toma anterior; la oscuridad no pertenecía a la capa | el diácono espera en el tribunal; la oscuridad va dentro de la capa de la celda → **v3 pendiente** |
| mezcla | palabras tapadas («Stephen.» −0,8 dB, «Guilty.» 3,5 dB); música perdida en celular | multitud + música; impactos fuertes | compresor por palabra que incluye la música, impactos más bajos, música ajustada con la simulación de celular |

## 8. Comparación con #001

| Dimensión | #001 | #002 | Diferencia (con qué se mide) |
|---|---|---|---|
| Calidad técnica | 1481 cuadros, `yuvj420p`, FFmpeg falló con código 0 sin detectarse | 1480 cuadros, `yuv420p`, validación real y lanzador que valida | mejor (medido) |
| Hook | fecha primero; giro a 4,9 s; imagen ambigua (5/10) | cadáver con tiara en el trono desde el cuadro 1; «dead» a 1,27 s | mejor (medido + revisión de cuadros) |
| Narración | 2,87 p/s con pausas aplanadas (0,24–0,38 s) y estiramiento 7 % | 2,86 p/s con pausas dramáticas 0,42–0,60 s y tempo 2,8 % | mejor (medido); voz aún sin escuchar |
| Diseño de personajes | elenco 1919 genérico reutilizado | vestuario medieval propio y constante por personaje | mejor (revisión de cuadros) |
| Animación | personajes casi quietos (3/10) | acciones por frase (caminar, señalar, levantar, colocar, retroceder, sellar) | mejor; sigue limitada (revisión) |
| Cámara | 72,6 % en movimiento (recorte), movimientos de 13 cuadros, ~10 cortes duros | 87,4 % (recorte), movimientos de 58 cuadros, 1 corte planeado (+1 corregido en v3) | mejor (medido) |
| Iluminación y sombras | luz de día uniforme | 7 presets por acto, velas y antorchas con bloom, sombras de personajes | mejor (revisión); no hay métrica directa |
| Escenarios | 1 puerto | 5 sets | mejor (conteo) |
| Música | 86 % < 250 Hz, inaudible en celular | 13 % < 150 Hz en la mezcla, 18 dB bajo la voz en celular | mejor (medido) |
| Efectos y ambiente | graves constantes, tapaban palabras | puntuales y de registro medio; ambiente 17 dB, SFX 12 dB bajo la voz | mejor (medido); calidad tímbrica sin escuchar |
| Subtítulos | 8 cambios de posición, cifras duplicadas | 2 cambios (nunca dentro de una toma), sin duplicados | mejor (medido) |
| Ritmo | tramos de 5 s con la misma imagen | 18 tomas, ~2,7 s de media; cripta inicial aún lenta | mejor (conteo) |
| Calidad visual | 5/10 | 7/10 | mejor (revisión cualitativa) |

## 9. Puntuación

| Área | Nota |
|---|---|
| Hook | 7 |
| Narrativa | 8 |
| Visual | 7 |
| Cámara | 6,5 |
| Animación | 5 |
| Narración | 6,5 (provisional, sin escucha) |
| Audio | 6,5 (sin escucha) |
| Subtítulos | 8 |
| Ritmo | 7 |
| Calidad técnica | 8,5 |
| Potencial de retención | 6 (predicción por estructura) |
| **General** | **6,9** |

## 11. Verificación del render final (v3)

- `validate_render.py`: 1480/1480 cuadros, decodificación sin errores, log limpio, `yuv420p`, vídeo y audio de
  49,333 s, sin negros ni congelados → **OK**.
- Mezcla idéntica a v2 (mismo audio): −14,2 LUFS, −1,2 dBTP; música 16,0 dB (18,0 en celular), ambiente 17,0, SFX
  12,0 dB bajo la voz; margen mínimo por palabra 6,1 dB.
- Uniones revisadas cuadro a cuadro: el diácono ya espera en el tribunal (529 sin salto visible; el detector reacciona
  al cambio de subtítulo); la oscuridad de la celda ahora se funde con la toma siguiente (1163 corregido; 1165–1167 es
  un fundido corto desde negro). Queda un pequeño «encaje» de la tiara al posarse en la cabeza (444), que se lee como
  la acción de colocarla.
- Cortes duros: 1 (el planeado en «Guilty.»).
- Portada: `output/the_unlikely_show_002_cadaver_synod_cover.png` (1080x1920) desde fotos sin subtítulos de la misma
  composición.

## 10. Recomendaciones para #003

- Animación de extremidades: brazos que agarran objetos y tiran (IK simple de dos huesos en las tarjetas), y una
  cuerda o cadena real en 3D (`Strand` del motor) cuando la historia lo pida.
- Más tipos de cámara que no sean acercamientos: seguimiento lateral largo (como el de 21 s de la referencia) y
  órbitas completas en el clímax.
- Multitudes más grandes y cercanas (`troop.ts` / `crowd.ts` de la plantilla de Alejandro).
- Comprobar a velocidad real el paneo rápido de 0,45 s.
- Renderizar siempre con `--concurrency=2` y cerrar programas pesados (el sistema mató 2 renders por memoria).
- Elegir la voz del canal (X1) y resolver la licencia antes de producir la narración definitiva del #003.
