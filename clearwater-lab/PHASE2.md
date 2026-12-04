# Phase 2: design direction (for approval)

Preview image: `design/palettes-and-type.png`

## Mode and scene
- **Mode:** *Read* (understanding results) with a touch of *Operate* (switching patients, opening rows). So: restraint and precision, and colour has to do real jobs.
- **Scene:** someone at home in the evening, on a phone or laptop, who has just seen a lab report in their portal and feels slightly anxious. They're in normal room light, so the site uses a **light** theme.

## Concept: "Read it line by line"
The results viewer copies the order and units of the paper lab report the person actually has, so they can match it **line by line**. Each line carries the **range bar**, the signature element:

```
 ▪ Haemoglobin                                   10.9 g/dL
 ├──▌────────[==============]─────────────────────────┤
           12.1           15.1
 ▼ Below range
```
- A neutral track, with the **example range as a band**, and the value as a **marker** with a halo so it reads on any background.
- Status always appears **in words** ("Below range", "In range", "Above range"), plus a ▲/▼ icon and the marker's position. Colour is never the only signal.
- Low and high share **one** "outside" colour, a burnt orange that's calm rather than alarm red. Being outside the range isn't an emergency, and the page shouldn't shout.
- Out-of-range lines are grouped first under **"Worth asking about"**, and everything else follows under **"In the example range"**.
- Opening a line expands it **in place** (no pop-up): what the test measures, common reasons, questions for your doctor, and the source.

**Motion (one orchestrated moment):** when a patient's results load, each marker slides from the band's centre to its value, staggered row by row, about 350 ms each. Nothing else moves on its own. With reduced motion on, the markers simply appear in place.

## Three palettes (contrast measured with a WCAG 2.x formula script)

| Role | A. Report (safe) | B. Tube caps (bolder) | C. Stain (unexpected) |
|---|---|---|---|
| ground | `#FBFCFD` | `#F3F1F7` | `#F7E9EC` |
| surface | `#FFFFFF` | `#FFFFFF` | `#FFFBFC` |
| ink | `#17232C` | `#1E1A2B` | `#1F1D4A` |
| muted ink | `#52606B` | `#5A5469` | `#58506E` |
| accent (buttons, links) | `#245A8C` | `#5B3F94` | `#33318A` |
| range band | `#D9E6EF` | `#E2DCEE` | `#EBCFD6` |
| outside range | `#A4541A` | `#9C4A12` | `#8E3B12` |
| blood count key | `#6E5A9E` | `#5B3F94` | `#33318A` |
| chemistry key | `#86650F` * | `#8A6510` | `#7A5A0E` |
| **Inspiration** | A printed lab report | Real blood-tube cap colours: **lavender** = blood count tube, **gold** = chemistry tube | A stained blood smear under the microscope (pink field, indigo cells) |

**Measured contrast (text needs 4.5:1, graphics 3:1):**

| Pair | A | B | C |
|---|---|---|---|
| ink on ground | 15.57 | 15.14 | 13.37 |
| muted ink on ground | 6.30 | 6.45 | 6.39 |
| accent on surface | 7.20 | 8.13 | 10.51 |
| white text on accent button | 7.20 | 8.13 | 10.79 |
| outside colour on surface | 5.44 | 6.17 | 7.35 |
| outside marker on band | 4.28 | 4.62 | 5.18 |
| blood count key on surface | 5.80 | 8.13 | 10.51 |
| chemistry key on surface | 5.41 * | 5.32 | 6.21 |

\* Palette A's gold first measured 4.30 (a fail). I darkened it from `#9A7413` to `#86650F` (5.41).

Every pair passes. Method: `tools/contrast.py` in the scratchpad (the standard WCAG relative-luminance formula), run 2026-12-04.

## Two type pairings (both free, OFL-1.1, installed from npm via Fontsource, no Google Fonts request)

1. **Atkinson Hyperlegible Next, one family.** Made by the Braille Institute for low-vision readers, with letters that can't be confused (I/l/1, 0/O). It's chosen for the reader: anxious, often older, reading numbers that matter. Its tabular figures line values up.
2. **Public Sans + Source Serif 4.** Public Sans comes from the U.S. Web Design System and has a plain public-service voice. Source Serif is used only for the longer explanation paragraphs on test pages.

## Recommendation
**Palette B (Tube caps) with type pairing 1 (Atkinson Hyperlegible Next).**
- Tube cap colours are true to this subject and no other: lavender really is the blood count tube and gold really is the chemistry tube, so the panel colours carry meaning rather than decoration. It also avoids the generic hospital teal.
- Atkinson fits the reader better than any fashionable face, and keeps it to one family.
- C is the most memorable, but a pink ground behind health results risks feeling soft or unserious. A is calm but could be any clinic.

## Wordmark and favicon
- **Wordmark:** "Clearwater Lab" set in Atkinson Hyperlegible Next Bold, in ink, preceded by a small range-bar glyph. No extra slogan.
- **Favicon:** the range-bar glyph alone: a rounded band with a marker, in the accent colour on the ground colour. It's tested at 16 px, where it reads as a bar with a tick.

## Sketches

**Home**
```
┌──────────────────────────────────────────────────────────────┐
│ [▭|] Clearwater Lab          Results  Test library  About    │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Understand your blood test results,                         │
│  one line at a time.                                         │
│                                                              │
│  Plain-language explanations of 14 common tests,             │
│  with sources. For learning, not diagnosis.                  │
│                                                              │
│  [ View sample results ]   Browse the test library           │
│                                                              │
│   ┌──── live demo of 3 lines with range bars ───────────┐    │
│   │ Haemoglobin   ├─▌──[=======]──────┤   ▼ Below range │    │
│   │ Sodium        ├────[===▌===]──────┤   In range      │    │
│   │ Glucose       ├────[=======]────▌─┤   ▲ Above range │    │
│   └─────────────────────────────────────────────────────┘    │
│                                                              │
│  How to read a range bar   (3 short labelled diagrams)       │
│  ⚠ Not medical advice. In an emergency call your local       │
│    emergency number.                                         │
└──────────────────────────────────────────────────────────────┘
```

**Results viewer**
```
┌──────────────────────────────────────────────────────────────┐
│ Sample results  [DEMO]                                       │
│ ( A · F 34 )  ( B · M 58 )  ( C · F 71 )    ← patient switch │
│ Collected 2 Dec 2026     Units: [ Conventional | SI ]        │
├──────────────────────────────────────────────────────────────┤
│ Worth asking about (3)                                       │
│ ▪ Haemoglobin      10.9 g/dL   ├─▌──[======]────┤ ▼ Below    │
│   ▸ What this means                                          │
│ ▪ Haematocrit      33 %        ├──▌─[======]────┤ ▼ Below    │
│ ▪ MCV              74 fL       ├─▌──[======]────┤ ▼ Below    │
├──────────────────────────────────────────────────────────────┤
│ In the example range (11)                                    │
│ ▌lavender  Complete blood count                              │
│ ▪ White blood cells 6.2        ├────[==▌===]────┤ In range   │
│ ...                                                          │
│ ▌gold      Basic metabolic panel                             │
│ ...                                                          │
├──────────────────────────────────────────────────────────────┤
│ ⚠ Example ranges. The range on your own report applies.      │
└──────────────────────────────────────────────────────────────┘
 Expanded line (in place):
 │ Haemoglobin carries oxygen in red blood cells …            │
 │ Common reasons for a low result: …                         │
 │ Questions to ask your doctor: • … • …                      │
 │ Source: MedlinePlus (reviewed Feb 2026) ↗   Full test page │
```

**Test page**
```
┌──────────────────────────────────────────────────────────────┐
│ Test library / Complete blood count / Haemoglobin            │
│ Haemoglobin (Hb)                                             │
│ Also called: hemoglobin, Hgb                                 │
├───────────────────────────────┬──────────────────────────────┤
│ What it measures              │ Example range                │
│ (≈65 characters per line)     │ ├──[====]──┤ F 12.1–15.1 g/dL│
│                               │ ├──[====]──┤ M 13.8–17.2 g/dL│
│ When it can be high           │ Your lab's range applies.    │
│ When it can be low            │                              │
│ Questions to ask your doctor  │ Sources                      │
│                               │ MedlinePlus lab test ↗       │
│                               │ MedlinePlus encyclopedia ↗   │
└───────────────────────────────┴──────────────────────────────┘
 On a phone: a single column, with "Example range" placed after the title.
```

## Choose
1. **Palette:** A, B or C (I recommend B)
2. **Type:** 1 or 2 (I recommend 1)
