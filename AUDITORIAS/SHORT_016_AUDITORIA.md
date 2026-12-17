# Auditoría — Short #016 · The Great Stink of London (1858)

- **Archivo final:** `output/the_unlikely_show_016_great_stink.mp4` (46,7 s, 1.401 cuadros).
- **sha256:** `328f6308b47bad9c05e3648c360833bd0a4a624ddfbd583d134a13ea6ec6e76d`.
- **Historia:** ruta editorial #016, idea I-008. **Guion:** V2 = texto consolidado por el usuario (revisión del 14-dic-2026), **revisado y aprobado por Claude
  por delegación expresa del usuario** (`output/the_unlikely_show_016_great_stink_script_v2.md`, 107 palabras); V1 conservado (113 palabras).
- **Lenguaje visual:** LV-1 + **nariz C (REGLA E17)** + **REGLA E18** desde el diseño.
- **Fuente editable:** `shorts-caricatura/src/videos/stink/` (`scene.mjs`, `sets.mjs`, `people.mjs`, `cover.mjs`, `castsheet.mjs`, `StinkShort.tsx`,
  `StinkCover.tsx`); entrada propia `src/index016.ts` + `src/Root016.tsx` (**`src/Root.tsx` no se tocó**). Lanzador `RENDERIZAR_TUS016.bat`.
  Fotos `scripts/stills_016.mjs` + hojas `scripts/sheet_016.py`. Sonido `sonido/*_016.py`, `timing016.py`, `shots016.py`.
- **Estado:** **producido (2026-12-15); aprobado y publicado por el usuario** (confirmado el 16-dic-2026; **fecha exacta de publicación y plataforma no
  especificadas**). Claude no puede escuchar.

## 1. Técnica (medido sobre el MP4 final)
| Control | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo |
| Cuadros | 1.401 = 1.401 esperados; decodificación completa; 0 negros, 0 congelados; log limpio |
| Detector de saltos | **0 sospechosos** en el final. En el primer final apareció 1 (f684): el fundido E→F terminaba con F al 93 % y la calle desaparecía en un cuadro → todos los fundidos terminan 1,5 cuadros antes; re-render |
| Cámara en movimiento | **85,8 %** (copia sin subtítulos), 0 cortes duros; la primera medición dio 54,6 % (cortes esquemáticos, oficina y mapa demasiado lentos) → cámaras aceleradas |
| Brillo medio | 0,50 (ninguna escena oscura) |
| Render | ~4 min el completo; 3 renders completos (control, final, final 2) + 2 copias sin subtítulos a 0,25 |

## 2. Narración
- Una sola generación (Brad, `eleven_v4`, conector): estimación **672 = 672 créditos**. Contador 2.527 → **3.199 / 10.000** (quedan 6.801).
- Toma sin editar: 46,4 s; **2,32 p/s** con pausas (más lenta que el #015, 2,76); pausas entre frases 0,54–0,68 s.
- Whisper oyó el guion **palabra por palabra** (solo «eighteen» escrito como «18»). Sin dudas de pronunciación.

## 3. Mezcla (medido)
| Medida | #016 | Objetivo |
|---|---|---|
| Sonoridad / pico MP4 | −14,2 LUFS / −2,3 dBTP (LRA 1,7) | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 16,2 / 17,6 / 14,2 dB | 12–18 / ~17 / 12–16 |
| Celular (HP 250 Hz) | música 18,4 dB | ≤ 18 (**0,4 dB por encima**, al límite) |
| Margen mínimo por palabra | WAV 7,1 dB («but») · MP4 8,6 dB | ≥ 6 |
| Continuidad del fondo | 15 pausas, 0 interrupciones | 0 |
| Silencio musical declarado | dentro de «cholera.» → «Interceptor» (ambiente de calle + un pisotón del caballo, X21) | 1 |

## 4. Imagen, personajes y cámara
10 planos con fundidos (A río y Parlamento → A2 terraza → B corte del sistema antiguo → C marea baja → D sala de comisión → E calle → F oficina de la Board
→ G1 corte del interceptor → G2 obra → H mapa de 1866 → I fuente pública). Acciones: barquero que se echa atrás, diputados con pañuelo, oficinista con el
legajo, niño que sube un peldaño, ujier que cierra las ventanas con las dos manos, médico que señala el aire, Bazalgette que sopla el polvo y desenrolla el
plano, secretario que deja la ley lacrada, excavar / carretilla / ladrillos / nivel / plano, mujer que llena una jarra, niño que bebe del vaso con cadena.

## 5. Subtítulos
26 rótulos en inglés, banda alta, sincronizados con la voz; `.srt` exportado; ninguna cifra dibujada en pantalla (E11).

## 6. Observaciones críticas (lo que sigue flojo)
1. **El caballo** se lee como un caballo de juguete: plano, rígido, sin anatomía (correcto en escala y contacto, pobre en dibujo).
2. **El ujier de espaldas** cierra las ventanas con los brazos por encima de la cabeza: se entiende la acción, pero la silueta es rara y le tapa la cabeza.
3. **La mano con el lápiz del mapa (H)** es una forma muy simple (manga + óvalo), por debajo del nivel de los personajes LV-1.
4. **Animaciones cíclicas** en la obra (G2): excavar y colocar ladrillos repiten un seno; se notan mecánicas al mirar con atención.
5. **La cofia** de las mujeres, en 3/4, tiene una curva trasera que parece casco.
6. **El gancho tarda más que el #015:** la reacción del barquero llega con «stank» (1,30 s) y la contradicción completa con «eighteen days» (5,3 s); el
   cuadro 0 tiene el Parlamento y el barquero, pero aún no la reacción.
7. **Brad salió lento (2,32 p/s):** 46,7 s, dentro del rango, pero es el Short más largo desde el #011.
8. **Música en el celular 18,4 dB**, 0,4 dB por encima del objetivo.
9. Los cortes esquemáticos (B, G1) son claros pero sencillos; los bloques de ciudad de G1 son cajas.

## 7. Problemas encontrados y correcciones
- **E18 (3 errores propios, corregidos antes del render final):** el «caballo» era la mula del #012, enorme y con los cascos tapados → caballo nuevo en metros
  y cab al carril lejano; **edificios a escala de juguete** (ventanas de ~0,4 m; fachada del Parlamento 1,7 veces una persona) → `terrace()` en metros reales
  y fachada de ~23 m; diputados ilegibles a escala real → plano A2 propio a 170 px/m en vez de agrandarlos.
- Brazos del ujier cruzados (vista de espaldas: brazos N/F invertidos) → intercambiados.
- Corte B: el río casi no se veía → franja de río ancha a la derecha.
- G1: el flujo marrón llegaba cuando el plano ya terminaba → adelantado a «tunnels».
- G2: excavador y capataz fuera de cuadro → recolocados.
- I: la jarra no estaba bajo el caño (brazo al límite) → mujer más cerca.
- Cámara 54,6 % → 85,8 %. Salto de fundido en f684 → fundidos que terminan antes.

## E18 — coherencia espacial (lista de 8 puntos)
1. Escala común: personas 1,7 m; caballo 1,6 m a la cruz; rueda del cab Ø 1,7 m; farol 3 m; casas en metros; fachada ~23 m. ✔
2. Tamaño por distancia: `s(y)` en la calle; el vapor lejano diminuto; el barquero grande por cercanía. ✔
3. Planos de suelo: acera elevada + bordillo + calzada (E, I), terraza / muro / fango / río (A, A2, C), solera del túnel (G2). ✔
4. Contacto: pies en acera, terraza, peldaño y solera; cascos y línea de ruedas en la calzada; barca en el agua. ✔
5. Oclusión: el casco de la barca tapa las piernas del barquero; la balaustrada tapa al oficinista salvo en el hueco; peatones delante del cab con el bordillo visible entre ellos. ✔
6. Separación: nadie sobre el cab (el cochero está fuera de cuadro, cab parado). ✔
7. Cámara: sin intersecciones falsas en los recorridos revisados. ✔
8. Validación: `output/the_unlikely_show_016_e18_phone_check.jpg` (9:16 y 270x480). ✔

## 8. Comparación con #014 y #015
| Aspecto | #014 | #015 | **#016** |
|---|---|---|---|
| Duración / palabras | 44,4 s / 106 | 41,1 s / 112 | **46,7 s / 107** |
| Paradoja verbal | 3,3 s | 0,46 s | **1,30 s («stank»)** |
| Cámara en movimiento | 91,7 % | 84,8 % | **85,8 %** |
| Cortes / saltos | 0 / 0 | 0 / 0 | **0 / 0** |
| Margen mínimo (MP4) | 9,2 | 7,9 | **8,6** |
| Sonoridad / pico MP4 | −14,1 / −2,4 | −14,4 / −1,3 | **−14,2 / −2,3** |
| E18 | defecto | desde el diseño | **desde el diseño, 3 errores propios corregidos (incl. edificios)** |

## 9. Puntuación (0–10)
| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 7,5 | Parlamento + río + barquero en el cuadro 0; «stank» a 1,3 s; la contradicción completa llega a 5,3 s |
| 2. Rigor | 9,5 | 18 días bien medidos; sin cortinas químicas; Board ≠ Bazalgette; aguas sin tratar; «mainly»; sin anacronismos de Westminster |
| 3. Narrativa | 8 | olor → sistema antiguo → creencia equivocada → plan atascado → ley → túneles → prueba de 1866 → ironía |
| 4. Calidad visual | 7,5 | escenarios ricos y con escala real; caballo, cofia y mano del mapa flojos |
| 5. Engagement visual | 7,5 | se entiende sin sonido gracias a los cortes y el mapa; tramos de oficina largos |
| 6. Animación de personajes | 7 | muchas acciones con objetos; ciclos mecánicos en la obra; ujier raro |
| 7. Cámara | 8 | 85,8 %, sin cortes duros, acercamiento a la terraza |
| 8. Entornos | 8 | Parlamento, fango, sala gótica, calle de 1858, oficina, túnel |
| 9. Voz | 7,5 | (sin escucha) toma limpia; lenta |
| 10. Mezcla | 8 | (sin escucha) 0 interrupciones, márgenes ≥ 7; música en celular al límite |
| 11. Efectos | 7,5 | (sin escucha) lluvia, cisterna, ventanas, cascos, reloj, palas, fuente |
| 12. Música | 7,5 | (sin escucha) pulso incómodo → ritmo de obra → resolución en re mayor; silencio declarado |
| 13. Subtítulos | 8 | arriba, sincronizados, sin duplicados |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos tras la corrección |
| **15. General** | **7,9** | media de las 14 áreas (7,93) |

## 10. Portada (E15, CANAL §12b)
1. **Frases:** «LONDON'S RIVER / STANK» (principal) y «A SEWER LAW / IN 18 DAYS» (alternativa). 2. **Verificación:** Hansard 25-jun y 15-jul-1858; Historic England (ley 2-ago-1858).
3. **Palabras / líneas:** 3 / 2 y 6 / 2. 4. **Legibilidad:** `…_cover_check.jpg`. 5. **Tamaño:** 2160x3840; JPG 0,57 y 0,44 MB. 6. **MP4 sin cambios.** 7. Composiciones propias (`StinkCover`).

## 11. Recomendación de publicación
Publicado por el usuario (confirmado el 16-dic-2026; fecha y plataforma no especificadas). Antes: pendiente de la revisión del usuario. **No monetizar**; «| elevenlabs.io». YouTube: **PENDING VIDiQ** (`output/the_unlikely_show_016_vidiq_brief.md`).
TikTok: `…_publish.md`. Horario: YouTube 12:00 / TikTok 15:00 (Bogotá). Claude no publica.

## 12. Revisión humana del usuario
**2026-12-16: el usuario confirma que revisó, APROBÓ y PUBLICÓ el #016.** La fecha exacta de publicación y la plataforma no fueron especificadas. La nota
(7,9/10), las mediciones, el SHA-256, el guion V2, los créditos y el MP4 no cambian. Sin aprendizajes ni reglas nuevas derivadas de esta confirmación.

Antes de la revisión: Puntos sugeridos: 1) el ritmo de Brad (2,32 p/s) y la duración; 2) el caballo y el ujier a tamaño de celular; 3) la música en el altavoz del
celular (18,4 dB); 4) si el corte del sistema antiguo y el del interceptor se entienden sin leer; 5) portadas.

## 13. Aprendizajes (observaciones, no reglas)
- **OBS-1:** E18 también aplica a los **edificios**: dibujarlos «a ojo» los dejó a escala de juguete; medirlos en metros (casas, fachada) lo corrigió.
- **OBS-1:** cuando la escala real deja a los personajes ilegibles, un **segundo plano a otra escala** (fundido) resuelve sin falsear proporciones.
- **OBS-1:** el fundido que termina justo cuando cae el plano anterior produce un salto de un cuadro: terminar el fundido 1–2 cuadros antes.
- **OBS-1:** los planos esquemáticos y de oficina con movimientos lentos bajaron la cámara al 54,6 %: hay que medir pronto y mover la cámara en todo el plano.
- **OBS-1:** el texto del usuario de 107 palabras salió a 2,32 p/s (46,4 s): Brad no es constante entre tomas (2,32–2,76 p/s); X18 sigue siendo un rango.
- **OBS-1:** reutilizar un animal de otro Short (mula → caballo) arrastra rasgos equivocados: cada especie necesita su dibujo.
- **Código fuente:** sigue sin respaldo en GitHub (`shorts-caricatura/` ignorado); el #016 se suma al código solo local.
