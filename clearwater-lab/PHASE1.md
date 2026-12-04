# Phase 1: content and data model (for approval)

## 1. Test list with sources

All ranges below were read from MedlinePlus (U.S. National Library of Medicine) on 2026-12-04. Each test cites two pages: the **lab test page** (what the test measures and why high or low happens) and the **encyclopedia page** (the example normal range). The site paraphrases them and never copies text.

Every range is shown on the site as **"Example range. The range on your own lab report applies."** These are adult ranges.

### Complete blood count (CBC)

| Test | Example range (conventional) | SI | Lab test page | Range page (reviewed) |
|---|---|---|---|---|
| Haemoglobin (Hb) | M 13.8–17.2 g/dL · F 12.1–15.1 g/dL | M 138–172 g/L · F 121–151 g/L | [hemoglobin-test](https://medlineplus.gov/lab-tests/hemoglobin-test/) | [003645](https://medlineplus.gov/ency/article/003645.htm) (2/27/2026) |
| Haematocrit (Hct) | M 37–48% · F 34–43% | same | [hematocrit-test](https://medlineplus.gov/lab-tests/hematocrit-test/) | [003646](https://medlineplus.gov/ency/article/003646.htm) (2/27/2026) |
| Red blood cells (RBC) | M 4.2–5.7 · F 3.8–5.1 million/mcL | ×10¹²/L, same numbers | [red-blood-cell-rbc-count](https://medlineplus.gov/lab-tests/red-blood-cell-rbc-count/) | [003644](https://medlineplus.gov/ency/article/003644.htm) (2/27/2026) |
| White blood cells (WBC) | 4,500–11,000 /mcL | 4.5–11.0 ×10⁹/L | [white-blood-count-wbc](https://medlineplus.gov/lab-tests/white-blood-count-wbc/) | [003643](https://medlineplus.gov/ency/article/003643.htm) (2/3/2025) |
| Platelets (PLT) | 150,000–400,000 /mcL | 150–400 ×10⁹/L | [platelet-tests](https://medlineplus.gov/lab-tests/platelet-tests/) | [003647](https://medlineplus.gov/ency/article/003647.htm) (2/3/2025) |
| Mean corpuscular volume (MCV) | 79–95 fL | same | [mcv-mean-corpuscular-volume](https://medlineplus.gov/lab-tests/mcv-mean-corpuscular-volume/) | [003648](https://medlineplus.gov/ency/article/003648.htm) (2/27/2026) |

### Basic metabolic panel (BMP)

| Test | Example range (conventional) | SI | Lab test page | Range page (reviewed) |
|---|---|---|---|---|
| Glucose, fasting | 70–99 mg/dL | 3.9–5.5 mmol/L | [blood-glucose-test](https://medlineplus.gov/lab-tests/blood-glucose-test/) | [003482](https://medlineplus.gov/ency/article/003482.htm) (1/10/2025) |
| Sodium (Na) | 135–145 mEq/L | 135–145 mmol/L | [sodium-blood-test](https://medlineplus.gov/lab-tests/sodium-blood-test/) | [003481](https://medlineplus.gov/ency/article/003481.htm) (11/6/2025) |
| Potassium (K) | 3.7–5.2 mEq/L | 3.7–5.2 mmol/L | [potassium-blood-test](https://medlineplus.gov/lab-tests/potassium-blood-test/) | [003484](https://medlineplus.gov/ency/article/003484.htm) (5/19/2025) |
| Chloride (Cl) | 98–107 mEq/L | 98–107 mmol/L | [chloride-blood-test](https://medlineplus.gov/lab-tests/chloride-blood-test/) | [003485](https://medlineplus.gov/ency/article/003485.htm) (5/19/2025) |
| Bicarbonate (CO₂) | 23–29 mEq/L | 23–29 mmol/L | [carbon-dioxide-co2-in-blood](https://medlineplus.gov/lab-tests/carbon-dioxide-co2-in-blood/) | [003469](https://medlineplus.gov/ency/article/003469.htm) (5/19/2025) |
| Urea nitrogen (BUN) | 6–20 mg/dL | 2.1–7.1 mmol/L urea ¹ | [bun-blood-urea-nitrogen](https://medlineplus.gov/lab-tests/bun-blood-urea-nitrogen/) | [003474](https://medlineplus.gov/ency/article/003474.htm) (5/19/2025) |
| Creatinine | M 0.7–1.3 · F 0.5–0.95 mg/dL | M 62–115 · F 44–84 µmol/L | [creatinine-test](https://medlineplus.gov/lab-tests/creatinine-test/) | [003475](https://medlineplus.gov/ency/article/003475.htm) (7/13/2025) |
| Calcium (total) | 8.8–10.3 mg/dL | 2.20–2.58 mmol/L | [calcium-blood-test](https://medlineplus.gov/lab-tests/calcium-blood-test/) | [003477](https://medlineplus.gov/ency/article/003477.htm) (11/6/2025) |

Panel overviews: [CBC](https://medlineplus.gov/lab-tests/complete-blood-count-cbc/), [BMP](https://medlineplus.gov/lab-tests/basic-metabolic-panel-bmp/).

¹ MedlinePlus gives BUN only in mg/dL. The SI figure is **converted by me** (× 0.357) and will be labelled "converted" on the site.

**Changes from the spec:** none. All 14 tests have sources. I first guessed two page addresses wrong (MCV and bicarbonate); they are corrected above.

## 2. Sample patients (DEMO)

Values are invented for the demo and chosen so the viewer shows a realistic spread. They do not describe any real person or illustrate any diagnosis.

| Patient | Sex / age | What the demo shows |
|---|---|---|
| Sample patient A | F / 34 | Three CBC values a little low (Hb 10.9, Hct 33, MCV 74), everything else in range |
| Sample patient B | M / 58 | Fasting glucose high (118), BUN and creatinine slightly high (24, 1.4), the rest in range |
| Sample patient C | F / 71 | Everything in range except potassium slightly low (3.4). Tests the "nearly all normal" layout |

## 3. Data model

There is no backend (Decision 2), so the content lives in typed TypeScript files in `src/content/`. The build fails if anything breaks the schema.

```mermaid
erDiagram
  PANEL ||--o{ TEST : groups
  TEST ||--|{ RANGE : "has example ranges"
  TEST ||--|{ SOURCE : "cites"
  PATIENT ||--|{ RESULT : "has"
  TEST ||--o{ RESULT : "measured by"

  PANEL   { string id "cbc | bmp"  string name  string summary  string sourceUrl }
  TEST    { string slug  string name  string[] aliases  string panelId  string measures  string[] whenHigh  string[] whenLow  string[] askYourDoctor }
  RANGE   { number low  number high  string unit  string si_unit  number si_factor  string sex "any | female | male"  boolean converted }
  SOURCE  { string title  string publisher  string url  string reviewed  string accessed }
  PATIENT { string id  string label  string sex  number age  string collectedOn  boolean demo }
  RESULT  { string patientId  string testSlug  number value  string unit }
```

```ts
type Sex = 'female' | 'male';
interface Range { low: number; high: number; unit: string; si?: { low: number; high: number; unit: string; converted?: boolean }; sex?: Sex; }
interface Source { title: string; publisher: 'MedlinePlus'; url: string; reviewed: string; accessed: string; }
interface Test { slug: string; name: string; aliases: string[]; panelId: 'cbc' | 'bmp'; measures: string;
                 whenHigh: string[]; whenLow: string[]; askYourDoctor: string[]; ranges: Range[]; sources: Source[]; }
interface Patient { id: string; label: string; sex: Sex; age: number; collectedOn: string; demo: true; }
interface Result { patientId: string; testSlug: string; value: number; unit: string; }
type Flag = 'low' | 'in-range' | 'high';  // computed from value + matching range, never stored
```

**Rules the code enforces (unit tests in Phase 5):**
- A result's unit must match its range's unit, or the build fails.
- The matching range is chosen by sex where one exists, otherwise the "any" range.
- The flag is computed, never typed in by hand.
- Every test has at least one source, and at least one item in each of `whenHigh`, `whenLow` and `askYourDoctor`.

## 4. Permission matrix
Not needed: there's no backend, no logins and nothing to write. The only input is the contact form, which stays in the browser and sends nothing (Decision 9).

## Approve?
1. The 14 tests and their sources
2. The three sample patients
3. The data model
