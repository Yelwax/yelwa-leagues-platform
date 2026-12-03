'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { track } from '@/lib/track'

export const stageOptions = [
  { id: 'idea', label: 'I have an idea', note: 'Incubation is your starting point: how business really works, and how to build on what you have.' },
  { id: 'started', label: 'I’ve just started', note: 'Incubation helps you build real foundations under what you have already begun.' },
  { id: 'running', label: 'I run a business', note: 'You may start in Incubation or Momentum, depending on how solid your foundations are.' },
  { id: 'stuck', label: 'I’m stuck or not growing', note: 'Momentum is built for this: hands-on work on your own business, with a mentor beside you.' },
  { id: 'scale', label: 'I want to scale', note: 'Acceleration covers scaling, pitching and investor access, once the foundations are in place.' },
]

export default function StageSelector() {
  const router = useRouter()
  const [stage, setStage] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const current = stageOptions.find((s) => s.id === stage)

  function go(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    track('stage_selected', stage || undefined)
    router.push(`/brochure?stage=${stage}&challenge=${encodeURIComponent(message.trim())}`)
  }

  return (
    <form onSubmit={go} className="mt-8" id="stage">
      <fieldset>
        <legend className="sr-only">Where is your business today?</legend>
        <div className="flex flex-wrap gap-3">
          {stageOptions.map((s) => (
            <label key={s.id} className="cursor-pointer">
              <input type="radio" name="stage" value={s.id} checked={stage === s.id} onChange={() => setStage(s.id)} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[#CFC7AE] bg-white px-5 py-2 font-medium text-navy transition peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy active:scale-[0.98]">
                {stage === s.id && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>}
                {s.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-4 min-h-[3.5rem] max-w-xl border-l-4 border-gold pl-4 text-muted">
        {current ? `${current.note} We confirm your phase together in your conversation with us.` : 'Pick the one that sounds most like you.'}
      </p>
      <div className="mt-6 max-w-xl">
        <label htmlFor="slowing" className="block font-semibold text-navy">What’s slowing your business down?</label>
        <textarea id="slowing" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={300} rows={3} placeholder="e.g. Customers buy once and never come back." className="input mt-1" />
        <p className="mt-1 text-sm text-muted">{message.length} / 300</p>
      </div>
      <div className="mt-6"><Button type="submit" loading={busy}>Show me where to start</Button></div>
    </form>
  )
}
