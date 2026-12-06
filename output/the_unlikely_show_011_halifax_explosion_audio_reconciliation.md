# #011 Halifax — Reconciliación de los dos informes de audio (2026-12-05)

Los datos originales **no se modificaron**: `…_mix_report.json` y `…_audio_qa.json` siguen tal como se generaron.
Esta nota explica por qué dan cifras distintas, con una **nueva medición** que no altera ningún archivo.
Script reproducible: `shorts-caricatura/sonido/reconcile_audio_011.py`; se ejecuta desde `shorts-caricatura/sonido`.

## 1. Qué mide cada archivo

| | `_mix_report.json` (escrito por `mix_011.py`) | `_audio_qa.json` (escrito por `check_audio_011.py`) |
|---|---|---|
| Etapa | mezcla **WAV** final (`mix_011.wav`), **antes** de codificar a AAC | LUFS y pico: el **MP4 final** (AAC 256 kb/s, decodificado por ffmpeg); margen por palabra: las **pistas WAV** (`stem_*_011.wav`) |
| Pico real | función interna `true_peak` sobre el WAV | `ffmpeg ebur128=peak=true` sobre el MP4 |
| Margen por palabra | **sonoridad momentánea** (ventana de 400 ms, ponderada) **centrada en el punto medio** de la palabra, voz − (música+ambiente+efectos), estéreo | **RMS sin ponderar** sobre la **ventana exacta** de la palabra (inicio→fin), voz − fondo, en mono |

## 2. Nueva medición (2026-12-05, sin modificar archivos)

| Medida | WAV `mix_011.wav` | MP4 definitivo (sha256 `ca027c03…`) |
|---|---|---|
| Sonoridad integrada | −14,3 LUFS | **−14,3 LUFS** |
| Pico real | −2,6 dBTP | **−2,2 dBTP** |
| LRA | 2,8 LU | 2,8 LU |

| Margen por palabra (mismas pistas) | mediana | p10 | mínimo | peores |
|---|---|---|---|---|
| Método A — momentánea 400 ms | 12,8 | 8,8 | **6,9** | The 6,9 · night. 7,5 · 8. 7,5 |
| Método B — RMS de la palabra | 13,6 | 9,8 | **8,7** | At 8,7 · the 8,7 · and 8,7 |

Ambos métodos reproducen exactamente las cifras de sus archivos.

## 3. Conclusión

1. **Pico:** −2,6 dBTP corresponde al WAV y −2,2 dBTP al MP4. La codificación AAC sube el pico unos 0,4 dB, como ya se vio en
   #009 y #010 (propuesta 18). **El valor del MP4 definitivo es −2,2 dBTP.** Las dos cifras son correctas, cada una en su etapa.
2. **Sonoridad:** −14,3 LUFS en las dos etapas.
3. **Margen por palabra:** no depende de la etapa, porque los dos métodos leen las mismas pistas. Depende del **algoritmo**.
   - La ventana de 400 ms abarca el fondo de antes y de después de las palabras cortas y átonas («The», «8.»). Por eso da márgenes
     más bajos.
   - En el MP4 no se puede medir el margen por palabra, porque la voz y el fondo ya están mezclados. El de las pistas es la mejor
     aproximación del MP4.
   - **Cifra prudente:** mínimo **6,9 dB** con la ventana de 400 ms (método A) y **8,7 dB** con la ventana de la palabra
     (método B). Las dos superan el mínimo de 6 dB.
   - La comparación con el #010 (5,6 dB) debe hacerse con el **mismo método**. En #010 el 5,6 lo dio `check_audio_010.py`, que es
     el método B, así que la comparación válida es **8,7 frente a 5,6**.
4. **Corrección de la auditoría:** la tabla §3 de la auditoría daba como MP4 todos los valores de `_audio_qa.json`. Se añadió una
   nota con las dos etapas y los dos métodos. No se cambió ningún resultado.

## 4. Las dos pausas marcadas `declared_silence`

En `_audio_qa.json` hay dos pausas marcadas: después de «miles.» y después de «died.». **No es un error de clasificación.** Son
los **dos bordes del mismo recurso**: el silencio musical declarado de `shots011.py` (`SIL0 = T(75) − 0,35 s`, `SIL1 = T(80) − 0,1 s`).
- La música se apaga en la pausa anterior a «Nearly» (después de «miles.»).
- Vuelve en la pausa posterior a «died.».
- Por eso las dos pausas tienen la música en ≈ −150/−180 dBFS y el ambiente en ≈ −36 dBFS, sin interrupción.

La auditoría habla de un solo silencio musical («Nearly two thousand people died.»): es un solo recurso con dos bordes. La pausa
que sigue a «watched.» (música en −180 dBFS) no está declarada porque ahí suena la explosión (X21), y la cuenta como no
interrumpida porque el ambiente y los efectos continúan.
