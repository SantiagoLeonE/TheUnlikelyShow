# The Unlikely Show #012 — Preproducción · Ann Hodges (meteorito de Sylacauga, 1954)

- **Fecha:** 2026-12-05.
- **Estado final (2026-12-06):** guion V2 revisado aprobado y **producido** → `the_unlikely_show_012_ann_hodges.mp4` (40,1 s),
  auditoría `../AUDITORIAS/SHORT_012_AUDITORIA.md`. Lo de abajo es el plan previo a la producción (se conserva como historia).
- **Estado (actualizado 2026-12-05, revisión del usuario):** la v1 **no se aprobó**; el usuario pidió correcciones. Ahora el
  **guion v2 está pendiente de aprobación** (`the_unlikely_show_012_ann_hodges_script_v2.md`). Los cambios de enfoque están en
  el §11; las secciones 1–10 se conservan como estaban al redactar la v1.
- Estado anterior: investigación completa y guion v1 **pendiente de aprobación**. **No se ha generado voz, no se han gastado créditos ni
  ha empezado la producción.** Tampoco hay commit ni push.
- Documentos: `../INVESTIGACION_012_ANN_HODGES.md` (fuente de verdad) · `the_unlikely_show_012_ann_hodges_script_v1.md`.

---

## 1. Estado del repositorio (2026-12-05)

| Comprobación | Resultado |
|---|---|
| Rama | `main` |
| HEAD local | `eb2b0aaa` (commit **local del usuario, sin subir**, 1 por delante) |
| `origin/main` | `cd0d747b` (el que indicó el usuario) |
| ⚠ Commit local `eb2b0aaa` | 18.402 archivos, ≈ 3,6 GB, **3 archivos de más de 100 MB** → GitHub rechazará el push. Ver `../INVENTARIO_RESPALDO_SHORTS_CARICATURA.md` §0 |
| MP4 #011 | sha256 `ca027c0383d5…f479`, **igual al aprobado** |
| LV-1 (E0/E1) | `sha256sum -c CONGELADO_V1.sha256` sin fallos; la copia de producción `src/lv1` es fiel |
| Skill | `.claude/skills/shorts-animados-3d` no se tocó. En `eb2b0aaa` el usuario pasó el submódulo a archivos normales |
| Créditos de ElevenLabs | la cuenta marca 0 / 10.000 usados (renovación el 2027-01-04), pese a los 682 de la generación del #011. Se planifica con **≈ 9.318** (auditoría #011 §12b). El guion v1 tiene 580 caracteres: costaría **≈ 580 créditos** (≈ 650 con la frase opcional) |

---

## 2. Documentación consultada

- **Memoria del canal:**
  - `CLAUDE.md`;
  - `CANAL_THE_UNLIKELY_SHOW.md`;
  - `piloto_visual/LENGUAJE_VISUAL_V1_CONGELADO.md`;
  - `RUTA_EDITORIAL_SHORTS_011_020.md`;
  - `MEMORIA_EVOLUTIVA_CANAL.md`;
  - `HISTORIAL_SHORTS.md`;
  - `AUDITORIAS/SHORT_011_AUDITORIA.md` (secciones C, E y H).
- **Fuentes de la historia:**
  - **Primaria:** Swindel y Jones (1954), *Meteoritics* 1(2): 125–132, leído entero en el escaneo de NASA ADS.
  - **Institucionales:** NASA; University of Alabama News (2022); registro Arctos ALMNH:Geo:20.
  - **Enciclopedia:** Encyclopedia of Alabama.
  - **Prensa y divulgación:** National Geographic, Alabama Living, Space.com, Meteorite Times; Wikipedia solo como mapa de fuentes.
  - **Sin acceso automático (403/405):** Smithsonian Magazine, Meteoritical Bulletin, la página del aniversario del museo y la
    prensa de 1954. Se citan solo a través de quien las cita.

---

## 3. Hechos confirmados (resumen; detalle en INVESTIGACION §3)

| Hecho | Nivel |
|---|---|
| 30-nov-1954, hacia la 1 p.m. (CST), tres explosiones a gran altura; se oyeron y vieron en Alabama, Georgia y Misisipi | D |
| Ann Hodges hacía la siesta en el sofá del salón, bajo dos colchas, en una casa alquilada de Oak Grove, cerca de Sylacauga | D |
| Fragmento de 8,5 lb: atravesó el techo, rebotó en una radio de consola y la golpeó en la cadera, el brazo y la mano izquierdos (moretones) | D |
| Ingresó en el hospital al día siguiente por los moretones y la conmoción | D |
| La policía, el alcalde y un geólogo del USGS lo identificaron de forma provisional; un helicóptero de la USAF; la Fuerza Aérea se lo llevó | D |
| Ofertas de hasta 5.000 $ | D |
| La propietaria de la casa demandó por el meteorito | D |
| El pleito fue tan intenso que impidió el análisis químico y microscópico (nota de los editores de *Meteoritics*) | D, solo para esos análisis; **retirada del guion en la v2** (no se generaliza) |
| Acuerdo privado antes del juicio | D |
| Cuando pudieron vender, no quedaban compradores; Ann no obtuvo beneficio | D |
| En 1956 pasó al Alabama Museum of Natural History, donde sigue | D |
| Segundo fragmento (3,75 lb): J. K. McKinney, al día siguiente; una mula se espantó; lo vendió y está en la Smithsonian | D |
| Primer caso documentado en EE. UU. de una persona herida por un objeto extraterrestre | D (NASA) |
| La casa estaba enfrente del autocine Comet Drive-In | D |
| **Dudosos (R/I):** 500 $ y sentido del pago; nombre y grafía de la casera; donación o venta por 25 $; precio de McKinney; edad de Ann; separación en 1964 o divorcio en 1967; causa de la muerte | R / I |
| **Descartados (M):** «la única persona de la historia»; 2:46 o 3:00 p.m.; 7,5 lb; «un tribunal le dio la razón»; «el meteorito le arruinó la vida» | M |

---

## 4. Enfoques narrativos (D1)

| Enfoque | Fuerza | Debilidad | Valoración |
|---|---|---|---|
| 1. Solo el impacto | Imagen inmediata y fácil de entender | Muy conocido; solo da para 15 s; sin giro | 6/10 |
| 2. Solo la disputa | Ironía legal | Sin el golpe no hay arranque visual | 5/10 |
| 3. Los dos fragmentos | El contraste entre la que fue golpeada y el granjero que vendió el suyo | Necesita el impacto para importar | 6,5/10 |
| **4. Impacto + disputa + contraste final** | Hook visual, una escalada absurda (Fuerza Aérea, ofertas, demanda, ciencia bloqueada) y un final con contraste verificable | Hay que vigilar el presupuesto de palabras | **8,5/10 → elegido** |

**Progresión:**
1. El resultado (golpeada en su sofá y demandada).
2. El golpe.
3. El récord documentado.
4. Se lo llevan y aparecen ofertas.
5. Demanda.
6. Ni la ciencia puede estudiarlo.
7. Sin compradores: museo.
8. El otro fragmento sí se vendió.
9. Ella no obtuvo beneficio.

---

## 5. Comparación de hooks (D2)

| Hook | Se entiende al instante | Sorpresa en 1,5 s | Objeto o personaje concreto | Contradicción | Sin contexto previo | Payoff verificable | Total |
|---|---|---|---|---|---|---|---|
| **H1 «A meteorite hit her on her couch. Then her landlady sued for it.»** | 5 | 5 (el meteorito en 1,3 s; la demanda hacia los 3,5 s) | 5 (sofá, mujer, piedra) | **5** (víctima y demandada) | 5 | 5 (P1, P5) | **30/30** |
| H2 «A meteorite fell through her roof and hit her.» (registro) | 5 | 4 | 5 | 2 (sin giro) | 5 | 5 | 26/30 |
| H3 «Scientists couldn't study this meteorite. Her landlady was suing for it.» | 3 (el meteorito tarda en tener sentido) | 3 | 3 | 5 | 3 | 5 | 22/30 |
| H4 «A farmer sold his piece to the Smithsonian. The woman it hit made no profit.» | 3 | 2 | 4 | 4 | 2 (falta el golpe) | 5 | 20/30 |

**Elegido: H1.**
- Mejora la hipótesis del usuario («A meteorite hit her. Her landlady claimed it.»): «on her couch» sitúa la escena y «sued»
  es más concreto y está documentado (P1).
- «claimed» también sería correcto, pero «sued» añade una consecuencia legal verificable.
- H4 se aprovecha como **final**.

---

## 6. Potencial visual por frase (plan, no es diseño final)

| # | Frase | Imagen propuesta | Potencial |
|---|---|---|---|
| 0 | (cuadro 0) | **Resultado primero:** salón de 1954 con el polvo cayendo de un agujero en el techo, una piedra negra humeante en el suelo y Ann incorporándose del sofá, entre las colchas. Luego se «rebobina» unos 0,8 s | ★★★★★ |
| 1 | A meteorite hit her on her couch. | Primer plano medio de Ann sujetándose la cadera; la radio con la tapa rota | ★★★★★ |
| 2 | Then her landlady sued for it. | Corte de idea: una mujer con sombrero y un abogado con maletín, señalando la piedra en el porche (personajes genéricos, sin retrato) | ★★★★ |
| 3 | Alabama, 1954. Ann Hodges was napping. | Exterior de la casa de madera en Oak Grove (cielo con nubes de invierno y pinos); **enfrente, el cartel del autocine Comet**; la cámara entra por la ventana: Ann dormida bajo las colchas, la radio y el calentador de gas. **Las tres explosiones en el cielo suenan en la pausa** | ★★★★★ |
| 4 | A rock punched through her roof, bounced off the radio, and hit her hip. | Plano de la trayectoria **documentada**: techo, techo interior, caída casi vertical, tapa de la radio, rebote de 90° y golpe a través de las colchas. Astillas y polvo en el haz de luz. Golpe en el hueco sin voz (X21) | ★★★★★ |
| 5 | The first documented space-rock injury in the U.S. | La piedra en la mano de un policía; el agujero en el techo deja ver el cielo | ★★★ |
| 6 | The Air Force took it. Offers reached five thousand dollars. | Helicóptero de la USAF en el patio de la escuela; dos oficiales con la piedra; telegramas u ofertas en sobres que se apilan junto al marido | ★★★★ |
| 7 | Then the landlady sued. It fell on her property. | La casera señala el agujero del techo de *su* casa; papeles del juzgado del condado de Talladega | ★★★★ |
| 8 | The fight got so intense, scientists couldn't even study it. | Un geólogo con lupa delante de una caja de pruebas cerrada con candado o atada con cinta legal; la pila de papeles crece | ★★★★ |
| 9 | When it ended, the buyers were gone. Her rock went to a museum. | El porche vacío y el buzón sin cartas; luego la vitrina del museo de Alabama | ★★★ |
| 10 | A farmer found the other piece the next day. He sold it to the Smithsonian. | Camino de tierra: el carro de leña, **una mula que se espanta** y el granjero que baja, mira la piedra, la tira y vuelve por ella; luego una vitrina con la segunda piedra | ★★★★★ |
| 11 | The woman it hit made no profit. | Vuelta al salón: Ann junto a la radio rota, la luz entrando por el agujero; plano lento hacia la piedra que ya no está. Silencio musical | ★★★★ |

**Escenario principal: el salón de los Hodges (B3).**
- Capas: primer plano (brazo del sofá y colchas de patchwork), plano medio (Ann, la radio de consola, el calentador de gas, una
  mesita con taza) y fondo (pared de tablas con un calendario de 1954 genérico, la ventana con el autocine y los pinos).
- Techo de madera visible con vigas.
- Luz de mediodía de invierno que entra en haz por la ventana; tras el impacto, un segundo haz por el agujero, con polvo flotando.
- Paleta LV-1 apagada, con los acentos cálidos de la madera y la radio.
- Ninguna marca reconocible en primer plano: la Philco se dibuja como «radio de consola» genérica.

**Continuidad (B4):**
- Nada de inversiones de un cuadro.
- Ann pasa de tumbada a incorporada con anticipación, ejecución, reacción y asentamiento.
- Los giros de vista (perfil → ¾ → frente) usan las vistas intermedias del rig y un parpadeo o un movimiento de cámara que los
  justifique, nunca un espejo instantáneo.
- La mula también sigue un ciclo continuo: se espanta, retrocede y se calma.

**Personajes (pocos y con oficio):**
- Ann (protagonista; vestido de casa de los años 50, pelo recogido, colcha);
- el marido (ropa de trabajador de servicios públicos);
- un policía;
- dos oficiales de la USAF;
- la casera (abrigo y sombrero) y su abogado;
- un geólogo;
- el granjero McKinney y su mula;
- público de museo (opcional).
- Sin retratos de personas reales: personajes genéricos LV-1 de época.
- **Hoja de narices A/B** con Ann y el marido antes de producir (propuesta 25).

---

## 7. Estimación de duración

107 palabras habladas:
- ≈ 48 s al ritmo de Brad en el #011;
- 43–46 s si sale algo más rápida.

La frase opcional del autocine (+10) solo entra si la toma dura 46 s o menos. Sin edición de la voz si la toma cumple (propuesta 24).

---

## 8. Aprendizajes del #011 que se aplicarán

- LV-1 nativo en Remotion (X40): fotos de revisión en ~1 s y render de ~2 min.
- Cámara a 5 decimales y empuje continuo (X41).
- Golpe en un hueco sin voz (X21).
- Silencio musical declarado, un solo recurso con dos bordes.
- Medir el margen por palabra con los dos métodos y el pico en el MP4 (propuesta 26).
- Exteriores con más capas y cielos con nubes.
- **Interior como escenario principal.**
- Ningún giro en un solo cuadro.
- Las narices, en la comparación A/B.
- Portadas con el texto dibujado por código y legibles a 108x192.

---

## 9. Riesgos

- **Que se lea como «la única persona de la historia».** Se evita con la frase de NASA; en la publicación, prohibido «only».
- **Que se dramatice la disputa.** Fue un pleito legal y un acuerdo privado; en la imagen solo hay papeles, un abogado y una
  casera que señala. Sin gritos ni peleas.
- **Respeto a Ann.** No se habla de su salud ni de su vida posterior; no se dice que el meteorito «le arruinó la vida».
- **«Made no profit» frente a «a few hundred dollars».**
  - La frase final se apoya en los registros del museo (UA, institucional).
  - Si el usuario prefiere el máximo de prudencia, está el final alternativo neutro (script §6).
- **McKinney.** El precio y los detalles de la venta no se mencionan. «Sold it to the Smithsonian» está documentado (UA y EoA).
- **Marcas.** Ni Philco ni la Fuerza Aérea con logotipos reales; insignias genéricas de época.

---

## 10. Decisiones editoriales pendientes (del usuario)

1. **Aprobar el guion v1**, o pedir cambios.
2. **El final:** «The woman it hit made no profit.» (recomendado) o el final neutro «Ann's rock is in Alabama. The farmer's is in
   the Smithsonian.».
3. **Los 500 $ (nivel R):** quedan fuera (recomendado) o se incluyen como «reportedly».
4. **La frase opcional del autocine Comet:** solo en la imagen (recomendado) o también en la narración, si la toma lo permite.
5. **Narices:** la elección A/B se presentará en la hoja de personajes durante la producción. Mientras no se apruebe B, se usa A
   (LV-1).

---

## 11. Cambios de enfoque por la v2 (2026-12-05)

**Decisiones del usuario (no se vuelven a preguntar):** final «Ann made no profit from her meteorite.»; 500 $ fuera del guion;
Comet Drive-In solo en la imagen; hook «A meteorite hit her while she napped. Then her landlady sued to claim it.»; se elimina
la frase de los científicos.

**Progresión nueva** (sustituye a la del §4):
1. Golpeada mientras dormía y demandada (hook).
2. Techo, radio, golpe.
3. Primer caso documentado en EE. UU.
4. La Fuerza Aérea se la lleva para analizarla.
5. Ofertas informadas de más de 5.000 $.
6. La casera reclama la piedra porque cayó en su propiedad (casa alquilada a los Hodges).
7. El pleito se alarga; cuando puede vender, no hay compradores.
8. La piedra va a un museo de Alabama.
9. Un granjero encuentra un segundo fragmento y lo vende a la Smithsonian (dos destinos, sin comparar ganancias).
10. Ann no obtuvo beneficio de su meteorito.

**Potencial visual por frase (sustituye a la tabla del §6):**

| # | Frase v2 | Imagen propuesta | Potencial |
|---|---|---|---|
| 0 | (cuadro 0) | Resultado primero: polvo cayendo del agujero del techo, la piedra negra en el suelo, Ann incorporándose del sofá entre las colchas; rebobinado de ≈ 0,8 s | ★★★★★ |
| 1 | A meteorite hit her while she napped. Then her landlady sued to claim it. | Ann sujetándose la cadera junto a la radio rota → corte de idea: casera con sombrero y abogado con maletín señalando la piedra (genéricos) | ★★★★★ |
| 2 | Alabama, 1954. The rock crashed through the roof, bounced off a radio, and struck Ann Hodges. | Exterior de la casa de madera con pinos y **el cartel del autocine Comet al otro lado de la carretera** (solo imagen); entrada por la ventana; trayectoria documentada (techo → techo interior → tapa de la radio → rebote → golpe a través de las colchas). Golpe en el hueco tras «napped.» | ★★★★★ |
| 3 | NASA calls it the first documented U.S. meteorite injury. | Un policía con la piedra en la mano; el agujero del techo deja ver el cielo | ★★★ |
| 4 | The Air Force took it for testing. | Helicóptero de la USAF en el patio de la escuela; dos oficiales guardan la piedra en una caja de muestras (insignias genéricas) | ★★★★ |
| 5 | Offers reportedly topped five thousand dollars. | Sobres y telegramas que se apilan junto al marido en el porche (sin cifras legibles que repitan la voz) | ★★★★ |
| 6 | The landlady claimed it was hers because it fell on her property. | La casera en el jardín señala el agujero del techo de *su* casa; el abogado abre un libro de leyes | ★★★★ |
| 7 | By the time the fight ended, the buyers were gone. | Calendario o pila de papeles que crece (paso del tiempo); luego el porche vacío y el buzón sin cartas | ★★★★ |
| 8 | Her rock went to an Alabama museum. | Vitrina del museo de Alabama con la piedra (sin rótulos reales legibles) | ★★★ |
| 9 | A farmer found a second piece the next day and sold it to the Smithsonian. | Camino de tierra: carro de leña, **una mula se espanta** (P1), el granjero baja y mira la piedra; luego otra vitrina, más grande y lejana | ★★★★★ |
| 10 | Ann made no profit from her meteorite. | Vuelta al salón: la radio rota y el haz de luz del agujero; empuje lento hacia el sofá vacío. Silencio musical | ★★★★ |

**Duración (V2 revisada, 2026-12-06):** 104 palabras habladas, 575 caracteres → ≈ 47,0 s con la toma real del #011
(110 palabras en 49,68 s). Sin frase opcional; «the next day» se conserva.
Créditos previstos: ≈ 575 cuando se apruebe (plan con ≈ 9.318
disponibles; se comprobará `account_get_usage` antes).

**Riesgos que cambian:**
- «Made no profit»: alcance limitado a la piedra (registros del museo, UA); EoA habla de «a few hundred dollars» del episodio.
  Ver script v2 §5, nota 1.
- «Went to an Alabama museum»: sin causa ni «donated» (UA y EoA no coinciden del todo; INVESTIGACION §7.4).
- La frase de los científicos desaparece, así que también desaparece su plano (caja con candado).

**Decisión pendiente:** solo la aprobación del guion v2 (o sus cambios).
