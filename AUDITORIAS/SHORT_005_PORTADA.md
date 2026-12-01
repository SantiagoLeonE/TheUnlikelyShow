# Short #005: sección «Portada» (estándar E15, aplicado después de terminar el Short)

Fecha: 2026-11-23. La auditoría principal (`SHORT_005_AUDITORIA.md`) se escribió antes de que existiera el
estándar E15 y **no se ha modificado**. Este archivo es la sección «Portada» que el estándar exige, añadida aparte
para que quede claro cuándo se hizo.

## Comprobaciones (CANAL §12b)

| Criterio | Portada A «IT SLIPPED. / THE MISSILE / EXPLODED.» | Portada B «740-TON DOOR / WENT FLYING.» |
|---|---|---|
| Dos frases candidatas y elección justificada | sí: 4 frases valoradas; A elegida (ver `output/…_cover_notes.md`) | alternativa |
| Fidelidad a los hechos | sí (no dice «nuke» ni que la explosión fuera inmediata) | sí (puerta de 740 t lanzada al aire); los dos testigos son una estilización |
| Palabras / líneas | 5 / 3 (se justifica la tercera línea: así cada línea es más grande) | 5 / 2 |
| Blanco con contorno negro, palabras clave en color | sí: SLIPPED amarillo, EXPLODED rojo | sí: 740-TON amarillo, FLYING rojo |
| Protagonista visual claro | sí: la cara asustada del técnico y el casquillo marcado con un aro | sí, pero dividido entre la puerta (pequeña) y los dos testigos |
| Escena y personajes propios del Short | sí (toma 5, cámara de portada) | sí (toma 14, cámara de portada y testigos solo para la portada) |
| Texto dibujado con código | sí (`src/cover/CoverText.tsx`) | sí |
| 2160x3840; JPG < 2 MB | sí; 0,86 MB | sí; 0,73 MB |
| Legible a 108x192 (`scripts/cover_check.py`) | sí, claramente | sí, justo |
| Márgenes de seguridad | sí | sí |
| MP4 sin cambios | sí (`cmp` con `out/tus005_final_v4.mp4`: idénticos) | — |
| Gancho del primer segundo | no se toca (la portada no se inserta en el vídeo) | — |

## Observaciones críticas

- En la portada A, el fondo (la pared del misil y el silo) es gris y plano. Funciona porque el texto contrasta,
  pero tiene poco color.
- En la portada B, la puerta en el aire es pequeña y se lee como una «losa». Sin el aro rojo no se reconocería.
  Los testigos miran a cámara, no a la explosión. Se eligió así porque, para una miniatura, una cara de frente
  pesa más.
- La cuneta con la ojiva se descartó: la ojiva (un cono negro) no se distingue en ningún ángulo. Si en el futuro
  se reutiliza, conviene darle brillo o bordes.

## Aprendizajes

Registrados en la memoria como X22 (HIPÓTESIS, OBS-1): líneas de 2 palabras y de ~13 caracteres como máximo, y
escena elegida por su protagonista visual, no solo por la frase.
