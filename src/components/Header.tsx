import { useEffect, useState } from 'react'
import Button from './Button'
import { cn } from '../lib/cn'

type HeaderProps = {
  links: { label: string; href: string }[]
}

export default function Header({ links }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 10)
    handler()
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#030712]/90 backdrop-blur border-b border-brand/20 shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10 lg:px-0">
        <a href="#" className="font-display text-xl text-white">
          Midnight Signal
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex">
          <Button href="#contact" variant="primary">
            Summon the pod
          </Button>
        </div>
        <button
          className="text-white md:hidden"
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-slate-900/95 px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-slate-200">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="py-1 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button href="#contact" className="mt-4 w-full">
              Summon the pod
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

