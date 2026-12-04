import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { DesignSwitcher } from './DesignSwitcher'
import { Phone, RangeGlyph } from './Icons'

const nav = [
  { to: '/results', label: 'Sample results' },
  { to: '/tests', label: 'Test library' },
  { to: '/about', label: 'About' },
]

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:h-auto focus:w-auto focus:rounded-control focus:bg-surface focus:px-4 focus:py-2.5 focus:font-semibold focus:shadow-pop">
        Skip to content
      </a>

      <header className="sticky top-0 z-10 bg-surface/90 shadow-[0_1px_0_var(--line)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="press flex min-h-11 items-center gap-2.5 rounded-control text-lg font-bold tracking-[-0.01em]">
            <RangeGlyph className="h-5 w-8" />
            Clearwater Lab
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <ul className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `inline-flex min-h-11 items-center rounded-control px-3 text-[0.9375rem] font-semibold transition-colors duration-150 hover-fine:bg-wash ${isActive ? 'text-ink' : 'text-ink-muted'}`
                    }
                  >
                    {({ isActive }) => <span className={isActive ? 'underline decoration-2 underline-offset-[10px] decoration-accent' : ''}>{n.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
            <DesignSwitcher />
          </nav>
        </div>
        <ul className="flex gap-1 overflow-x-auto px-2 pb-2 md:hidden" aria-label="Main (mobile)">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} className={({ isActive }) => `inline-flex min-h-10 items-center whitespace-nowrap rounded-control px-3 text-sm font-semibold ${isActive ? 'bg-band text-ink' : 'text-ink-muted'}`}>
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <footer className="mt-16 bg-surface shadow-[0_-1px_0_var(--line)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-ink-muted sm:px-6 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-2">
            <p className="font-semibold text-ink">Clearwater Lab is a design demo, not a medical service.</p>
            <p className="max-w-[62ch]">
              It explains what common blood tests measure, in general terms. It cannot tell you what your own results mean.
              The sample patients are invented. Example ranges come from MedlinePlus; the range printed on your own report applies.
            </p>
          </div>
          <p className="flex items-start gap-2.5 self-start rounded-card bg-wash p-4 text-ink">
            <Phone className="mt-0.5 size-5 shrink-0 text-outside" />
            <span>If you feel very unwell or think it is an emergency, call your local emergency number now.</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
