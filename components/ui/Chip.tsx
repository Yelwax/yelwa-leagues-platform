import type { ReactNode } from 'react'

const tones = { green: 'bg-forest/10 text-forest', gold: 'bg-gold/25 text-navy', navy: 'bg-navy/10 text-navy' }
export default function Chip({ tone = 'green', children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${tones[tone]}`}>{children}</span>
}
