export type Sex = 'female' | 'male'
export type PanelId = 'cbc' | 'bmp'
export type Flag = 'low' | 'in-range' | 'high'

export interface Range {
  low: number
  high: number
  unit: string
  sex?: Sex
  si?: { low: number; high: number; unit: string; converted?: boolean }
}

export interface Source {
  title: string
  url: string
  reviewed: string
}

export interface Test {
  slug: string
  name: string
  short: string
  aliases: string[]
  panel: PanelId
  measures: string
  whenHigh: string[]
  whenLow: string[]
  askYourDoctor: string[]
  ranges: Range[]
  sources: Source[]
}

export interface Panel {
  id: PanelId
  name: string
  summary: string
  tube: string
  source: Source
}

export interface Patient {
  id: string
  label: string
  sex: Sex
  age: number
  collectedOn: string
  /** A test can be missing from a report (not run, sample rejected). */
  results: Record<string, number | undefined>
}
