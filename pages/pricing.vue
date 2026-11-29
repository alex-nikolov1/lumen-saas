<script setup lang="ts">
// SEO: unique title + description per page; usePageSeo adds OG/Twitter tags
// and the canonical URL (https://…/pricing) server-side.
usePageSeo({
  title: 'Pricing',
  description:
    'Simple Lumen plans that scale with your marketing team. Starter, Growth and Scale — every plan includes a 14-day free trial, no credit card required.',
  path: '/pricing',
})
</script>

<template>
  <div class="pb-4">
    <!-- PricingSection renders the page's only <h1> here (it's an <h2> on home). -->
    <PricingSection heading-level="h1" class="!pt-16 sm:!pt-24" />
    <LazyFaqSection hydrate-on-visible />
    <LazyCtaSection hydrate-on-visible />
  </div>
</template>
