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
        <div className="relative hidden overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand/20 via-slate-900 to-slate-900 p-10 shadow-glow lg:block">
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.4em] text-brand">Operating rhythm</p>
            <h3 className="mt-4 font-display text-2xl text-white">Weekly sprint pod</h3>
            <p className="mt-2 text-slate-300">
              Strategist, RevOps partner, and creative lead running planning, stand-ups, and reviews as an embedded team.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-slate-200">
              {['Roadmap workshop', 'Creative reviews', 'Metrics cockpit'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand/20 text-brand">
                    •
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

