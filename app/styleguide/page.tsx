import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Chip from '@/components/ui/Chip'
import Section from '@/components/ui/Section'
import Skeleton from '@/components/ui/Skeleton'
import Reveal from '@/components/ui/Reveal'
import Peaks from '@/components/Peaks'

export const metadata = { title: 'Style guide', robots: { index: false, follow: false } }

const colours = [
  ['Navy', '#1B2A4A', 'bg-navy', 'Headings, primary buttons', 'White on navy 14.2 : 1'],
  ['Forest green', '#1A5C2A', 'bg-forest', 'Secondary accents', 'On cream 7.1 : 1'],
  ['Gold', '#C9A84C', 'bg-gold', 'Accents, buttons, text on dark', 'On deep green 7.5 : 1'],
  ['Gold for text', '#866A1D', 'bg-gold-text', 'Gold text on light backgrounds', 'On cream 4.55 : 1, on white 5.1 : 1'],
  ['Cream', '#F4F1EA', 'bg-cream border border-black/10', 'Page background', 'Navy on cream 12.6 : 1'],
  ['Deep green', '#0D1F0F', 'bg-deep', 'Dark sections, hero, footer', 'Cream on deep 15.3 : 1'],
  ['Ink', '#1A1A1A', 'bg-ink', 'Body text', 'On cream 15.4 : 1'],
  ['Muted', '#555555', 'bg-muted', 'Secondary text', 'On cream 6.6 : 1'],
]

export default function StyleGuide() {
  return (
    <>
      <Section>
        <p className="text-sm font-semibold text-gold-text">Internal page. Not listed in search.</p>
        <h1 className="mt-2 font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-navy">Yelwa Leagues style guide</h1>
        <p className="mt-4 max-w-2xl text-muted">Everything the site is built from. Each later stage uses only these parts, so the whole site stays consistent.</p>
        <Peaks className="mt-6 h-14 w-auto" label="Three ascending peaks" />
      </Section>

      <Section tone="white">
        <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Colour</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map(([name, hex, cls, use, ratio]) => (
            <div key={name} className="overflow-hidden rounded-2xl border border-[#E3DCC8]">
              <div className={`h-20 ${cls}`} />
              <div className="p-4 text-base"><p className="font-bold text-navy">{name} <span className="font-normal text-muted">{hex}</span></p><p className="text-sm">{use}</p><p className="mt-1 text-sm text-muted">{ratio}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Type</h2>
        <div className="mt-6 space-y-5">
          <p className="font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-navy">Headline: Source Serif 4, 36 to 64 px</p>
          <p className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Section heading, 26 to 40 px</p>
          <p className="font-display text-2xl font-bold text-navy">Sub-heading, 24 px</p>
          <p>Body text is Inter at 17 px on phones and 18 px on larger screens, with generous line spacing so a paragraph is easy to read in sunlight on a small screen.</p>
          <p className="text-sm text-muted">Small print, 14 px, in muted grey.</p>
        </div>
      </Section>

      <Section tone="white">
        <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Buttons</h2>
        <p className="mt-2 text-muted">All at least 44 px tall. Tab through them to see the focus ring.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="text">Text link</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="on-dark mt-6 flex flex-wrap gap-4 rounded-2xl bg-deep p-6">
          <Button variant="onDark">On dark sections</Button>
        </div>
      </Section>

      <Section>
        <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Cards, chips and loading</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card><h3 className="font-display text-xl font-bold text-navy">Flat card</h3><p className="mt-2">One pixel border and a hairline shadow.</p><div className="mt-4 flex gap-2"><Chip>Incubation</Chip><Chip tone="gold">2h a week</Chip><Chip tone="navy">General</Chip></div></Card>
          <Card elevated><h3 className="font-display text-xl font-bold text-navy">Raised card</h3><p className="mt-2">A softer, larger shadow for the one thing on a page that matters most.</p></Card>
        </div>
        <div className="mt-6 space-y-3 rounded-2xl border border-[#E3DCC8] bg-white p-6" aria-label="Loading placeholders">
          <Skeleton className="h-6 w-1/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" />
        </div>
      </Section>

      <Section tone="white">
        <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-navy">Form fields</h2>
        <div className="mt-6 grid max-w-xl gap-5">
          <label className="block font-semibold text-navy">Full name<input className="input mt-1 font-normal" placeholder="As you would like us to address you" /></label>
          <div>
            <label className="block font-semibold text-navy" htmlFor="sg-email">Email</label>
            <input id="sg-email" className="input mt-1" defaultValue="name@" aria-invalid="true" aria-describedby="sg-email-err" />
            <p id="sg-email-err" className="field-error">Please enter a full email address, like name@example.com.</p>
          </div>
          <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-6 w-6" /><span>I agree to be contacted about my enquiry. (Never ticked for you.)</span></label>
        </div>
      </Section>

      <Section tone="dark">
        <Reveal>
          <h2 className="font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold text-gold">Dark section</h2>
          <p className="mt-3 max-w-xl text-cream/90">Deep green with cream text, used for the hero, the closing call to action and the footer. This block fades in as you scroll to it, unless your phone is set to reduce motion.</p>
          <div className="mt-6"><Button variant="onDark">Get the brochure</Button></div>
        </Reveal>
      </Section>
    </>
  )
}
