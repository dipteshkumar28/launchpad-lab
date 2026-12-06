import { useState } from 'react'
import { PLANS, TUITION } from '../data'

const inr = (n) => '₹' + new Intl.NumberFormat('en-IN').format(n)

export default function Pricing() {
  const [id, setId] = useState('upfront')
  const plan = PLANS.find((p) => p.id === id)
  const monthly = Math.round(plan.total / plan.months)
  const diff = TUITION - plan.total // positive = saving, negative = financing cost

  return (
    <section id="tuition" className="wrap py-16 md:py-24">
      <h2 className="max-w-2xl text-3xl md:text-4xl">Tuition, and three ways to pay it</h2>
      <p className="mt-3 text-ink/75">Listed tuition is {inr(TUITION)}. Pick a plan to see what you pay and when.</p>

      <fieldset className="mt-8">
        <legend className="sr-only">Payment plan</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {PLANS.map((p) => (
            <label key={p.id} className="relative block cursor-pointer">
              <input type="radio" name="plan" value={p.id} checked={p.id === id} onChange={() => setId(p.id)} className="peer sr-only" />
              <span className="flex min-h-[64px] flex-col justify-center rounded-md border border-ink/30 px-4 py-2 transition-colors peer-checked:border-cobalt peer-checked:bg-cobalt peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt">
                <span className="font-display font-semibold">{p.label}</span>
                <span className="text-sm opacity-80">{p.note}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-6 border-2 border-ink p-5 md:grid-cols-[1.2fr_1fr] md:p-8" aria-live="polite">
        <div>
          <p className="text-sm text-ink/70">{plan.months === 1 ? 'Pay today' : `${plan.months} monthly instalments of`}</p>
          <p className="mt-1 font-mono text-4xl font-medium sm:text-5xl">{inr(monthly)}</p>
          <p className="mt-2 text-ink/75">Total payable: <span className="font-mono">{inr(plan.total)}</span></p>
        </div>
        <div className="self-end">
          {diff > 0
            ? <p className="inline-block rounded-full bg-lime px-4 py-1.5 font-medium">You save <span className="font-mono">{inr(diff)}</span> on listed tuition</p>
            : <p className="inline-block rounded-full border border-ink/40 px-4 py-1.5">Includes <span className="font-mono">{inr(-diff)}</span> financing cost</p>}
          <p className="mt-3 text-sm text-ink/70">
            {diff > 0 ? `That is ${((diff / TUITION) * 100).toFixed(1)}% off.` : 'Spread the cost without paying a lump sum.'} Compared with the 6-month plan, upfront saves {inr(PLANS[2].total - PLANS[0].total)}.
          </p>
        </div>
      </div>
    </section>
  )
}
