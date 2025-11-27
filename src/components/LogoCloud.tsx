type LogoCloudProps = {
  logos: string[]
}

export default function LogoCloud({ logos }: LogoCloudProps) {
  return (
    <section aria-label="Client logos" className="rounded-3xl border border-brand/10 bg-white/5 p-8 backdrop-blur">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
        trusted across gotham & beyond
      </p>
      <div className="mt-6 grid grid-cols-2 gap-6 text-center text-sm text-slate-400 sm:grid-cols-3 lg:grid-cols-6">
        {logos.map((logo) => (
          <span key={logo} className="font-semibold text-slate-200">
            {logo}
          </span>
        ))}
      </div>
    </section>
  )
}

