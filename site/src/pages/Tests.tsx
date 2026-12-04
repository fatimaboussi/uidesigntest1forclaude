import { useTitle } from '../useTitle'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { matches } from '../content/logic'
import { panels, tests } from '../content/tests'
import { Chevron, Search } from '../components/Icons'

export function Tests() {
  useTitle('Test library')
  const [q, setQ] = useState('')
  const inputId = useId()
  const found = tests.filter((t) => matches(t, q))

  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-12">
      <h1 className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold leading-tight tracking-[-0.02em]">Test library</h1>
      <p className="mt-2 max-w-[58ch] text-ink-muted">All 14 tests, with what each one measures and why it might be high or low.</p>

      <div className="mt-6">
        <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">Find a test</label>
        <div className="relative">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
          <input
            id={inputId}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Name or short name, like Hb or glucose"
            autoComplete="off"
            className="min-h-12 w-full rounded-control bg-surface ps-11 pe-4 text-base text-ink caret-accent shadow-[0_0_0_1px_var(--line-strong)] outline-none transition-[box-shadow] duration-150 placeholder:text-ink-muted focus:shadow-[0_0_0_2px_var(--accent)]"
          />
        </div>
        <p className="mt-2 text-sm text-ink-muted" aria-live="polite">{q ? `${found.length} ${found.length === 1 ? 'test' : 'tests'} found` : ''}</p>
      </div>

      {found.length === 0 ? (
        <div className="mt-4 rounded-card bg-surface p-6 shadow-[0_0_0_1px_var(--line)]">
          <p className="font-semibold">No test matches “{q}”.</p>
          <p className="mt-1 text-ink-muted">This library covers the complete blood count and the basic metabolic panel. Try a short name such as Hb, WBC, Na or BUN.</p>
          <button type="button" onClick={() => setQ('')} className="press mt-4 inline-flex min-h-11 items-center rounded-control px-3 font-semibold text-accent shadow-[0_0_0_1px_var(--line-strong)] hover-fine:bg-wash">
            Show all tests
          </button>
        </div>
      ) : (
        panels.map((p) => {
          const list = found.filter((t) => t.panel === p.id)
          if (!list.length) return null
          return (
            <section key={p.id} aria-labelledby={`panel-${p.id}`} className="mt-8">
              <h2 id={`panel-${p.id}`} className="flex items-center gap-2.5 text-lg font-bold">
                <span className={`h-3.5 w-3 rounded-[2px_2px_5px_5px] ${p.id === 'cbc' ? 'bg-panel-cbc' : 'bg-panel-bmp'}`} aria-hidden />
                {p.name}
              </h2>
              <ul className="mt-3 overflow-hidden rounded-card bg-surface shadow-[0_0_0_1px_var(--line)]">
                {list.map((t) => (
                  <li key={t.slug} className="border-t border-line first:border-t-0">
                    <Link to={`/tests/${t.slug}`} className="group grid min-h-14 grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-3 transition-colors duration-150 hover-fine:bg-wash sm:px-5">
                      <span>
                        <span className="font-semibold">{t.name}</span>
                        <span className="ms-2 text-sm text-ink-muted">{t.short}</span>
                        <span className="mt-0.5 block text-sm text-ink-muted [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden">{t.measures}</span>
                      </span>
                      <Chevron className="size-4 text-ink-muted transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })
      )}
    </div>
  )
}
