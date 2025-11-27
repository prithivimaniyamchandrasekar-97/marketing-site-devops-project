import SectionHeading from './SectionHeading'
import Button from './Button'
import { cn } from '../lib/cn'

type Plan = {
  name: string
  price: string
  description: string
  items: string[]
  highlight?: boolean
}

type PricingProps = {
  plans: Plan[]
}

export default function Pricing({ plans }: PricingProps) {
  return (
    <section id="pricing">
      <SectionHeading
        eyebrow="Engagements"
        title="Choose a pod, extend or pause anytime"
        description="Each plan includes dedicated strategy, async collaboration in Slack, and weekly reporting snapshots."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              'flex flex-col rounded-2xl border border-white/10 p-6',
              plan.highlight
                ? 'bg-brand/10 shadow-glow shadow-brand/40'
                : 'bg-slate-900/50',
            )}
          >
            <div className="flex-1">
              <p className="text-sm font-semibold text-brand">{plan.name}</p>
              <p className="mt-2 text-3xl font-display text-white">{plan.price}</p>
              <p className="mt-2 text-sm text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Button href="#contact" variant={plan.highlight ? 'primary' : 'secondary'} className="mt-8 w-full">
              Book this pod
            </Button>
          </article>
        ))}
      </div>
    </section>
  )
}

