import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { h1 } from '@/lib/ui'

const steps: [string, string][] = [
  ['stage_selected', 'Used the stage selector'],
  ['brochure_viewed', 'Opened the brochure form'],
  ['brochure_submitted', 'Requested the brochure'],
  ['account_created', 'Created an account'],
  ['intake_started', 'Started the intake form'],
  ['intake_completed', 'Completed the intake form'],
]

async function Content({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days: d } = await searchParams
  const days = [7, 30, 90].includes(Number(d)) ? Number(d) : 30
  const since = new Date(Date.now() - days * 86400000).toISOString()
  const supabase = await createClient()
  const all: [string, string][] = [...steps, ['how_it_works_viewed', 'Viewed How joining works']]
  const counts = await Promise.all(all.map(async ([name]) => {
    const { count } = await supabase.from('analytics_events').select('id', { count: 'exact', head: true }).eq('name', name).gte('created_at', since)
    return count ?? 0
  }))
  const chip = (on: boolean) => `rounded-full px-4 py-2 text-sm font-semibold ${on ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-navy/15'}`
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <h1 className={h1}>Funnel</h1>
      <p className="mt-2 text-sm text-muted">Anonymous counts of events, not of people. Nothing here identifies a visitor.</p>
      <div className="mt-5 flex gap-2">{[7, 30, 90].map((n) => <Link key={n} href={`/admin/funnel?days=${n}`} className={chip(days === n)}>Last {n} days</Link>)}</div>
      <ol className="mt-8 space-y-3">
        {steps.map(([, label], i) => {
          const n = counts[i], prev = i ? counts[i - 1] : 0
          const pct = i && prev ? `${Math.round((n / prev) * 100)}% of the step before` : ''
          return (
            <li key={label} className="rounded-2xl border border-[#E3DCC8] bg-white p-4">
              <div className="flex items-baseline justify-between gap-4"><span className="font-semibold text-navy">{label}</span><span className="font-display text-3xl font-bold text-navy">{n}</span></div>
              <div className="mt-2 h-2 rounded-full bg-cream"><div className="h-2 rounded-full bg-gold" style={{ width: `${counts[0] ? Math.min(100, Math.round((n / Math.max(counts[0], 1)) * 100)) : 0}%` }} /></div>
              {pct && <p className="mt-1 text-sm text-muted">{pct}</p>}
            </li>
          )
        })}
      </ol>
      <p className="mt-6">Viewed How joining works: <strong className="text-navy">{counts[steps.length]}</strong></p>
      <p className="mt-6"><Link href="/admin" className="text-navy underline">Back to admin</Link></p>
    </div>
  )
}
export default function Page({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  return <Suspense fallback={<div className="mx-auto max-w-3xl px-5 py-12"><p>Loading...</p></div>}><Content searchParams={searchParams} /></Suspense>
}
