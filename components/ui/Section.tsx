import type { ReactNode } from 'react'

const tones = { light: 'bg-cream text-ink', white: 'bg-white text-ink', dark: 'on-dark bg-deep text-cream' }
// Vertical space: 64px on phones, 96px on tablets, 128px on large screens.
export default function Section({ tone = 'light', id, className = '', children }: { tone?: keyof typeof tones; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${tones[tone]} py-16 md:py-24 lg:py-32 ${className}`}>
      <div className="mx-auto max-w-[1200px] px-6">{children}</div>
    </section>
  )
}
