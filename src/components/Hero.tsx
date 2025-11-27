import Button from './Button'

type HeroProps = {
  eyebrow: string
  title: string
  description: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  stats: { label: string; value: string }[]
}

export default function Hero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  stats,
}: HeroProps) {
  return (
    <section id="hero" className="pt-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">{eyebrow}</p>
          <h1 className="mt-6 font-display text-4xl text-white md:text-5xl">{title}</h1>
          <p className="mt-6 text-lg text-slate-300">{description}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/5 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs uppercase tracking-[0.25em] text-slate-400">{stat.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative hidden overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] p-10 shadow-glow lg:block">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.4em] text-brand">Signal brief</p>
            <h3 className="mt-4 font-display text-2xl text-white">Midnight command pod</h3>
            <p className="mt-2 text-slate-300">
              A strategist, storyteller, and revenue ops partner monitoring Gotham-grade dashboards while the creative team
              scripts the next drop.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-slate-200">
              {['Signal audits', 'Drop choreography', 'Nightly intel recaps'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                    ★
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-brand">
              <svg
                className="h-8 w-8 text-brand"
                viewBox="0 0 64 64"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M32 6c-3.5 6.8-9.6 10.6-18 11 6.3 2.9 9.9 9.4 10 17-4.5-4-10.2-5.5-17-4 4.7 4.2 7 9.2 7 15-3.2-2.4-6.5-3.5-10-3 4.1 7.6 10.4 12.4 19 14-1.4-3.5-1.2-7 0.5-10.5 1.7 3.5 4.7 5.9 8.5 7.1-1.1-3.2-0.7-6.5 1.2-9.8 1.9 3.3 4.7 5.6 8.3 6.7-1.4-3.6-1.3-7.2 0.5-10.8 1.8 3.6 4.9 6 9.2 7.2-1.4-3.5-1.2-7 0.5-10.5 1.7 3.5 4.7 5.9 8.5 7.1-3.3-6.8-8.7-11.1-16-12 5.9-4.5 8.5-10.5 7.8-18.2C45.3 17 39.3 12.6 36 6Z" />
              </svg>
              <span>Signal online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

