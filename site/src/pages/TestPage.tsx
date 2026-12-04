import { useTitle } from '../useTitle'
import { Link, useParams } from 'react-router-dom'
import { panels, testBySlug } from '../content/tests'
import { RangeBar } from '../components/RangeBar'
import { External } from '../components/Icons'
import { NotFound } from './NotFound'

const monthFmt = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' })

export function TestPage() {
  const { slug = '' } = useParams()
  const test = testBySlug[slug]
  useTitle(test ? `${test.name} (${test.short})` : 'Page not found')
  if (!test) return <NotFound />
  const panel = panels.find((p) => p.id === test.panel)!

  return (
    <article className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-12">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link to="/tests" className="underline underline-offset-4 hover-fine:text-ink">Test library</Link></li>
          <li aria-hidden>/</li>
          <li>{panel.name}</li>
        </ol>
      </nav>

      <h1 className="mt-3 flex flex-wrap items-baseline gap-x-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-tight tracking-[-0.025em]">
        {test.name}
        <span className="text-[0.5em] font-semibold text-ink-muted">{test.short}</span>
      </h1>
      <p className="mt-1 text-ink-muted">Also called: {test.aliases.filter((a) => a.toLowerCase() !== test.short.toLowerCase()).join(', ')}</p>

      <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="order-2 space-y-8 font-read text-[1.0625rem] leading-relaxed md:order-1">
          <Block title="What it measures"><p className="max-w-[64ch]">{test.measures}</p></Block>
          <Block title="Some reasons it can be high"><List items={test.whenHigh} /></Block>
          <Block title="Some reasons it can be low"><List items={test.whenLow} /></Block>
          <Block title="Questions to ask your doctor"><List items={test.askYourDoctor} /></Block>
          <p className="font-ui text-sm text-ink-muted">These lists are common examples, not a full list. A result outside the range does not always mean something is wrong.</p>
        </div>

        <aside className="order-1 self-start md:sticky md:top-24 md:order-2">
          <div className="rounded-card bg-surface p-5 shadow-[0_0_0_1px_var(--line)]">
            <h2 className="text-base font-bold">Example range</h2>
            <div className="mt-3 space-y-4">
              {test.ranges.map((r) => (
                <div key={r.sex ?? 'all'}>
                  <p className="flex justify-between gap-2 text-sm">
                    <span className="font-semibold">{r.sex === 'female' ? 'Women' : r.sex === 'male' ? 'Men' : 'Adults'}</span>
                    <span className="tabular">{r.low}–{r.high} {r.unit}</span>
                  </p>
                  <RangeBar low={r.low} high={r.high} showTicks={false} />
                  {r.si && <p className="tabular -mt-3 text-xs text-ink-muted">{r.si.low}–{r.si.high} {r.si.unit}{r.si.converted ? ' (converted)' : ''}</p>}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-muted">Labs set their own ranges. The one printed on your report applies.</p>

            <h2 className="mt-6 border-t border-line pt-4 text-base font-bold">Sources</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {test.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 font-semibold text-accent underline underline-offset-4">
                    {s.title}, MedlinePlus <External className="mt-0.5 size-3.5 shrink-0" />
                    <span className="sr-only-text">(opens in a new tab)</span>
                  </a>
                  <span className="block text-ink-muted">Reviewed {monthFmt.format(new Date(s.reviewed))}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-ui text-xl font-bold tracking-[-0.01em]">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return <ul className="max-w-[64ch] list-disc space-y-1.5 ps-5 marker:text-ink-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
}
