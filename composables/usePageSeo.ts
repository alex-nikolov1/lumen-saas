interface PageSeoInput {
  /** Page title without the brand suffix — app.vue's titleTemplate appends "· Lumen". */
  title: string
  description: string
  /** Route path, e.g. "/pricing". Used for the canonical URL and og:url. */
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  publishedTime?: string
  author?: string
}

/**
 * One call per page that wires up every SEO tag the page needs.
 *
 * - useSeoMeta: typed, de-duplicated meta tags. Values are rendered on the
 *   server, so crawlers and social scrapers (which don't run JS) see them.
 * - og:* tags drive link previews on LinkedIn, Slack, Facebook, iMessage.
 * - twitter:card "summary_large_image" gives the wide preview on X.
 * - <link rel="canonical"> tells search engines the one true URL for this
 *   content, consolidating ranking signals from ?utm=… and trailing-slash variants.
 * - Absolute URLs are required for og:image / canonical, so they are built
 *   from runtimeConfig.public.siteUrl (set per environment).
 */
export function usePageSeo(input: PageSeoInput) {
  const { siteUrl } = useRuntimeConfig().public
  const origin = String(siteUrl).replace(/\/$/, '')
  const url = `${origin}${input.path === '/' ? '' : input.path}` || origin
  const image = `${origin}${input.image ?? '/og.png'}`
  const fullTitle = `${input.title} · Lumen`

  useSeoMeta({
    title: input.title,
    description: input.description,
    ogType: input.type ?? 'website',
    ogSiteName: 'Lumen',
    ogTitle: fullTitle,
    ogDescription: input.description,
    ogUrl: url,
    ogImage: image,
    ogImageAlt: input.imageAlt ?? 'Lumen — marketing analytics that explains itself',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: input.description,
    twitterImage: image,
    ...(input.publishedTime ? { articlePublishedTime: input.publishedTime } : {}),
    ...(input.author ? { articleAuthor: [input.author] } : {}),
  })

  useHead({
    link: [{ rel: 'canonical', href: url }],
  })

  return { url, image, origin }
}

/** Serialise a schema.org object into a JSON-LD <script> tag (rendered server-side). */
export function useJsonLd(data: Record<string, unknown>) {
  useHead({
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(data) }],
  })
}
