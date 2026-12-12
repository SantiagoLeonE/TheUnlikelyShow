# Auditoría — Short #013 · Emu War (Australia Occidental, 1932)

- **Archivo final:** `output/the_unlikely_show_013_emu_war.mp4` (45,1 s, 1.354 cuadros).
- **sha256:** `52c54d9538847b102d08abad97af50c373af998ee6188d112ca319e20deffb7e`.
- **Historia:** ruta editorial #013, idea I-006. **Guion:** V2 aprobado por el usuario (`output/the_unlikely_show_013_emu_war_script_v2.md`); V1 conservada.
- **Lenguaje visual:** LV-1 con la **nariz C** aprobada solo para este Short (candidata LV-1.1, no estándar del canal). *(Nota posterior: estado previo a la decisión del usuario del 2026-12-11 → la C es REGLA E17 desde el #014.)*
- **Fuente editable:** `shorts-caricatura/src/videos/emu/` (`scene.mjs`, `people.mjs`, `poses.mjs`, `sets.mjs`, `cover.mjs`, `castsheet.mjs`;
  composiciones `EmuWar` y `EmuWarCover`). Lanzador `RENDERIZAR_TUS013.bat`. Fotos `scripts/stills_013.mjs`. Sonido `sonido/*_013.py`.
- **Estado:** producido y **pendiente de revisión del usuario**. No publicado.
- Claude no puede escuchar: la escucha final de voz, mezcla, disparos y música es del usuario.

## 1. Técnica (medido sobre el MP4 final)

| Control | Resultado |
|---|---|
| Formato | 1080x1920, 30 fps, H.264 `yuv420p`, AAC 48 kHz estéreo, subtítulos integrados |
| Cuadros | 1.354 = 1.354 esperados; decodificación completa sin errores; 0 negros, 0 congelados; log limpio |
| Detector de saltos | **0 sospechosos** (la v2 tenía 1: la caja desaparecía de golpe al cargarla → transición continua) |
| Cámara en movimiento | **89,0 %** (primera medición 74,4 %), 13 movimientos, **0 cortes duros** |
| Giros de un cuadro | 0 por diseño (X42) |
| Render | ~3,5 min por versión (Remotion, concurrencia 4); 3 renders completos + 2 copias sin subtítulos a 0,25 |

## 2. Narración
- **Una sola generación** (Brad, `eleven_v4`, conector): **666 créditos** (estimación 666). Contador 584 → 1.250 / 10.000.
- Sin editar: 44,8 s; 2,38 p/s con pausas; frases 2,48–3,31 p/s; pausas entre frases 0,45–0,85 s.
- Whisper sin pista reconoce el guion V2 palabra por palabra (0 bloques discrepantes). Tiempos: Whisper + forma de onda (X45).
- Etiquetas usadas: `[curious]` en la primera frase y `[sarcastic]` en la última; ninguna palabra añadida.

## 3. Mezcla (medido) — estándar #007 AUDIO_REVISED / #009–#012

| Medida | #013 | Objetivo |
|---|---|---|
| Sonoridad / pico | **MP4 −14,3 LUFS / −2,2 dBTP** (WAV −2,6) · LRA 2,4 LU | −14 / ≤ −1 |
| Música / ambiente / efectos bajo la voz | 16,1 / 17,7 / **15,6** dB | 16–18 / ~17 / 12–16 |
| Música en simulación de celular | 18,0 dB | ≤ 18 |
| Margen mínimo por palabra | **7,1 dB** (400 ms, MP4, «the»); 7,0 dB en el informe de mezcla (WAV) | ≥ 6 |
| Continuidad del fondo | 18 pausas, **0 interrupciones**, 0 % del habla bajo −50 dBFS | 0 |
| Silencio musical declarado | de la ráfaga (25,0 s) a «range.» (27,7 s); quedan viento, polvo y carrera | 1 recurso |
| Golpes en huecos (X21) | ráfaga en el hueco de 0,51 s tras «fire…» (el fondo **sube** 6,6 dB); primer disparo de rifle en el hueco antes de «Rifles» | — |

Nota (propuesta 26): etapa y método indicados en cada cifra.

## 4. Imagen, personajes y cámara
- **15 planos**, todos con un motivo narrativo: camino con camión y emús (hook) · el camión se va y vuelve · llanura seca con la bandada ·
  trigal y cerca que cede · rifle junto a la cerca · porche de la granja (petición) · los soldados cargan la caja · el pago sobre la caja de
  munición · la ráfaga · el periódico en una oficina de 1932 · la retirada · la protesta · el regreso · la Cámara (verde) · el Senado (rojo).
- **Escenarios nuevos:** cinturón triguero por capas (cielo con cirros y sol, colinas, línea de eucaliptos y matorral, calima en la
  llanura, trigal con viento, cerca anticonejos con red, camino de tierra, borde cercano con matas y piedras, trigo cercano nítido);
  granja con tejado de chapa, depósito y molino girando; oficina con calendario «1932» y mapa; dos cámaras parlamentarias.
- **Luz por lugar y hora:** mediodía duro (hook, camino), calima caliente (llanura), mañana (rifle), tarde dorada (ráfaga), atardecer
  anaranjado (protesta), interiores con haz de ventana.
- **Emús:** animales con anatomía reconocible y cuatro estados continuos (comer, alerta, paso, carrera); se dispersan en la dirección
  en la que miran. Ningún ave alcanzada, sin sangre.
- **Repertorio de acciones** (petición del usuario): rodilla en tierra, apuntar con las dos manos con retroceso, caminar en paso, cargar una
  caja entre dos, subirla al camión, entregar y recibir un papel, contar monedas, anotar, señalar con todo el cuerpo, sombrero apretado
  contra el pecho, brazos cruzados, sobresalto hacia atrás, prismáticos, diputados que ríen sentados, un senador que levanta un papel.
- **Hilo visual:** el camión (hook → se va → vuelve → retirada → regreso en el mismo encuadre), sin vídeo invertido.
- **Cámara:** empujes a velocidad constante desde el primer cuadro (X41), paneos que siguen al camión, grúa/retroceso en la ráfaga hacia el
  horizonte, revelación de la bandada en la protesta, empuje final sobre «£24?».

## 5. Subtítulos
- 20 frases en inglés, 1–2 líneas, arriba (y = 330); ninguna cara tapada.
- La única cifra en la imagen («£24?») no se dice en la voz: no hay duplicado.

## 6. Observaciones críticas (lo que sigue flojo)
1. **El tercio inferior de los exteriores** sigue siendo amplio: se rellenó con borde texturizado y trigo cercano nítido, pero en el hook, el
   camino y la ráfaga la mitad inferior tiene poca información. En vertical, el sujeto principal podría ir más abajo o más grande.
2. **Animación de los emús:** el ciclo se lee, pero las patas son tubos rígidos de grosor constante y la carrera es poco elástica; los emús
   lejanos son siluetas simples.
3. **Escala camión–personajes:** el camión queda pequeño junto a los personajes de cabeza grande (estilo), y los soldados de pie en el remolque
   parecen enormes en el hook.
4. **La bandada de la llanura** sigue leyéndose algo como una fila, aunque tiene profundidad.
5. **Paradoja verbal tardía:** «machine guns» a 0,92 s pero «birds» a 2,16 s (E2 pide ≤ 1,5 s); la imagen da el absurdo desde el cuadro 0.
6. **Parlamento:** los diputados sentados no se asientan del todo en el banco y el plano es sobrio (lo exige la falta de retratos).
7. **Repetición del decorado del camino** en tres planos (a propósito: rima del camión), con la luz más tardía en el regreso.
8. **Sin escucha:** no sé cómo suenan la ráfaga sintetizada, el motor ni la marcha en un celular.

## 7. Problemas encontrados y correcciones

| Etapa | Problema | Corrección |
|---|---|---|
| hoja de emús | cuerpo de «caja», talón hacia delante, cuello de palo | cuerpo ovalado con cola caída y plumas irregulares; talón hacia atrás (IK invertido); cuello emplumado dibujado detrás del pecho |
| hoja de reparto | rifle como un puñal a la altura de la cintura; «anotar» sin libreta | rifle largo al hombro; libreta en la mano |
| fotos r1 | hook cortado y emús demasiado grandes; brazo que cruza una cara (protesta); Parlamento vacío; arbusto gigante | encuadre compacto; emús a escala; reorden de la protesta; suelo, mesa y papeles; arbusto desplazado |
| fotos r2 | franja inferior vacía y desenfocada en exteriores | borde cercano texturizado + trigo cercano nítido |
| fotos r3 | el oficial delante del cañón tapaba a los emús | oficial detrás del equipo |
| render v1 | «£24» sin interrogación hasta «questioned» | el «?» siempre visible; solo un pulso de énfasis |
| render v2 | salto en 30,77 s (caja y soldados desaparecen) | traspaso continuo al camión y fundido de los soldados |
| medición | cámara 74,4 % | recorridos lineales desde el primer cuadro → 89,0 % |
| sonido | primer disparo bajo la voz | movido al hueco antes de «Rifles» (X21) |

## 8. Comparación con #011 y #012

| Aspecto | #011 | #012 | **#013** |
|---|---|---|---|
| Duración / palabras | 49,9 s / 110 | 40,1 s / 104 | **45,1 s / 106** |
| Cámara en movimiento | 84,2 % | 84,1 % | **89,0 %** |
| Cortes / saltos no planeados | 1 / 0 | 0 / 0 | **0 / 0** |
| Margen mínimo por palabra (400 ms, MP4) | 6,9 | 7,9 | **7,1** |
| Sonoridad / pico MP4 | −14,3 / −2,2 | −14,3 / −2,4 | **−14,3 / −2,2** |
| Nariz | A | A | **C** |
| Acciones de cuerpo completo nuevas | pocas | pocas (grupos de pie) | **≈ 16** |

## 9. Puntuación (0–10)

| Área | Nota | Motivo |
|---|---|---|
| 1. Hook | 8 | absurdo legible en el cuadro 0; «birds» llega a 2,16 s |
| 2. Rigor | 9,5 | todo nivel D (Hansard); sin cifras de bajas, sin «the emus won»; «£24?» como cuenta cuestionada |
| 3. Narrativa | 8,5 | doble giro, mecanismo claro, remate seco |
| 4. Calidad visual | 7,5 | exteriores más ricos que #011, pero tercio inferior extenso y emús algo rígidos |
| 5. Engagement visual | 8 | una acción por frase; se entiende sin sonido |
| 6. Animación de personajes | 8 | repertorio mucho más amplio (acciones con objetos, rodilla, carga, conteo); emús mejorables |
| 7. Cámara | 8 | 89 %, seguimientos y revelaciones, sin cortes |
| 8. Entornos | 7,5 | cinturón triguero por capas y dos cámaras; el camino se repite (por diseño) |
| 9. Voz | 7,5 | (sin escucha) sin editar, pronunciación verificada |
| 10. Mezcla | 8,5 | (sin escucha) 0 interrupciones, −14,3 / −2,2, margen 7,1 dB |
| 11. Efectos | 7,5 | (sin escucha) disparos en huecos; motor y carrera sintetizados |
| 12. Música | 7,5 | (sin escucha) marcha irónica, silencio declarado en la ráfaga |
| 13. Subtítulos | 8 | arriba, sincronizados, sin duplicados |
| 14. Técnica | 9,5 | validación real limpia, 0 saltos, QA de cámara |
| **15. General** | **8,1** | media de las 14 áreas (8,11) |

## 10. Portada (E15, CANAL §12b)
1. **Frases candidatas:** «MACHINE GUNS / VS. EMUS» y «THEY CALLED IT / THE EMU WAR». Elegida como principal la primera: más corta,
   contradicción inmediata, se lee mejor a 108x192. La segunda, para la alternativa.
2. **Verificación:** se usaron ametralladoras contra emús (D, Hansard 1932); «Emu war» es el nombre usado en el Parlamento y la prensa (D).
   «VS.» es encuadre de titular; no afirma un ganador.
3. **Palabras / líneas:** 4 palabras en 2 líneas (A); 6 palabras en 2 líneas (B).
4. **Legibilidad:** `output/the_unlikely_show_013_emu_war_cover_check.jpg`: A se lee a 108x192; B también, con letra menor (líneas de 14 caracteres).
5. **Tamaño:** 2160x3840; JPG 0,65 y 0,77 MB.
6. **MP4 sin cambios** (las portadas son composiciones propias, `EmuWarCover`).
7. **El hook no se modifica** (la portada no se inserta en el vídeo).
- A: soldado arrodillado junto a la ametralladora con fogonazo; los emús huyen y el polvo salta en el suelo; «EMUS» en amarillo.
- B: el camión del hook con los soldados sobresaltados y la bandada cruzando el trigal; «EMU WAR» en rojo.

## 11. Recomendación de publicación
- Listo para la revisión del usuario. **No monetizar** (voz del plan gratuito); añadir «| elevenlabs.io» al título o al texto.
- Título, descripción y etiquetas de YouTube: **PENDING VIDiQ** (brief `output/the_unlikely_show_013_vidiq_brief.md`).
- Paquete de TikTok en `output/the_unlikely_show_013_emu_war_publish.md`. Horario: YouTube 12:00 y TikTok 15:00 (Bogotá). Claude no publica.

## 12. Revisión humana del usuario
**2026-12-11: APROBADO por el usuario** («perfecto»); **producido y aprobado por el usuario; pendiente de publicación** (la hará el usuario próximamente; plataforma y fecha sin confirmar). La nota 8,1/10 y las mediciones no cambian. No consta una valoración individual de cada punto de abajo; la aprobación es del Short completo (incluida la nariz C en el vídeo).

Puntos sugeridos originalmente: 1) nariz C en movimiento y a tamaño de celular; 2) ráfaga y silencio musical; 3) emús (carrera y dispersión);
4) tercio inferior de los exteriores; 5) marcha irónica de la música; 6) portadas A/B.

### 12.1 Observación visual del usuario (tras la revisión; no cambia la aprobación ni la nota)
- **Escena ≈ 00:28–00:30** (oficina con el calendario «1932» y el periódico «EMU CAMPAIGN»): el espacio se percibe **vacío**, con
  demasiado muro sin información; falta calidez; la ventana podría estar mejor diseñada; faltan objetos secundarios que acompañen la
  acción; la iluminación podría ser más rica y motivada; el entorno debería sentirse más habitado y cinematográfico.
- El documento principal debe seguir siendo el foco: los elementos decorativos enriquecen el entorno sin distraer del mensaje.
- Registrado como **OBS-1** en la memoria (X49). El vídeo está aprobado tal como se entregó; no se corrige.

## 13. Aprendizajes frente a #011 y #012 (observaciones, no reglas)
- **OBS-1: la nariz C** se aplica sin tocar el resto del rostro y se mantiene pequeña en 3/4 a tamaño de celular (pendiente de valoración del usuario).
- **OBS-1: un módulo de poses de cuerpo completo** (`poses.mjs`: caminar, arrodillarse, apuntar, cargar, señalar, contar, anotar) multiplica
  el repertorio sin tocar el kit; las acciones con objetos se resuelven con «props» atados a las muñecas.
- **OBS-1: un animal nuevo** (emú) construido con el mismo sistema de tinta y IK de dos huesos funciona; la hoja de pruebas (X34) corrigió
  3 defectos anatómicos antes de las tomas → X34 PATRÓN-4.
- **OBS-1: en vertical, los exteriores con horizonte medio dejan un tercio inferior vacío**; el trigo cercano nítido funciona mejor que una
  banda desenfocada.
- **OBS-1: los empujes a velocidad constante** desde el primer cuadro subieron la cámara de 74 % a 89 % sin cambiar los encuadres (X41 → PATRÓN-3).
- **OBS-1: mover un disparo a un hueco sin voz** (rifle antes de «Rifles») y escribir la pausa en el guion («fire…») da al efecto su espacio
  → X21 PATRÓN-4.
- **OBS-1: la caché de Remotion no causó problemas** con módulos `.mjs`; una hoja de contactos con el mismo nombre sí se mostró desde caché del
  visor: nombrar cada hoja por versión.
