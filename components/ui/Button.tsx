import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'onDark' | 'text' | 'textOnDark'
const base = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60'
const look: Record<Variant, string> = {
  primary: 'bg-navy px-6 py-3 text-white hover:bg-[#24375F]',
  secondary: 'border-2 border-gold px-6 py-2.5 text-navy hover:bg-gold/15',
  onDark: 'bg-gold px-6 py-3 text-navy hover:bg-[#D8B95E]',
  text: 'px-1 text-navy underline underline-offset-4 hover:text-forest',
  textOnDark: 'px-1 text-cream underline underline-offset-4 hover:text-gold',
}

type Props = { variant?: Variant; href?: string; loading?: boolean; className?: string; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export default function Button({ variant = 'primary', href, loading, className = '', children, ...rest }: Props) {
  const cls = `${base} ${look[variant]} ${className}`
  if (href) return <Link href={href} className={cls}>{children}</Link>
  return (
    <button {...rest} disabled={rest.disabled || loading} aria-busy={loading || undefined} className={cls}>
      {loading && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  )
}
