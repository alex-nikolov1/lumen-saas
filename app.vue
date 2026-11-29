<script setup lang="ts">
// Site-wide title template: every page sets a short `title` via useSeoMeta and
// gets the brand suffix automatically. Pages without a title fall back to the
// full brand line (also what Google shows for the home page).
useHead({
  titleTemplate: (title?: string) =>
    title ? `${title} · Lumen` : 'Lumen — Marketing analytics that explains itself',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <!-- Consent state lives in a cookie the server can't see on prerendered
       pages, so the banner renders client-side only (fixed, so no CLS). -->
  <ClientOnly>
    <LazyCookieConsent />
  </ClientOnly>
</template>
