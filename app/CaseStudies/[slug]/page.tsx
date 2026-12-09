import { notFound } from 'next/navigation'
import Nav from '@/app/components/nav'
import Footer from '@/app/components/footer'
import { caseStudies, getCaseStudy, getRelated } from '@/app/data/case-studies'

const base = 'https://portfolio.timlok.si'

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = getCaseStudy(params.slug)
  if (!cs) return {}
  return {
    title: `${cs.title} — Case Study | Tim Lok`,
    description: cs.summary,
    alternates: { canonical: `/CaseStudies/${params.slug}` },
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = getCaseStudy(params.slug)
  if (!cs) notFound()

  const related = getRelated(params.slug)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${base}/CaseStudies` },
      { '@type': 'ListItem', position: 3, name: cs!.title, item: `${base}/CaseStudies/${params.slug}` },
    ],
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Nav />

      <article className="max-w-3xl mx-auto px-6 pt-16 pb-20">

        {/* Back link */}
        <a
          href="/CaseStudies"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground/80 transition-colors mb-10"
        >
          ← All case studies
        </a>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-foreground leading-tight mb-4 [text-wrap:balance]">
            {cs.title}
          </h1>
          <p className="text-lg text-foreground/65 leading-relaxed mb-6">{cs.summary}</p>
          <div className="flex flex-wrap gap-2">
            {cs.tags.map((tag) => (
              <span key={tag} className="text-xs font-mono text-muted-foreground bg-clay-50 border border-clay-100 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Sections */}
        <div className="space-y-12">
          {cs.sections.map((section) => (
            <section key={section.heading} className="border-t border-border pt-8">
              <h2 className="text-base font-display font-medium text-foreground mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                {section.paragraphs?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pl-4">
                    {section.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-muted-foreground mt-1.5 shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Related case studies */}
        {related.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm font-display font-medium text-foreground mb-6">Related Case Studies</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border border-border rounded-xl overflow-hidden">
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={`/CaseStudies/${r.slug}`}
                  className="group bg-card p-5 flex flex-col gap-2 hover:-translate-y-0.5 transition-transform motion-reduce:hover:translate-y-0 motion-reduce:transition-none"
                >
                  <p className="text-sm font-medium text-foreground group-hover:text-foreground/80 transition-colors leading-snug">
                    {r.title}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{r.summary}</p>
                  <span className="text-xs font-mono text-muted-foreground/70 group-hover:text-foreground/60 transition-colors mt-auto pt-1">
                    Read →
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <a
            href="/CaseStudies"
            className="text-sm text-muted-foreground hover:text-foreground/80 font-mono transition-colors"
          >
            ← All case studies
          </a>
          <a
            href="/contact"
            className="text-sm text-foreground/60 hover:text-foreground transition-colors"
          >
            Work with me →
          </a>
        </div>
      </article>

      <Footer />
    </main>
  )
}
