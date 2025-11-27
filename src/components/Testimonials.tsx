import SectionHeading from './SectionHeading'

type Testimonial = {
  quote: string
  author: string
  role: string
}

type TestimonialsProps = {
  testimonials: Testimonial[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section>
      <SectionHeading
        eyebrow="Signal"
        title="What revenue leaders say"
        description="Our partnerships last an average of 14 months because we build marketing systems their teams can actually run."
        align="center"
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.author}
            className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-inner shadow-black/20"
          >
            <blockquote className="text-lg text-slate-100">“{testimonial.quote}”</blockquote>
            <figcaption className="mt-6 text-sm text-slate-400">
              <span className="font-semibold text-white">{testimonial.author}</span> ・{' '}
              {testimonial.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

