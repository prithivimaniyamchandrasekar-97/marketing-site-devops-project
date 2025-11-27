type FooterProps = {
  links: { label: string; href: string }[]
  socials: { label: string; href: string }[]
}

export default function Footer({ links, socials }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 md:px-10 lg:px-0">
        <div className="flex flex-wrap gap-4">
          {links.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          {socials.map((social) => (
            <a key={social.label} href={social.href} className="hover:text-white">
              {social.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Northstar Demand Studio</p>
      </div>
    </footer>
  )
}

