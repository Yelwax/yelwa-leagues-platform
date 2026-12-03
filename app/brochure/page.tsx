import { Suspense } from 'react'
import { h1, wrap } from '@/lib/ui'
import TrackView from '@/components/TrackView'
import BrochureForm from './BrochureForm'

export const metadata = { title: 'Get the brochure' }

export default function Brochure() {
  return (
    <div className={wrap}>
      <TrackView name="brochure_viewed" />
      <h1 className={h1}>Get the brochure</h1>
      <p className="mt-4 leading-relaxed">Tell us who you are and download the brochure straight away. We will follow up on WhatsApp to answer any questions.</p>
      <Suspense fallback={null}><BrochureForm /></Suspense>
    </div>
  )
}
