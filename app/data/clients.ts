export type Client = {
  slug: string
  name: string
  /** Path under /public, e.g. '/images/clients/acme.svg'. Omit to show the name as a text wordmark. */
  logo?: string
}

export const clients: Client[] = [
  { slug: 'axa', name: 'AXA', logo: '/images/clients/axa.svg' },
  { slug: 'hsbc', name: 'HSBC', logo: '/images/clients/hsbc.svg' },
  { slug: 'westpac', name: 'Westpac', logo: '/images/clients/westpac.png' },
  { slug: 'fonterra', name: 'Fonterra', logo: '/images/clients/fonterra.png' },
  { slug: 'ingram-micro', name: 'Ingram Micro', logo: '/images/clients/ingram-micro.png' },
  { slug: 'land-information-new-zealand', name: 'Land Information New Zealand', logo: '/images/clients/linz.svg' },
  { slug: 'nz-post', name: 'NZ Post', logo: '/images/clients/nz-post.svg' },
  { slug: 'aon', name: 'Aon', logo: '/images/clients/aon.png' },
  { slug: 'standard-chartered', name: 'Standard Chartered', logo: '/images/clients/standard-chartered.svg' },
]
