import { MENTORS, OUTCOMES } from '../data'

export default function Mentors() {
  return (
    <section id="mentors" className="border-y border-ink/15 bg-paper py-16 md:py-24">
      <div className="wrap">
        <h2 className="max-w-2xl text-3xl md:text-4xl">Taught by people who review pull requests for a living</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {MENTORS.map((m) => (
            <li key={m.name} className="border-t-2 border-ink pt-4">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display font-bold text-lime">
                  {m.name.split(' ').map((p) => p[0]).join('')}
                </span>
                <div><h3 className="text-lg">{m.name}</h3><p className="text-sm text-ink/70">{m.role}</p></div>
              </div>
              <p className="mt-3 font-mono text-sm text-cobalt">{m.co.join(' → ')}</p>
              <p className="mt-2 text-ink/80">{m.bio}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-14 grid grid-cols-2 border-y-2 border-ink lg:grid-cols-4">
          {OUTCOMES.map((o, i) => (
            <div key={o.l} className={`p-4 md:p-6 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l' : ''} border-ink/20`}>
              <dd className="font-display text-4xl font-bold md:text-5xl">{o.n}</dd>
              <dt className="mt-1 text-sm text-ink/75">{o.l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-ink/60">Outcomes cover Cohorts 01–06, measured six months after graduation.</p>
      </div>
    </section>
  )
}
