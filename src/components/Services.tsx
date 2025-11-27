import SectionHeading from './SectionHeading'

type Service = {
  title: string
  description: string
  deliverables: string[]
}

type ServicesProps = {
  services: Service[]
}

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services">
      <SectionHeading
        eyebrow="Nocturnal capabilities"
        title="Programs engineered for Gotham-grade launches"
        description="Spin up the pod you need—signal architects, shadow ops, or detective intelligence. We wire into your stack within 48 hours."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 shadow-inner shadow-black/20"
          >
            <h3 className="font-display text-2xl text-white">{service.title}</h3>
            <p className="mt-3 text-slate-300">{service.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

