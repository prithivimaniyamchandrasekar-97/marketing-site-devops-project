import SectionHeading from './SectionHeading'

type CaseStudy = {
  company: string
  headline: string
  summary: string
  metrics: { label: string; value: string }[]
}

type CaseStudiesProps = {
  studies: CaseStudy[]
}

export default function CaseStudies({ studies }: CaseStudiesProps) {
  return (
    <section id="case-studies">
      <SectionHeading
        eyebrow="Field reports"
        title="Operations that already lit up the skyline"
        description="Most missions stay sealed, but these partners let us share the highlights."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {studies.map((study) => (
          <article key={study.company} className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>{study.company}</span>
              <span>Growth</span>
            </div>
            <h3 className="mt-4 font-display text-2xl text-white">{study.headline}</h3>
            <p className="mt-3 text-sm text-slate-300">{study.summary}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
              {study.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-slate-400">{metric.label}</dt>
                  <dd className="mt-2 text-xl font-semibold text-white">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

