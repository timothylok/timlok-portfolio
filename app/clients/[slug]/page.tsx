import { notFound } from 'next/navigation'
import Nav from '../../components/nav'
import Footer from '../../components/footer'
import { SITE_NAME } from '@/app/data/site'
import { clients } from '@/app/data/clients'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return clients.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: Props) {
  const client = clients.find((c) => c.slug === params.slug)
  return {
    title: `${client?.name ?? 'Client'} — ${SITE_NAME}`,
    robots: { index: false, follow: true },
  }
}

export default function ClientPage({ params }: Props) {
  const client = clients.find((c) => c.slug === params.slug)
  if (!client) notFound()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-24">
        <header className="border-t-2 border-clay-500/50 border-b border-border pt-8 pb-10">
          <h1 className="text-4xl font-display font-light text-foreground mb-4 [text-wrap:balance]">{client.name}</h1>
          <p className="text-foreground/65 leading-relaxed max-w-2xl">Story coming soon.</p>
        </header>
        <a href="/" className="inline-block mt-8 text-sm text-foreground/70 hover:text-clay-600 transition-colors">
          ← Back home
        </a>
      </div>
      <Footer />
    </main>
  )
}
