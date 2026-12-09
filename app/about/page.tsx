import Nav from '../components/nav'
import Footer from '../components/footer'
import { SITE_NAME } from '@/app/data/site'
import { aboutParagraphs, aboutBackground, aboutLinks, aboutLocation } from '@/app/data/about'

export const metadata = {
  title: `About — ${SITE_NAME}`,
  description: aboutParagraphs[0],
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      <div className="max-w-5xl mx-auto px-6 pt-16 pb-24">
        <header className="border-t-2 border-clay-500/50 border-b border-border pt-8 pb-10 mb-12">
          <h1 className="text-4xl font-display font-light text-foreground [text-wrap:balance]">About</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <div className="space-y-4 text-foreground/70 leading-relaxed max-w-prose [text-wrap:pretty]">
              {aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-sm font-display font-medium text-muted-foreground mb-3">Background</p>
              <ul className="space-y-2 text-sm text-foreground/70">
                {aboutBackground.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-display font-medium text-muted-foreground mb-3">Links</p>
              <ul className="space-y-2 text-sm">
                {aboutLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-clay-600 transition-colors">
                      {label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-display font-medium text-muted-foreground mb-3">Location</p>
              <p className="text-sm text-foreground/70">{aboutLocation}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
