import { positionOn } from '../content/logic'
import type { Flag } from '../content/types'

interface Props {
  value?: number
  low: number
  high: number
  flag?: Flag
  /** order in a list: drives the staggered settle on load */
  index?: number
  showTicks?: boolean
  size?: 'md' | 'lg'
}

/** The signature element. Decorative for assistive tech: the row states value, range and status in text. */
export function RangeBar({ value, low, high, flag = 'in-range', index = 0, showTicks = true, size = 'md' }: Props) {
  const lo = positionOn(low, low, high)
  const hi = positionOn(high, low, high)
  const at = value === undefined ? undefined : positionOn(value, low, high)
  const out = flag !== 'in-range'
  const lg = size === 'lg'

  return (
    <div className={`relative ${lg ? 'h-12' : 'h-9'}`} aria-hidden>
      <div className={`absolute inset-x-0 rounded-full bg-[var(--rangebar-track)] ${lg ? 'top-[14px] h-2.5' : 'top-[10px] h-1.5'}`} />
      <div
        className={`absolute rounded-[3px] bg-[var(--rangebar-band)] shadow-[inset_0_0_0_1px_var(--rangebar-band-edge)] ${lg ? 'top-[14px] h-2.5' : 'top-[10px] h-1.5'}`}
        style={{ insetInlineStart: `${lo}%`, width: `${hi - lo}%` }}
      />
      {showTicks && (
        <>
          <span className={`tabular absolute -translate-x-1/2 text-[0.6875rem] text-ink-muted ${lg ? 'top-[30px] text-xs' : 'top-[21px]'}`} style={{ insetInlineStart: `${lo}%` }}>{low}</span>
          <span className={`tabular absolute -translate-x-1/2 text-[0.6875rem] text-ink-muted ${lg ? 'top-[30px] text-xs' : 'top-[21px]'}`} style={{ insetInlineStart: `${hi}%` }}>{high}</span>
        </>
      )}
      {at !== undefined && (
        <div
          className="settle pointer-events-none absolute inset-0"
          style={{
            ['--from' as string]: `${50 - at}%`,
            ['--delay' as string]: `${Math.round(230 * (1 - Math.pow(0.8, index)))}ms`,
          }}
        >
          <div
            className={`absolute ${lg ? 'top-[5px] h-7 w-[5px]' : 'top-[4px] h-[18px] w-1'} rounded-full shadow-[0_0_0_2px_var(--rangebar-halo)]`}
            style={{
              insetInlineStart: `${at}%`,
              marginInlineStart: lg ? '-2.5px' : '-2px',
              background: out ? 'var(--rangebar-marker-outside)' : 'var(--rangebar-marker)',
            }}
          />
        </div>
      )}
    </div>
  )
}
