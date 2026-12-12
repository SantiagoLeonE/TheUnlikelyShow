# The Unlikely Show — project instructions

This folder produces Shorts for the YouTube channel **The Unlikely Show**.

- The permanent production rules live in
  `.claude/skills/shorts-animados-3d/CANAL_THE_UNLIKELY_SHOW.md`. Read them before any Short work
  (including when `/shorts-animados-3d` is invoked). They override conflicting defaults of the base skill.
- **Cumulative learning (mandatory): every Short learns from ALL previous Shorts.** Before producing a new Short,
  read in this order:
  1. `CLAUDE.md` (this file)
  2. `.claude/skills/shorts-animados-3d/SKILL.md`
  3. `.claude/skills/shorts-animados-3d/CANAL_THE_UNLIKELY_SHOW.md`
  3b. `piloto_visual/LENGUAJE_VISUAL_V1_CONGELADO.md` — frozen visual language LV-1 (from #011; never edit
      `piloto_visual/E0/` or `E1/`; verify with `sha256sum -c CONGELADO_V1.sha256`)
  3c. `RUTA_EDITORIAL_SHORTS_011_020.md` — approved editorial route for Shorts #011–#020 (mandatory for any Short
      in that range; see the editorial-route rule below)
  4. `MEMORIA_EVOLUTIVA_CANAL.md` — consolidated standards (E), recommendations (R), experiments (X)
  5. `HISTORIAL_SHORTS.md` — one entry per Short
  6. the relevant audits in `AUDITORIAS/` (at least sections C, E and H of every audit)
  7. the initial references (listed in the memory, §6; never modify them)

  Put an "Aprendizajes aplicados" section at the top of the new script. After the final render: save a critical
  audit in `AUDITORIAS/SHORT_NNN_AUDITORIA.md`, update `HISTORIAL_SHORTS.md`, consolidate the memory (evidence
  levels OBS-1 / PATRÓN-n / REGLA / HIPÓTESIS; a single observation is never a rule; new rules need the user's
  approval) and update `REGISTRO_DE_IDEAS.md` (idea bank, with status per idea).
- Key decisions (do not ask again):
  - Content in **English (US)**; style **2D cartoon characters in 3D environments** (Three.js + Remotion).
    **Since 2026-12-03 (user approved E1): the look is the frozen visual language LV-1** (hand-drawn variable-weight
    plum line, big-head caricature at 0.39, bendy-limb rig, layered illustrated sets). Visual-development phase closed.
    **Nose C is the standard for every Short from #014 (user decision, 2026-12-11; LV-1.1, nose only; memory E17)** — reuse
    `drawNose()` from the previous Short's people module; never touch E0/E1 or the frozen kit.
  - **E18 (user decision, 2026-12-11): people and vehicles must share one coherent scale, perspective and ground plan** — distinct sidewalk /
    curb / roadway, feet on walking surfaces and wheels on the road, clear occlusion (nobody may look as if standing on a vehicle), no false
    intersections from camera moves; check every urban shot at 9:16 and phone size before the final render (memory E18; evidence #014 0:08–0:12).
  - **English subtitles mandatory**, never duplicating on-screen figures.
  - **ElevenLabs** narration at **2.8–3.4 words/s** (natural and clear over fast), pace obtained at generation time,
    dramatic pauses kept. Check `account_get_usage` first; never retry a generation call. Channel voice: "Hey Its Brad"
    (`Dslrhjl3ZpzrctukrQSN`), approved by the user for the free-plan period (2026-11-21).
  - **Music + SFX + ambience** on every Short. Mix priority: narration → SFX/ambience → music. Music
    ~12–18 dB and SFX ~5–10 dB below the voice (targets, adjust per scene); -14 LUFS; phone-speaker test.
    Claude cannot listen: the final listening check is the user's.
  - **35–50 s**, vertical 9:16, 1080x1920, 30 fps; final file `output/the_unlikely_show_<NNN>_<concept>.mp4`.
  - **Custom cover (mandatory since 2026-11-23, user decision):** every Short gets a cover design phase and two
    covers (main + alternative), a deliverable at the same level as the MP4, the audit and the publishing package.
    The cover has its own composition built from the Short's 3D scene and characters. The text is drawn by code
    (HTML/SVG in Remotion), never by an image generator. It must be in English (US), 3–6 huge words in upper case,
    2 lines (3 at most), white with a black outline and key words in yellow/red. Write two candidate phrases, pick
    the stronger one, stay true to the facts, and don't simply repeat the title. Size 2160x3840 and readable as a
    small thumbnail. It never replaces or delays the first-second hook. Rules: `CANAL_THE_UNLIKELY_SHOW.md` §12b.
- **Editorial route #011–#020 (user decision, 2026-12-04):** `RUTA_EDITORIAL_SHORTS_011_020.md` decides which story
  belongs to each number (#011 Halifax I-029 · #012 Ann Hodges I-024 · #013 Emu War I-006 · #014 Citicorp I-018 ·
  #015 Okene I-030 · #016 Great Stink I-008 · #017 Mars Climate Orbiter I-004 · #018 Pig War I-016 · #019 Flight 19
  I-031 · #020 Hanoi rats I-005).
  1. Never substitute, reorder or skip a story without the user's express authorization.
  2. Don't ask again which story the next Short is when the route already defines it.
  3. Check `REGISTRO_DE_IDEAS.md` for its ID and status; research the story when its turn comes (not before).
  4. You may warn the user if research reveals serious rigor or visual-viability problems. If a story cannot be
     produced responsibly, present the evidence and alternatives and wait for the user's decision — never replace it
     on your own.
  5. The route's preliminary hooks are references, not approved scripts.
- **Publishing schedule (user decision, 2026-11-24):** `America/Bogota` — YouTube Shorts 12:00 p.m., TikTok 3:00 p.m.
  (three hours later). Claude prepares the package but never publishes or schedules. Rules: `CANAL_THE_UNLIKELY_SHOW.md` §12c.
- **YouTube metadata via VidIQ (user decision, from #009, 2026-11-30):** Claude does NOT write the YouTube title,
  description, tags or hashtags (mark them PENDING VIDiQ); it writes a factual `output/the_unlikely_show_<NNN>_vidiq_brief.md`,
  the full TikTok package (English) and a pinned-comment question proposal.
- Definitive workflow: read memory → idea → research/verification → English script → **show script, wait for
  approval (the only pause, before spending ElevenLabs credits)** → ElevenLabs → visual production →
  music + SFX + ambience → subtitles → render → quality control (incl. real render validation: frame count,
  full decode, log scan — never trust the exit code) → corrections → final render → **cover design** →
  audit + memory update.
  After approval, continue autonomously; stop only for a problem that genuinely needs a human decision.
- Talk to the user in Spanish, in plain language.
- Editable Remotion project: `shorts-caricatura/` (launchers `RENDERIZAR.bat` for the Spanish test,
  `RENDERIZAR_TUS001.bat` for #001).
