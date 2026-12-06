import { COHORT } from '../data'

export default function Hero() {
  const pct = ((COHORT.seatsTotal - COHORT.seatsLeft) / COHORT.seatsTotal) * 100
  return (
    <section id="top" className="on-ink bg-ink text-paper">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-sm text-lime">{COHORT.name} · live, mentor-led</p>
          <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Twelve weeks. Four modules. One capstone you can show a hiring manager.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper/80">
            A frontend engineering cohort for college graduates and career switchers, taught live by engineers who ship at product companies.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#apply" className="btn">Apply to {COHORT.name}</a>
            <a href="#curriculum" className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-paper/40 px-6 hover:border-lime hover:text-lime">See the syllabus</a>
          </div>
        </div>
        <aside aria-label="Next cohort details" className="rounded-md border border-paper/25 p-5 sm:p-6">
          <p className="text-sm text-paper/70">Next cohort starts</p>
          <p className="mt-1 font-display text-3xl font-bold">{COHORT.start}</p>
          <p className="mt-5 inline-block rounded-full bg-lime px-3 py-1 text-sm font-medium text-ink">
            {COHORT.seatsLeft} of {COHORT.seatsTotal} seats left
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper/20" role="img" aria-label={`${COHORT.seatsTotal - COHORT.seatsLeft} of ${COHORT.seatsTotal} seats filled`}>
            <div className="h-full bg-lime" style={{ width: `${pct}%` }} />
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-paper/20 pt-4 text-sm">
            <div><dt className="text-paper/70">Applications close</dt><dd className="font-mono">{COHORT.deadline}</dd></div>
            <div><dt className="text-paper/70">Format</dt><dd className="font-mono">Live, online</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
