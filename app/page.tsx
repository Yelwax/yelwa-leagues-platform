import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Peaks from '@/components/Peaks'
import StageSelector from '@/components/StageSelector'
import PhasePath from '@/components/PhasePath'
import { team } from '@/lib/team'
import { site } from '@/lib/site'

const h2 = 'font-display text-[clamp(1.75rem,3vw+.75rem,2.75rem)] font-bold leading-tight'

const audience = [
  ['Business owners and professionals', 'Side hustlers, small business owners and people starting something.'],
  ['Students and young builders', '12 and above. Parent or guardian consent for under 18s.'],
  ['Organizations', 'Training staff in business thinking, marketing and productivity.'],
]
const learning = ['Weekly masterclasses', 'Business 101 curriculum', 'Resource library', 'Podcast and audio', 'Case studies and assignments']
const growth = ['Accountability pods', 'Mentor access (Momentum and up)', 'Networking evenings', 'Bootcamps and expos', 'Pitch days (Acceleration)']

const faqs = [
  ['Is this for me?', 'If you’re a serious Nigerian business owner or founder, or you’re ready to build something of your own, yes. If you have an idea, a young business or one that’s stuck, there’s a place for you to start. And if you’re simply curious about business and want to learn it for its own sake, you’re welcome here too. Curiosity is often where it begins, and as you learn, you’ll see for yourself where you want to take part.'],
  ['How do the classes actually work?', 'Muhammad leads live sessions built around real Nigerian businesses. You learn, apply it to your own business, and work alongside a pod of people at a similar stage.'],
  ['Can I focus on just what I need?', 'Yes. With the custom track, you tell us what you want to learn, and we shape your journey around it: your schedule, your timetable and your handouts.'],
  ['Will I have time for this?', 'Choose the pace that fits your week: 2, 4, 6 or 6+ hours a week, including live sessions and practice. Tell us how much time you have and we’ll place you accordingly.'],
  ['Is there a fee?', 'Yes, membership is paid. We don’t believe in surprises, so we walk you through the details in your conversation with us, before you commit to anything.'],
  ['How quickly can I get started?', 'Joining is a conversation, not a checkout. You read the brochure, fill in a short form, and talk with us. Then we place you in the right pod.'],
  ['Do I need to have a business already?', 'No. If you have an idea, Incubation is where you begin. If you already run something, we’ll point you to the phase that fits.'],
]

function Marker({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return <p className={`flex items-center gap-2 text-base font-semibold ${onDark ? 'text-gold' : 'text-gold-text'}`}><Peaks onDark={onDark} className="h-4 w-auto" />{children}</p>
}
const Tick = () => <svg viewBox="0 0 20 20" className="mt-1.5 h-5 w-5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>

export default function Home() {
  const founder = team[0]
  const photo = founder.photo || site.founderPhoto
  return (
    <>
      {/* 1. Hero (dark) */}
      <section className="on-dark relative overflow-hidden bg-deep text-cream">
        <Peaks onDark className="pointer-events-none absolute -bottom-6 -right-10 h-[26rem] w-auto opacity-[0.07] md:h-[34rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.18),transparent_65%)]" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-32">
          <h1 className="max-w-3xl font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-white">Most Nigerians build businesses to survive.</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-cream/90 md:text-2xl">Yelwa Leagues gives serious Nigerian business owners the skills, systems and mentorship to build businesses that scale.</p>
          <div className="mt-10"><Button href="/how-it-works" variant="onDark">See how Yelwa Leagues works</Button></div>
        </div>
      </section>

      {/* 2. Stage selector (light) */}
      <Section>
        <Reveal>
          <h2 className={`${h2} text-navy`}>Where is your business today?</h2>
          <p className="mt-3 max-w-xl text-muted">Tell us where you are and what’s slowing you down. We’ll point you to the right place to start.</p>
          <StageSelector />
        </Reveal>
      </Section>

      {/* 3. Three phases (white) */}
      <Section tone="white">
        <Reveal>
          <h2 className={`${h2} text-navy`}>Three phases, one path</h2>
          <PhasePath />
          <div className="mt-8"><Button href="/programs" variant="text">See the programs</Button></div>
        </Reveal>
      </Section>

      {/* 4. Who it's for (light) */}
      <Section>
        <Reveal>
          <Marker>Who it’s for</Marker>
          <h2 className={`${h2} mt-3 text-navy`}>Anyone serious about building.</h2>
          <p className="mt-3 max-w-xl text-muted">No degree or experience needed. Just the seriousness to show up and apply what you learn.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {audience.map(([t, d]) => (
              <Card key={t}><h3 className="font-display text-xl font-bold text-navy">{t}</h3><p className="mt-2 text-ink">{d}</p></Card>
            ))}
          </div>
          <p className="mt-8 font-medium text-navy">Curious about business? You’re welcome too.</p>
        </Reveal>
      </Section>

      {/* 5. What you get (dark) */}
      <Section tone="dark">
        <Reveal>
          <Marker onDark>What you get</Marker>
          <h2 className={`${h2} mt-3 text-white`}>More than classes. A complete system.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[['Learning', learning], ['Community and growth', growth]].map(([title, items]) => (
              <div key={title as string} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <h3 className="font-display text-2xl font-bold text-gold">{title as string}</h3>
                <ul className="mt-4 space-y-3">{(items as string[]).map((i) => <li key={i} className="flex gap-3"><Tick /><span>{i}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 6. Founder card (light) */}
      <Section>
        <Reveal>
          <Card elevated className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {photo
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={photo} alt={founder.name} width={96} height={96} loading="lazy" className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-gold/50" />
              : <div aria-hidden="true" className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-navy font-display text-3xl font-bold text-gold ring-4 ring-gold/50">MIA</div>}
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">{founder.name}</h2>
              <p className="font-semibold text-forest">{founder.role}</p>
              <p className="mt-3 max-w-2xl">Muhammad leads the live sessions and built the curriculum around real Nigerian businesses, real customers and real challenges. He started Yelwa Leagues because too many talented Nigerians with good ideas never get to actualise or scale them, a bottleneck he knows first-hand.</p>
              <div className="mt-3"><Button href="/team" variant="text">Meet the team</Button></div>
            </div>
          </Card>
        </Reveal>
      </Section>

      {/* 7. FAQ (white). Every answer is in the page. */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className={`${h2} text-navy`}>Questions people ask</h2>
          <div className="mt-8 divide-y divide-[#E3DCC8] border-y border-[#E3DCC8]">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq" className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7.5l6 6 6-6" /></svg>
                </summary>
                <p className="pb-5 pr-9 text-ink">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* 8. Closing call to action (dark) */}
      <Section tone="dark">
        <Reveal>
          <h2 className={`${h2} max-w-2xl text-gold`}>Joining is a conversation, not a checkout</h2>
          <p className="mt-4 max-w-xl text-lg text-cream/90">You read the brochure, fill in a short form, and talk with us before anything else happens, so we can place you in the right pod.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="/brochure" variant="onDark">Get the brochure</Button>
            <Button href="/how-it-works" variant="textOnDark">See how joining works</Button>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
