import type { Patient } from './types'

// break-ui worst-case fixtures. Dev only: imported behind import.meta.env.DEV.
// Values are realistic extremes seen on real reports, plus exact range edges and a missing result.
export const fixtures: Record<string, Patient> = {
  worst: {
    id: 'worst', label: 'Sample patient Aleksandra Wiśniewska-Kowalczyk', sex: 'female', age: 102, collectedOn: '2026-12-01',
    results: { haemoglobin: 4.2, haematocrit: 12, 'red-blood-cells': 1.38, 'white-blood-cells': 48.7, platelets: 1284, mcv: 112,
      glucose: 612, sodium: 118, potassium: 7.9, chloride: 98, bicarbonate: 29, 'urea-nitrogen': 142, creatinine: 11.8 /* calcium: not run */ },
  },
  empty: { id: 'empty', label: 'Sample patient J', sex: 'male', age: 18, collectedOn: '2026-12-01', results: {} },
}
