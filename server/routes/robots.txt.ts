/**
 * /robots.txt — generated from the same site URL as canonicals and the sitemap,
 * so preview deployments never point crawlers at the wrong host.
 * Allows everything except the API, and advertises the sitemap location.
 */
export default defineEventHandler((event) => {
  const siteUrl = String(useRuntimeConfig(event).public.siteUrl).replace(/\/$/, '')
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${siteUrl}/sitemap.xml`, ''].join('\n')
})
