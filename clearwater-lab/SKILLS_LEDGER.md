# Skills ledger

"Used" means there is evidence: a file it changed, a command, or a decision it altered.

| Phase | Skill | Used / skipped | Evidence | What it changed |
|---|---|---|---|---|
| Plan | frontend-design | Used (early) | Loaded at session start | Anti-generic rules: no cream/terracotta, no all-caps labels, no identical card grids |
| Design | impeccable (shape) | Used | Read `reference/shape.md`, `new-work.md` §2–4 | Read/Operate mode → restrained colour; light theme from the use scene; banned default fonts |
| Design | impeccable launcher / concept-seed | Skipped | Downloads a binary; not approved | — |
| Build | impeccable (craft-floor) | Used | Read `reference/craft-floor.md` | ▲▼ glyphs → SVG icons (`Icons.tsx`); no side-stripe boxes; themed selection, caret, scrollbar, underline offset (`index.css`) |
| Tokens | design-system | Used | `site/src/index.css` | Three layers: primitive → semantic → component (`--rangebar-*`, `--button-*`); palettes switch via `data-palette` |
| Tokens | ui-ux-pro-max | Used as a check | `search.py "medical lab test results…" --design-system` | Its pick (clinical blue + green + red, Figtree) rejected as the generic default; adopted its checklist: SVG icons, test at 768/1024 |
| Build | make-interfaces-feel-better | Used | `.press` scale 0.96, no `transition: all`, ≥44px hit areas, tabular numbers, `text-wrap: balance/pretty`, concentric radii (panel 16 / options 8) | Interaction details across components |
| Build | emil-design-eng | Used | `--ease-out: cubic-bezier(0.23,1,0.32,1)`; popover `transform-origin: top right` + `@starting-style`; hover gated by `hover-fine` variant | Popover and press feel |
| Motion | choreograph | Used | Timeline in chat; `.settle` keyframe with shrinking delays (0, 46, 83 … ≤230ms); `key={patient.id}` only | Lead = out-of-range markers; units switch does not replay; reduced motion → no movement (verified: `animation-name: none`) |
| Motion | review-animations | Blocked | Skill can only be run by the user (`/review-animations`) | — |
| Review | break-ui | Used | `content/fixtures.dev.ts`, `components/DevDataToggle.tsx`, screenshots at 1280 / 320 / 200% zoom | Findings reported; fixes waiting for approval |
| — | gsap-* | Skipped | CSS handled the one authored motion | — |
| — | bklit-ui | Skipped | Range bar is hand-built SVG/CSS; no charts needed | — |
| — | ui-styling | Partly | Tailwind v4 utilities from tokens; shadcn components not needed (no complex widgets) | — |
| Review | break-ui (fix all) | Used | `ResultRow.tsx`, `Results.tsx`, `RangeBar.tsx`, `Status.tsx`, `logic.ts`; re-verified demo / worst / empty at 1280 and 320 | Missing results → "Not reported" group; honest counts; `1,284` formatting; « » cap and "far outside the range" for off-scale values |
| Review | Keyboard / target-size pass (Playwright) | Used | `tools/a11y.cjs` run on the production build | Two links raised to 44px; per-page titles (`useTitle.ts`) |
| Review | impeccable critique / audit (full) | Not run | Needs the impeccable launcher (downloads a binary) | — |
