import { formatNumber, offScale, positionOn } from '../content/logic'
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
export function RangeBar({ value, low, high, flag, index = 0, showTicks = true, size = 'md' }: Props) {
  const lo = positionOn(low, low, high)
  const hi = positionOn(high, low, high)
  const off = value === undefined ? null : offScale(value, low, high)
  // Off-scale values stop short of the end so the arrow cap has room
  const at = value === undefined ? undefined : off === 'above' ? 93 : off === 'below' ? 7 : positionOn(value, low, high)
  const out = flag === 'low' || flag === 'high'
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
          <span className={`tabular absolute -translate-x-1/2 text-[0.6875rem] text-ink-muted ${lg ? 'top-[30px] text-xs' : 'top-[21px]'}`} style={{ insetInlineStart: `${lo}%` }}>{formatNumber(low)}</span>
          <span className={`tabular absolute -translate-x-1/2 text-[0.6875rem] text-ink-muted ${lg ? 'top-[30px] text-xs' : 'top-[21px]'}`} style={{ insetInlineStart: `${hi}%` }}>{formatNumber(high)}</span>
        </>
      )}
      {off && (
        <svg
          viewBox="0 0 16 12"
          className={`absolute ${lg ? 'top-[13px]' : 'top-[7px]'} h-3 w-4 text-[var(--rangebar-marker-outside)] ${off === 'above' ? 'end-0' : 'start-0 -scale-x-100'}`}
        >
          <path d="M2 1.5 6.5 6 2 10.5M8.5 1.5 13 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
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
