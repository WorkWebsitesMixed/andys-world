# Andy's World — project handoff

> Hand-off for a **fresh session** opened in this folder
> (`/home/andresforero/Documents/Marymount/andys-world/`). The site is **built and
> live**; this document is the current state, architecture, and what remains.

## 0. Status — BUILT & LIVE 🚀
- **Live site:** https://workwebsitesmixed.github.io/andys-world/
- **Repo:** `WorkWebsitesMixed/andys-world` (public; default branch `main`).
- **Deploy:** every push to `main` triggers `.github/workflows/deploy.yml` (Astro
  build → GitHub Pages). No manual step. First shipped 2026-06-21.
- **Build check:** `npm run build` (runs `astro check` + build) — keep it at
  **0 errors / 0 warnings / 0 hints**. `npm run dev` to preview locally.

## 0g. 2026-12-04 — "Homework" renamed "Submissions" (not yet committed)
- Menu label `site.submissionsLabel`, page `src/pages/submissions.astro` (was `homework.astro`), route `routes.submissions(id)`,
  button `src/components/SubmitWork.astro` ("Submit your work", was `SubmitHomework.astro`), `site.submissionsApi`.
  Files moved with `git mv`. The Worker URL keeps `homework-api` (internal). Build 0/0/0.

## 0f. Latest session (2026-12-03) — Homework page and lesson button, pushed
- **What:** students hand in homework on the site. "Homework" in the top menu (before Exams) opens `/andys-world/homework`
  (`src/pages/homework.astro`): Google sign-in (school account), her code (G11B-07, written on the work instead of her name),
  the open assignments of her grade, upload in 8 MiB parts with resume, receipt codes. `?a=<id>` opens one assignment.
- **Lesson button:** `src/components/SubmitHomework.astro` (rewritten), called from `LessonLayout.astro` with grade/term/week.
  It is hidden until the Worker's public route `GET /api/public/assignments/G{grade}-T{term}-W{week}` answers 200, so opening
  or closing an assignment changes lesson pages with no build or push. Other ids (e.g. a portfolio) appear only on the Homework page.
- **Backend is outside this repo:** Cloudflare Worker `homework-api` (https://homework-api.marymount-medellin.workers.dev),
  code, plan and handoff in `../Homework/` (`PLAN.md`, `HANDOFF.md`). Assignments are created from the laptop with
  `../Homework/downloader/homework.py assignment ...`, never in the site. Settings in `src/lib/site.ts`
  (`homeworkApi`, `homeworkLabel`, `googleClientId`); route `routes.homework(id)` in `src/lib/url.ts`.
- **Old Forms WIP is gone:** `submitUrl` (content config), `tools/homework-submissions/*` and the `gray-matter` dev dependency
  were removed; the notes about it in 0b-0e are history only.
- **Local test:** `npm run dev -- --port 8000` (localhost:8000 is the origin authorised in Google and the Worker).
- **Still uncommitted (not mine):** `public/about/`, `src/pages/about.astro`.

## 0e. Latest session (2026-12-01) — Today's plan moved to the top in all T2 lessons, pushed
- **Done, pushed and live** (commit `d6d28b3`, deploy succeeded; checked on the live G10 T2 w2 page): in all 20 lessons
  `grade-10/t2-w1..w10` and `grade-11/t2-w1..w10` the `<Activity plan>` block now sits just above `<KeyTerms>`, as in T1.
- **Why it was wrong:** `b85a630` added the plan title and steps to the T2 Activity blocks but never moved them up.
- **Same commit** includes Andrés's G10 weighting edits (`t2-w3`, `w5`, `w6`): project folder 20% -> 10%, each quiz 5% -> 10%
  (Moment 2 stays 30%). This closes the "left uncommitted on purpose" note in 0c for `t2-w3`, `w5` and `w6`.
- **Still without "Today's plan":** T3 and the older lessons. Correct at the top: G10 T1 w7, w8, w10; G11 T1 w6, w7, w9, w10;
  G12 T1 w8-w13. Adding it elsewhere means writing steps and timings.
- **Open:** G10 T2 weights shown on the site add to 90% (M1 20, M2 30, M3 40); the other 10% is not stated in the pages or
  memory notes checked. Vault lesson notes were NOT regenerated after the move, and Vault/handouts were not checked for the old weights.
- **Still uncommitted:** homework-submission WIP (staged + `package.json`, `package-lock.json`, `content.config.ts`,
  `LessonLayout.astro`), `grade-11/t1-w1.mdx`, `grade/11/project.astro`, `public/about/`, `about.astro`, this file.
  A plain `git commit` would sweep the staged WIP in: use a throwaway index (`GIT_INDEX_FILE`), then
  `git reset HEAD -- <committed files>` so the real index matches.

## 0d. Homework submission re-design (2026-11-29) — plan only
- New design replaces the Forms WIP in 0b (which cannot work: Apps Script has no `addFileUploadItem`): upload page storing files
  in the student's Drive, shared with the school account, downloaded to the laptop, AI-assisted grading. Plan:
  `../Homework/PLAN.md`. Next: Opus audit, then school IT approval. Nothing built; the old WIP is still uncommitted.

## 0c. Latest session (2026-11-25) — photos for G10 T2 w1-w3, pushed
- **Done and pushed** (commit `e6924e0`, `main` = `origin/main` at that point): 9 CC/public-domain Wikimedia Commons photos in
  `public/images/materials/` (pine, birdseye maple, plywood edge, MDF, aluminium extrusions, acrylic cube, carbon fibre weave,
  thermochromic mug, copper wire coils), credits in `public/images/materials/CREDITS.md` and as `credit`/`creditHref` on each
  `Figure`. Placed in `grade-10/t2-w1.mdx` (new "What the families look like" section, photo grid + 4 `MoreImages` links),
  `t2-w2.mdx` (copper wire for ductility + 3 links) and `t2-w3.mdx` (pine/acrylic/MDF + FSC, recycling-symbol and 6Rs links).
- **Decisions:** hybrid approach: one licensed photo for concepts students must recognise, `MoreImages` (Google Images) link for
  the long tail, real samples in class for the rest. Photos grid uses an inline-styled `div` (`auto-fit, minmax(15rem, 1fr)`).
  No photo found (link only): ferrous metals, GRP, Nitinol/shape memory, thermosets, FSC logo (trademark), recycling symbols.
- **Weak photos worth replacing with own makerspace shots:** copper (factory yard), acrylic (block with a bromine vial inside).
- **Left uncommitted on purpose:** Andrés's 20%->10% Moment 2 weighting edit in `t2-w3.mdx` (my commit used a throwaway index
  built from HEAD plus my edits only), plus `t2-w5.mdx`, `t2-w6.mdx` edits and the homework-submission feature (see 0b).
- **Build:** 0 errors, 0 warnings, 1 hint (deprecated zod call in uncommitted `src/content.config.ts`, not mine).
- **Next steps:** same treatment for later T2 weeks (w4 making processes, w5 joining, w9 finishing) and other grades once Andrés
  names the weeks; optional "On the table" lines naming which physical sample to hold up per concept (not added yet).
- **Commons tips:** its API rate-limits (429) quickly; search with delays and honour `Retry-After`. Always view each image before
  using it (several top hits were unusable: factory shots, branded signs, watermarks).

## 0b. Latest session (2026-10-07) — Term 1 re-plan, published
- **Work now happens on `main`** (branch `replan-t1-w9-12` is retired; its commits are all in `main`). `main` is ahead of
  `origin/main` by local commits that are NOT pushed; push only when Andrés asks. The unfinished homework-submission
  feature is in the working tree (staged/modified, uncommitted) and must not be swept into commits: commit with a
  throwaway index (`GIT_INDEX_FILE`) naming only the files you changed.
- **Today's plan with numbered steps** (`Step` component, `step` prop on Section, WorkedExample, Support) is now on every
  lesson still to teach in T1: G10 w7, w8, w10; G11 w6, w7, w9, w10; G12 w8-w13. G12 w8 also gained the "Why bother?
  LaTeX against Word and Google Docs" section. `WorkedExample` takes an optional `id` for pages with two examples.
  Not done: G10/G11/G12 T2 and T3, and the content fixes listed for G11 w6 (group-of-4 claim in the opening callout,
  C1/C2 guide hand-out step, measuring current, breadboard row/column wording).
- **Rollback point:** tag `pre-replan-2026-10-06` (site and Vault).
- **Re-plan decisions:** see memory `term1-replan-2026-10.md`. Week 13 is never planned. G10 w8 holds old w8+w9 (w9 is a
  pointer page); G11 w7 holds old w7+w8, G11 w10 holds w9+w10, G11 w9 is an M1 revision page. Student pages never say
  lessons were merged. G10 M2 = 5 Nov mock (30%), project 40%; G11 w7 quiz = M2.
- **UI added:** "Today's plan" (`Activity` with `plan`), `Notebook` component, beige = copy to notebook, sage = Key terms
  (`src/lib/rehypeNotebook.mjs`). Display popover: Light/Dark/High contrast/Warm themes plus reading support (typeface,
  size, spacing, line length, ruler, read aloud) with evidence page `/reading-support`. Dark theme is now soft slate.
  **Calm mode was removed** (it did nothing noticeable).
- **SEL goals** aligned with Periodo 1 for G10, G11, G12 T1, written verb-first to read after "By the end of this class I will".
- **Deliberately NOT published / not committed:** homework-submission feature (staged: `package.json`, `package-lock.json`,
  `SubmitHomework.astro`, `content.config.ts`, `LessonLayout.astro`, `tools/homework-submissions/*`), untracked
  `public/about/` and `src/pages/about.astro`. Commit the rest through a throwaway index (`GIT_INDEX_FILE`) so the staged
  work is not swept in.
- **Vault** (`~/Documents/Vault`): commits `9426f1e`, `127e5c0`, `6e55fcf` are local, not pushed. Lesson notes come from
  `_scripts/lessons/generate_lesson_notes.py`; handouts from `build_handouts.py`; materials from `materials.yaml`.
- **Exams** (`~/Documents/Marymount/exams/`): G11 M2 quiz (3 sets), G10 M2 mock (1 set), G11 project mock Paper 1; each
  folder has PDFs, `.tex`, config CSV, rubric PNG and its own `HANDOFF.md`. Generators in `exams/_scripts/`.
  All configs have `exam_active=false` until the day; figures must be attached by hand in exam-grader.
- **Mechanism kit** (G10 firefighter facade): `class_materials/10th_grade/firefighter_barbie_facade/` (template PDF, kit
  DXF/SVG/py/md). Andrés tests one physical kit on 2026-10-08 before the series is cut.
- **Schedule fix (Vault, uncommitted):** the school week number is not the curriculum week after the re-plan, so
  `_scripts/schedule/config.yaml` has a `lesson_overrides` section ("<class> <date>": lesson stem) that wins over
  `week_binding`; `generate_schedule.py` applies it. Mapping: G10 = w7 (Oct 14-16), w8 (Oct 21-23), w10 (Oct 28-30);
  G11 A/B = w6 (Oct 19), w7 (Oct 26), w10 (Nov 3); G11 C = w6 (Oct 13), w9 revision (Oct 20), w7 M2 quiz (Oct 27), w10 (Nov 5).
  Verified with Gandalf's `build_brief` for Oct 13, 14 and 20. Handouts reach Gandalf through the `## Prep` tasks.
- **Homework submission, decision (2026-10-14):** Andrés chose option 3 of five: a submit button inside each lesson that
  uploads to Drive through an Apps Script web app, one folder per student and week (the staged WIP in `SubmitHomework.astro`
  and `tools/homework-submissions/`). Options not taken: Classroom, Google Form with upload, shared Drive folders, e-mail.
  Not yet decided or tested: whether students sign in with a school-domain or a personal Google account (this decides
  whether upload works), then finish, test with real accounts, and only then commit. Still uncommitted.
- **G11 materials review sheet (published, `245f8e1`):** `class_materials/11th/materials_review/` holds the 4-page sheet
  (`.tex`/`.pdf`) and a teacher-only answer key (`materials_review_answers.*`); the PDF is linked from G11 w5 and w6
  Resources (`public/g11/materials/materials-review.pdf`). OCR of the Collins chapters is in
  `Vault/03-Resources/teaching/textbook/collins-igcse-dt/extracted/` (script `extract_ocr.py`, tesseract in the conda
  env `ocr`); Paper 4 past-paper text and a question index are in `class_materials/past_papers_0445/_extracted/`.
- **G10 w7/w8 reworked (2026-10-14, NOT yet committed or pushed):** w7 is now "Symbols, Resistors & Ohm's Law": opening
  sacrificed-LED demo, symbol match cards, draw the eight symbols, resistor detective (colour code), Ohm's law, the LED
  rescue (client sheets, 7.4 V pack, clinic desks for 4 multimeters), pictionary to close. Series/parallel moved to w8 with
  the thermistor and transistor. Supply in w7 is the 7.4 V pack (2 x 18650); w8 still uses 9 V. New component
  `src/components/diagrams/CircuitSymbolsDiagram.astro` (imported in the MDX). Handouts and teacher key (LaTeX) are in
  `class_materials/10th_grade/electronics_w7/`: colour card (also on the site, `public/g10/electronics-w7/`), match cards,
  rescue sheets, `led_rescue_teacher_key.pdf` (teacher only). Vault notes and handout notes regenerated and registered.
  The colour card (side 1) also draws the 400-point breadboard (84 x 56 mm, rails continuous, 30 strips of 5 per side);
  the lesson has a 3-minute board tour at the start of the rescue. Four multimeters run as clinic desks.
  Videos: `src/components/VideoEmbed.astro` puts one YouTube video under the title of the section that teaches the topic,
  hidden behind a "Watch the video" / "Hide the video" button (youtube-nocookie, player removed on hide, "Open on YouTube"
  fallback, extra videos as small links). Used in G10 w7 (symbols, colour code, Ohm, rescue) and w8 (series/parallel,
  thermistor, divider, transistor). Titles/channels/lengths checked on the YouTube pages; content NOT reviewed by Andrés yet.
  To decide: protected cells or
  an inline fuse on each pack; whether w8 should move to the 7.4 V pack too.
- **Open items:** test each exam in exam-grader IGCSE mode; check reading ruler and read-aloud in a browser; G10 T2/T3
  still use old M labels; buy list needs pair counts and a multimeter decision; push the Vault when ready.

## 1. What it is
A **student-facing** teaching website for **Andrés Forero** ("Andy's World"),
Head of Design & Technology at **Marymount School, Medellín**. Hosts D&T class
lessons organised **Grade (10/11/12) → Term (1/2/3) → Week (1–10) → Class**. It is
Andy's own brand (not Marymount-branded). Replaces an old hand-coded site.

## 2. Stack & architecture
- **Astro 6** static site, **MDX content collections**, deployed to GitHub Pages.
- **Project page** (GitHub Pages): `astro.config.mjs` sets `site` =
  `https://WorkWebsitesMixed.github.io`, `base` = `/andys-world`. **Never hard-code
  the base** — use `src/lib/url.ts` (`url()`, `routes.*`).
- **Content model:** one `.mdx` per class in `src/content/lessons/`. **Routing is
  derived from frontmatter** (`grade`/`term`/`week`), not file path. Schema in
  `src/content.config.ts`. Convention: `grade-<n>/t<term>-w<week>.mdx`.
- **Nav is generated** from the lessons collection + `src/lib/curriculum.ts`
  (grades, terms, 10 weeks/term, per-term focus for placeholder grades).
- A missing week renders a "being prepared" placeholder automatically.
- **Drafts:** `draft: true` hides a lesson in production, shows it in `npm run dev`.

## 3. Design system & UX
- **Light is the default theme (changed 2026-08-04).** Soft blue-grey page
  (`--bg: #eef1f6`) with white cards · **deep cyan accent** (`#0a7488`, ≥4.5:1 on
  white) · Space Grotesk + Inter (self-hosted) · faint physics grid + glow. Tokens in
  `src/styles/global.css`.
- **Token structure:** `:root` holds the **light** palette; `:root[data-theme='dark']`
  and `:root[data-theme='contrast']` override it. There is deliberately **no
  `[data-theme='light']` block** — a stored `light` preference falls through to
  `:root`. The near-black surface + `#34e0ff` electric cyan is now the *dark* theme.
- **Feedback colours (`--ok`/`--warn`/`--bad`) are defined per theme** and must stay
  that way. The dark values drop to ~1.5:1 on white; the light values are each ≥5:1.
  If you add a theme, define all three.
- **Display preferences** (header "Aa Display", saved in `localStorage`, applied
  pre-paint): theme **Light / Dark / High-contrast**, text spacing **Normal /
  Roomy**, **Calm mode** (hides grid/glow/motion). New components must look right in
  all three themes.
- **Lesson sections are numbered.** `.lesson-body` sets `counter-reset: sec` and
  `Section.astro` increments it, so every `<Section>` in a lesson is numbered 1..n
  down the page (all the house-structure components render a `<Section>`). Sections
  are divided by a `border-top` spanning the column — a boundary *between* sections,
  not an underline on the heading. Section `h2` is 1.55rem against a 1.05rem `h3`;
  keep that gap, a student reported the old 1.3/1.25 step was unreadable as hierarchy.
- **Floating section navigator** (`LessonNav.astro`), scroll-spy, ≥1280px only.
- Accessibility baseline: alt text required on images, WCAG-checked contrast,
  keyboard/`prefers-reduced-motion` support.

## 4. Lesson format & component library
Locked house structure per lesson: lead hook → `Callout type="exam" id="why"`
(wrap first paper mention in `<ExamLink>`) → `KeyTerms` → `Section "The lesson"`
(drop a diagram if a technical concept fits) → `WorkedExample` → `Activity` →
`Support` → `SelfCheck` (3 Qs, each with `hint` + `explain`) → `Section "Homework &
extension"` with `Extension` → `Resources` → `Reflection`.

Components (all auto-available in MDX — **never add imports to lesson files**; see
`src/layouts/LessonLayout.astro` for the map, and **`src/content/lessons/README.md`
for the full authoring guide**):
`Goals` (auto, from frontmatter), `KeyTerms`, `WorkedExample`, `Activity`,
`SelfCheck` (formative only — instant client-side feedback, **nothing stored**;
wrong → hint, correct → explanation + lock — hardcodes `id="self-check"` in its
internal `<Section>`, so **only one per page**), `Resources`, `Reflection`,
`Callout`, `Section`, `Support` (collapsible scaffold), `Extension` (optional
stretch), `WatchSee` (curated external video links), `ExamLink`, `WeekLink`
(inline link to another week's page — e.g. a main session ↔ its paired B
session), `ProjectExamples`.
- **`Formula`** takes an optional **`terms`** array (`{symbol, meaning, unit?}`)
  rendering a "where …" definition list under the working. Added 2026-08-27 after
  Andy flagged that G11 T1 W3 used Stress and Failure Load without ever defining
  them. Any formula introducing a new quantity carries it; repeat instances inside
  a `WorkedExample` may omit it. Paired convention: a new concept or formula is
  followed by a `<Callout type="info" title="Where you'll see this">` linking it to
  something the student can go and look at today.
- **`Stations` / `Station`** — a station-rotation block, added 2026-09-09 for
  G11 T1 W4 (22 students, 2 kitchen scales, 4 stations). `Stations` derives each
  group's route from a `groups` array and publishes it as a table, because the
  minutes a rotation loses are the ones after the signal while groups work out
  where to go. `Station` carries `n`, `time`, `grouping`, `kit` and `leaveWith`,
  the last naming the artefact the student must leave holding. **G11 T1 W5 still
  fakes its six stations with `Callout type="tip" title="Station 1 — …"`** and is
  the obvious next candidate to move across.
- **`Figure`** (image + required alt) — `src` resolves through `url()`, so pass a
  path relative to `public/`, e.g. `src="images/tools/pillar-drill.jpg"`, no base
  prefix needed. Optional `credit`/`creditHref` render a linked attribution line
  under the caption — use for any openly-licensed photo (see §6 real-photo note).
- **`MoreImages`** (`term` prop) — a "see more real photos of X" link. Currently
  points at **Google Images** (`google.com/search?...&tbm=isch`), a deliberate,
  informed choice by Andy (2026-08-07) after Wikimedia's `Special:MediaSearch`
  returned empty for several multi-word queries even though Commons has matching
  content — its relevance matching doesn't handle compound tool/joint names well.
  Known tradeoff: unlike a Commons search, results aren't licence-filtered or
  moderated by us.
- **Theme-aware SVG diagrams** in `src/components/diagrams/` (15 as of
  2026-08-12): `TriangulationDiagram`, `ForcesDiagram`, `CircuitDiagram`,
  `BeamReactionsDiagram`, `StructureTypesDiagram`, `StructuralJointsDiagram`,
  `MotionTypesDiagram`, `SliderCrankDiagram`, `CamDiagram`,
  `TransistorSwitchDiagram`, `GearTrainDiagram`, `InjectionMouldingDiagram`,
  `BlowVacuumFormingDiagram`, `MetalProcessesDiagram`, `CharpyTestDiagram`,
  `QCGaugesDiagram`, `CratingDiagram`, `OrthographicViewsDiagram`,
  `IsometricCrateDiagram`. Same pattern for a new one: inline `<svg>` in a
  `<figure class="diagram">`, `title`/`desc` for a11y, CSS vars only
  (`var(--text)`, `var(--accent)`, etc.) so it recolours per theme automatically.

## 5. The coursework brief (CANONICAL — reworked June 2026)
**Open, person-first.** Students design a structural product for **a real person
they know** — no product category prescribed. Constraints are on what it must *do*
and how it's *made*:
- carry a **defined, tested load**;
- a **low-voltage switch-operated circuit** (category bound: choose switch +
  indicator; **no PICs/logic gates/PCBs/motors/sensors**; ~18 Skills-enrichment
  students may use a DC motor with an end-of-Term-2 breadboard checkpoint);
- the **make-palette** (laser sheet, timber/strip, minimal 3D print);
- fit **400 × 400 mm**, ≥150 mm one dimension; a **real finished product**.
Three launch examples (single source of truth, image-ready placeholders, in
`src/lib/project-examples.ts` · rendered by `ProjectExamples.astro`): A musician
rack · **B cyclist gear organiser (the running example in lessons)** · C collector
display. Full brief lives on the **Project
overview** page (`/grade/11/project`); the "Your IGCSE" hub (`/grade/11/igcse`)
explains Paper 1, Paper 4 and the Project.

## 6. What's done
- **Phase 0** foundation/design system · **Phase 1** exemplar · **Phase 2** **all 30
  Grade 11 lessons** (Systems & Control; Terms 1–3 × 10) + the IGCSE hub (Paper 1 /
  Paper 4 / Project pages) + curated diagrams & approved Watch/See videos ·
  **Phase 3** Grade 10 & 12 placeholder structure + authoring README ·
  **Phase 4** shipped to GitHub Pages.
- **Phase 5** architectural refactoring (zero student-facing changes):
  - **P1** MDX lesson files are now fully import-free — `routes.*` replaced by
    `route:` prop on `Resources` items and `<ExamLink>` for inline prose links.
  - **P2** Utility classes `page-narrow`, `lede`, `card-grid` extracted to
    `global.css`; duplicate scoped rules removed from four pages.
  - **P3** `DisclosureBlock.astro` base component; `Support` and `Extension` are
    thin wrappers (~10 lines each).
  - **P4** `GradeInfo.hub` data field in `curriculum.ts` drives the grade hub
    banner; hardcoded `gradeNum === 11` guard removed from `[grade].astro`.
  - **P5** `ProjectExamples` data moved to `src/lib/project-examples.ts`.
  - **P6** `--header-h: 64px` CSS token in `:root`; header height and
    `scroll-margin-top` both reference it.
  - **P7** Inter font switched from the full multi-subset import to a single
    Latin-only `@font-face` block (drops 6 unused subset declarations).
  - **P8** `<link rel="preload">` for Inter in `BaseLayout.astro` using a Vite
    `?url` import so the href matches the content-hashed filename in the CSS.
- **Textbook links (2026-06-23):** `../Curriculum/Book.pdf` (Collins IGCSE D&T,
  375 pp, image-only) split into 27 section PDFs with ghostscript (PDF page =
  book page − 1 throughout). Hosted on Google Drive (anyone-with-link; not in
  repo — copyright). 58 `href` fields added to `type: "Textbook"` resource items
  across all 29 G11 lesson MDX files. Each `📘 Textbook` entry now links directly
  to the relevant section extract. §1.5 + §1.6 share one bundled file.
  Extracts kept at `../textbook-extracts/` locally for re-use.
- **G11 T2 + T3 rewrite (2026-06-25):** All 30 G11 lessons (T2 W1–10, T3 W1–10)
  rewritten to match the canonical LaTeX schemes of work at
  `../Curriculum/Grade11_SchemeOfWork/Term{2,3}.tex`. The LaTeX source is the
  ground truth for G11; earlier MDX files had drifted. T3 W11–W20 are
  `sessionType: 'b'` (renamed from `'bonus'` 2026-08-06 — see below) — shown on
  the term page as a separate "B sessions" block (`bSessionStart()` in
  `curriculum.ts`).
- **Grade 12 T1 (2026-06-25):** 12 lessons authored from scratch (T1 W1–12).
  Week count override: `WEEKS_OVERRIDE[12][1] = 12` (later 24 — see below) in
  `curriculum.ts`.
- **Grade 10 fully populated (2026-06-25):** All 30 lessons written from
  LaTeX sources at `../Curriculum/2027/10th/LaTeX_sources/Term{1,2,3}.tex`.
  - T1 (10 lessons): Design communication, mechanisms, electronics (Firefighter Barbie).
  - T2 (10 lessons): Materials, making, OnShape CAD (Desk Organizer). Three
    graded moments: M1 Paper 1 (c)(d)(e) W7; M2 folder W8; M3 partial Paper 3 W10.
  - T3 (10 lessons): Commercial manufacturing, reverse-engineering (Water Bottle).
    M1 analysis package W6; M2 design+plan package W9; M3 full Paper 3 mock W9.
  - **G10 does not use `ExamLink`** (Paper 3 not in the route map) — exam refs
    are plain text inside `Callout` or `Section`.
  - **G10 does not use `route:` on Resources** — the Resources component hardcodes
    grade 11 in `routes[r.route](11)`. All G10 textbook links use `href:` instead.
- **Textbook links comprehensive pass (2026-06-25):** 110 changes across 57
  files (G10 T1–T3, G11 T1–T3, G12 T1). All `type: "Textbook"` items that have a
  Drive PDF now carry `href: "https://drive.google.com/open?id=..."`. Existing
  `file/d/ID/view?usp=sharing` hrefs normalised to `open?id=` format.
  Sections with no Drive PDF (§2.6 CAD, §3.8–3.9, §3.11–3.13, §5.1–5.2 etc.)
  remain as plain text labels — add hrefs when those PDFs are uploaded.

- **Textbook link audit & repair (2026-08-04):** all 139 `type: "Textbook"` items re-checked
  against the actual Drive files. 53 edits across 34 lesson files; build stayed 0/0/0.
  - **Dead link fixed:** the §1.8 Drive ID in 10 lessons was 32 chars (a dropped `E`). Correct ID
    is `1LALQ16ljZjug0gE7WVoN2HaEERnwFK-4`. Recovered via
    `curl "https://drive.google.com/embeddedfolderview?id=13ILaFGNhBhK1Ol2k_OUVbGOYx7tpiBxW"`,
    which returns plain HTML listing all 27 filenames + IDs with no auth. **Use that trick again**
    if a link breaks — the MCP Drive connector is on the personal account and cannot see these files
    (owned by `andres.forero@marymount.edu.co`), though `get_file_metadata` on a known ID works.
  - **Wrong file fixed:** four §4.4.4/.5/.7 refs in `g10/t1-w8`, `t1-w9` pointed at
    `s4-4-electronics`; repointed to `s4-4-3-switches`. Their page numbers were already correct.
  - **~30 page numbers corrected** against verified section-start pages (see the vault note for the
    full § → page table). Extracts are at `../Curriculum/2027/textbook-extracts/`.
  - **Known defect:** `s1-3-making.pdf` starts at printed p. 36, but §1.3 opens on p. 35 — that page
    is the last page of `s1-2-design-ideas.pdf`. Labels cite p. 36 deliberately. A corrected
    re-split is ready at `../Curriculum/2027/textbook-extracts/s1-3-making-FIXED.pdf`; if it is
    uploaded in place, flip the 7 §1.3 labels to p. 35.
  - `s4-2-4-structural-members.pdf` (§4.2.4, pp. 242–244) is on Drive as
    `1Gef_9F-ldqFU3wRb5XPN1_FYC2yuFzaS` but is not linked from any lesson.
  - Note: **PDF pages are image-only.** To find where a section starts, render with `pdftoppm` and
    read the page-top strips — `pdftotext` returns nothing.
  - **The 29 previously-unlinked refs are now linked too.** They were never a missing-PDF
    problem: they cited section numbers from a *different edition*. Remapped per-lesson —
    "§2.6 CAD" → §1.6 Use of technology (p. 63), "§5.2 Mechanisms" → §4.3 (p. 265),
    "§3.12/§3.13" → §3.9 Shaping (p. 204), "§2.5 Finishing" → §3.11 Finishes (p. 222),
    "§2.4 Adhesives" → §3.10 Joining and assembly (p. 210). Two "§3.11 Scale of production"
    references were **dropped** — this edition has no such section (chapter 3 ends at §3.11
    Finishes; chapter 5 is one unnumbered chapter, "The Project", p. 346, so no §5.1/§5.2).
    `g10/t3-w4` and `t3-w5` deliberately carry **both** §1.7 (p. 72) and §1.8 (p. 78) for
    product analysis — Andy will pick one later. Full table: vault note §4b.

- **Maths rendering (2026-08-04):** `remark-math` + `rehype-katex` wired into
  `astro.config.mjs`; maths compiles to static MathML + HTML at build time (no client JS,
  screen-reader accessible). `katex/dist/katex.min.css` is imported by **`LessonLayout`,
  not `BaseLayout`** — only lesson pages carry the stylesheet.
  - **`Formula.astro`** — the house component for calculations. Renders
    equation → substitution → result on labelled rows, result row in the accent wash,
    all three left-aligned on a shared baseline (that's the Paper 4 mark-scheme method).
    Props: `name?`, `equation` (required), `substitution?`, `result?`, `note?`. It calls
    `katex.renderToString` directly, since MDX props are not markdown and `$…$` would not
    be processed there. Verified in dark, light and high-contrast.
  - Inline `$…$` / display `$$…$$` work in lesson prose. Authoring rules and TeX
    conventions are in `src/content/lessons/README.md` under **Maths**.
  - Converted so far: `g11/t1-w3`, `t1-w6`, `t2-w10`, `g10/t1-w8`, `t1-w9` (12 formulas).
  - **Watch out:** `g12/t1-w1` and `t1-w7` use `$` for Excel absolute references. Those are
    all inside backticks/code fences/JS prop strings, which remark-math ignores — but never
    write a bare `$B$2` in prose or it will be parsed as maths.

- **Section separation + light-default (2026-08-04):** section `h2` step, `border-top`
  boundary rule, section numbering via CSS counter, light made the default theme
  (dark/high-contrast still one click away). Fixed a real defect on the way in: light
  never redefined `--ok`/`--warn`/`--bad`, so quiz feedback was near-invisible on white.

- **G12 B-session curriculum + bonus→B rename (2026-08-06):** G12 has a second,
  mandatory 45-min weekly class (the "B session") alongside the 90-min main class —
  same mechanism G11 T3 already used (extra week numbers appended after the main
  block via `WEEKS_OVERRIDE`/`B_SESSION_START` in `curriculum.ts`). Both were
  mislabelled "Bonus" (implying optional); renamed site-wide to "B" —
  `sessionType: 'bonus' → 'b'`, `BONUS_START → B_SESSION_START`,
  `bonusWeekStart() → bSessionStart()`, UI pill "Bonus B*n*" → "B*n*".
  - `WEEKS_OVERRIDE[12][1]` 12 → **24** (12 W sessions + 12 B sessions).
  - **B1–B7** (weeks 13–19): restored to full 45-min lessons from `Term1.tex`'s
    Socratic scripts — previously compressed into a duplicate "Theory" section
    inside each `t1-w1..w7.mdx`; that duplicate is now a one-line `<Callout>`
    pointer to the paired B session via `<WeekLink>`.
  - **B8–B12** (weeks 20–24): no scheme existed for this slot (`Term1.tex` says
    "Block B: W only"). Design decision, not restoration — mirrors what the W8–W12
    Chemistry-lab-report unit already proves LaTeX is good at (`mhchem`,
    `graphicx`, `booktabs`, `biblatex`: structured multi-page documents with
    tables/figures/citations) rather than a CV-building idea that was tried and
    dropped (a hand-built LaTeX CV template couldn't beat Andy's own Canva CV on
    one-page visual design — see the vault note for the full comparison). Students
    write a report in their own field (most are Medicine/Management-bound, a
    minority Engineering), reusing the Chemistry report's LaTeX skeleton rather
    than three separate templates.
  - Added **`WeekLink.astro`** (mirrors `ExamLink`'s pattern) for W↔B cross-links.

- **Structures/mechanics/manufacturing diagrams + real tool photos (2026-08-06/07):**
  audited G10/G11 for missing visuals — found 4 diagram components already built
  and registered but **used in zero lessons**. Built 12 total (see §4) and wired
  them into their actual teaching lessons; also sourced, downloaded and hosted 16
  openly-licensed real photos of workshop tools/equipment from Wikimedia Commons
  (`public/images/tools/`, credits in `public/images/tools/CREDITS.md`, attribution
  rendered live via `Figure`'s `credit`/`creditHref`). Verify a Commons candidate
  visually before committing to a lesson — two initial picks were wrong at a glance
  (an industrial sheet-metal laser rig for what should read as a desktop laser
  cutter; a sash-clamp search returning irrelevant scanned book pages — "bar clamp"
  found the real thing). `junior-hacksaw.jpg` was sourced but never placed — the
  term isn't actually used anywhere in the G10/G11 content, so it wasn't forced in.

- **Firefighter Barbie façade guide (2026-08-10):** `facade_guide.html`
  (self-contained dimensioned-drawing/assembly guide for the teacher-made 13
  Ember Lane façade, generated from `facade.py` — source at
  `../class_materials/10th_grade/firefighter_barbie_facade/`) hosted at
  `public/g10/firefighter-barbie/facade_guide.html` and linked as a `Resources`
  item in G10 T1 **W1** (handed out as the fixed constraint), **W2** (dimensioned
  drawings for orthographic projection), and **W10** (install/assembly
  reference) — matches the weeks the guide's own README calls out. Extended
  `Resources.astro`'s `href` to resolve relative (`public/`-rooted) paths through
  `url()`, mirroring `Figure`'s `src` handling, so a lesson can link a static
  file without an MDX import.

- **G12 T1 real past-paper links + cleanup (2026-08-10/11):** W1–W6 Resources
  now link the actual Cambridge IGCSE ICT 0417 question paper, mark scheme
  (and source files where the sitting has happened) from Drive, hosted outside
  the repo since they're copyrighted CAIE material — same approach as the
  textbook section PDFs. W3 and W6 are live mocks (2025 Oct/Nov papers); their
  source-file zips are deliberately withheld until each mock is actually sat
  (staged locally at `~/Videos/g12_past_papers/hold_until_mock_is_sat/`, with an
  MDX comment in each lesson marking where to add the link once it's done — check
  before assuming these are still pending). Once the real links were in, the old
  generic "Cambridge IGCSE ICT 0417 — Paper N past papers" placeholder row (no
  href, now a duplicate) was removed from all six weeks; the distinct skill-
  reference row in each (Excel functions, CSS, Access queries, etc.) stayed.

- **G11 T1 brief consistency fix (2026-08-11):** Week 1 stated "four fixed
  constraints" that didn't match the canonical open brief on the Project
  overview page (`src/pages/grade/11/project.astro`, §5) — a hardcoded 5 kg
  minimum load (the real brief leaves load open: "a weight you state, measure
  and test"), a fixed "two joining methods" requirement (joints are actually a
  listed design decision), a narrowed "light circuit" (canonical: light,
  indicator or similar), and it was missing two real constraints — the
  400×400mm/≥150mm footprint and the workshop material palette. Rewrote the
  constraints list, `KeyTerms`, `learningGoal`, and the `SelfCheck` question
  that graded on the old wrong answers. Also dropped "The product must support
  5 kg" from Week 1's two worked-example briefs — Week 1 teaches the
  qualitative brief (C1); a specific measured load is a specification point
  (C2, taught in Week 8), and neither brief's real items would plausibly need
  5 kg anyway. Week 3's "you must use at least two joining methods" reworded
  to state joining method is an open design decision, matching the fix above.
  **Left untouched:** the 5 kg figure used as a running worked example across
  T1 W7–W10 and T2 W1/W5 — it's derived from a measured real object (a 4.3 kg
  textbook stack, rounded up with a safety margin), not asserted as a fixed
  constraint, and stays internally consistent across those weeks. Also spotted
  but **not yet fixed**: Week 1's worked example is titled "Three radically
  different briefs" but only shows two (Brief A, Brief B), and the closing line
  "All three constraints are met" doesn't match either the old or new
  constraint count — pre-existing, unrelated to this fix.

- **G10 T1 accuracy pass + real content (2026-08-12):** started from Andy
  spotting that W1 said "the door is pre-made" — it's the **façade** that's
  pre-made, the door is the student's own design. Fixing that led to a wider
  pass on Grade 10 Term 1 (Firefighter Barbie):
  - **Real bugs found and fixed:** W10 described "pre-drilled motor-mount
    holes" that don't exist on the real built façade — it's a **T-slot
    field** (4 slots, no fixed position, deliberately open). W5's crank-vs-cam
    decision table was missing that the motor cradle holds the shaft
    **horizontal** while the door hinge is **vertical** — a cam works
    directly off the cradle, a crank has to solve that axis change itself;
    added a row + callout. W8/W9 specified a **BC547** transistor (100 mA)
    for a TT gearmotor that stalls near 700 mA — swapped to **BD139/TIP120**
    per the façade project's own README, which had flagged this as an owed
    fix. Source of truth for the physical build:
    `../class_materials/10th_grade/firefighter_barbie_facade/HANDOFF.md`.
  - **W1 gained a "Your user and context, in detail" section** (not a
    separate project-overview page like G11 has — this project is Term-1
    only) — the two users (trapped occupant vs. arriving firefighter), the
    façade's fixed-vs-open scope, and that this is a one-term practice run
    before G11's year-long Component 2.
  - **W1 rewritten as a story + simplified language, site-wide for this
    lesson (2026-08-12):** G10 is students' first year of high school. The
    project-launch section used to open with the circuit chain (thermistor →
    transistor → motor) before explaining why it matters; rewritten to lead
    with the trapped occupant and the arriving firefighter, neither able to
    open the door by hand, with technical vocabulary held for the
    constraints table. Wording simplified throughout the rest of the lesson;
    SelfCheck answers and scaffold frames left untouched (exam-accuracy
    content, not prose). See `[[g10-writing-style]]` in Claude's memory —
    this register applies to G10 specifically, not G11/G12.
  - **W2's activity gap fixed:** W1/W3/W4/W5 all had a step that produces
    real project-folder evidence; W2 was entirely generic ("the given
    object"/"the given product"). Added two project-folder tasks: an
    orthographic sketch of the student's own door leaf concept, and function
    points for the Firefighter Barbie door itself (feeding into the Week 3
    spec).
  - **Real photos added** in `public/images/g10/` (Andy's own originals, not
    Wikimedia — no `credit`/`creditHref` needed): a crating warm-up sheet
    (W1), the assembled façade (W1), an orthographic L-bracket drawing (W2),
    a rendered isometric cam disc (W3) — each placed via `Figure` next to
    the matching new SVG diagram or worked example. Sourced from Andy via
    Drive; downloaded through the Drive MCP connector (`download_file_content`
    saves oversized results to a local file automatically — read the JSON,
    `base64.b64decode` the `content` field). Converted from source PNGs to
    JPEG (quality 85) for size — ~2 MB → ~200 KB each, no visible loss on
    photo content; keep doing this for future photo uploads of scanned/
    photographed work.
  - **G11 project page (`/grade/11/project`) gained a "Real project examples
    & grade criteria" Resources section**: 3 real past-student Component 2
    projects + the official grade criteria, all hosted on Drive (files are
    30–144 MB, over GitHub's 100 MB hard limit — never put raw project PDFs
    in the repo). `Resources.astro`'s icon map gained an `Example: '📄'`
    type for this.

- **G12 T1 B-session (B1–B7) real Paper 1 links (2026-08-18):** W1–W6's
  Resources already linked real practical (Paper 2/3) papers per session
  since each sitting tests one specific skill; the B-session (theory Paper 1)
  weeks are different — every real Paper 1 sitting mixes *all* syllabus
  topics in one paper, so there's no such thing as "the networks paper."
  Fixed this properly instead of picking arbitrarily: extracted text from
  all 21 current-syllabus Paper 1 papers in
  `../class_materials/12th_grade/past_IGCSE/` (`pdftotext -layout` — these
  theory papers, unlike the image-only textbook extracts, have clean
  extractable text), keyword-scored them per B-session topic, then read the
  actual leading candidates' questions to confirm fit before picking one
  question paper + mark scheme per B-session:
  - B1 (hardware/storage/RAM-ROM): 2024 Oct/Nov 0417/12 — Q4/Q5 are input vs
    output devices, RAM vs ROM, backing storage.
  - B2 (networks): 2023 Oct/Nov 0417/11 — Q5 bridge vs router, IP address,
    routing table.
  - B3 (data/binary/file size): 2023 May/June 0417/11 — Q1 data-type MCQ
    (ISBN), file-size reduction methods. Weakest fit of the seven — none of
    the 21 papers had a dedicated binary-conversion or colour-depth
    question; this was the best available.
  - B4 (safety/security): 2025 Oct/Nov 0417/12 — Q8 pharming + prevention,
    Q10 backup benefits/drawbacks.
  - B5 (systems life cycle/software/health): 2023 Feb/March 0417/12 — Q1
    software types, Q3 documentation, Q15 direct changeover vs parallel
    running. No RSI/eye-strain content in this one; traded off against the
    stronger life-cycle/software coverage.
  - B6 (email/intranet/environment): 2023 May/June 0417/13 — strong
    intranet/BCC/email coverage.
  - B7 (full MCQ drill/final revision): 2025 Oct/Nov 0417/13 — broadest
    mixed-topic spread, picked deliberately as a different variant from B4's
    2025 Oct/Nov 0417/12 pick.
  - **Upload path note:** the Drive MCP `create_file` tool takes file
    content as an inline base64 string parameter — there is no
    file-path/streaming option, and even the smallest of these PDFs (120 KB
    → ~180K base64 chars) blows past the per-turn output limit. No
    rclone/gdrive/gcloud CLI was available locally either. Copied the 14
    chosen files into a new local `../class_materials/12th_grade/
    past_IGCSE/theory/` folder (originals untouched) and had Andy upload
    that folder himself; he pasted back 14 Drive share links, which were
    matched to filenames via `get_file_metadata` on each ID before wiring
    them in (screenshots of a Drive folder listing don't guarantee the
    pasted link order matches, so always verify by ID, not by position).
    Files ended up owned by `andres.forero@marymount.edu.co`, same account
    as the existing W1–W6 links, with the same `anyone:reader` sharing —
    confirmed via `get_file_permissions`.

## 7. Content sources (for populating more lessons)
- **Grade 11 (done):** `../Curriculum/Grade11_SchemeOfWork/Term{1,2,3}.tex`
  (each `\section{Week N}` → 90-min lesson; `\section{Bonus N}` → B session
  with `sessionType: 'b'` in frontmatter). Context in
  `../Curriculum/PLANNING_HANDOFF_Grade11_2027.md`.
- **Grade 10 (done):** `../Curriculum/2027/10th/LaTeX_sources/Term{1,2,3}.tex`
  — three projects: Firefighter Barbie (T1), Desk Organizer (T2), Water Bottle
  reverse-engineering (T3). IGCSE 0445 D&T, Materials option; Papers 1 and 3
  (no Paper 4; no ExamLink; no Resources `route:` — use `href:` only).
- **Grade 12 T1 (done):** 24 weeks (12 W main sessions + 12 B sessions,
  `WEEKS_OVERRIDE[12][1] = 24`), from `../Curriculum/2027/12th/LaTeX_sources/Term1.tex`.
  T2 and T3 still empty — not yet planned.
- **Textbook:** `../Curriculum/Book.pdf` (Collins IGCSE D&T, 375 pp, image-only).
  Section PDFs on Google Drive — see Section 6 for link format and which sections
  still need PDFs. Drive links map: see the user's canonical list in the most
  recent session notes, or grep `open?id=` in any lesson file for the 28 covered IDs.
- Old site to mine for images/quizzes: `../D&T Classes/D-T-Classes/` (+ `img/`).

## 6a. SKILLS enrichment programme (added 2026-08-23)
New top-level nav item, **`/skills`**, next to Extracurricular. SKILLS is the
optional, ungraded near-peer TA / advanced-enrichment strand for ~18 advanced
Grade 11 (Systems & Control) students — 45 min/week, before their regular
slot, 1:1 mapped to that week's regular G11 topic. Not a course like Python/
Mechatronics: every card previews and deepens the *same week's* regular G11
class, then trains the group to TA it.

- **Source docs (spec, not verbatim content):** `../Curriculum/Skills_2026-2027/
  LaTeX_sources/SKILLS_Term{1,2,3}.tex` + `SKILLS_Revision.tex`. Each source
  card is terse (Maps to / Preview / Deepen / Taste beyond / TA prep /
  Challenge / Run sheet) — used as a spec to author full lesson-depth pages
  from, per explicit user instruction ("populate the class in-depth like the
  regular ones... define every formula term, explain concepts, add diagrams").
- **Content model:** new `skills` collection in `content.config.ts` — frontmatter
  `term` ('1'|'2'|'3'|'revision'), `code` (SK1, SR1…), `order`, `mapsToWeek`,
  `title`/`hook`/`badges`, `masteryGoal`/`tutorGoal` (goal text WITHOUT the "By
  the end of the session I will" stem — `SkillsGoals.astro` adds it, mirroring
  how `learningGoal` works in the `lessons` collection). MDX body is the full
  lesson content. Files: `src/content/skills/term-<n>/sk<n>.mdx`.
- **Registry `src/lib/skills.ts`** (`SKILLS_TERMS`, parallel to `curriculum.ts`)
  holds what isn't in the content: which terms exist, term-level framing copy
  (the "at a glance" intro + TA model paragraph), and `targetGradeTerm` — which
  G11 term a term's `mapsToWeek` resolves against (all currently `= term`, but
  kept explicit since Revision may map differently later).
- **Routes** in `url.ts`: `routes.skills()`, `skillsTerm(t)`, `skillsSession(t,
  code)`. **Pages:** `/skills` (landing) → `/skills/term/[term]` (overview,
  dynamic per `SKILLS_TERMS`, at-a-glance + card grid) → `/skills/term/[term]/
  [code]` (one page per card, dynamic from the collection).
- **New `SkillsLessonLayout.astro`** mirrors `LessonLayout.astro` exactly — same
  `<LessonNav />` left-side scroll-spy menu, same MDX component library
  (`KeyTerms`/`Section`/`WorkedExample`/`Activity`/`Support`/`Extension`/
  `SelfCheck`/`Resources`/`Callout`/`Formula`/`ExamLink`/`WeekLink`/diagrams —
  registered per-diagram, not the full G10/G12 set) so a SKILLS card reads and
  behaves exactly like a regular class. New **`SkillsGoals.astro`** mirrors
  `Goals.astro` (Mastery/Tutor goal panels instead of Learning/SEL).
- **No Homework/Reflection on any SKILLS card** — explicit user instruction,
  SKILLS is enrichment, not homework-bearing. `Support` is repurposed as the
  "TA prep" tutoring-cue box; `Extension` is repurposed as "Taste beyond" —
  both used as in-session content, never inside a homework section.
- **Every `<Formula>` carries a full term-by-term glossary in its `note`**
  (symbol + meaning + units for every variable), not just the substituted
  numbers — a specific, repeated user instruction, applied retroactively to
  T1 SK1/SK2 and forward to everything after.
- **Curriculum threading across cards/terms** (deliberate, not incidental —
  this is what makes "deepen" mean something beyond restating the regular
  class): T1 SK1's engineering chain + cantilever/moment reasoning is reused
  in T1 SK3 (rebar placement), T1 SK6 (traceability, introduced here) is reused
  in T2 SK2/SK6, T1 SK3's embodied-energy formula is extended in T2 SK6
  (design-for-disassembly), T2 SK7's kerf-compensation DFM logic is reused in
  T2 SK8 (print-tolerance DFM), and T2 SK10 closes the term by running the
  full T1 SK1 chain as one connected Paper 4 Section B answer. Worked examples
  reuse the site's canonical running example (the cyclist gear organiser,
  `project-examples.ts`) wherever the numbers carry over cleanly, so a number
  introduced in one card (e.g. the 40 N / 150 mm / 6 N·m cantilever case from
  T1 SK1) reappears correctly in later cards rather than being reinvented.
- **New diagram components** (same house style as §4 — inline SVG, theme-aware
  via CSS vars, `title`+`desc` for a11y — registered in both `LessonNav`'s
  section list and `SkillsLessonLayout`'s MDX component map):
  `CantileverDiagram`, `AntiMovementJointDiagram`, `StressStrainDiagram`,
  `ReinforcedConcreteDiagram`, `KerfCompensationDiagram`,
  `PrintOrientationDiagram`. Diagrams are added only where a genuinely new
  *technical* concept needs one — the exam/process-skill cards (Paper 1
  technique, specification writing, sketching annotation, ideation) have none,
  matching how the regular curriculum itself only diagrams technical weeks.
- **T2 SK5/SK10 carry the SKILLS-only DC motor option** (mentioned in passing
  in §5's brief section, now fully authored): students who choose it at SK5
  breadboard a DC motor instead of the standard LED, explore direction/speed,
  and must get HOD sign-off on a reliable breadboard circuit at SK10 — a
  `Callout type="warn"` on both cards flags this distinctly from the graded
  exam content. Reverting to the LED circuit if not signed off still counts as
  valid C4 development evidence (a design decision, not a failure) — this is
  stated explicitly on both cards so it doesn't read as a penalty.
- **Status: Term 1 (SK1–SK8) and Term 2 (SK1–SK10) fully authored and
  deployed.** Term 3 and Revision are still placeholders — `SKILLS_TERMS`
  entries exist with `status: 'planned'`, and `/skills/term/3` /
  `/skills/term/revision` render a "not yet written" notice, same pattern as
  an un-authored grade/term elsewhere on the site.
- **Correction to a stale note in this file's earlier G11 restructure history:**
  a prior session note described a different Term 2 sequence (development →
  working-drawings → materials-testing → manufacture-moved-into-T2, etc.).
  Verified 2026-08-23 against the live `t2-w1..w10.mdx` files: they match
  `SKILLS_Term2.tex`'s week map exactly (W1 Paper 1 part a, W2 idea dev/C3,
  W3 Paper 1 part c graded M1, W4–W6 modelling/testing/development C4 + M2,
  W7–W8 CAD/CAM, W9 working drawings C5, W10 Paper 4 past paper M3) — that
  earlier restructure note was either superseded or never fully applied to
  T2. **Trust the live files over old restructure notes if they ever disagree
  again** — this file accumulates history and doesn't always get corrected
  when a plan changes.

## 7b. Extracurricular courses (added 2026-06-26)
- **Python Programming** course added at `/course/python/` with 4 sprints × 27 weeks.
- Architecture: new `sessions` content collection (`src/content/sessions/python/*.mdx`),
  `src/lib/courses.ts` (parallel to `curriculum.ts`), new route builders in `url.ts`.
- Nav: "Extracurricular" link added to header (violet, `--accent-2`), links to `/extracurricular` index.
- Session pages: lighter structure — sprint tag, week number, payoff, learning goals, code files.
- **`CodeFile.astro`** component: Shiki syntax highlighting (`github-dark` theme), no line numbers,
  **Copy button** (clipboard API copies `pre.textContent` — zero line numbers in paste),
  **Download .py** button (links to `public/python/filename`).
- All `.py` files + `sample_grades.csv` + `sample_notes.txt` live in `public/python/` (served as
  static downloads) and are read at build time via `fs.readFileSync` in the week page.
- **Mechatronics** course added at `/course/mechatronics/` — 6 blocks × 60 classes across 30 weeks.
  - Block structure (not sprint/week): `CourseInfo` is now a discriminated union `{ structure: 'sprint' | 'block' }`.
  - New `blocks` content collection (`src/content/blocks/mechatronics/block-1a.mdx` → `block-2d.mdx`).
  - Route: `/course/mechatronics/block/[blockId]` — one rich page per block with C++ code, tables, copy buttons.
  - Copy buttons on fenced code blocks injected by a client-side script in the block page (no line numbers).
  - Block 2B shows all three tracks (Pet Feeder / Smart Locker / Vending Machine) on one URL.
  - `src/pages/course/[courseId]/block/[blockId].astro` — new block page with prev/next navigation.
  - Source of truth for content: `../Curriculum/mechatronics_course/*.tex` files.

## 7c. Mechatronics Block 1A rebuild — Da Vinci Paddle Boat (added 2026-08-25)
Block 1A's original content (`block-1a.mdx`) was wrong, not just thin — it described a
generic firmware stack (old `ledcSetup`/`ledcAttachPin` API, a generic L298N H-bridge, an
ESP-NOW-first architecture) that didn't match the real board, driver, or firmware
architecture this course actually uses. Rebuilt from a complete, accurate replacement
curriculum authored in a separate Obsidian vault
(`../davinci-paddle-boat/Course/Students/`) — session-by-session content for two student
tracks (Tuesday whole-team, Thursday electronics-pair), deliberately written as scaffolded
exercises (skeleton code + `TODO`s + progressive hints), not solved code.

- **New `blockSessions` content collection** (`content.config.ts`) — one `.mdx` per
  per-session page inside a block-structured course, `track: 'tuesday' | 'thursday' |
  'shared'`, routed at `/course/[courseId]/block/[blockId]/session/[code]`. Files:
  `src/content/block-sessions/<blockId>/<code>.mdx`.
- **New `BlockSessionLayout.astro`** — same shape as `SkillsLessonLayout` (`LessonNav`,
  `KeyTerms`/`Section`/`Activity`/`WorkedExample`/`Support`/`Callout`/`Resources`/
  `Figure`/`WatchSee`), **no `SelfCheck`/`Reflection`/homework** — in-session content
  only, same SKILLS precedent (§6a). Plain copy-button script on `pre` blocks (no Shiki —
  short skeleton snippets, matching the block page's existing treatment).
- **New `SessionLink.astro`** — inline cross-links between sessions (mirrors `WeekLink`).
- 14 session pages: T1–T8 (Tuesday, whole team) and E1–E5 + E7 (Thursday, electronics
  pair — E7 badged "Reserve — only if needed," a lake-day-triggered fallback for
  Bluetooth range, not a scheduled session). Plus 4 shared reference pages: engineering
  notebook guide, notebook template, test & validation plan, troubleshooting. The
  notebook guide links two real external example notebooks (FIRST's sample guide, FTC
  Team Duct Tape's template) named in the source planning doc.
- **`block-1a.mdx` rewritten as a table of contents** — the real stack (ESP32-WROOM-32E +
  onboard SS6625E driver, Bluepad32 Xbox-controller-over-Bluetooth, ESP-NOW correctly
  demoted to reserve-only), the real weekly breakdown, links out to all 18 new pages.
- **Nothing from the vault's `Course/Teacher/` answer keys or the original Phase 0–7
  solution docs was published** — this is a public GitHub Pages site.
- The block page (`src/pages/course/[courseId]/block/[blockId].astro`) now injects
  `SessionLink` into its MDX component map (it previously took no components at all) so
  `block-1a.mdx`'s TOC links resolve.
- `npm run build`: 0 errors / 0 warnings throughout.

## 8. Open items / next steps
1. **Grader URL — DONE (2026-08-10).** `examsUrl` in `src/lib/site.ts` now points at the
   production grader (`exam-grader/grader.html?src=...` Apps Script endpoint), not the preview.
2. **Grade 12 T2 + T3** — not yet planned or authored. Placeholder stubs show
   already. Awaiting Andy's curriculum plan for those terms.
3. **Textbook links — COMPLETE (2026-08-04).** All 137 `type: "Textbook"` items resolve to
   the right file at a page inside it: 0 dead, 0 out-of-range, 0 unlinked. Nothing left to
   upload — the 27 extracts cover the whole book (printed 8–376).
4. **Media:** SVG diagrams (authored) for technical concepts where a schematic
   teaches best; real photos (Wikimedia Commons, openly licensed, credited — see §6)
   for physical tools/equipment a student has zero background with; Watch/See =
   web-searched candidates the user approves (never auto-search, never fabricate
   URLs). Never fabricate a photo of a real person or claim a generated image is
   real. **G10/G11 audit done (2026-08-06/07)** — structures, mechanics, circuits,
   manufacturing processes and testing equipment all now have a diagram or photo;
   materials (MDF/acrylic/plywood/etc.) were deliberately deprioritised since
   students handle them physically most weeks. Not yet audited: G12.
5. **CI nicety:** deploy workflow actions log a "Node 20 deprecated" warning — bump
   `actions/checkout`, `setup-node`, `upload-pages-artifact` versions sometime.
6. **About page — built, NOT pushed.** `src/pages/about.astro`, `public/about/`,
   the footer link (`Footer.astro`) and the `about` route (`url.ts`) are complete
   and committed-ready but deliberately held out of every push so far — Andy
   wants to decide separately when it goes live. Check `git status` before
   assuming a "push everything" instruction includes it; ask if unclear.
7. **GitHub Actions/Pages outages happen and look like your fault.** Hit one
   2026-08-06: `git push` succeeded but the deploy workflow failed at job setup
   ("Service Unavailable" resolving action images) and later hung in "waiting"
   indefinitely — not a code problem. Check
   `curl -s https://www.githubstatus.com/api/v2/summary.json` before assuming a
   broken push or a broken workflow; retrying mid-outage just repeats the same
   failure. A `git push` succeeding does **not** mean the Pages deploy ran —
   they're separate steps; check `gh run list` too.
8. **SKILLS Term 3 + Revision — not yet built.** Term 1 (SK1–SK8) and Term 2
   (SK1–SK10) are done (see §6a). Term 3 and Revision cards exist as
   `status: 'planned'` placeholders in `SKILLS_TERMS` (`src/lib/skills.ts`) —
   source content is in `../Curriculum/Skills_2026-2027/LaTeX_sources/
   SKILLS_Term3.tex` and `SKILLS_Revision.tex`, same terse-spec-to-full-lesson
   process as T1/T2. Before starting: T3's regular G11 curriculum is entirely
   exam revision (per §7's restructure), so check the live `t3-w1..w10.mdx`
   files against `SKILLS_Term3.tex`'s week map first, the same way §6a's
   correction had to for T2 — don't assume the LaTeX doc's week-to-topic
   table is current without checking.
9. **MDX bare `{...}` outside a code span breaks the build.** Hit this twice —
   once from `Table~\ref{...}` in prose, once from a `<style>` block with real
   CSS braces (`{ display: grid; }`). MDX parses any `{...}` in body content as a
   JS expression, code fences and inline `` `code` `` spans excepted. Wrap
   LaTeX-ish snippets in backticks; for layout, use inline `style="..."`
   attributes on a `<div>` instead of a `<style>` block in lesson MDX.

## 9. Working style (the user's established preference)
**Discuss before implementing** on significant decisions: propose + recommend, get
an explicit go-ahead, then build; review phase-by-phase. The user likes
conversational discussion over multiple-choice prompts. Honest reality-checks are
valued over yes-man agreement.
