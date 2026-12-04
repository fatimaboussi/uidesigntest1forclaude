import type { Panel, Test } from './types'

// Explanations are paraphrased from MedlinePlus (U.S. National Library of Medicine), read 2026-12-04.
// Ranges are MedlinePlus Medical Encyclopedia example adult ranges. A person's own lab report range applies.

const ml = (slug: string, title: string, reviewed: string) => ({ title, url: `https://medlineplus.gov/lab-tests/${slug}/`, reviewed })
const ency = (id: string, title: string, reviewed: string) => ({ title, url: `https://medlineplus.gov/ency/article/${id}.htm`, reviewed })

export const panels: Panel[] = [
  {
    id: 'cbc',
    name: 'Complete blood count',
    summary: 'Counts and measures the cells in your blood: red cells, white cells and platelets.',
    tube: 'Lavender-top tube',
    source: ml('complete-blood-count-cbc', 'Complete Blood Count (CBC)', '2024-10-15'),
  },
  {
    id: 'bmp',
    name: 'Basic metabolic panel',
    summary: 'Measures sugar, salts and waste products in your blood to show how your body balances fluids and how your kidneys are working.',
    tube: 'Gold-top tube',
    source: ml('basic-metabolic-panel-bmp', 'Basic Metabolic Panel (BMP)', '2024-09-10'),
  },
]

export const tests: Test[] = [
  {
    slug: 'haemoglobin', name: 'Haemoglobin', short: 'Hb', aliases: ['hemoglobin', 'hb', 'hgb'], panel: 'cbc',
    measures: 'Haemoglobin is the protein inside red blood cells that carries oxygen from your lungs to the rest of your body.',
    whenHigh: ['Not drinking enough fluid (dehydration)', 'Smoking', 'Living at high altitude', 'Some lung or heart conditions'],
    whenLow: ['Anaemia, including from too little iron', 'Blood loss, such as from heavy periods or an injury', 'Too little of certain nutrients, such as vitamin B12', 'Some long-term conditions, such as kidney or liver disease'],
    askYourDoctor: ['Is my level low enough to need more tests?', 'Could my diet or periods be a factor?', 'Should this be checked again, and when?'],
    ranges: [
      { low: 12.1, high: 15.1, unit: 'g/dL', sex: 'female', si: { low: 121, high: 151, unit: 'g/L' } },
      { low: 13.8, high: 17.2, unit: 'g/dL', sex: 'male', si: { low: 138, high: 172, unit: 'g/L' } },
    ],
    sources: [ml('hemoglobin-test', 'Hemoglobin Test', '2024-10-27'), ency('003645', 'Hemoglobin', '2026-02-27')],
  },
  {
    slug: 'haematocrit', name: 'Haematocrit', short: 'Hct', aliases: ['hematocrit', 'hct', 'packed cell volume', 'pcv'], panel: 'cbc',
    measures: 'Haematocrit is the share of your blood made up of red blood cells. A result of 40 means 40% of your blood is red cells.',
    whenHigh: ['Dehydration', 'Lung or heart conditions that lower oxygen', 'A bone marrow condition that makes too many red cells'],
    whenLow: ['Anaemia', 'Recent or long-term blood loss', 'Too little iron, vitamin B12 or folate'],
    askYourDoctor: ['How does this fit with my haemoglobin result?', 'Could being dehydrated have affected it?'],
    ranges: [
      { low: 34, high: 43, unit: '%', sex: 'female' },
      { low: 37, high: 48, unit: '%', sex: 'male' },
    ],
    sources: [ml('hematocrit-test', 'Hematocrit Test', '2024-11-25'), ency('003646', 'Hematocrit', '2026-02-27')],
  },
  {
    slug: 'red-blood-cells', name: 'Red blood cells', short: 'RBC', aliases: ['rbc', 'red cell count', 'erythrocytes'], panel: 'cbc',
    measures: 'This counts how many red blood cells are in a small amount of your blood. Red cells carry oxygen around your body.',
    whenHigh: ['Dehydration', 'Smoking', 'Some heart or lung conditions', 'A bone marrow condition called polycythaemia vera'],
    whenLow: ['Anaemia', 'Blood loss', 'Not getting enough nutrients', 'Kidney disease', 'Pregnancy'],
    askYourDoctor: ['Do my other red cell results point the same way?', 'Is any follow-up needed?'],
    ranges: [
      { low: 3.8, high: 5.1, unit: 'million/mcL', sex: 'female', si: { low: 3.8, high: 5.1, unit: '×10¹²/L' } },
      { low: 4.2, high: 5.7, unit: 'million/mcL', sex: 'male', si: { low: 4.2, high: 5.7, unit: '×10¹²/L' } },
    ],
    sources: [ml('red-blood-cell-rbc-count', 'Red Blood Cell (RBC) Count', '2024-10-07'), ency('003644', 'RBC count', '2026-02-27')],
  },
  {
    slug: 'white-blood-cells', name: 'White blood cells', short: 'WBC', aliases: ['wbc', 'white cell count', 'leukocytes', 'leucocytes'], panel: 'cbc',
    measures: 'This counts the white blood cells in your blood. They are part of your immune system and help fight infection.',
    whenHigh: ['An infection', 'Inflammation, such as from arthritis', 'An allergy', 'Stress, smoking, pregnancy or some medicines'],
    whenLow: ['A recent viral infection', 'Some medicines, including cancer treatment', 'An autoimmune condition, such as lupus', 'A bone marrow problem'],
    askYourDoctor: ['Could a recent illness explain this?', 'Do I need a differential count to see which white cells are affected?'],
    ranges: [{ low: 4.5, high: 11.0, unit: '×10⁹/L' }],
    sources: [ml('white-blood-count-wbc', 'White Blood Count (WBC)', '2024-08-06'), ency('003643', 'WBC count', '2025-02-03')],
  },
  {
    slug: 'platelets', name: 'Platelets', short: 'PLT', aliases: ['plt', 'platelet count', 'thrombocytes'], panel: 'cbc',
    measures: 'Platelets are small cell fragments that help your blood clot and stop bleeding.',
    whenHigh: ['Recent infection or inflammation', 'Too little iron', 'After surgery or having the spleen removed', 'A bone marrow condition'],
    whenLow: ['A viral infection', 'Some medicines', 'An autoimmune condition', 'Liver disease', 'A mild, harmless dip during pregnancy'],
    askYourDoctor: ['Does this level change anything about bleeding or clotting risk?', 'Should it be re-checked?'],
    ranges: [{ low: 150, high: 400, unit: '×10⁹/L' }],
    sources: [ml('platelet-tests', 'Platelet Tests', '2024-08-15'), ency('003647', 'Platelet count', '2025-02-03')],
  },
  {
    slug: 'mcv', name: 'Mean cell volume', short: 'MCV', aliases: ['mcv', 'mean corpuscular volume', 'red cell size'], panel: 'cbc',
    measures: 'MCV is the average size of your red blood cells. It helps show what kind of anaemia someone has, if any.',
    whenHigh: ['Too little vitamin B12 or folate', 'Liver disease', 'Drinking a lot of alcohol', 'Some medicines'],
    whenLow: ['Too little iron, the most common reason', 'Thalassaemia, an inherited blood condition', 'Some long-term illnesses'],
    askYourDoctor: ['Should my iron, B12 or folate be checked?', 'What does my MCV say about my haemoglobin result?'],
    ranges: [{ low: 79, high: 95, unit: 'fL' }],
    sources: [ml('mcv-mean-corpuscular-volume', 'MCV (Mean Corpuscular Volume)', '2024-12-02'), ency('003648', 'RBC indices', '2026-02-27')],
  },
  {
    slug: 'glucose', name: 'Glucose, fasting', short: 'Glu', aliases: ['glucose', 'blood sugar', 'fasting glucose', 'fbg', 'fasting blood sugar'], panel: 'bmp',
    measures: 'Glucose is the main sugar in your blood and your body’s main source of energy. Fasting means nothing to eat or drink except water beforehand, usually for 8 hours.',
    whenHigh: ['Prediabetes or diabetes, the most common reasons', 'Stress from a serious illness, injury or surgery', 'An overactive thyroid', 'Some medicines'],
    whenLow: ['Too much diabetes medicine', 'Not eating enough', 'Drinking a lot of alcohol', 'Some hormone or liver conditions'],
    askYourDoctor: ['Was I fasting long enough for this to count?', 'Do I need an HbA1c test as well?', 'What can I change, and when should we re-test?'],
    ranges: [{ low: 70, high: 99, unit: 'mg/dL', si: { low: 3.9, high: 5.5, unit: 'mmol/L' } }],
    sources: [ml('blood-glucose-test', 'Blood Glucose Test', '2024-12-30'), ency('003482', 'Blood sugar test', '2025-01-10')],
  },
  {
    slug: 'sodium', name: 'Sodium', short: 'Na', aliases: ['na', 'serum sodium'], panel: 'bmp',
    measures: 'Sodium is a salt your body uses to keep the right amount of water in and around cells, and to help nerves and muscles work.',
    whenHigh: ['Dehydration, from not drinking enough, diarrhoea or water pills', 'An adrenal gland problem', 'Kidney disease'],
    whenLow: ['Losing sodium through vomiting or diarrhoea', 'Heart, kidney or liver conditions that hold on to water', 'Drinking a very large amount of water', 'Some medicines'],
    askYourDoctor: ['Could my fluid intake or any medicine explain this?', 'Should my other electrolytes be looked at together?'],
    ranges: [{ low: 135, high: 145, unit: 'mEq/L', si: { low: 135, high: 145, unit: 'mmol/L' } }],
    sources: [ml('sodium-blood-test', 'Sodium Blood Test', '2024-12-02'), ency('003481', 'Sodium blood test', '2025-11-06')],
  },
  {
    slug: 'potassium', name: 'Potassium', short: 'K', aliases: ['k', 'serum potassium'], panel: 'bmp',
    measures: 'Potassium helps your nerves and muscles work, including your heart muscle.',
    whenHigh: ['Kidney disease', 'Some medicines, such as some blood pressure pills', 'Injury, burns or surgery', 'Very rarely, eating a lot of potassium-rich food'],
    whenLow: ['Vomiting or diarrhoea', 'Water pills (diuretics)', 'Too little potassium in the diet', 'Some hormone conditions'],
    askYourDoctor: ['Could any of my medicines affect potassium?', 'Does this need re-checking soon?'],
    ranges: [{ low: 3.7, high: 5.2, unit: 'mEq/L', si: { low: 3.7, high: 5.2, unit: 'mmol/L' } }],
    sources: [ml('potassium-blood-test', 'Potassium Blood Test', '2024-11-12'), ency('003484', 'Potassium test', '2025-05-19')],
  },
  {
    slug: 'chloride', name: 'Chloride', short: 'Cl', aliases: ['cl', 'serum chloride'], panel: 'bmp',
    measures: 'Chloride is a salt that works with sodium and potassium to balance fluid and keep your blood at the right acid level.',
    whenHigh: ['Dehydration', 'Kidney disease', 'Too much acid in the blood (metabolic acidosis)'],
    whenLow: ['Heart failure', 'Some lung conditions', 'Losing acid through vomiting (metabolic alkalosis)', 'Addison disease'],
    askYourDoctor: ['How does this fit with my sodium and bicarbonate?'],
    ranges: [{ low: 98, high: 107, unit: 'mEq/L', si: { low: 98, high: 107, unit: 'mmol/L' } }],
    sources: [ml('chloride-blood-test', 'Chloride Blood Test', '2024-11-05'), ency('003485', 'Chloride test - blood', '2025-05-19')],
  },
  {
    slug: 'bicarbonate', name: 'Bicarbonate', short: 'CO₂', aliases: ['co2', 'carbon dioxide', 'hco3', 'total co2'], panel: 'bmp',
    measures: 'Bicarbonate is the main form of carbon dioxide in your blood. It helps keep your blood from becoming too acidic or not acidic enough.',
    whenHigh: ['Some lung diseases', 'Losing acid through vomiting', 'Some hormone conditions'],
    whenLow: ['Diarrhoea', 'Kidney disease', 'Diabetes that is not well controlled (ketoacidosis)', 'Some poisonings'],
    askYourDoctor: ['Does this point to a lung or kidney question?', 'Should my breathing or kidney function be checked?'],
    ranges: [{ low: 23, high: 29, unit: 'mEq/L', si: { low: 23, high: 29, unit: 'mmol/L' } }],
    sources: [ml('carbon-dioxide-co2-in-blood', 'Carbon Dioxide (CO2) in Blood', '2024-11-12'), ency('003469', 'CO2 blood test', '2025-05-19')],
  },
  {
    slug: 'urea-nitrogen', name: 'Urea nitrogen', short: 'BUN', aliases: ['bun', 'urea', 'blood urea nitrogen'], panel: 'bmp',
    measures: 'Urea is a waste product made when your body breaks down protein. Your kidneys filter it out, so this test gives a clue about how well they are working.',
    whenHigh: ['Kidneys not working as well as they should', 'Dehydration', 'A high-protein diet', 'Bleeding in the gut, or some medicines'],
    whenLow: ['Very little protein in the diet', 'Malnutrition', 'Liver disease'],
    askYourDoctor: ['How does this look next to my creatinine?', 'Could I have been dehydrated when the blood was taken?'],
    ranges: [{ low: 6, high: 20, unit: 'mg/dL', si: { low: 2.1, high: 7.1, unit: 'mmol/L', converted: true } }],
    sources: [ml('bun-blood-urea-nitrogen', 'BUN (Blood Urea Nitrogen)', '2024-10-27'), ency('003474', 'BUN - blood test', '2025-05-19')],
  },
  {
    slug: 'creatinine', name: 'Creatinine', short: 'Cr', aliases: ['cr', 'creat', 'serum creatinine'], panel: 'bmp',
    measures: 'Creatinine is a waste product from normal muscle use. Your kidneys remove it, so levels help show how well they filter your blood.',
    whenHigh: ['Kidneys not filtering as well as they should', 'Dehydration', 'Having a lot of muscle, or eating a lot of meat', 'Some medicines'],
    whenLow: ['Having less muscle, which is common with age', 'Pregnancy'],
    askYourDoctor: ['What is my eGFR (estimated kidney function)?', 'Should my kidney function be re-checked?'],
    ranges: [
      { low: 0.5, high: 0.95, unit: 'mg/dL', sex: 'female', si: { low: 44, high: 84, unit: 'µmol/L' } },
      { low: 0.7, high: 1.3, unit: 'mg/dL', sex: 'male', si: { low: 62, high: 115, unit: 'µmol/L' } },
    ],
    sources: [ml('creatinine-test', 'Creatinine Test', '2023-12-05'), ency('003475', 'Creatinine blood test', '2025-07-13')],
  },
  {
    slug: 'calcium', name: 'Calcium', short: 'Ca', aliases: ['ca', 'total calcium', 'serum calcium'], panel: 'bmp',
    measures: 'Calcium keeps bones and teeth strong and helps your nerves, muscles and heart work.',
    whenHigh: ['Overactive parathyroid glands', 'Taking a lot of calcium or vitamin D', 'Some bone conditions or cancers', 'Long bed rest'],
    whenLow: ['Low blood protein, from liver disease or poor nutrition', 'Underactive parathyroid glands', 'Too little vitamin D', 'Kidney disease'],
    askYourDoctor: ['Should my vitamin D or parathyroid hormone be checked?', 'Could my protein (albumin) level affect this result?'],
    ranges: [{ low: 8.8, high: 10.3, unit: 'mg/dL', si: { low: 2.2, high: 2.58, unit: 'mmol/L' } }],
    sources: [ml('calcium-blood-test', 'Calcium Blood Test', '2024-12-02'), ency('003477', 'Calcium blood test', '2025-11-06')],
  },
]

export const testBySlug = Object.fromEntries(tests.map((t) => [t.slug, t])) as Record<string, Test>
