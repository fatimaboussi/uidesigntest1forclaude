import { describe, expect, it } from 'vitest'
import { patients } from './patients'
import { flagFor, inUnits, matches, positionOn, rangeFor } from './logic'
import { tests, testBySlug } from './tests'

describe('content integrity', () => {
  it('every test has sources and explanations', () => {
    for (const t of tests) {
      expect(t.sources.length, t.slug).toBeGreaterThanOrEqual(1)
      expect(t.whenHigh.length && t.whenLow.length && t.askYourDoctor.length, t.slug).toBeTruthy()
      for (const r of t.ranges) expect(r.low, t.slug).toBeLessThan(r.high)
    }
  })
  it('there are 14 tests and every patient has a result for each', () => {
    expect(tests).toHaveLength(14)
    for (const p of patients) for (const t of tests) expect(p.results[t.slug], `${p.id}/${t.slug}`).toBeTypeOf('number')
  })
})

describe('flags', () => {
  it('uses the sex-specific range where one exists', () => {
    expect(rangeFor(testBySlug.haemoglobin, 'female').low).toBe(12.1)
    expect(rangeFor(testBySlug.haemoglobin, 'male').low).toBe(13.8)
    expect(rangeFor(testBySlug.sodium, 'male').low).toBe(135)
  })
  it('computes low, in range and high, with the edges counted as in range', () => {
    const r = { low: 10, high: 20, unit: 'x' }
    expect(flagFor(9.9, r)).toBe('low')
    expect(flagFor(10, r)).toBe('in-range')
    expect(flagFor(20, r)).toBe('in-range')
    expect(flagFor(20.1, r)).toBe('high')
  })
  it('demo patients show the intended pattern', () => {
    const out = (id: string) => tests.filter((t) => { const p = patients.find((x) => x.id === id)!; return flagFor(p.results[t.slug]!, rangeFor(t, p.sex)) !== 'in-range' }).map((t) => t.slug)
    expect(out('a')).toEqual(['haemoglobin', 'haematocrit', 'mcv'])
    expect(out('b')).toEqual(['glucose', 'urea-nitrogen', 'creatinine'])
    expect(out('c')).toEqual(['potassium'])
  })
})

describe('units, bar and search', () => {
  it('converts glucose to mmol/L', () => {
    expect(inUnits(99, rangeFor(testBySlug.glucose, 'female'), 'si').value).toBe(5.5)
  })
  it('clamps positions inside the bar', () => {
    expect(positionOn(-1000, 10, 20)).toBe(2)
    expect(positionOn(1000, 10, 20)).toBe(98)
    expect(positionOn(15, 10, 20)).toBe(50)
  })
  it('finds tests by abbreviation and US/UK spelling', () => {
    expect(matches(testBySlug.haemoglobin, 'Hb')).toBe(true)
    expect(matches(testBySlug.haemoglobin, 'hemoglobin')).toBe(true)
    expect(matches(testBySlug.haemoglobin, 'haemoglobin')).toBe(true)
    expect(matches(testBySlug.bicarbonate, 'CO2')).toBe(true)
    expect(matches(testBySlug.sodium, 'potassium')).toBe(false)
  })
})
