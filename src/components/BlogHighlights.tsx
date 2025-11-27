import SectionHeading from './SectionHeading'

type BlogPost = {
  title: string
  excerpt: string
  tag: string
  readTime: string
}

type BlogHighlightsProps = {
  posts: BlogPost[]
}

export default function BlogHighlights({ posts }: BlogHighlightsProps) {
  return (
    <section id="insights">
      <SectionHeading
        eyebrow="Intel drops"
        title="Public dossiers from the Bat-files"
        description="A sliver of the experiments, dashboards, and creative rituals we normally keep encrypted."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-brand">{post.tag}</p>
            <h3 className="mt-4 font-display text-xl text-white">{post.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{post.excerpt}</p>
            <div className="mt-6 text-sm text-slate-400">{post.readTime}</div>
          </article>
        ))}
      </div>
    </section>
  )
}

