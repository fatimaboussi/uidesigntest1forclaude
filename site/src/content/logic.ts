import type { Flag, Range, Sex, Test } from './types'

export type UnitSystem = 'conventional' | 'si'

export function rangeFor(test: Test, sex: Sex): Range {
  return test.ranges.find((r) => r.sex === sex) ?? test.ranges.find((r) => !r.sex) ?? test.ranges[0]
}

export function flagFor(value: number, range: Range): Flag {
  if (value < range.low) return 'low'
  if (value > range.high) return 'high'
  return 'in-range'
}

/** Value and range in the chosen unit system. SI value is derived from the range's own ratio. */
export function inUnits(value: number, range: Range, units: UnitSystem) {
  if (units === 'conventional' || !range.si) return { value, low: range.low, high: range.high, unit: range.unit, converted: false }
  const factor = range.si.high / range.high
  const decimals = range.si.high >= 100 ? 0 : range.si.high >= 10 ? 1 : 2
  const v = Number((value * factor).toFixed(decimals))
  return { value: v, low: range.si.low, high: range.si.high, unit: range.si.unit, converted: !!range.si.converted }
}

/** Position (0–100) on the bar. The scale extends half a range-width past each end, and clamps. */
export function positionOn(x: number, low: number, high: number) {
  const span = high - low
  const min = low - span / 2
  const max = high + span / 2
  return Math.min(98, Math.max(2, ((x - min) / (max - min)) * 100))
}

/** 'below' / 'above' when the value falls past the visible scale (beyond half a range-width outside). */
export function offScale(x: number, low: number, high: number): 'below' | 'above' | null {
  const span = high - low
  if (x < low - span / 2) return 'below'
  if (x > high + span / 2) return 'above'
  return null
}

const numberFmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
export const formatNumber = (n: number) => numberFmt.format(n)

export function normalise(s: string) {
  return s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/₂/g, '2').replace(/ae/g, 'e').replace(/[^a-z0-9]+/g, ' ').trim()
}

export function matches(test: Test, query: string) {
  const q = normalise(query)
  if (!q) return true
  return [test.name, test.short, ...test.aliases].some((s) => normalise(s).includes(q))
}

export const flagLabel: Record<Flag, string> = { low: 'Below range', 'in-range': 'In range', high: 'Above range' }
