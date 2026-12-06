import type { InputHTMLAttributes } from 'react'

type Props = { label: string; error?: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>

// A labelled field with a visible error message that screen readers also announce.
export default function Field({ label, error, hint, id, ...input }: Props) {
  const fid = id ?? input.name
  const msg = `${fid}-msg`
  return (
    <div>
      <label htmlFor={fid} className="block font-semibold text-navy">{label}</label>
      {hint && <p id={`${fid}-hint`} className="text-base text-muted">{hint}</p>}
      <input id={fid} {...input} aria-invalid={error ? true : undefined} aria-describedby={[hint ? `${fid}-hint` : '', error ? msg : ''].filter(Boolean).join(' ') || undefined} className="input mt-1" />
      {error && <p id={msg} className="field-error">{error}</p>}
    </div>
  )
}
