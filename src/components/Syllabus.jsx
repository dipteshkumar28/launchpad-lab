import { useState } from 'react'
import { MODULES } from '../data'
import Disclosure from './Disclosure'

export default function Syllabus() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(new Set(['w1']))
  const mod = MODULES[active]
  const ids = mod.weeks.map((_, i) => `w${active * 3 + i + 1}`)
  const allOpen = ids.every((id) => open.has(id))

  const toggle = (id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const setAll = () => setOpen((s) => { const n = new Set(s); ids.forEach((id) => (allOpen ? n.delete(id) : n.add(id))); return n })
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    const next = (active + d + MODULES.length) % MODULES.length
    setActive(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <section id="curriculum" className="wrap py-16 md:py-24">
      <h2 className="max-w-2xl text-3xl md:text-4xl">The 12-week syllabus, week by week</h2>
      <p className="mt-3 max-w-xl text-ink/75">Each week ends with something you build and a mentor reviews. Open a week to see what is covered.</p>

      <div role="tablist" aria-label="Modules" onKeyDown={onKey} className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4">
        {MODULES.map((m, i) => (
          <button
            key={m.id} id={`tab-${i}`} role="tab" type="button"
            aria-selected={i === active} aria-controls="syllabus-panel" tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-[64px] rounded-md border px-3 py-2 text-left transition-colors ${i === active ? 'border-cobalt bg-cobalt text-paper' : 'border-ink/30 hover:border-ink'}`}
          >
            <span className="block font-mono text-xs">{m.range}</span>
            <span className="block font-display text-sm font-semibold sm:text-base">{m.title}</span>
          </button>
        ))}
      </div>

      <div id="syllabus-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-2">
          <p className="font-display text-xl font-semibold">Module {active + 1}: {mod.title}</p>
          <button type="button" onClick={setAll} className="min-h-[44px] px-2 text-sm font-medium text-cobalt underline underline-offset-4">
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
        {mod.weeks.map((w, i) => {
          const n = active * 3 + i + 1
          const id = `w${n}`
          return (
            <Disclosure
              key={id} id={id} open={open.has(id)} onToggle={() => toggle(id)} className="border-b border-ink/20"
              header={<span className="flex items-baseline gap-4"><span className="font-mono text-sm text-cobalt">W{String(n).padStart(2, '0')}</span><span className="font-display text-lg font-semibold">{w.t}</span></span>}
            >
              <ul className="ml-[3.25rem] list-disc space-y-1 pl-4 text-ink/80">{w.topics.map((t) => <li key={t}>{t}</li>)}</ul>
              <p className="ml-[3.25rem] mt-3 text-sm"><span className="mr-2 rounded bg-lime px-2 py-0.5 font-mono text-xs">Ships</span>{w.out}</p>
            </Disclosure>
          )
        })}
      </div>
    </section>
  )
}
