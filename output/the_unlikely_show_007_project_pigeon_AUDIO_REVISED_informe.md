# #007 Project Pigeon — Revisión de audio (2026-11-24)

Encargo del usuario: narración más continua y fondo sonoro que no desaparezca entre frases. Sin voz nueva, sin
créditos, sin tempo ni cambio de tono, sin tocar el guion ni el diseño visual. El MP4 anterior se conserva intacto
(`the_unlikely_show_007_project_pigeon.mp4`).

## 1. Diagnóstico: dónde nacía el problema

| Posible origen | ¿Culpable? | Prueba medida |
|---|---|---|
| A. Generación de ElevenLabs | **en parte** | la toma original tenía silencios de 0,37–0,70 s entre frases (media 0,45 s) |
| B. Silencios añadidos por la edición | **no** | la edición v2 solo recortaba: dejó 0,10–0,54 s (media 0,33 s). No añadió silencio |
| C. Segmentación por frases | **no** | la voz es un único archivo continuo, no frases pegadas |
| D. Automatización de la mezcla | **sí, causa principal** | en 18 de las 19 pausas el fondo bajaba de media **28,6 dB** (máx. 47,8 dB); la música pasaba de −36 dBFS hablando a **−72 dBFS** en la pausa |
| E. Combinación | **sí** | pausas algo largas (A) + fondo que se apaga (D) → cada pausa sonaba como un corte |

**El fallo concreto (D):** en `mix_007.py`, la «protección de palabras» (que garantiza que cada palabra quede ≥ 6–7 dB
por encima del fondo) medía ese margen desde 0,35 s **antes** de cada palabra, es decir, dentro de la pausa, donde
Brad está callado. Como allí «no había voz», el algoritmo concluía que faltaba margen y bajaba ambiente y efectos (y la
música al 70 %) hasta 12 dB por pasada, seis pasadas. Resultado: silencio casi total tras cada frase. Los archivos de
música y ambiente **sí eran continuos** (medido: la música estaba a −18/−23 dBFS en las pausas antes de mezclar).

**Importante:** el mismo código está en las mezclas de #002 a #006. Medido sobre sus stems: caída media del fondo en
las pausas de 7,1 dB (#002), 5,8 (#003), 14,0 (#004), **24,0 (#005)** y **23,6 (#006)**. Ya no se arrastra a futuros Shorts.

## 2. Correcciones

**Narración** (`sonido/tighten_narration_007.py`, sobre la edición v2, que ya tenía las correcciones manuales de palabras):
- solo se quita el **centro** de silencios medidos en la forma de onda (< −45 dBFS); nunca se toca una consonante, una
  vocal, un final de palabra ni una respiración; fundido cruzado de 10 ms dentro del silencio; 18 cortes;
- 103/103 palabras, tempo 1,0, tono sin cambios;
- objetivos: dentro de una frase 0,16 s; entre frases 0,22–0,30 s; pausas con función narrativa: «pigeons…» 0,40,
  «perfectly…» 0,52, el hueco de la risa tras «laughed.» 0,52, antes de la revelación final 0,42.

**Mezcla** (`sonido/mix_007r.py`; `mix_007.py` queda como registro de la v2):
- protección de palabras corregida: solo actúa donde la voz suena de verdad, con tope (música ≤ 2 dB, ambiente ≤ 3 dB,
  efectos ≤ 12 dB) y suavizada a 250 ms: ya no puede apagar el fondo;
- el antiguo «lift» (+3 dB de música en cada pausa, un bombeo al revés) se sustituye por un **ducking suave** ligado a
  la frase: música −3 dB y ambiente −2 dB mientras Brad habla, ataque 150 ms, recuperación 800 ms; las pausas cortas
  entre frases no lo liberan (sin efecto de encendido y apagado);
- bajada gradual de 3 dB de música y ambiente bajo la frase final (rampas de 0,8 s y 1,2 s) para que «combat.» se oiga;
- pasada por palabra: si una palabra queda bajo 6,5 dB de margen, música y ambiente bajan ≤ 1,5 dB solo ahí, con rampas de 0,3 s;
- se conservan: silencio musical planeado en «It performed perfectly… and they laughed» (el ambiente sigue) y la risa
  contenida en el hueco tras «laughed».

**Imagen:** el diseño, las escenas, las animaciones y las cámaras no se tocaron. Como toda la animación y los efectos
están cronometrados por palabras, se volvió a renderizar **el mismo** vídeo con los tiempos nuevos para que nada se
desincronice (si no, al final la imagen iría ~1,5 s por detrás de la voz). Duración 46,2 s → **44,7 s**.

## 3. Antes y después (medido)

| Métrica | Antes (v2) | Después (AUDIO_REVISED) |
|---|---|---|
| Duración de la narración | 45,79 s | **44,24 s** |
| Duración del vídeo | 46,2 s | **44,7 s** |
| Silencio acumulado en la voz (≥ 0,10 s) | 6,89 s | **5,34 s** |
| Pausa media (todas) | 0,33 s | **0,25 s** |
| Pausa media entre frases | 0,34 s | **0,26 s** |
| Pausa máxima | 0,56 s | **0,52 s** (la de «perfectly…», con intención) |
| Ritmo (palabras/s con pausas) | 2,26 | 2,34 (sin acelerar: es la velocidad natural de Brad) |
| Caída media del fondo en las pausas | **28,6 dB** | **0,5 dB** |
| Caída máxima del fondo en una pausa | 47,8 dB | 5,0 dB |
| Interrupciones completas del sonido | **18 de 19 pausas** | **0** |
| % del relato con la mezcla < −50 dBFS | 9,4 % | **0,0 %** |
| Música en las pausas (mediana) | −72,3 dBFS | **−36,9 dBFS** (hablando: −35,6) |
| Volumen integrado (MP4) | −14,1 LUFS | **−14,1 LUFS** |
| True peak (MP4, tras AAC) | −1,6 dBTP | **−1,4 dBTP** |
| LRA | 3,0 LU | 3,0 LU (sin comprimir más) |
| Música / ambiente / efectos bajo la voz | 16,5 / 18,2 / 14,7 dB | **16,0 / 17,6 / 14,3 dB** |
| Ídem en simulación de altavoz de celular | 17,1 / 19,8 / 14,1 dB | **16,3 / 19,3 / 13,7 dB** |
| Margen de palabra sobre el fondo (ventana de la palabra) | mediana 13,5; mín. 6,2 | mediana **12,8**; mín. **6,3** |

Detalle pausa por pausa en `..._AUDIO_REVISED_comparison.json`.

**Lectura honesta:** la mejora principal es la mezcla (de 18 cortes de sonido a ninguno). La voz solo ganó 1,5 s: las
pausas originales ya no eran exageradas, y por debajo de ~0,22 s entre frases Brad empezaría a sonar pegado. El ritmo
sigue siendo lento (2,34 p/s, la regla pide 2,8–3,4), pero eso es la velocidad natural de esta toma y no se puede
corregir editando sin acelerar. Si después de escuchar sigue pareciendo lento, la solución sería otra toma (con créditos).

## 4. Validación técnica

- `validate_render.py`: 1341/1341 cuadros, decodificación completa sin errores, log limpio, yuv420p, audio = vídeo (44,7 s).
- `detect_glitches.py`: 1 salto, el corte planeado en «and they laughed» (cuadro 959); 0 sospechosos.
- `check_cameras_007.ts`: 0 cuadros con la cámara dentro de la geometría.
- Risa: suena en el hueco tras «laughed» (32,98–33,50 s), 3 dB por encima de lo que la precede.
- Subtítulos regenerados con los tiempos nuevos (quemados en el vídeo y en `.srt`).
- **No escuchado por Claude**: la escucha final en el celular es del usuario.

## 5. Archivos (`output/`)

- `the_unlikely_show_007_project_pigeon_AUDIO_REVISED.mp4` — vídeo nuevo
- `..._AUDIO_REVISED_SAMPLE_after.mp4` / `.m4a` — muestra de 16,6 s («Their job?» → «…the target.», 7 transiciones)
- `..._AUDIO_REVISED_SAMPLE_before.m4a` — el mismo texto en la versión anterior (17,2 s), para comparar A/B
- `..._AUDIO_REVISED_narration_edited.wav`, `_mix.wav`, `_stems/`, `_subtitles.srt`, `_words.json`
- `..._AUDIO_REVISED_mix_report.json`, `_narration_edit_report.json`, `_comparison.json`, este informe
- Respaldo de la v2: `shorts-caricatura/voz_007/v2_original/` y `shorts-caricatura/sonido/backup_007_v2/`

Las portadas y el paquete de publicación siguen valiendo (no dependen del audio); solo cambia la duración (44,7 s).
