# Comparación de voces — The Unlikely Show (experimento X1)

- **Fecha:** 2026-11-21 · **Cuenta:** ElevenLabs plan gratuito · **Flow:** `AFtjByEyN9Opy85tVd9r`
- **Condiciones idénticas:** modelo `eleven_v4`, sin etiquetas de emoción, ajustes por defecto, 1 generación por voz,
  mismo texto (31 palabras, 165 caracteres):
  > A pope once put a dead man on trial. The defendant? Another pope. He had the body dug up, dressed in papal
  > robes, and seated on a throne before a church court.
- **Créditos:** 159 por muestra → **636 en total** (autorizados: 730). Saldo: 1.337 usados antes → **1.973 usados
  después** → **8.027 disponibles** (ciclo que se renueva el 2026-12-21).
- **Uso de las muestras:** solo para escucharlas internamente (plan gratuito, sin licencia comercial). No se publican.
- **Limitación:** Claude no puede escuchar. Las observaciones son mediciones; **la elección la hace el usuario
  escuchando** (estándar E14).

## Archivos

| # | Archivo | Voz | Voice ID |
|---|---|---|---|
| 1 | `1_hey_its_brad_Dslrhjl3ZpzrctukrQSN.mp3` | Hey Its Brad – Clear Narrator for Documentary | `Dslrhjl3ZpzrctukrQSN` |
| 2 | `2_warm_grounded_storyteller_MFZUKuGQUsGJPQjTS4wC.mp3` | Warm, Grounded Storyteller (Narration / Commercial Voice) | `MFZUKuGQUsGJPQjTS4wC` |
| 3 | `3_michael_c_vincent_uju3wxzG5OhpWcoi3SMy.mp3` | Michael C. Vincent | `uju3wxzG5OhpWcoi3SMy` |
| 4 | `4_titan_dtSEyYGNJqjrtBArPCVZ.mp3` | Titan – ConvoAI + ContentAI | `dtSEyYGNJqjrtBArPCVZ` |

Los cuatro identificadores aparecieron en `creative_list_voices` con esos nombres y la generación devolvió la misma voz.

## Mediciones

| # | Voz | Duración | Palabras/s (total / solo habla) | Pausas > 0,18 s | Tono medio (F0) | Variación de tono p10–p90 | Brillo (centroide) | Volumen / pico |
|---|---|---|---|---|---|---|---|---|
| 1 | Brad | 11,92 s | **2,60** / 3,31 | 6 (2,56 s; la mayor 0,71 s) | 139 Hz | 14,1 semitonos | 854 Hz | −20,3 LUFS / −1,4 dBFS |
| 2 | Warm, Grounded | 10,48 s | **2,96** / 3,40 | 3 (1,36 s) | **114 Hz** (la más grave) | 14,4 | **453 Hz** (la más oscura) | −21,0 / −3,5 |
| 3 | Michael C. Vincent | 10,96 s | **2,83** / 3,40 | 5 (1,85 s) | 125 Hz | **15,2** (la más variada) | 491 Hz | −25,3 / −7,3 (salida más baja) |
| 4 | Titan | 10,64 s | **2,91** / 3,52 | 5 (1,83 s) | 142 Hz | 14,7 | 749 Hz | −20,1 / −1,4 |

Método: duración y pausas con `silencedetect` (−38 dB, 0,18 s); F0 por autocorrelación en tramos con voz (estimación
aproximada); centroide espectral con Welch; volumen con `ebur128`.

## Diferencias detectables (por medición)

- **Brad:** la más lenta (2,60 p/s en total) porque hace más pausas y más largas (6 pausas, una de 0,71 s). En el
  #001 ya hubo que recortar pausas y acelerarla. Voz media-aguda y brillante (centroide 854 Hz): se oirá bien en el
  celular.
- **Warm, Grounded:** la de ritmo más cercano al objetivo sin retoques (2,96 p/s) y la más fluida (solo 3 pausas).
  Es la más grave y oscura: suena «documental», pero en un altavoz de celular pierde más cuerpo (hay que comprobarlo
  con la simulación de celular si se elige).
- **Michael C. Vincent:** la variación de tono más amplia (15,2 semitonos), un posible indicio de interpretación más
  expresiva. Su salida es 5 dB más baja, lo cual no es un problema porque se normaliza en la mezcla.
- **Titan:** la más rápida al hablar (3,52 p/s sin pausas) y brillante (749 Hz). Buena candidata si se busca energía.
- **Pronunciación:** no se transcribieron las muestras (para no gastar créditos), así que no hay medición de
  pronunciación. La narración completa del #002 sí se transcribe.

## Estado

- **Voz del canal: sin elegir.** La elección es del usuario, tras escuchar las cuatro muestras.
- Para el borrador del #002 se usa **Brad como voz provisional**, como se indicó. La producción está preparada para
  cambiar la voz: los tiempos de las tomas y los subtítulos salen del archivo de tiempos por palabra de la narración,
  así que con otra voz basta regenerar la narración, transcribirla y volver a renderizar.
