import { Suspense } from 'react'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'
import TrackView from '@/components/TrackView'
import BrochureForm from './BrochureForm'

export const metadata = { title: 'Get the brochure', description: 'Download the Yelwa Leagues brochure: the three phases, the courses, how classes run and how joining works.' }

const inside = ['What Yelwa Leagues is', 'Who it’s for', 'Three phases, one path', 'Your pace', 'What you get', 'How joining works', 'The custom learning track', 'The culture']

export default function Brochure() {
  return (
    <Section>
      <TrackView name="brochure_viewed" />
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        <div className="md:pt-2">
          <h1 className="font-display text-[clamp(2.25rem,5vw+1rem,3.75rem)] font-bold leading-[1.1] text-navy">Get the brochure</h1>
          <p className="mt-4 text-lg">Tell us who you are and download the brochure straight away. We will follow up on WhatsApp to answer any questions.</p>
          <h2 className="mt-8 font-display text-xl font-bold text-navy">What’s inside</h2>
          <ul className="mt-3 space-y-2">
            {inside.map((i) => (
              <li key={i} className="flex gap-3"><svg viewBox="0 0 20 20" className="mt-1.5 h-5 w-5 shrink-0 text-forest" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>{i}</li>
            ))}
          </ul>
        </div>
        <Card elevated className="md:p-8">
          <Suspense fallback={null}><BrochureForm /></Suspense>
        </Card>
      </div>
    </Section>
  )
}
