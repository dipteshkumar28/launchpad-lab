import { useState } from 'react'

const LINKS = [['Curriculum', '#curriculum'], ['Mentors', '#mentors'], ['Tuition', '#tuition'], ['FAQ', '#faq']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-ink/15 bg-paper/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-xl font-bold">Launchpad Lab</a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map(([l, h]) => <a key={h} href={h} className="hover:text-cobalt">{l}</a>)}
          <a href="#apply" className="btn !min-h-[40px] !px-4">Apply</a>
        </nav>
        <button
          type="button" className="flex h-12 w-12 items-center justify-center md:hidden"
          aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span className="font-mono text-2xl" aria-hidden="true">{open ? '×' : '≡'}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap flex flex-col border-t border-ink/15 pb-4 md:hidden">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="flex min-h-[48px] items-center border-b border-ink/10">{l}</a>
          ))}
          <a href="#apply" onClick={() => setOpen(false)} className="btn mt-4">Apply to Cohort 07</a>
        </nav>
      )}
    </header>
  )
}
