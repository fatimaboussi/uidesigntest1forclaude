import { useTitle } from '../useTitle'
import { Link } from 'react-router-dom'
import { panels, tests } from '../content/tests'
import { RangeBar } from '../components/RangeBar'
import { Status } from '../components/Status'
import { Chevron } from '../components/Icons'

export function Home() {
  useTitle('Blood test results, explained')
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 md:grid-cols-[1fr_1.05fr] md:pt-20 lg:gap-16">
        <div>
          <h1 className="text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            Read your blood test one line at a time.
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-muted">
            Plain-language explanations of 14 common blood tests, with example ranges and the sources they come from.
            For learning, not diagnosis.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/results" className="press inline-flex min-h-12 items-center gap-1.5 rounded-control bg-[var(--button-bg)] px-5 font-semibold text-[var(--button-fg)] shadow-[0_1px_2px_color-mix(in_srgb,var(--shadow-ink)_25%,transparent)] transition-[background-color] duration-150 hover-fine:bg-[var(--button-bg-hover)]">
              View sample results
              <Chevron className="size-4" />
            </Link>
            <Link to="/tests" className="press inline-flex min-h-12 items-center rounded-control px-4 font-semibold text-accent hover-fine:bg-wash">
              Browse the test library
            </Link>
          </div>
        </div>

        <figure className="rounded-[20px] bg-surface p-6 shadow-[0_0_0_1px_var(--line),0_24px_48px_-28px_color-mix(in_srgb,var(--shadow-ink)_35%,transparent)] sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <span className="flex items-center gap-2.5 text-lg font-semibold">
              <span className="h-3 w-[11px] rounded-[2px_2px_4px_4px] bg-panel-cbc" aria-hidden />
              Haemoglobin
            </span>
            <span className="tabular text-2xl font-bold text-outside">10.9<span className="ms-1 text-sm font-normal text-ink-muted">g/dL</span></span>
          </div>
          <div className="mt-4">
            <RangeBar value={10.9} low={12.1} high={15.1} flag="low" size="lg" />
          </div>
          <div className="mt-1"><Status flag="low" /></div>

          <figcaption className="mt-6 grid gap-3 border-t border-line pt-5 text-[0.9375rem] sm:grid-cols-3">
            <Legend swatch={<span className="block h-2 w-6 rounded-[3px] bg-[var(--rangebar-band)] shadow-[inset_0_0_0_1px_var(--rangebar-band-edge)]" />} title="Example range" text="Where most healthy adults fall." />
            <Legend swatch={<span className="ms-2 block h-4 w-1 rounded-full bg-[var(--rangebar-marker-outside)]" />} title="The value" text="Where this result sits." />
            <Legend swatch={<span className="ms-1 block size-2.5 rounded-full bg-outside" />} title="Status in words" text="So colour is never the only clue." />
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="covered" className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="covered" className="text-2xl font-bold tracking-[-0.01em]">What’s covered</h2>
        <p className="mt-2 max-w-[60ch] text-ink-muted">Two of the most common panels on a routine blood test. The colour next to each name matches the cap of the tube the blood goes into.</p>
        <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {panels.map((p) => (
            <div key={p.id}>
              <h3 className="flex items-center gap-2.5 text-lg font-semibold">
                <span className={`h-3.5 w-3 rounded-[2px_2px_5px_5px] ${p.id === 'cbc' ? 'bg-panel-cbc' : 'bg-panel-bmp'}`} aria-hidden />
                {p.name}
                <span className="text-sm font-normal text-ink-muted">{p.tube}</span>
              </h3>
              <p className="mt-1 max-w-[52ch] text-ink-muted">{p.summary}</p>
              <ul className="mt-3 border-t border-line">
                {tests.filter((t) => t.panel === p.id).map((t) => (
                  <li key={t.slug} className="border-b border-line">
                    <Link to={`/tests/${t.slug}`} className="group flex min-h-12 items-center justify-between gap-3 px-1 transition-colors duration-150 hover-fine:bg-wash">
                      <span className="font-semibold">{t.name} <span className="font-normal text-ink-muted">{t.short}</span></span>
                      <Chevron className="size-4 text-ink-muted transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function Legend({ swatch, title, text }: { swatch: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3 sm:block">
      <div className="flex h-6 w-7 shrink-0 items-center sm:mb-1">{swatch}</div>
      <p><span className="font-semibold">{title}.</span> <span className="text-ink-muted">{text}</span></p>
    </div>
  )
}
