import { useState } from 'react'
import { COHORT } from '../data'

const BACKGROUNDS = ['Final-year student', 'Recent graduate', 'Working professional', 'Career break']
const EMPTY = { name: '', email: '', phone: '', background: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email, like name@example.com.'
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a 10-digit mobile number starting with 6–9.'
  if (!v.background) e.background = 'Choose the option closest to you.'
  return e
}

export default function Apply() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(`f-${first}`)?.focus()
    setDone(true) // swap for a fetch() to your form endpoint
  }

  const Field = ({ k, label, ...rest }) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={`f-${k}`} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={`field ${errors[k] ? '!border-cobalt ring-2 ring-cobalt/30' : ''}`} {...rest} />
      {errors[k] && <p id={`e-${k}`} className="mt-1 text-sm font-medium text-cobalt">{errors[k]}</p>}
    </div>
  )

  return (
    <footer id="apply" className="on-ink bg-ink text-paper">
      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl md:text-4xl">Apply to {COHORT.name}</h2>
          <p className="mt-4 max-w-md text-paper/80">Takes two minutes. We reply within 3 working days with a short logic and CSS screen. Applications close {COHORT.deadline}.</p>
          <p className="mt-6 inline-block rounded-full bg-lime px-3 py-1 text-sm font-medium text-ink">{COHORT.seatsLeft} seats left</p>
        </div>
        {done ? (
          <div role="status" className="self-start rounded-md border border-lime p-6">
            <p className="font-display text-2xl font-bold">Application received, {v.name.split(' ')[0]}.</p>
            <p className="mt-2 text-paper/80">Check {v.email} within 3 working days for your screening link.</p>
            <button type="button" className="mt-4 underline underline-offset-4" onClick={() => { setV(EMPTY); setDone(false) }}>Submit another application</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4 rounded-md bg-paper p-5 text-ink sm:p-6">
            <Field k="name" label="Full name" autoComplete="name" />
            <Field k="email" label="Email" type="email" autoComplete="email" />
            <Field k="phone" label="Mobile number" type="tel" autoComplete="tel" inputMode="numeric" />
            <div>
              <label htmlFor="f-background" className="mb-1 block text-sm font-medium">Current background</label>
              <select id="f-background" value={v.background} onChange={set('background')} aria-invalid={!!errors.background} aria-describedby={errors.background ? 'e-background' : undefined} className={`field ${errors.background ? '!border-cobalt ring-2 ring-cobalt/30' : ''}`}>
                <option value="">Select one</option>
                {BACKGROUNDS.map((b) => <option key={b}>{b}</option>)}
              </select>
              {errors.background && <p id="e-background" className="mt-1 text-sm font-medium text-cobalt">{errors.background}</p>}
            </div>
            <button type="submit" className="btn">Submit application</button>
          </form>
        )}
      </div>
      <p className="wrap border-t border-paper/20 py-6 text-sm text-paper/60">© 2027 Launchpad Lab. Mentor profiles and outcome figures are sample content for this project.</p>
    </footer>
  )
}
