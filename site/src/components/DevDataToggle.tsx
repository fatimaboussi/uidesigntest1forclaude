// break-ui dev-only data switch. Never rendered in production builds (guarded by import.meta.env.DEV).
import { useSearchParams } from 'react-router-dom'
import { fixtures } from '../content/fixtures.dev'

const states = [['demo', 'Demo data'], ['worst', 'Worst case'], ['empty', 'Empty']] as const

export function useDevFixture() {
  const [params] = useSearchParams()
  if (!import.meta.env.DEV) return undefined
  return fixtures[params.get('data') ?? '']
}

export function DevDataToggle() {
  const [params, setParams] = useSearchParams()
  const current = params.get('data') ?? 'demo'
  return (
    <div style={{ position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 50, display: 'flex', gap: 2, padding: 3, background: '#e5e5e5', borderRadius: 999, font: '13px system-ui' }}>
      {states.map(([v, label]) => (
        <button key={v} type="button" onClick={() => setParams(v === 'demo' ? {} : { data: v })}
          style={{ border: 0, borderRadius: 999, padding: '6px 12px', background: current === v ? '#fff' : 'transparent', fontWeight: current === v ? 600 : 400, cursor: 'pointer' }}>
          {label}
        </button>
      ))}
    </div>
  )
}
