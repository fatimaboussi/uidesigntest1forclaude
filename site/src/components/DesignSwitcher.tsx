import { useEffect, useId, useRef, useState } from 'react'
import { fontOptions, paletteOptions, useDesign } from '../design'
import type { Design } from '../design'
import { Sliders } from './Icons'

export function DesignSwitcher() {
  const { design, update, reset } = useDesign()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const wrap = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    wrap.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [open])

  const choose = (patch: Partial<Design>) => { update(patch); setStatus('Saved in this browser') }

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => { setOpen((o) => !o); setStatus('') }}
        className="press inline-flex min-h-11 items-center gap-2 rounded-control bg-surface px-3.5 text-[0.9375rem] font-semibold text-ink shadow-[0_0_0_1px_var(--line-strong)] transition-[box-shadow,background-color] duration-150 hover-fine:bg-wash aria-expanded:shadow-[0_0_0_2px_var(--accent)]"
      >
        <Sliders className="size-[18px]" />
        Design
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Design settings"
          className="popover absolute end-0 top-[calc(100%+8px)] z-20 w-[min(24rem,calc(100vw-2rem))] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[16px] bg-surface p-2 shadow-pop ring-1 ring-line"
        >
          <div className="px-2 pb-1 pt-2 text-base font-bold">Design</div>

          <Group legend="Colour" grid>
            {paletteOptions.map((o) => (
              <Option key={o.value} name="palette" value={o.value} checked={design.palette === o.value} onChange={() => choose({ palette: o.value })} stacked>
                <span className="flex shrink-0 gap-[3px]" aria-hidden>
                  {o.swatch.map((c) => <i key={c} className="size-3.5 rounded-full shadow-[inset_0_0_0_1px_var(--line-strong)]" style={{ background: c }} />)}
                </span>
                <Label name={o.name} note={o.note} />
              </Option>
            ))}
          </Group>

          <Group legend="Font">
            {fontOptions.map((o) => (
              <Option key={o.value} name="font" value={o.value} checked={design.font === o.value} onChange={() => choose({ font: o.value })}>
                <span className="w-9 shrink-0 text-center text-xl font-bold" style={{ fontFamily: o.family }} aria-hidden>Aa</span>
                <Label name={o.name} note={o.note} />
              </Option>
            ))}
          </Group>

          <Group legend="Text size" grid>
            <Option name="size" value="m" checked={design.size === 'm'} onChange={() => choose({ size: 'm' })}><Label name="Standard" /></Option>
            <Option name="size" value="l" checked={design.size === 'l'} onChange={() => choose({ size: 'l' })}><span className="text-lg font-semibold">Larger</span></Option>
          </Group>

          <div className="mt-1 flex items-center justify-between border-t border-line px-2 pt-1">
            <button type="button" onClick={() => { reset(); setStatus('Back to the default design') }} className="min-h-11 text-sm font-semibold text-accent underline-offset-4 hover-fine:underline">
              Reset to default
            </button>
            <span className="text-[0.8125rem] text-ink-muted" aria-live="polite">{status}</span>
          </div>
        </div>
      )}
    </div>
  )
}

function Group({ legend, grid, children }: { legend: string; grid?: boolean; children: React.ReactNode }) {
  return (
    <fieldset className="m-0 border-0 px-2 pb-3 pt-1">
      <legend className="mb-1.5 p-0 text-sm font-semibold text-ink-muted">{legend}</legend>
      <div className={grid ? 'grid grid-cols-2 gap-1.5' : 'grid gap-1.5'}>{children}</div>
    </fieldset>
  )
}

function Option({ name, value, checked, onChange, stacked, children }: { name: string; value: string; checked: boolean; onChange: () => void; stacked?: boolean; children: React.ReactNode }) {
  return (
    <label className={`option relative flex min-h-11 cursor-pointer rounded-control px-2.5 py-1.5 ${stacked ? 'flex-col items-start gap-1.5 py-2' : 'items-center gap-3'} shadow-[0_0_0_1px_var(--line)] transition-[box-shadow,background-color] duration-150 hover-fine:bg-wash has-checked:shadow-[0_0_0_2px_var(--accent)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="absolute opacity-0" />
      {children}
    </label>
  )
}

function Label({ name, note }: { name: string; note?: string }) {
  return (
    <span className="grid leading-tight">
      <b className="text-[0.9375rem] font-semibold">{name}</b>
      {note && <small className="text-[0.8125rem] text-ink-muted">{note}</small>}
    </span>
  )
}
