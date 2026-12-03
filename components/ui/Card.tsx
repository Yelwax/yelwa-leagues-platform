import type { ReactNode } from 'react'

export default function Card({ elevated = false, className = '', children }: { elevated?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-2xl border border-[#E3DCC8] bg-white p-6 ${elevated ? 'shadow-[0_12px_32px_-12px_rgba(27,42,74,.25)]' : 'shadow-[0_1px_2px_rgba(27,42,74,.06)]'} ${className}`}>
      {children}
    </div>
  )
}
