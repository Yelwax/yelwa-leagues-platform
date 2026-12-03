'use client'
import { useState } from 'react'

const phases = [
  { name: 'Incubation', fill: '#1A5C2A', bar: 'border-forest', points: '20,200 120,112 220,200', text: 'The foundation. How business really works, how to read your numbers, and how to build on what you already have.' },
  { name: 'Momentum', fill: '#C9A84C', bar: 'border-gold', points: '190,200 300,62 410,200', text: 'Hands-on work on your own business, with a mentor beside you.' },
  { name: 'Acceleration', fill: '#1B2A4A', bar: 'border-navy', points: '380,200 490,12 590,200', text: 'Scaling, pitching and investor access, for businesses ready for the next level.' },
]

// The three peaks. Hover, focus or tap a peak to highlight its phase. Every description is always on the page.
export default function PhasePath() {
  const [picked, setPicked] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const now = hover ?? picked
  return (
    <div className="mt-10">
      <svg viewBox="0 0 610 235" className="mx-auto hidden w-full max-w-2xl md:block" role="group" aria-label="The three phases as ascending peaks">
        {phases.map((p, i) => (
          <g key={p.name} role="button" tabIndex={0} aria-pressed={picked === i} aria-label={`${p.name}. Highlight this phase`}
            className="cursor-pointer outline-none [&:focus-visible>polygon]:stroke-navy [&:focus-visible>polygon]:[stroke-width:4]"
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            onClick={() => setPicked(picked === i ? null : i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(picked === i ? null : i) } }}>
            <polygon points={p.points} fill={p.fill} opacity={now === null || now === i ? 1 : 0.45} style={{ transition: 'opacity .25s' }} />
            <text x={p.points.split(' ')[1].split(',')[0]} y="226" textAnchor="middle" fontSize="15" fontWeight="600" fill="#1B2A4A">{p.name}</text>
          </g>
        ))}
        <line x1="0" y1="200" x2="610" y2="200" stroke="#1B2A4A" strokeWidth="1.5" />
      </svg>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {phases.map((p, i) => (
          <div key={p.name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            className={`rounded-2xl border-t-4 bg-cream p-6 transition duration-300 ${p.bar} ${now === i ? '-translate-y-1 shadow-[0_12px_32px_-12px_rgba(27,42,74,.35)]' : 'shadow-[0_1px_2px_rgba(27,42,74,.06)]'}`}>
            <h3 className="font-display text-2xl font-bold text-navy">{p.name}</h3>
            <p className="mt-2 text-ink">{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
