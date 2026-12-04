import { useCallback, useEffect, useState } from 'react'

export type Palette = 'a' | 'b' | 'c' | 'd' | 'e' | 'f'
export type Font = 'atk' | 'pub'
export type Size = 'm' | 'l'
export interface Design { palette: Palette; font: Font; size: Size }

export const DEFAULT_DESIGN: Design = { palette: 'b', font: 'atk', size: 'm' }
const KEY = 'clearwater-design'

export const paletteOptions: { value: Palette; name: string; note: string; swatch: string[] }[] = [
  { value: 'a', name: 'Report', note: 'White paper, clinical blue', swatch: ['#245A8C', '#D9E6EF', '#A4541A'] },
  { value: 'b', name: 'Tube caps', note: 'Lavender and gold, like the real tubes', swatch: ['#5B3F94', '#8A6510', '#9C4A12'] },
  { value: 'c', name: 'Stain', note: 'Pink and indigo of a blood smear', swatch: ['#33318A', '#EBCFD6', '#8E3B12'] },
  { value: 'd', name: 'Scrubs', note: 'Surgical green, calm and clean', swatch: ['#2E6A58', '#D2E6DC', '#A0481A'] },
  { value: 'e', name: 'Ward', note: 'Navy and white, like hospital linen', swatch: ['#1E3A70', '#DAE2F1', '#A34A16'] },
  { value: 'f', name: 'Night', note: 'Dark, for reading late', swatch: ['#1B1E29', '#B3A6EC', '#F2A46C'] },
]
export const fontOptions: { value: Font; name: string; note: string; family: string }[] = [
  { value: 'atk', name: 'Hyperlegible', note: 'Built for easy reading', family: '"Atkinson Hyperlegible Next Variable"' },
  { value: 'pub', name: 'Public Sans + Serif', note: 'Serif for explanations', family: '"Source Serif 4 Variable"' },
]

function read(): Design {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Design>
    return { ...DEFAULT_DESIGN, ...saved }
  } catch {
    return DEFAULT_DESIGN
  }
}

export function useDesign() {
  const [design, setDesign] = useState<Design>(read)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.palette = design.palette
    root.dataset.font = design.font
    root.dataset.size = design.size
  }, [design])

  const update = useCallback((patch: Partial<Design>) => {
    setDesign((d) => {
      const next = { ...d, ...patch }
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* private mode: still applies for this visit */ }
      return next
    })
  }, [])

  const reset = useCallback(() => {
    try { localStorage.removeItem(KEY) } catch { /* ignore */ }
    setDesign(DEFAULT_DESIGN)
  }, [])

  return { design, update, reset }
}
