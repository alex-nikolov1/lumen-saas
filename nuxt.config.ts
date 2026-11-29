import { posts } from './data/posts'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://lumen-saas.vercel.app'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  typescript: { strict: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxtjs/sitemap',
    '@nuxt/scripts',
  ],

  css: ['~/assets/css/main.css'],

  // Flat component names (<HeroSection>, not <SectionsHeroSection>).
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    // Route-level page transition; styles live in main.css and are
    // disabled under prefers-reduced-motion.
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#07070D' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [
        {
          // Runs before first paint (blocking, ~200 bytes):
          // 1. adds `js` so v-reveal only hides content when JS can reveal it again
          //    (no-JS users and crawlers that skip JS still see everything);
          // 2. restores the saved light theme without a flash (dark is the default).
          innerHTML:
            "(function(d){d.classList.add('js');try{if(localStorage.getItem('lumen-theme')==='light')d.classList.add('light')}catch(e){}})(document.documentElement)",
          tagPosition: 'head',
        },
      ],
    },
  },

  // Single source of truth for the canonical origin. Used by useSeoMeta/canonical
  // helpers, the sitemap and robots.txt.
  site: {
    url: siteUrl,
    name: 'Lumen',
  },

  runtimeConfig: {
    public: {
      siteUrl,
      // Placeholder container — override with NUXT_PUBLIC_GTM_ID in Vercel env.
      gtmId: 'GTM-XXXXXXX',
    },
  },

  // Self-hosted Inter: @nuxt/fonts downloads the files at build time, serves them
  // from /_fonts, adds font-display: swap and metric-matched fallbacks (no CLS).
  fonts: {
    families: [{ name: 'Inter', provider: 'google', weights: [400, 500, 600, 700, 800] }],
    defaults: { subsets: ['latin'] },
  },

  image: {
    format: ['webp'],
    quality: 80,
    screens: { xs: 375, sm: 640, md: 768, lg: 1024, xl: 1280, xxl: 1440 },
  },

  sitemap: {
    // Static pages are discovered automatically; dynamic blog slugs are added here.
    urls: posts.map(p => ({ loc: `/blog/${p.slug}`, lastmod: p.date })),
  },

  // Marketing pages are static: prerender them for instant TTFB on Vercel's CDN.
  // /api/** stays a serverless (Nitro) function.
  routeRules: {
    '/': { prerender: true },
    '/pricing': { prerender: true },
    '/blog': { prerender: true },
    '/blog/**': { prerender: true },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/robots.txt', '/sitemap.xml'],
    },
  },

  tailwindcss: {
    cssPath: false, // main.css imports the Tailwind layers itself
  },
})
