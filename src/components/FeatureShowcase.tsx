import SectionHeading from './SectionHeading'

type Feature = {
  id: string
  label: string
  title: string
  description: string
  bullets: string[]
}

type FeatureShowcaseProps = {
  features: Feature[]
}

export default function FeatureShowcase({ features }: FeatureShowcaseProps) {
  return (
    <section id="approach" className="space-y-10">
      <SectionHeading
        eyebrow="Operating model"
        title="Detect, sprint, hand off the utility belt"
        description="Recon informs every move, the knight shift executes, and your team keeps the tooling once the skyline calms down."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/70 to-slate-950/70 p-6"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-brand">{feature.label}</p>
            <h3 className="mt-3 font-display text-2xl text-white">{feature.title}</h3>
            <p className="mt-3 text-slate-300">{feature.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {feature.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-xs text-slate-300">
                    ✓
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

