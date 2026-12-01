# Análisis de las referencias del usuario (`referencias_usuario/`)

- **Fecha:** 2026-11-21 (antes de producir el Short #002).
- **Videos:** «How One Cart Stopped an Entire Army» (66,8 s) y «The Instinct That Makes You Crash» (59,4 s).
  Ambos 720x1280, 30 fps, audio AAC 44,1 kHz.
- **Método:** `medir_30fps.py` (todos los cuadros), hojas de contacto a 1 cuadro/s, ebur128, espectro (Welch) y
  `silencedetect`. Claude no puede escuchar: el sonido se describe con mediciones.
- **Uso permitido:** estudiar principios de ritmo, imagen, cámara y sonido. **No** se copian guiones, personajes,
  escenas, composiciones ni audio (CANAL §10). Las referencias no se modifican.

## Mediciones

| Medida | Cart (66,8 s) | Instinct (59,4 s) | Nuestro #001 (49,4 s) |
|---|---|---|---|
| Cuadros con la cámara en movimiento | 91,6 % | 83,2 % | 95 % sin subtítulos (casi todo acercamientos lentos) |
| Cortes duros medidos | **1** (cuadros 74–75) | ~15 eventos (varios son destellos o barridos de 2–8 cuadros) | ~10 |
| Tipos de movimiento | acercamientos, alejamientos y un **paneo/seguimiento continuo de 21 s** (cuadros 400–1047) | alejamientos fuertes (−109 %, −215 %), acercamientos, cortes de punto de vista | casi solo acercamientos |
| Duración mediana de un movimiento | 59 cuadros | 32 cuadros | — |
| Brillo / contraste / saturación medios | 0,43 / 0,20 / 0,41 | 0,43 / 0,20 / 0,29 | 0,50 / 0,20 / 0,47 |
| Volumen integrado / LRA / pico | −14,1 LUFS / 2,9 LU / −2,0 dBFS | −14,0 LUFS / 2,5 LU / −2,1 dBFS | −14,1 / 4,3 / −1,0 |
| Silencios > 0,3 s a −35 dB | **0** | **0** | — |
| Energía < 150 Hz (mezcla completa) | 10 % | 11 % | música 72 %, SFX 76 % |
| Energía 250 Hz–4 kHz | 41 % | 45 % | — |

## Principios observados (para adaptar, no copiar)

1. **Personajes grandes en cuadro.** Las caras ocupan a menudo entre un tercio y la mitad del alto. En #001 los
   personajes solían verse diminutos.
2. **Los personajes hacen cosas** desde el primer cuadro (taladrar, cargar, señalar, gritar, conducir). Las
   reacciones son exageradas y legibles (furia, lágrimas, sorpresa).
3. **Los objetos cuentan la historia.** Hay muchos primerísimos planos de objetos clave (agujeros, cohetes, letreros,
   carteles con texto en el mundo). El objeto es el chiste.
4. **Escala variada:** plano de objeto → plano medio del personaje → multitud o paisaje, alternados con ritmo.
5. **Luz que cambia con la historia:** día soleado → noche con faroles → atardecer o interior oscuro para la
   explicación o el clímax. El color sigue el tono.
6. **Cámara de seguimiento real:** en Cart, un seguimiento continuo de 21 s recorre la acción sin cortes; en
   Instinct, alejamientos rápidos revelan el contexto. Hay pocos cortes duros; los cambios de lugar se hacen con
   fundidos, destellos o barridos.
7. **Efectos visuales integrados** (polvo, escombros, explosión, tornado) que dan peso al clímax.
8. **Sonido continuo:** nunca hay silencio; la mezcla está muy comprimida (LRA 2,5–2,9). El espectro se concentra en
   graves-medios y medios (≈ 90 % por debajo de 4 kHz, solo ~10 % por debajo de 150 Hz): **suena en el celular**.
9. **Subtítulos de una palabra a la vez**, centrados en la mitad inferior. *Nuestra regla es distinta* (frases de
   1–2 líneas, sin karaoke); se conserva la nuestra.
10. **Remate final con imagen fuerte** (explosión, primer plano de reacción del personaje).

## Qué adoptamos para #002 (como hipótesis a comprobar)

- Personajes principales en plano medio o primer plano la mayor parte del tiempo (`HIPÓTESIS`: cara ≥ 25 % del alto
  en los planos de personaje).
- Un movimiento de seguimiento largo y continuo en la escena principal, en lugar de cortes.
- Primerísimos planos de los objetos clave de la historia.
- Luz y color que cambian por acto.
- Mezcla con menos graves y más medios (≤ 20 % de la energía por debajo de 150 Hz) y sin silencios largos.
