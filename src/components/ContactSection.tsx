import Button from './Button'
import SectionHeading from './SectionHeading'

type ContactSectionProps = {
  eyebrow: string
  title: string
  description: string
  highlight: string[]
  contact: {
    email: string
    response: string
  }
}

export default function ContactSection({
  eyebrow,
  title,
  description,
  highlight,
  contact,
}: ContactSectionProps) {
  return (
    <section id="contact">
      <div className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900/80 to-brand/10 p-8 md:grid-cols-2">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="space-y-6">
          <ul className="space-y-3 text-sm text-slate-200">
            {highlight.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
            <p className="text-sm text-slate-400">Email</p>
            <p className="text-lg font-semibold text-white">{contact.email}</p>
            <p className="mt-2 text-sm text-slate-400">{contact.response}</p>
            <Button href={`mailto:${contact.email}`} className="mt-6 w-full">
              Send a note
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

