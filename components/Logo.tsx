import Peaks from '@/components/Peaks'

// The logo drawn in code, so it is sharp at any size and sits cleanly on light or dark backgrounds.
export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Peaks onDark={onDark} className="h-9 w-auto" />
      <span className="leading-none">
        <span className={`block font-display text-[1.4rem] font-bold tracking-wide ${onDark ? 'text-white' : 'text-navy'}`}>YELWA</span>
        <span className={`mt-1 block text-[0.7rem] font-semibold tracking-[0.3em] ${onDark ? 'text-gold' : 'text-gold-text'}`}>LEAGUES</span>
      </span>
    </span>
  )
}
