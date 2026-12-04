import { useTitle } from '../useTitle'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { flagFor, rangeFor } from '../content/logic'
import type { UnitSystem } from '../content/logic'
import { patients } from '../content/patients'
import { panels, tests } from '../content/tests'
import { ResultRow } from '../components/ResultRow'
import { Info } from '../components/Icons'
import { DevDataToggle, useDevFixture } from '../components/DevDataToggle'

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function Results() {
  useTitle('Sample results')
  const [params, setParams] = useSearchParams()
  const fixture = useDevFixture()
  const patient = fixture ?? patients.find((p) => p.id === params.get('p')) ?? patients[0]
  const [units, setUnits] = useState<UnitSystem>('conventional')

  const rows = tests.map((t) => {
    const value = patient.results[t.slug]
    return { t, value, flag: value === undefined ? undefined : flagFor(value, rangeFor(t, patient.sex)) }
  })
  const outside = rows.filter((r) => r.flag === 'low' || r.flag === 'high')
  const inside = rows.filter((r) => r.flag === 'in-range')
  const missing = rows.filter((r) => r.flag === undefined)
  const reported = rows.length - missing.length
  const summary =
    reported === 0 ? 'No results were reported for this sample.'
    : outside.length === 0 ? `All ${reported} reported results are inside their example range.`
    : `${outside.length} of ${reported} reported results ${outside.length === 1 ? 'is' : 'are'} outside the example range.`
  let i = 0

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">
        Sample results
        <span className="ms-3 inline-block -translate-y-1 rounded-chip px-1.5 py-0.5 align-middle text-[0.6875rem] font-bold tracking-[0.02em] text-ink-muted shadow-[inset_0_0_0_1px_currentColor]">DEMO</span>
      </h1>
      <p className="mt-2 max-w-[60ch] text-ink-muted">
        Pick a sample patient. Each line works like a line on a printed lab report, with a range bar to show where the value sits.
      </p>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink-muted">Sample patient</legend>
          <div className="flex flex-wrap gap-1.5 rounded-[14px] bg-surface p-1.5 shadow-[0_0_0_1px_var(--line)]">
            {patients.map((p) => (
              <label key={p.id} className="press relative flex min-h-11 cursor-pointer flex-col justify-center rounded-control px-3.5 py-1 transition-[background-color,color] duration-150 hover-fine:bg-wash has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                <input type="radio" name="patient" className="absolute opacity-0" checked={p.id === patient.id} onChange={() => setParams({ p: p.id }, { replace: true })} />
                <span className="text-[0.9375rem] font-semibold leading-tight">{p.label.replace('Sample patient ', 'Patient ')}</span>
                <span className="text-xs leading-tight opacity-80">{p.sex === 'female' ? 'Female' : 'Male'}, {p.age}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink-muted">Units</legend>
          <div className="flex gap-1.5 rounded-[14px] bg-surface p-1.5 shadow-[0_0_0_1px_var(--line)]">
            {(['conventional', 'si'] as const).map((u) => (
              <label key={u} className="press relative flex min-h-11 cursor-pointer items-center rounded-control px-3.5 text-[0.9375rem] font-semibold transition-[background-color,color] duration-150 hover-fine:bg-wash has-checked:bg-ink has-checked:text-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                <input type="radio" name="units" className="absolute opacity-0" checked={units === u} onChange={() => setUnits(u)} />
                {u === 'conventional' ? 'US (mg/dL)' : 'International (SI)'}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mt-5 text-sm text-ink-muted" aria-live="polite">
        {patient.label}, collected {dateFmt.format(new Date(patient.collectedOn))}. {summary}{missing.length > 0 && reported > 0 ? ` ${missing.length} not reported.` : ''}
      </p>

      {/* key = patient only: switching patient replays the settle; switching units does not */}
      <div key={patient.id} className="mt-4 space-y-5">
        {outside.length > 0 && (
          <section aria-labelledby="worth" className="rounded-card bg-surface px-4 py-2 shadow-[0_0_0_1px_var(--line),0_1px_2px_color-mix(in_srgb,var(--shadow-ink)_6%,transparent)] sm:px-6">
            <h2 id="worth" className="pt-3 text-lg font-bold">Worth asking about <span className="font-normal text-ink-muted">({outside.length})</span></h2>
            <ul>{outside.map((r) => <ResultRow key={r.t.slug} test={r.t} value={r.value} sex={patient.sex} units={units} index={i++} />)}</ul>
          </section>
        )}

        {inside.length > 0 && <section aria-labelledby="inside" className="rounded-card bg-surface px-4 py-2 shadow-[0_0_0_1px_var(--line),0_1px_2px_color-mix(in_srgb,var(--shadow-ink)_6%,transparent)] sm:px-6">
          <h2 id="inside" className="pt-3 text-lg font-bold">In the example range <span className="font-normal text-ink-muted">({inside.length})</span></h2>
          {panels.map((panel) => {
            const list = inside.filter((r) => r.t.panel === panel.id)
            if (!list.length) return null
            return (
              <div key={panel.id} className="mt-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
                  <span className={`h-[11px] w-2.5 rounded-[2px_2px_4px_4px] ${panel.id === 'cbc' ? 'bg-panel-cbc' : 'bg-panel-bmp'}`} aria-hidden />
                  {panel.name}
                </h3>
                <ul>{list.map((r) => <ResultRow key={r.t.slug} test={r.t} value={r.value} sex={patient.sex} units={units} index={i++} />)}</ul>
              </div>
            )
          })}
        </section>}
        {missing.length > 0 && (
          <section aria-labelledby="missing" className="rounded-card bg-surface px-4 py-2 shadow-[0_0_0_1px_var(--line)] sm:px-6">
            <h2 id="missing" className="pt-3 text-lg font-bold">Not reported <span className="font-normal text-ink-muted">({missing.length})</span></h2>
            <ul>{missing.map((r) => <ResultRow key={r.t.slug} test={r.t} value={undefined} sex={patient.sex} units={units} index={i++} />)}</ul>
          </section>
        )}
      </div>

      {import.meta.env.DEV && <DevDataToggle />}
      <p className="mt-6 flex gap-2.5 rounded-card bg-wash p-4 text-sm">
        <Info className="mt-0.5 size-5 shrink-0 text-accent" />
        <span>These are example ranges for adults, from MedlinePlus. Labs set their own ranges, so the range printed on your own report is the one that applies. Only a doctor can say what your results mean for you.</span>
      </p>
    </div>
  )
}
