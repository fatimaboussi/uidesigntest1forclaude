import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { flagFor, flagLabel, inUnits, rangeFor } from '../content/logic'
import type { UnitSystem } from '../content/logic'
import type { Sex, Test } from '../content/types'
import { RangeBar } from './RangeBar'
import { Status } from './Status'
import { Chevron, External } from './Icons'

interface Props { test: Test; value: number; sex: Sex; units: UnitSystem; index: number }

export function ResultRow({ test, value, sex, units, index }: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const range = rangeFor(test, sex)
  const flag = flagFor(value, range)
  const shown = inUnits(value, range, units)
  const out = flag !== 'in-range'

  return (
    <li className="border-t border-line py-4 first:border-t-0">
      <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4">
        <h3 className="flex min-w-0 items-center gap-2.5 text-base font-semibold">
          <span className={`h-[11px] w-2.5 shrink-0 rounded-[2px_2px_4px_4px] ${test.panel === 'cbc' ? 'bg-panel-cbc' : 'bg-panel-bmp'}`} aria-hidden />
          <span className="min-w-0 [overflow-wrap:anywhere]">{test.name}</span>
          <abbr title={test.name} className="text-sm font-normal text-ink-muted no-underline">{test.short}</abbr>
        </h3>
        <p className={`tabular whitespace-nowrap text-lg font-bold ${out ? 'text-outside' : ''}`}>
          {shown.value}
          <span className="ms-1 text-xs font-normal text-ink-muted">{shown.unit}</span>
        </p>
      </div>

      <div className="mt-1.5">
        <RangeBar value={shown.value} low={shown.low} high={shown.high} flag={flag} index={index} />
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <Status flag={flag} />
        <span className="sr-only-text">
          {`${test.name} ${shown.value} ${shown.unit}. ${flagLabel[flag]}. Example range ${shown.low} to ${shown.high} ${shown.unit}.`}
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="press group -me-2 inline-flex min-h-11 items-center gap-1 rounded-control px-2 text-[0.9375rem] font-semibold text-accent hover-fine:bg-wash"
        >
          {open ? 'Hide explanation' : 'What this means'}
          <Chevron className="size-4 transition-transform duration-200 ease-out-quint group-aria-expanded:rotate-90" />
        </button>
      </div>

      {open && (
        <div id={id} className="reveal mt-2 grid gap-4 rounded-card bg-wash p-4 font-read text-[1.0625rem] leading-relaxed sm:p-5">
          <p className="max-w-[62ch]">{test.measures}</p>
          <div>
            <h4 className="font-ui text-[0.9375rem] font-semibold">
              {flag === 'in-range' ? 'Your result is inside the example range.' : `Common reasons a result is ${flag === 'low' ? 'low' : 'high'}`}
            </h4>
            {flag !== 'in-range' && (
              <ul className="mt-1.5 list-disc space-y-1 ps-5 marker:text-ink-muted">
                {(flag === 'low' ? test.whenLow : test.whenHigh).map((r) => <li key={r}>{r}</li>)}
              </ul>
            )}
          </div>
          <div>
            <h4 className="font-ui text-[0.9375rem] font-semibold">Questions to ask your doctor</h4>
            <ul className="mt-1.5 list-disc space-y-1 ps-5 marker:text-ink-muted">
              {test.askYourDoctor.map((q) => <li key={q}>{q}</li>)}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-ui text-sm">
            <Link to={`/tests/${test.slug}`} className="font-semibold text-accent underline underline-offset-4">Read the full {test.name.toLowerCase()} page</Link>
            <a href={test.sources[0].url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink-muted underline underline-offset-4">
              Source: MedlinePlus <External className="size-3.5" /><span className="sr-only-text">(opens in a new tab)</span>
            </a>
          </div>
          {shown.converted && <p className="font-ui text-sm text-ink-muted">These units were converted from mg/dL by Clearwater Lab.</p>}
        </div>
      )}
    </li>
  )
}
