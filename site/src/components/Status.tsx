import { flagLabel } from '../content/logic'
import type { Flag } from '../content/types'
import { ArrowDown, ArrowUp, Check } from './Icons'

/** Status is always words + icon; colour is the third signal, never the only one. */
export function Status({ flag }: { flag: Flag }) {
  const Icon = flag === 'low' ? ArrowDown : flag === 'high' ? ArrowUp : Check
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${flag === 'in-range' ? 'text-ink-muted' : 'text-outside'}`}>
      <Icon className="size-4" strokeWidth={2.5} />
      {flagLabel[flag]}
    </span>
  )
}
