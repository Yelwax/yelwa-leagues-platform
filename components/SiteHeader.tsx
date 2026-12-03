'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Button from '@/components/ui/Button'

const links = [
  ['About', '/about'],
  ['Meet the Team', '/team'],
  ['Programs', '/programs'],
  ['How it works', '/how-it-works'],
  ['Contact', '/contact'],
  ['Log in', '/login'],
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggler = useRef<HTMLButtonElement>(null)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const close = useCallback(() => { setOpen(false); toggler.current?.focus() }, [])

  // Menu open: lock page scroll, move focus inside, keep Tab inside, Escape closes.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    sheet.current?.querySelector<HTMLElement>('button')?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return }
      if (e.key !== 'Tab' || !sheet.current) return
      const items = sheet.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')
      if (!items.length) return
      const first = items[0], last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key) }
  }, [open, close])

  return (
    <>
      <header data-site-chrome className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-[#E3DCC8] bg-cream/85 backdrop-blur-md' : 'border-b border-transparent bg-cream'}`}>
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:h-20">
          <Link href="/" aria-label="Yelwa Leagues, home" className="flex items-center">
            <Image src="/logo.png" alt="Yelwa Leagues" width={150} height={45} priority className="h-10 w-auto" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, href]) => <Link key={href} href={href} className="font-medium text-navy hover:underline hover:underline-offset-4">{label}</Link>)}
            <Button href="/brochure">Get the brochure</Button>
          </nav>
          <button ref={toggler} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label="Open menu" onClick={() => setOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-full text-navy lg:hidden">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </header>

      <div id="mobile-menu" ref={sheet} data-site-chrome role="dialog" aria-modal="true" aria-label="Menu" inert={!open}
        className={`on-dark fixed inset-0 z-[60] flex flex-col bg-deep text-cream transition duration-300 lg:hidden ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}>
        <div className="flex h-16 items-center justify-between px-6">
          <span className="font-display text-xl font-bold text-gold">Yelwa Leagues</span>
          <button type="button" aria-label="Close menu" onClick={close} className="flex h-11 w-11 items-center justify-center rounded-full text-cream">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-1 px-6">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl py-3 font-display text-3xl font-bold hover:text-gold">{label}</Link>
          ))}
        </nav>
        <div className="px-6 pb-10"><Button href="/brochure" variant="onDark" className="w-full" >Get the brochure</Button></div>
      </div>
    </>
  )
}
