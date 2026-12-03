// The three ascending peaks: Incubation, Momentum, Acceleration.
export default function Peaks({ onDark = false, className = 'h-8 w-auto', label }: { onDark?: boolean; className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <polygon points="0,40 14,20 28,40" fill="#1A5C2A" />
      <polygon points="18,40 32,11 46,40" fill="#C9A84C" />
      <polygon points="36,40 48,1 60,40" fill={onDark ? '#F4F1EA' : '#1B2A4A'} />
    </svg>
  )
}
