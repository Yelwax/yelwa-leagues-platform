import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import Peaks from '@/components/Peaks'
import TrackView from '@/components/TrackView'

export const metadata = { title: 'How joining works', description: 'Joining Yelwa Leagues is a conversation, not a checkout. Five steps, about a week or two.' }

const steps = [
  ['Get the brochure', 'Leave your name and contact details and download it. It explains the three phases, the courses in each one and how classes run, so you know what you are stepping into before we ever speak.'],
  ['Fill in the intake form', 'Tell us about yourself, your business and what is slowing it down. Be honest about how many hours a week you can give, whether that is 2, 4, 6 or more. There is no wrong answer. It simply helps us choose the right pace and the right pod for you.'],
  ['Have a conversation with us', 'This is a short, friendly talk where we get to know you, hear your goals and answer every question you have. It is also where we work out whether the standard phases suit you, or whether a custom track built around exactly what you want to learn would serve you better.'],
  ['Receive your details', 'After the conversation, we send you everything that fits your phase and track, including the fee. No surprises.'],
  ['Confirm and get access', 'Once your membership is confirmed, we place you in a pod of people at a similar stage and open your member account. Your classes, your materials and your community are waiting inside.'],
]

export default function HowItWorks() {
  return (
    <>
      <TrackView name="how_it_works_viewed" />
      <section className="on-dark relative overflow-hidden bg-deep text-cream">
        <Peaks onDark className="pointer-events-none absolute -bottom-6 -right-10 h-[22rem] w-auto opacity-[0.07]" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <h1 className="max-w-3xl font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-white">How joining works</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/90 md:text-xl">Joining Yelwa Leagues is a conversation, not a checkout. The process takes a week or two, and that is deliberate. We want to know who is joining, understand where your business is today, and place you where you will do well. Here is exactly what to expect.</p>
          <div className="mt-8"><Button href="/brochure" variant="onDark">Start with the brochure</Button></div>
        </div>
      </section>

      <Section>
        <ol className="relative mx-auto max-w-3xl">
          <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 bg-gold/60" />
          {steps.map(([title, text], i) => (
            <li key={title} className="relative pb-8 pl-16 last:pb-0">
              <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-gold ring-4 ring-cream">{i + 1}</span>
              <Reveal>
                <div className="rounded-2xl border border-[#E3DCC8] bg-white p-6 shadow-[0_1px_2px_rgba(27,42,74,.06)]">
                  <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
                  <p className="mt-2 text-ink">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <Reveal>
          <p className="max-w-2xl font-display text-[clamp(1.5rem,2.5vw+.75rem,2.25rem)] font-bold leading-snug text-gold">The process takes a week or two. That is deliberate.</p>
          <div className="mt-8"><Button href="/brochure" variant="onDark">Start with the brochure</Button></div>
        </Reveal>
      </Section>
    </>
  )
}
