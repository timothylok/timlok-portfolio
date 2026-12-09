import { clients } from '@/app/data/clients'

function ClientLink({ slug, name, logo, hidden }: { slug: string; name: string; logo?: string; hidden?: boolean }) {
  return (
    <a
      href={`/clients/${slug}`}
      data-umami-event={`Client: ${name}`}
      aria-label={`${name} — read the story`}
      tabIndex={hidden ? -1 : undefined}
      className="marquee-item mr-12 sm:mr-16 flex h-12 shrink-0 items-center opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay-500"
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt="" className="h-8 sm:h-9 w-auto max-w-[9rem] object-contain" loading="lazy" />
      ) : (
        <span className="text-lg sm:text-xl font-display font-medium tracking-tight text-foreground whitespace-nowrap">{name}</span>
      )}
    </a>
  )
}

export default function Clients() {
  if (clients.length === 0) return null

  return (
    <section aria-labelledby="clients-heading" className="max-w-5xl mx-auto px-6 pb-16">
      <h2 id="clients-heading" className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
        Worked with
      </h2>
      <div className="marquee">
        <div className="marquee-track">
          {clients.map((c) => (
            <ClientLink key={c.slug} {...c} />
          ))}
          <div className="marquee-dup flex" aria-hidden="true">
            {clients.map((c) => (
              <ClientLink key={c.slug} {...c} hidden />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
