import { cn } from '../lib/cn'

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  className?: string
  children: React.ReactNode
}

const baseStyles =
  'inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'

const variants = {
  primary:
    'bg-brand text-white shadow-glow hover:bg-brand-dark focus-visible:outline-brand/80',
  secondary:
    'bg-white/10 text-white backdrop-blur hover:bg-white/20 border border-white/20 focus-visible:outline-white/60',
  ghost:
    'text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 focus-visible:outline-white/60',
}

export default function Button({ variant = 'primary', href, className, children }: ButtonProps) {
  const Component = href ? 'a' : 'button'

  return (
    <Component
      href={href}
      className={cn(baseStyles, variants[variant], className)}
      {...(!href && { type: 'button' })}
    >
      {children}
    </Component>
  )
}

