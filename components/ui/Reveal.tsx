'use client'
import { useEffect, useRef, type ReactNode } from 'react'

// Fades content in as it scrolls into view. Without JavaScript, or for people who reduce motion, it is simply there.
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.9) return
    el.classList.add('reveal-hidden')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('reveal-hidden'); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
