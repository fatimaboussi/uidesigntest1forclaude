# Decisions

| # | Decision | Why |
|---|---|---|
| 1 | English only for v1; logical CSS properties throughout | Your choice; keeps Arabic possible later without a rewrite |
| 2 | No backend: typed content in the repo | Your choice; nothing to host or secure, and fits GitHub Pages |
| 3 | No admin area in v1 | Your choice; tests are edited in code |
| 4 | Mood: calm and clinical | Your choice |
| 5 | Palette: I propose three in Phase 2, avoiding generic hospital teal | You asked for "something medical", leaving the details to me |
| 6 | Motion: one load moment plus click feedback | You said "it shows but isn't the main thing" |
| 7 | Hosting: GitHub Pages, base path `/uidesigntest1forclaude/` | Your choice; the repo is public, so Pages is free |
| 8 | No tool constraints | No preference given after the explanation |
| 9 | Contact form sends nothing (demo) and says "Message ready" | There is no backend, and no message may be sent without approval |
| 10 | 14 tests from the CBC and basic metabolic panel | These are the most common panels on a routine report |
| 11 | Flags computed from value and range, never stored | Prevents stale or wrong flags |
| 12 | Ranges from MedlinePlus Medical Encyclopedia; explanations from MedlinePlus lab-test pages | Lab-test pages mostly give no numbers; encyclopedia pages do. Same publisher, both read 2026-12-04 |
| 13 | BUN SI value converted by us (×0.357) and labelled "converted" | Source gives mg/dL only |
| 14 | New personal environment "uidesigntest1forclaude" allowing medlineplus.gov and www.nhs.uk | Default network blocked the sources; you approved the change |
| 15 | impeccable's launcher not run (it downloads a binary); its written playbooks followed by hand | You hadn't approved running downloaded programs |
| 16 | Light theme | Scene: at home, ordinary room light, checking a portal result |
| 17 | One "outside" colour for both low and high, burnt orange not red | Out of range is not an emergency; direction shown by words, icon and position |
| 18 | Fonts self-hosted via Fontsource npm packages (OFL-1.1) | No third-party font requests; licence recorded |
| 19 | **Design switcher added** (colour A/B/C, font 1/2, text size standard/larger), saved in the browser | You asked for it. Safe because every palette passes contrast and low/high always carry words and ▲/▼, so meaning never depends on colour. Replaces the prompt's "no style switcher" |
| 20 | Three more palettes: Scrubs (surgical green), Ward (navy and linen), Night (dark) | You asked for more decent medical themes. All pairs measured (`tools/contrast2.py`), all pass AA; Night uses black-tinted shadows and `color-scheme: dark` |
