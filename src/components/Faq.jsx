import { useState } from 'react'
import { FAQS } from '../data'
import Disclosure from './Disclosure'

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0) // one open at a time
  return (
    <section id="faq" className="border-t border-ink/15 py-16 md:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl md:text-4xl">Questions applicants ask us</h2>
        <div className="border-t-2 border-ink">
          {FAQS.map((f, i) => (
            <Disclosure key={f.q} id={`faq${i}`} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              className="border-b border-ink/20" header={<span className="font-display text-lg font-semibold">{f.q}</span>}>
              <p className="max-w-xl text-ink/80">{f.a}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  )
}
