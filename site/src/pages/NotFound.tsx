import { useTitle } from '../useTitle'
import { Link } from 'react-router-dom'
import { RangeBar } from '../components/RangeBar'

export function NotFound() {
  useTitle('Page not found')
  return (
    <div className="mx-auto max-w-xl px-4 pt-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-[-0.02em]">This page is outside the range.</h1>
      <p className="mt-3 text-ink-muted">There is nothing at this address. It may have moved, or the link may have a typo.</p>
      <div className="mt-6 max-w-sm"><RangeBar value={404} low={0} high={100} flag="high" showTicks={false} /></div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="press inline-flex min-h-11 items-center rounded-control bg-[var(--button-bg)] px-4 font-semibold text-[var(--button-fg)]">Go to the home page</Link>
        <Link to="/tests" className="press inline-flex min-h-11 items-center rounded-control px-4 font-semibold text-accent hover-fine:bg-wash">Browse the test library</Link>
      </div>
    </div>
  )
}
