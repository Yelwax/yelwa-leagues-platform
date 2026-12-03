import Link from 'next/link'
import Peaks from '@/components/Peaks'

const nav = [['About', '/about'], ['Meet the Team', '/team'], ['Programs', '/programs'], ['How it works', '/how-it-works'], ['Contact', '/contact']]
const legal = [['Privacy Policy', '/privacy'], ['Terms of Use', '/terms']]

export default function SiteFooter() {
  return (
    <footer data-site-chrome className="on-dark bg-deep text-cream">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Peaks onDark className="h-10 w-auto" />
          <p className="mt-3 font-display text-2xl font-bold text-gold">Yelwa Leagues</p>
          <p className="text-cream/80">A Program of Yelwax Solutions</p>
        </div>
        <ul className="space-y-2">{nav.map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1 hover:text-gold">{l}</Link></li>)}</ul>
        <ul className="space-y-2">{legal.map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1 hover:text-gold">{l}</Link></li>)}</ul>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-cream/70">© 2026 Yelwax Solutions Inc. All rights reserved.</div>
    </footer>
  )
}
