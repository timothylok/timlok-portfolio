import Nav from './components/nav'
import Hero from './components/hero'
import Clients from './components/clients'
import Projects from './components/projects'
import About from './components/about'
import CTA from './components/cta'
import Footer from './components/footer'
import { projectSchemas } from './data/project-schemas'

export const metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchemas) }}
      />
      <Nav />
      <Hero />
      <Clients />
      <Projects />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}
