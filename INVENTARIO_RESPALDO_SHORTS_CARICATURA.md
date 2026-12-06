# Inventario del código fuente de `shorts-caricatura/` y propuesta de respaldo selectivo

- **Fecha:** 2026-12-05 (cierre del #011).
- **Autor:** Claude. Es solo un diagnóstico: no se tocó `.gitignore`, no se hizo commit ni push, no se movió ni se borró nada.
- Relacionado: memoria §7, propuesta 23 (respaldo del código fuente); incidente del #010 (`repo-fuente-restaurado`).

## 0. ⚠ Hallazgo urgente: hay un commit local sin subir que GitHub rechazará

| Dato | Valor |
|---|---|
| HEAD local | `eb2b0aaa` «feat: Se agregaron todos los archivos para el short #011 con la skill…» (autor: el usuario, 2026-12-05 19:41) |
| Remoto `origin/main` | `cd0d747b` (el commit del MP4 del #011) |
| Estado | `main` está **1 commit por delante** de `origin/main`; ese commit **no se ha subido** |
| `.gitignore` | en ese commit se quitó la línea `shorts-caricatura/`; ahora el archivo está vacío (1 byte) |
| Contenido del commit | **18.402 archivos, ≈ 3,58 GB**: `node_modules` (17.107 archivos, 1,01 GB), `out/` (507, 0,90 GB), `sonido/` (1,40 GB, casi todo WAV), `covers/` (83 MB), `voz_*` (150 MB), `src/` (3,7 MB) y la skill (antes submódulo, ahora archivos normales) |
| Archivos > 100 MB | **3:** `node_modules/.remotion/chrome-headless-shell/…/chrome-headless-shell.exe` (203 MB) y dos paquetes de la caché de webpack (`node_modules/.cache/webpack/…/0.pack` 165 MB y `10.pack` 163 MB) |
| Archivos > 50 MB | 10 (también los vídeos intermedios `out/tus010_*.mp4`, de 68 a 82 MB) |

**Consecuencia:**
- GitHub rechaza cualquier archivo de más de 100 MB, así que **el push de este commit fallará**.
- Aunque no fallara, subiría 3,6 GB de los que casi todo se puede regenerar (`node_modules`, caché, renders intermedios).
- El paquete local de Git ya ocupa 3,79 GB.

**Recomendación (la decisión es del usuario; Claude no lo hace sin autorización):**
- No subir `eb2b0aaa` tal como está.
- Rehacerlo con el respaldo selectivo del §5. Se puede deshacer el commit **sin perder ningún archivo**, porque
  `git reset --soft HEAD~1` mantiene el árbol de trabajo intacto.

## 1. Archivos mínimos para reconstruir el #011

| Grupo | Archivos | Tamaño |
|---|---|---|
| Escena del #011 | `src/videos/halifax/` (`scene.mjs` función SVG pura, `people.mjs` personajes, `sets.mjs` escenarios, `cover.mjs`, `castsheet.mjs`, `words.mjs`, `subs.mjs`, `timing.ts`, `Halifax.tsx`, `HalifaxCover.tsx`) | 0,11 MB |
| Kit LV-1 de producción | `src/lv1/` (copia exacta de E0 `lib.mjs` y de E1 `kit/head/hands/expr/capprop/voigt.mjs`; `ORIGEN_LV1.sha256`, `LEEME.md`) | 0,07 MB |
| Compartido de Remotion | `src/Root.tsx`, `src/index.ts`, `src/cover/CoverText.tsx` | 0,01 MB |
| Resto de `src/` | `Root.tsx` registra todas las composiciones (de #001 a #011): para compilar hacen falta todas las carpetas de `src/videos/` | 3,66 MB en total |
| Sonido del #011 | `sonido/asr_011.py`, `make_timing_011.py`, `make_subs_011.py`, `timing011.py`, `shots011.py`, `sfx_011.py`, `music_011.py`, `mix_011.py`, `check_audio_011.py`, `reconcile_audio_011.py`, `mix_011_report.json` | < 0,1 MB |
| Motor de sonido compartido | `sonido/lib/` (`dsp.py`, `sfx_gen.py`, `instruments.py`) | 0,05 MB |
| Fotos rápidas y lanzador | `scripts/stills_011.mjs` (y el resto de `scripts/`, 0,07 MB); `RENDERIZAR_TUS011.bat` | < 0,1 MB |
| Proyecto Node | `package.json`, `package-lock.json`, `tsconfig.json` | 0,16 MB |
| Tiempos de la voz | `voz_011/words.json`, `asr_whisper.json`, `edit_report.json`, `subtitles.srt` | < 0,1 MB |
| Datos de portada | `covers/011/*.json` | ≈ 0 |

**Respaldo selectivo de todos los Shorts** (todo el código y los textos, sin binarios regenerables):

| Contenido | Archivos | Tamaño |
|---|---|---|
| `src/` | 190 | 3,66 MB |
| `scripts/` | 36 | 0,07 MB |
| Código de `sonido/` (`.py`, `.json`, `.md`; sin WAV) | 120 | 0,59 MB |
| Textos de `voz_*/` (`.json`, `.srt`) | 58 | 0,40 MB |
| JSON de `covers/` | 16 | ≈ 0 |
| `.bat`, `.md` y `.json` de la raíz | 30 | 0,34 MB |
| **Total** | **≈ 450** | **≈ 5,1 MB** |

## 2. Lo que ya está en GitHub y no hace falta duplicar

`output/` (commit `cd0d747b`) ya contiene del #011:
- el MP4 final;
- las portadas en PNG y JPG;
- la voz original de ElevenLabs (`_narration_raw_elevenlabs.mp3`) y la narración en WAV;
- `_words.json` y `_subtitles.srt`;
- las pistas separadas (`_stems/`);
- los informes de mezcla y de QA, `_qa.md`, `_publish.md` y el brief de VidIQ;
- el guion v1–v3, la investigación y la preproducción.

Por eso no hace falta respaldar otra vez `voz_011/*.mp3|wav`, `sonido/*_011.wav` ni `covers/011/*.png`. Son copias o se
regeneran: la música y los efectos salen de los scripts, con semilla fija.

## 3. Dependencias externas

| Dependencia | Versión en este equipo | Cómo se recupera |
|---|---|---|
| Node.js | v22.18.0 | instalador oficial |
| Paquetes npm | Remotion 4.0.522, React 19.3.0, three 0.186.1, TypeScript 5 | `npm ci` desde `package-lock.json` (1,0 GB, no se respalda) |
| Chrome headless de Remotion | descargado por Remotion en `node_modules/.remotion` | se descarga solo al renderizar |
| Google Chrome | ruta fija en `scripts/stills_011.mjs` | instalación normal (solo para las fotos rápidas) |
| Python 3.13 | numpy 2.5.5, scipy 1.18.1, faster-whisper | `pip install numpy scipy faster-whisper` (conviene un `requirements.txt`) |
| ffmpeg | 9.1 (gyan.dev full build) | instalador |
| Fuentes | Segoe UI Black (subtítulos y portada) | viene con Windows |
| ElevenLabs | voz Brad, conector MCP | la narración ya está guardada; no hace falta regenerarla |

## 4. Lo que hoy NO se podría reconstruir desde GitHub (remoto `cd0d747b`)

1. **Todo el código de producción del #011**: escena, personajes, escenarios, cámara, subtítulos SVG, portadas,
   `Root.tsx`, el kit LV-1 de producción, los scripts de sonido y mezcla, la alineación ASR, el lanzador y las fotos rápidas.
2. **El código de los Shorts #001–#010** de `shorts-caricatura/` (el mismo riesgo del incidente del #010).
3. `package-lock.json`, que fija las versiones exactas de las dependencias.
4. El motor de sonido compartido (`sonido/lib`).

Con lo que hay en GitHub se pueden **ver y publicar** los Shorts, pero **no editarlos ni volver a renderizarlos**.
- E0 y E1 sí están en el repositorio (`piloto_visual/`), así que el kit LV-1 se puede volver a copiar desde ahí.
- Aun así, `people.mjs`, `sets.mjs` y `scene.mjs` del #011 solo existen en este equipo y en el commit local sin subir.

## 5. Propuesta de respaldo seguro y selectivo (para que el usuario decida)

**Opción recomendada: una lista blanca en `.gitignore` del repositorio actual (≈ 5 MB).**

```gitignore
# shorts-caricatura: only code and text (binaries are regenerated or already in output/)
shorts-caricatura/*
!shorts-caricatura/src/
!shorts-caricatura/scripts/
!shorts-caricatura/sonido/
shorts-caricatura/sonido/**/*.wav
shorts-caricatura/sonido/**/*.mp3
shorts-caricatura/sonido/**/__pycache__/
shorts-caricatura/sonido/backup_*/
!shorts-caricatura/package.json
!shorts-caricatura/package-lock.json
!shorts-caricatura/tsconfig.json
!shorts-caricatura/*.bat
!shorts-caricatura/*.md
!shorts-caricatura/voz*/
shorts-caricatura/voz*/*.wav
shorts-caricatura/voz*/*.mp3
!shorts-caricatura/covers/
shorts-caricatura/covers/**/*.png
shorts-caricatura/covers/**/*.jpg
```

Pasos, que solo hace el usuario o Claude con autorización expresa:
1. `git reset --soft HEAD~1`: deshace el commit `eb2b0aaa` sin tocar ningún archivo del disco.
2. `git reset`: saca todo del área de preparación.
3. Escribir el `.gitignore` de arriba.
4. Volver a añadir los archivos: `git add -A` y `git status`.
   - Comprobar que no entra nada de `node_modules`, `out`, `.wav` ni `.mp3`.
   - Comprobar el tamaño total con `git diff --cached --stat`.
5. Hacer el commit y el push. Quedaría en unos 450 archivos y 5 MB, más la carpeta de la skill.
6. Opcional: compactar el repositorio local (`git gc`) para recuperar el espacio de los 3,6 GB que ya no se referencian.

**Alternativa:** un repositorio privado aparte solo para `shorts-caricatura/`, con la misma lista blanca. Separa el código del
material editorial, pero obliga a mantener dos repositorios.

**No recomendado:**
- Subir `node_modules`, `out/` o los WAV, que se pueden regenerar.
- Usar Git LFS: el plan gratuito tiene una cuota de 1 GB y no hace falta.

---

## 6. Actualización 2026-12-05 (noche): estado real de Git y plan seguro de recuperación

Inspección **solo de lectura** (no se ejecutó ningún reset, rebase, gc, commit ni push; no se tocó `.gitignore` ni el área de
preparación).

### 6.1 Estado

| Dato | Valor |
|---|---|
| `origin/main` | `cd0d747bca098ebff0c0e385f41bbf08f3e28146` |
| HEAD local | `04df8fc8` — **3 commits sin subir**, todos del usuario |
| `eb2b0aaa` (19:41) | 18.402 cambios: 18.400 añadidos, 1 borrado (el submódulo `.claude/skills/shorts-animados-3d`, que pasa a 137 archivos normales) y `.gitignore` vaciado |
| `61141dec` (21:41) | 17 archivos: **todos los cambios de la fase 1** (cierre del #011, inventario, investigación, guion v1 y preproducción del #012, `reconcile_audio_011.py`) |
| `04df8fc8` (21:54) | vuelve a poner `shorts-caricatura/` en `.gitignore` |
| Árbol de trabajo antes de esta tarea | limpio: no quedaba nada de la fase 1 sin confirmar |
| Archivos > 100 MB (en `eb2b0aaa`) | `node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe` (193,5 MiB) · `node_modules/.cache/webpack/remotion-production-4.0.522/e997ac55…/0.pack` (157,5 MiB) · `…/10.pack` (155,5 MiB) |
| Tamaño de `eb2b0aaa` | 18.400 archivos añadidos, 3,34 GiB nominales; objetos únicos que no están en `origin/main`: 17.857 (2,32 GiB sin comprimir, **1,53 GiB comprimidos**) |
| `node_modules` | **sí**: 17.107 archivos (0,94 GiB) |
| Otros pesados | `out/` (507 archivos; cinco MP4 de 65–78 MB), WAV de `sonido/` y `voz_*` |

**Atención — `04df8fc8` no arregla el problema:**
- `.gitignore` solo afecta a archivos **no** seguidos. Los 18.264 archivos de `shorts-caricatura/` siguen dentro de HEAD
  (comprobado: `src/Root.tsx` sigue seguido).
- Los tres archivos de más de 100 MB siguen en la historia (`eb2b0aaa`). **Un `git push` de `main` seguiría fallando.**
- Detalle: el submódulo de la skill en `origin/main` no tiene `.gitmodules` y la carpeta local no tiene `.git`: ese enlace no
  se podía clonar. Guardar la skill como archivos normales (23 MB, 137 archivos, ninguno > 5 MB) es lo correcto.

### 6.2 Respaldo selectivo medido

Simulación sobre el disco con la lista blanca del §5: **456 archivos, 5,09 MB**, ninguno de más de 2 MB.

### 6.3 Plan seguro (solo con autorización expresa del usuario; Claude no lo ejecuta por su cuenta)

Ningún paso toca los archivos del disco. Los commits actuales quedan guardados en una rama de respaldo.

1. **Red de seguridad:** `git branch respaldo/commits-locales-2026-12-05 04df8fc8`. Solo crea un puntero; conserva los 3 commits
   enteros. Opcional: un ZIP fuera del repositorio con `shorts-caricatura/src`, `scripts`, `sonido/*.py` y `package*.json`.
2. **Mover `main` al remoto sin tocar el disco:** `git reset origin/main` (modo mixto). La rama vuelve a `cd0d747b`; el área de
   preparación queda como en `cd0d747b`; **el árbol de trabajo no cambia**. Todo lo de `61141dec`, de esta tarea y el `.gitignore`
   actual aparecen como cambios sin confirmar.
3. **Skill:** `git rm --cached .claude/skills/shorts-animados-3d` (quita el enlace roto del submódulo solo del índice; la carpeta
   sigue en el disco).
4. **`.gitignore`:** sustituir la línea `shorts-caricatura/` por la lista blanca del §5.
5. `git add -A` y **comprobar antes del commit**:
   - `git diff --cached --stat | tail -1` (≈ 600 archivos entre documentación, skill y código);
   - ningún `node_modules/`, `out/`, `.wav`, `.mp3` en `git diff --cached --name-only`;
   - ningún archivo > 50 MB en lo preparado.
6. Commit(s) y `git push`. Se subirían unos 30 MB (5 MB de código + 23 MB de la skill + documentación).
7. Comprobar con un clon limpio en otra carpeta que `shorts-caricatura/src` y la documentación están.
8. **Solo después, y si el usuario quiere:** borrar la rama de respaldo y compactar (`git gc`) para recuperar los ≈ 3,8 GB del
   paquete local. Esto sí es irreversible, por eso va al final y por separado.

**Por qué este plan:** no reescribe nada publicado (los 3 commits nunca se subieron), no borra archivos del disco, conserva una
copia completa de los commits y deja que el usuario revise lo preparado antes de confirmar.

**Alternativa sin mover `main`:** crear una rama nueva desde `origin/main` con un `git worktree` aparte y copiar allí los
archivos de la lista blanca. Más pasos y más fácil de equivocarse; no recomendada.
