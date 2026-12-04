# Clearwater Lab: spec (draft for approval)

## Purpose
A portfolio demo of a fictional lab service. Its signature feature is a **results viewer** that explains blood test results in plain, calm language. It is educational only: it never diagnoses, recommends treatment or gives doses.

## Users
| User | Goal |
|---|---|
| Visitor with a lab report | Understand what each value measures and what "high" or "low" can generally mean, and what to ask their doctor |
| Curious learner | Browse the test library |
| Portfolio reviewer | See design and engineering quality |

There are no logins, no accounts and no admin area in version 1.

## Pages (version 1)
| Route | Page | Pattern |
|---|---|---|
| `/` | Home: what Clearwater Lab is, and the entry point to the demo results | Landing |
| `/results` | **Results viewer**: 3 sample patients, panels grouped by test type, a range bar per value | Detail / report |
| `/tests` | Test library: search plus a grouped list | List |
| `/tests/:slug` | Test page: what it measures, example range, reasons for high or low, questions to ask, sources | Detail |
| `/about` | About the demo, plus the full disclaimer | Content |
| `/privacy` | What is stored (nothing beyond the contact form, which is not sent anywhere in the demo) | Content |
| `/contact` | Contact form, validated in the browser. Demo only: shows "Message ready" and sends nothing | Form |
| `*` | 404 | — |

## Tests covered (to be approved in Phase 1, with a source per test)
- **Complete blood count:** haemoglobin, haematocrit, red cells, white cells, platelets, MCV
- **Basic metabolic panel:** glucose (fasting), sodium, potassium, chloride, bicarbonate, urea (BUN), creatinine, calcium

That makes 14 tests. Proposed sources: MedlinePlus (US National Library of Medicine), plus the NHS where useful. Every explanation is paraphrased, and each test stores its source URL.

## Data model (typed JSON / TypeScript in the repo)
```
Test        { slug, name, aliases[], panel, measures, units: {si, conventional, factor},
              ranges: Range[], whenHigh[], whenLow[], askYourDoctor[], sources: Source[] }
Range       { low, high, unit, sex?: 'female'|'male', ageMin?, ageMax?, note }
Source      { title, publisher, url, accessed }
Patient     { id, label (e.g. "Sample patient A"), sex, age, collectedOn, DEMO: true }
Result      { patientId, testSlug, value, unit, flag: 'low'|'normal'|'high' (computed, not stored) }
```
Flags are computed from the value and the matching range, so they can't go stale.

## Main flow
Home → "View sample results" → pick a sample patient → scan the range bars (anything out of range is listed first) → open a value for its explanation and questions → "Read more" goes to the test page → sources.

## Look
- **Mood:** calm and clinical, clearly medical, but not the generic hospital teal.
- **Signature element:** the range bar. Each value is placed against its example range, with the status shown in words and position, not colour alone.
- **Motion:** noticeable but secondary. One orchestrated moment (the range bars settle into place when results load), plus small feedback on clicks. Everything works with reduced motion.
- **Design switcher:** a "Design" button in the header lets visitors change colour (Report, Tube caps, Stain), font (Hyperlegible, or Public Sans + Serif) and text size. The choice is saved in their browser. See Decision 19.
- **Language:** English only. CSS uses logical start/end properties so Arabic can be added later.

## Stack
React 19 + TypeScript (strict), Vite, React Router, Tailwind CSS v4, shadcn/ui (Radix) where a component is really needed, Vitest, and Playwright. Public pages are prerendered to static HTML so deep links and link previews work on GitHub Pages. The exact tool is decided in Phase 5 and recorded in DECISIONS.md.

## Hosting (later, only with your approval)
GitHub Pages from this repository, which is public, so Pages is free. Vite is configured with the `/uidesigntest1forclaude/` base path. Deployment would use a GitHub Actions workflow, which needs your OK and Pages switched on in the repo settings.

## Must-have vs later
- **Must-have:** all pages above, the results viewer, search with aliases (Hb / haemoglobin / hemoglobin), disclaimers, accessibility (WCAG 2.2 AA), performance targets.
- **Later:** Arabic RTL, admin area, a results trend over time, a print view, dark theme.

## Risks
1. **Medical accuracy:** ranges vary by lab, age and sex. Mitigation: label every range an "example range", cite a source for each, and get your approval of the test list.
2. **Being mistaken for real advice:** mitigation: a disclaimer on every results and test page, an emergency notice, and DEMO labels on patients.
3. **Colour-only status:** mitigation: text labels and marker position alongside colour, with contrast measured.
4. **GitHub Pages deep links:** mitigation: prerendered HTML for each route, plus a 404 fallback.

## Decisions made for you
See `DECISIONS.md`.
