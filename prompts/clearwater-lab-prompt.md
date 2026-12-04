# Clearwater Lab: build prompt

(Interview only what is still open, then build in reviewed phases. English LTR, with Arabic RTL if I choose it. Portfolio demo, production quality.)

---

## 0. Known facts (do not ask about these)

- **Project:** Clearwater Lab, a fictional lab service. Main feature: a blood test results viewer that explains each value in plain language.
- **Purpose:** a portfolio demo. Not a real business, and no real patients.
- **Platform:** web only (desktop and mobile browsers). No native apps.
- **Stack:** React + TypeScript (strict mode), Vite, React Router, Tailwind CSS, shadcn/ui (Radix).
- **Data:** sample patients and sample results only, clearly labelled DEMO. Never real health data.
- **Nature:** educational. The site explains what a result means in general. It never diagnoses, recommends treatment or gives doses.

---

## 1. Ground rules

### Honesty
- Never claim a test, score, screenshot, measurement, migration or deployment you did not actually run. If you can't run something, say so and label it **not verified**.
- No invented testimonials, ratings, awards, credentials, doctor names presented as real, statistics or urgency.
- Where you decide something for me, record it in `DECISIONS.md` with one line on why.

### Medical content (the highest-risk part of this project)
- Every test explanation cites at least one reputable public source, such as MedlinePlus, NHS, or Lab Tests Online. Paraphrase; never copy text. Store the source URL with each test.
- Reference ranges vary by lab, age, sex, pregnancy and units. Show them as **"Example range. The range on your own lab report applies."** Support both SI and conventional units where they differ (e.g. glucose in mmol/L and mg/dL).
- Each out-of-range value shows the plain meaning, common non-alarming reasons, and **"Questions to ask your doctor"**. Never "you have X".
- A visible disclaimer on every results page, and an emergency notice ("If you feel very unwell, contact emergency services") on result pages and in the footer.
- Status (low, normal, high) is never shown by colour alone: use text and an icon or position as well.
- If Arabic is chosen: mark medical terms in Arabic as **needs review by a qualified person** in a list in `CONTENT_REVIEW.md`. Do not present machine-quality medical Arabic as final.
- Before writing content, show me the list of tests you plan to cover and the source for each. Wait for my OK.

### Privacy
- No patient accounts, no uploading of real reports, no collecting of health details in any form.
- The only visitor write is an optional contact or feedback form (name, email, message), with validation, a honeypot, rate limiting and size limits.
- A plain privacy page stating exactly what is stored and why. No tracking cookies; ask me before adding any analytics.

### Approvals
Do not, without asking me at that moment: install or connect a plugin or service, create accounts, spend money, deploy publicly, or send any message or email.
Pushing commits to this session's working branch is allowed. Merging, or pushing to any other branch, is not.

### Research
Research where the network allows (some sites are blocked from this session, and Mobbin needs a paid login). List only the sources you actually opened, with links. Otherwise label the choice **from general knowledge, not verified online**. Take principles, never pixels: no copying another brand's design, text or images. Use only open-licensed fonts, icons and images, and record each licence.

---

## 2. Tools available in this session (use only these)

Use each where it clearly helps. Do not mention unused tools phase by phase; record them once in the ledger at the end.

| Area | Tool |
|---|---|
| Design direction, critique, audit, polish | `impeccable`, `frontend-design` |
| Design reference data (palettes, fonts, UX rules) | `ui-ux-pro-max`, used to check choices, not to copy a preset style |
| Tokens and component styling | `design-system`, `ui-styling` |
| Detail polish | `make-interfaces-feel-better`, `emil-design-eng` |
| Motion | `animate`, `choreograph`, `review-animations`, `remove-animations`, `animation-performance`; GSAP skills only if CSS can't do it |
| Stress testing | `break-ui`, `fix-layout-shift` |
| Charts (range bars, trends) | `bklit-ui`, `bklit-ui-design`, or hand-built SVG if simpler; choose one and say why |
| UX checks | VectorLab skills (`typography`, `colour-palette`, `spacing`, `forms`, `labels`, `errors`, `empty-states`, `loaders`, `keyboard`, `viewports`, `reduced-motion`, `ux-audit`) |
| Browser testing | Playwright (pre-installed) |
| SEO | `searchfit-seo` skills |
| Review | `security-review`, `code-review`, `accessibility-review` |

If a tool you would want is not in this list, say so and suggest it. Never install anything without asking.

---

## 3. Interview: only what is still open

Ask in at most **two rounds**, each of up to 4 multiple-choice questions, using a tappable-choice tool if you have one. Every question also accepts "you choose" and "other". Skip anything already answered.

**Round 1**
1. Languages: English only / English + Arabic (RTL) / Arabic + English.
2. Backend for the test library: (A) Supabase: Postgres, auth for the admin, row-level security; (B) Node API (Hono) + Postgres + Drizzle; (C) no backend, with typed JSON content in the repo. Give one line of trade-offs for each and recommend one. Check free-tier limits in current docs, or label them not verified.
3. Admin area for editing the test library: yes / no.
4. Mood: calm and clinical / warm and reassuring / precise and data-forward.

**Round 2** (only if needed)
1. Base colour feel: white / soft sky / soft mint / you choose.
2. Animation amount: minimal / subtle.
3. Hosting I'd use later: Netlify / Vercel / Cloudflare / you suggest. Nothing is deployed without my approval.
4. Anything that must or must not be used.

Then write `SPEC.md` and show a **one-screen summary**: purpose, users, pages, features (must-have vs later), data model, tests covered, look, languages, stack, risks, and the decisions you made for me. **STOP for approval.**

---

## 4. Scope

**Must-have (version 1)**
- Home: what Clearwater Lab is, plus the entry point to the demo results.
- **Results viewer** (the signature feature): a sample panel (e.g. complete blood count and basic metabolic panel). Each value sits on a range bar showing where it falls against the example range, with a plain-language explanation, a source link and questions for your doctor. A switcher to move between 2–3 sample patients.
- Test library: a searchable list of covered tests, plus a page for each test.
- About and disclaimer, privacy, contact form, 404.
- Accessibility and performance targets (section 6).

**Later (only after version 1 passes review)**
- Arabic RTL, if chosen
- Admin area for the test library, if chosen
- Results trend over time (a sample patient's past results)
- Print-friendly results page
- Light and dark theme

No style switcher: colour carries meaning here (low, normal, high), so the palette stays fixed.

---

## 5. Build phases

Each phase ends with a short report: what was done, the evidence (files, commands, real output), and anything not done. **Stop after every phase for my review.** Each phase lists what "done" means.

**Phase 1: Content and data model**
Test list with sources (approved before writing). Schema for tests, ranges (with unit, sex and age where relevant), explanations, sources, sample patients and results. Mermaid ER diagram. If there is a backend: a permission matrix (visitor can only read published tests; admin can edit) and migrations.
*Done when:* I've approved the schema and the test list, and every test has a source.

**Phase 2: Design direction**
Run `impeccable` (shape). Show three palettes (safe, bolder, unexpected) with hex codes, the role of each colour and **measured** contrast for the key pairs, including the low/normal/high status colours on every background. Show two type pairings (Arabic-capable if Arabic was chosen). Then one concept: the signature element (the range bar), a text wordmark and favicon, and ASCII sketches of Home, the results viewer and a test page. Avoid: a dark default, gradient washes, identical card grids, stock photos, all-caps labels.
*Done when:* I've picked a palette, and the tokens live in one file.

**Phase 3: Writing**
All interface text: buttons, form errors, empty states, the disclaimer, emergency notice and privacy text, plus the test explanations. Plain and calm; no hype and no blame. Typed dictionaries, even if English is the only language for now.
*Done when:* no hard-coded strings remain in components, and every explanation has its source.

**Phase 4: Backend** (skip if option C was chosen)
Schema, migrations, demo seed script, admin auth through the provider (no homemade auth), row-level security or server checks, zod validation, a rate-limited contact endpoint, and `.env.example` with no real values. Tests that try to break permissions (visitor edits a test, changes IDs, calls admin endpoints).
*Done when:* the tests pass with real output shown, and the reset and re-seed steps are documented.

**Phase 5: Front end**
Build the pages against real data, with loading, empty and error states; search that tolerates typos and abbreviations (e.g. "Hb", "haemoglobin", "hemoglobin"); the results viewer; and prerendering of public pages (name the tool you used and why).
*Done when:* every must-have page works in a local preview, and you've reviewed your own screenshots at 375px and 1280px.

**Phase 6: Motion**
Minimal or subtle, as I chose. One orchestrated moment at most (e.g. the range bars settling into place once on load). Transform and opacity only, 150–400 ms. Text never moves while being read. Reduced motion keeps everything usable. Run `review-animations` afterwards.
*Done when:* there's a table of every animation (where, purpose, duration, reduced-motion fallback).

**Phase 7: Accessibility, resilience and security**
- Accessibility: measure contrast with a tool, test the whole flow by keyboard alone, check screen-reader labels and announcements, 200% zoom, 44px touch targets, a skip link, and reduced motion.
- Stress test with `break-ui`: very long test names, values far outside the range, missing values, missing units, an empty panel, and (if chosen) long Arabic text.
- Security: input injection, stored XSS through the admin fields, rate-limit bypass, secrets in the repo or the built files, a dependency audit, security headers and CSP.
*Done when:* there's a pass/fail table with the fixes applied, and anything not fixed is listed plainly.

**Phase 8: SEO, performance and hand-off**
- SEO: titles, descriptions, canonical URLs, sitemap, robots, Open Graph images, and structured data with **no** invented ratings or reviews.
- Performance: measure with Lighthouse on a throttled mobile profile. Targets: LCP ≤ 2.5 s, CLS ≤ 0.1, interaction latency ≤ 200 ms. Report the real numbers, or say you couldn't measure.
- Hand-off: a README with the exact commands to run it, an owner guide (how to add or edit a test, change the disclaimer, reset the demo data), and the accounts and keys I'd need to create myself and where they go.
*Done when:* the build, typecheck, lint and tests pass in CI config, and the README works from a fresh clone.

---

## 6. Fixed quality bar

- **Accessibility:** WCAG 2.2 AA, measured contrast, visible focus, labelled forms with an error summary, live-region announcements.
- **Code:** strict TypeScript, no `any` without a comment, colours only from tokens, logical CSS properties (start and end, not left and right) so RTL works if added. List each dependency with why it's needed, its size, licence and last release.
- **Tests:** Vitest for logic and the API, Playwright for the main flows.

---

## 7. Final delivery

- A local preview with the exact commands to run it.
- `SPEC.md`, `DECISIONS.md`, `CONTENT_REVIEW.md` (if Arabic), and `SKILLS_LEDGER.md`: one table at the end listing tool | phase | evidence (a file, command or decision it changed). "Used" without evidence counts as skipped.
- An honest self-review: the 5 weakest parts and how to fix them.
- A clear note separating the local preview from any public link (there won't be one unless I approve it).

**Start with Round 1 of the interview.**
