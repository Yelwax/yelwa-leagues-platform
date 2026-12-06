import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Chip from '@/components/ui/Chip'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import Peaks from '@/components/Peaks'

export const metadata = { title: 'Programs', description: 'Three phases, Incubation, Momentum and Acceleration, plus a custom learning track.' }

const h2 = 'font-display text-[clamp(1.75rem,3vw+.75rem,2.75rem)] font-bold leading-tight'
const pace = [['6+ hours a week', 'Faster still'], ['6 hours a week', 'About 3 months'], ['4 hours a week', 'About 5 months'], ['2 hours a week', 'About 12 months']]
const track = ['Discovery meeting', 'Scoped plan', 'Agreed schedule', 'Sessions delivered']

function CourseGrid({ items, note }: { items: [string, string?][]; note?: string }) {
  return (
    <div className="mt-6">
      {note && <p className="mb-3 text-base font-semibold text-muted">{note}</p>}
      <div className="grid gap-4 md:grid-cols-3">
        {items.map(([name, sub]) => <Card key={name}><h3 className="font-display text-xl font-bold text-navy">{name}</h3>{sub && <p className="mt-1 text-muted">{sub}</p>}</Card>)}
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-deep text-cream">
        <Peaks onDark className="pointer-events-none absolute -bottom-6 -right-10 h-[22rem] w-auto opacity-[0.07]" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <h1 className="font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-white">Programs</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/90 md:text-xl">Every member starts in the phase that fits where they are, based on their intake form and a short conversation with us.</p>
        </div>
      </section>

      <Section>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3"><Chip>Phase 1</Chip><Chip tone="gold">3 to 12 months</Chip></div>
          <h2 className={`${h2} mt-3 text-navy`}>Incubation</h2>
          <p className="mt-3 max-w-2xl text-lg">The foundation level. Business, value, money, markets and systems, made up of three core courses:</p>
          <CourseGrid items={[['Business Awareness and Financial Literacy'], ['Automation and Systems'], ['Marketing and Growth']]} />
          <div className="mt-10 rounded-2xl border border-[#E3DCC8] bg-white p-6">
            <h3 className="font-display text-xl font-bold text-navy">Incubation takes as long as your week allows</h3>
            <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {pace.map(([hours, time]) => <div key={hours}><dt className="font-semibold text-navy">{hours}</dt><dd className="text-muted">{time}</dd></div>)}
            </dl>
          </div>
        </Reveal>
      </Section>

      <Section tone="white">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3"><Chip>Phase 2</Chip><Chip tone="gold">6 to 18 months</Chip></div>
          <h2 className={`${h2} mt-3 text-navy`}>Momentum</h2>
          <p className="mt-3 max-w-2xl text-lg">Hands-on work on your own business, with a mentor beside you. Test ideas in the real market. Three advanced courses sit at this level:</p>
          <CourseGrid items={[['AI Leverage'], ['Capital'], ['Management', 'Taught to MBA standard']]} />
        </Reveal>
      </Section>

      <Section>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3"><Chip>Phase 3</Chip><Chip tone="gold">Open-ended</Chip></div>
          <h2 className={`${h2} mt-3 text-navy`}>Acceleration</h2>
          <p className="mt-3 max-w-2xl text-lg">Scaling, pitching and investor access, for businesses ready for the next level. Grow customers, revenue and team.</p>
          <CourseGrid note="What happens here" items={[['Pitch days'], ['Investor exposure'], ['Expos and bootcamps']]} />
        </Reveal>
      </Section>

      <Section tone="dark">
        <Reveal>
          <h2 className={`${h2} text-gold`}>Your own track</h2>
          <p className="mt-3 max-w-2xl text-lg text-cream/90">Know exactly what you want to learn? Tell us, and we’ll shape your journey, schedule and handouts around it. It is open to everyone, with no pods and no phase assessments, and you receive a certificate of completion for the topics you cover.</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {track.map((t, i) => (
              <li key={t} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="font-display text-2xl font-bold text-gold">{i + 1}</span>
                <p className="mt-1 font-semibold">{t}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10"><Button href="/how-it-works" variant="onDark">See how joining works</Button></div>
        </Reveal>
      </Section>
    </>
  )
}
