# The Unlikely Show #005 — "A Dropped Tool Blew Up a Nuclear Missile" (Damascus Titan II, 1980)

Target: 35–50 s · American English · ElevenLabs "Hey Its Brad – Clear Narrator" (`Dslrhjl3ZpzrctukrQSN`, `eleven_v4`,
same default settings as #002/#004, plain text, **no tempo**) · 1080x1920, 30 fps · composition `Titan`
(`src/videos/titan/`).
Research: `../INVESTIGACION_005_DAMASCUS.md`.

## Aprendizajes aplicados (de #001–#004)

| Origen | Aprendizaje | Cómo se aplica en #005 |
|---|---|---|
| E1, hook #003 v3 / #004 | imagen más llamativa desde el cuadro 1 | cuadro 0: el casquillo ya está cayendo en cámara lenta junto al misil gigante, dentro del silo iluminado; la cámara lo sigue hacia abajo |
| E2, PATRÓN-2 (paradoja tardía) | paradoja en ≤ 1,5 s; nunca empezar con fecha | «A dropped tool blew up a nuclear missile» es la primera frase; «blew up» llega a ~1,2 s |
| E3, X12 | cada acción narrada la hace un personaje | técnico con traje que pierde el casquillo y mira hacia abajo; equipo que evacua; vecinos que suben al coche; equipo con linternas en la valla; ambulancias; técnicos que encuentran la ojiva al amanecer |
| E4 | evento convincente | el chorro de combustible y la nube de vapor anaranjada que sube por el silo; la explosión en dos tiempos (destello desde la boca del silo → la puerta de 740 t que gira en el aire, columna de fuego, escombros) |
| E5, X10, X11 | variedad de cámara, medida por trayectoria | seguimiento vertical (caída), grúa (exterior → silo), lateral (evacuación), órbita (la ojiva en la cuneta), alejamiento (final); ≤ 50 % de acercamientos |
| E6, X9, X17 | ≤ 2 cortes duros; uniones continuas | 1 corte duro planeado, en el destello de la explosión; el resto, uniones BLEND con continuidad total (sol, sombras, gradación, enfoque, personajes) |
| E7 | animación hecha para la voz final | todo cronometrado por palabras (`timing.ts`) después de la narración |
| E8, E9, X15c, X18 | Brad ~2,42 p/s naturales: ~120 palabras; sin tempo; pausas | **122 palabras**; puntos suspensivos antes de los giros («bounced…», «morning…», «silo…») |
| **Usuario 2026-11-23** | **el audio de #002/#004 es el estándar; los SFX de #003 eran demasiado intensos** | misma voz y ajustes, sin tempo; SFX breves y sutiles al nivel de #004 (~14 dB bajo la voz); explosión contenida, pensada para no tapar palabras; música sin graves |
| E10, R4, X19 | prueba de celular; música en registro medio | mezclador de #004 con simulación de celular y margen por palabra ≥ 6 dB |
| E11 | subtítulos sin duplicar; una posición | todos en la misma posición; «740-ton» y «1980» solo en el subtítulo, sin rótulos en pantalla |
| E12, E13, X13, X14, X16 | validación real, detector de saltos, cámaras por código, proyección 9:16 | `validate_render.py`, `detect_glitches.py`, `check_cameras_005.ts`, `proj.py` |
| PATRÓN-4 | renders detenidos por memoria | `--concurrency=1`, sin otras tareas pesadas durante el render; re-render parcial si hace falta |
| PATRÓN-3 | personajes pequeños en exteriores | planos medios de los personajes con el complejo detrás; primer plano en la cuneta |
| Precisión (#004) | tabla de confianza; nada en disputa | sin peso del casquillo, sin altura, sin distancias; «It didn't go off» en vez de «almost destroyed Arkansas» |

## Verified facts (ver `INVESTIGACION_005_DAMASCUS.md`)

| # | Claim in the script | Sources | Confidence |
|---|---|---|---|
| 1 | Arkansas, 1980; Titan II missile in an underground silo | Encyclopedia of Arkansas (EoA); DoD/USC; PBS | high |
| 2 | nine-megaton nuclear warhead | EoA «Titan II Missiles»; Arkansas Democrat-Gazette 2015; PBS | high |
| 3 | during maintenance, an airman's socket slipped off his wrench | EoA; DoD; PBS (David Powell) | high |
| 4 | fell down the silo, bounced, punched a hole in the fuel tank | DoD («bounced and struck the missile»); EoA (first-stage fuel tank); DG | high |
| 5 | toxic rocket fuel began leaking out | DG; PBS; USAF fact sheet (Aerozine 50) | high |
| 6 | crews and nearby homes were evacuated | EoA; DoD | high |
| 7 | for hours, the Air Force tried to stop it | PBS («the next eight hours»); EoA | high |
| 8 | around three in the morning, the fuel vapor exploded | EoA; DoD («fuel vapors… ignited and exploded»); WaPo 1980 headline | high |
| 9 | the blast threw the silo's 740-ton door into the air | EoA; DG; CDI | high |
| 10 | it killed airman David Livingston and injured 21 others | EoA; DoD; DG; CS Monitor 1980 | high |
| 11 | the warhead was thrown from the silo and landed in a ditch | EoA (outside, near the gate); DG and PBS («ditch») | high |
| 12 | it didn't go off; its safety features worked | DoD; EoA | high |

## Narration (sent to ElevenLabs as plain text) — 122 words

**HOOK**
A dropped tool blew up a nuclear missile.

**CONTEXT**
Arkansas, 1980. Deep underground stood a Titan II, armed with a nine-megaton warhead.

**THE DROP**
During maintenance, an airman's socket slipped off his wrench.
It fell down the silo, bounced… and punched a hole in the fuel tank.

**ESCALATION**
Toxic rocket fuel began leaking out.
Crews and nearby homes were evacuated.
For hours, the Air Force tried to stop it.

**THE EXPLOSION**
Around three in the morning… the fuel vapor exploded.
The blast threw the silo's 740-ton door into the air.
It killed airman David Livingston and injured twenty-one others.

**PAYOFF**
And the warhead?
It was thrown from the silo… and landed in a ditch.
It didn't go off. Its safety features worked.

**FINAL BEAT**
All of it… because one socket slipped.

(Text sent with numbers written as words where helpful for pronunciation: "nineteen eighty", "seven-hundred-forty-ton".)

## Traducción al español (revisión interna)

Una herramienta que se cayó hizo explotar un misil nuclear.
Arkansas, 1980. Bajo tierra había un Titan II, armado con una ojiva de nueve megatones.
Durante un mantenimiento, a un aviador se le soltó el casquillo de la llave.
Cayó por el silo, rebotó… y perforó el tanque de combustible.
Empezó a filtrarse combustible de cohete tóxico.
Evacuaron al personal y a las casas cercanas.
Durante horas, la Fuerza Aérea intentó detenerlo.
Hacia las tres de la madrugada… el vapor del combustible explotó.
La explosión lanzó por los aires la puerta del silo, de 740 toneladas.
Murió el aviador David Livingston y hubo veintiún heridos.
¿Y la ojiva?
Salió despedida del silo… y cayó en una cuneta.
No explotó. Sus sistemas de seguridad funcionaron.
Todo esto… porque se soltó un casquillo.

## Visual plan (draft — refined after the narration timings)

| Line | Picture | Camera |
|---|---|---|
| Hook | inside the lit silo: the socket already falling in slow motion past the huge white missile («UNITED STATES AIR FORCE»), folded work platforms, warning signs | vertical tracking shot following the socket down |
| Arkansas, 1980 | night exterior: wooded hills, fenced complex, gravel road, antennas, the big concrete door on its rails, a farmhouse light in the distance | crane from the sky down to the silo door → continuous move into the silo |
| Titan II, warhead | the missile from below up to the nose cone (warhead) | tilt up |
| Socket slips | close-up of a technician in a protective suit on a platform; the socket slips, he reaches for it, it is gone | over-the-shoulder → down |
| Bounced… hole | the socket bounces off the thrust mount and pierces the tank skin; a jet of fuel | low tracking |
| Fuel pouring | the orange-brown vapor cloud rises through the silo; red warning lights | slow crane up |
| Evacuated | technicians walk out to blue Air Force trucks; a family gets into a car by a farmhouse; headlights on the road | lateral tracking |
| For hours | night at the gate: men in suits with flashlights, vehicles, vapor leaking from the vents; time passing (moon) | slow orbit |
| Exploded | a hard cut to the flash: fireball from the silo mouth | 1 planned hard cut + shake |
| 740-ton door | the door tumbles through the air against the fire column; debris | tracking upwards with the door |
| Livingston / 21 | ambulances and rescuers with stretchers in the smoke (no gore, no bodies shown) | slow pull-back |
| And the warhead? | dawn, smoke over the crater | crane down |
| Landed in a ditch | the black cone half-buried in a roadside ditch near the gate; technicians approach carefully | low orbit |
| Didn't go off | close-up of the intact warhead; birds, morning light | slow push-in |
| Final beat | the small socket lying in the rubble/grass | pull-back revealing the destroyed silo |
