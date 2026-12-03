// Shared class names. Older pages use these; newer pages use the components in components/ui.
export const h1 = 'font-display text-[clamp(2.25rem,5vw+1rem,4rem)] font-bold leading-[1.1] text-navy'
export const h2 = 'font-display text-[clamp(1.6rem,3vw+.75rem,2.5rem)] font-bold leading-tight text-navy'
export const wrap = 'mx-auto max-w-3xl px-5 py-8 sm:py-12'
export const btn = 'inline-block rounded-full bg-gold px-6 py-3 font-semibold text-navy transition active:scale-95'
export const card = 'rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy/5'
export const initials = (name?: string | null) =>
  (name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('') || '?'
