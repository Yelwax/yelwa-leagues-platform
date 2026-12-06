'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import Button from '@/components/ui/Button'
import Field from '@/components/ui/Field'
import { stageOptions } from '@/components/StageSelector'

type Values = { fullName: string; email: string; whatsapp: string; consent: boolean; company: string }
type Errors = Partial<Record<'fullName' | 'email' | 'whatsapp' | 'consent', string>>

const emailOk = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())
const waOk = (v: string) => /^(?:\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, ''))

function check(v: Values): Errors {
  const e: Errors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!emailOk(v.email)) e.email = 'Please enter a full email address, like name@example.com.'
  if (!waOk(v.whatsapp)) e.whatsapp = 'Please enter a Nigerian WhatsApp number, like 08012345678.'
  if (!v.consent) e.consent = 'Please tick the box so we know you are happy to hear from us.'
  return e
}

export default function BrochureForm() {
  const params = useSearchParams()
  const told = stageOptions.find((s) => s.id === params.get('stage'))
  const note = params.get('challenge')
  const [v, setV] = useState<Values>({ fullName: '', email: '', whatsapp: '', consent: false, company: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [serverError, setServerError] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const set = (k: keyof Values, val: string | boolean) => setV((p) => ({ ...p, [k]: val }))
  const blur = (k: keyof Errors) => setErrors((p) => ({ ...p, [k]: check(v)[k] }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setServerError('')
    const found = check(v)
    setErrors(found)
    const first = (['fullName', 'email', 'whatsapp', 'consent'] as const).find((k) => found[k])
    if (first) { document.getElementById(first)?.focus(); return }
    setStatus('sending')
    try {
      const res = await fetch('/api/brochure', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, stage: params.get('stage') ?? '', challenge: note ?? '' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setStatus('done')
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('idle')
    }
  }

  if (status === 'done') {
    return (
      <div role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white"><svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg></span>
        <h2 className="mt-4 font-display text-3xl font-bold text-navy">Thank you. Your brochure is ready.</h2>
        <div className="mt-5"><a href="/brochure.pdf" download className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-[#24375F] active:scale-[0.98]">Download the brochure</a></div>
        <div className="mt-8 rounded-2xl bg-cream p-5">
          <p className="font-semibold text-navy">Your next step</p>
          <p className="mt-1">Create your account. Your application starts there, and then you complete the intake form, which takes about 10 minutes.</p>
          <div className="mt-4"><Button href="/signup" variant="secondary">Create your account</Button></div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {(told || note) && (
        <div className="rounded-2xl bg-cream p-4 text-base">
          <p className="font-semibold text-navy">You told us{told ? `: ${told.label}` : ''}</p>
          {note && <p className="mt-1 text-muted">“{note}”</p>}
          <Link href="/#stage" className="mt-2 inline-block font-semibold text-navy underline underline-offset-4">Change this</Link>
        </div>
      )}
      <Field name="fullName" label="Full name" autoComplete="name" value={v.fullName} onChange={(e) => set('fullName', e.target.value)} onBlur={() => blur('fullName')} error={errors.fullName} required />
      <Field name="email" type="email" label="Email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} error={errors.email} required />
      <Field name="whatsapp" type="tel" inputMode="tel" label="WhatsApp number" hint="So we can reply quickly." placeholder="08012345678" autoComplete="tel" value={v.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} onBlur={() => blur('whatsapp')} error={errors.whatsapp} required />
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}><label>Company<input tabIndex={-1} autoComplete="off" value={v.company} onChange={(e) => set('company', e.target.value)} /></label></div>
      <div>
        <label className="flex items-start gap-3">
          <input id="consent" type="checkbox" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-msg' : undefined} className="mt-1 h-6 w-6 shrink-0 accent-[#1B2A4A]" />
          <span>I agree to be contacted by Yelwa Leagues about my enquiry, as described in the <Link href="/privacy" className="font-semibold text-navy underline underline-offset-4">Privacy Policy</Link>.</span>
        </label>
        {errors.consent && <p id="consent-msg" className="field-error">{errors.consent}</p>}
      </div>
      {serverError && <p role="alert" className="field-error">{serverError}</p>}
      <Button type="submit" loading={status === 'sending'}>Get the brochure</Button>
    </form>
  )
}
