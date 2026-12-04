import type { Patient } from './types'

// DEMO data: invented values, not a real person and not an illustration of any diagnosis.
export const patients: Patient[] = [
  {
    id: 'a', label: 'Sample patient A', sex: 'female', age: 34, collectedOn: '2026-12-02',
    results: { haemoglobin: 10.9, haematocrit: 33, 'red-blood-cells': 4.1, 'white-blood-cells': 6.2, platelets: 265, mcv: 74,
      glucose: 88, sodium: 139, potassium: 4.2, chloride: 102, bicarbonate: 25, 'urea-nitrogen': 12, creatinine: 0.72, calcium: 9.4 },
  },
  {
    id: 'b', label: 'Sample patient B', sex: 'male', age: 58, collectedOn: '2026-11-28',
    results: { haemoglobin: 15.2, haematocrit: 44, 'red-blood-cells': 5.0, 'white-blood-cells': 7.8, platelets: 231, mcv: 88,
      glucose: 118, sodium: 141, potassium: 4.6, chloride: 103, bicarbonate: 26, 'urea-nitrogen': 24, creatinine: 1.4, calcium: 9.8 },
  },
  {
    id: 'c', label: 'Sample patient C', sex: 'female', age: 71, collectedOn: '2026-11-19',
    results: { haemoglobin: 13.1, haematocrit: 39, 'red-blood-cells': 4.4, 'white-blood-cells': 5.4, platelets: 302, mcv: 90,
      glucose: 94, sodium: 138, potassium: 3.4, chloride: 101, bicarbonate: 27, 'urea-nitrogen': 17, creatinine: 0.88, calcium: 9.2 },
  },
]
