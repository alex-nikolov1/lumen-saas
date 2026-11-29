<script setup lang="ts">
// --- SEO -------------------------------------------------------------------
// usePageSeo wraps useSeoMeta + canonical (see composables/usePageSeo.ts).
const { origin } = usePageSeo({
  title: 'AI marketing analytics',
  description:
    'Lumen connects every marketing channel, finds what drives growth and explains it in plain English. Attribution, forecasting and AI reports for marketing teams.',
  path: '/',
})

// JSON-LD Organization: lets Google show the brand name, logo and social
// profiles in the knowledge panel. Rendered server-side into <head>.
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Lumen',
  url: origin,
  logo: `${origin}/favicon.svg`,
  description: 'AI analytics for marketing teams.',
  sameAs: ['https://www.linkedin.com/company/lumen-example', 'https://x.com/lumen_example'],
})
</script>

<template>
  <div>
    <!-- Above the fold: eagerly rendered and hydrated. -->
    <HeroSection />
    <!-- Below the fold: `Lazy` prefix splits each into its own JS chunk.
         `hydrate-on-visible` (Nuxt 3.16+ lazy hydration) defers hydration
         until the section scrolls into view — HTML is still server-rendered
         for SEO, but no JS runs for it on initial load. -->
    <LazyLogoMarquee hydrate-on-visible />
    <LazyFeatureGrid hydrate-on-visible />
    <LazySplitSection hydrate-on-visible />
    <LazyPricingSection hydrate-on-visible />
    <LazyTestimonialsSection hydrate-on-visible />
    <LazyFaqSection hydrate-on-visible />
    <LazyCtaSection hydrate-on-visible />
  </div>
</template>
