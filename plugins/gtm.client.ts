/**
 * Google Tag Manager, loaded only after cookie consent.
 *
 * useScript (from @nuxt/scripts) with `trigger: 'manual'` registers the script
 * but injects nothing until `.load()` is called. Nothing touches
 * googletagmanager.com before the user clicks "Accept".
 */
export default defineNuxtPlugin(() => {
  const { gtmId } = useRuntimeConfig().public
  const { consent } = useConsent()

  window.dataLayer = window.dataLayer || []

  const gtm = useScript(
    { src: `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(String(gtmId))}`, async: true },
    { trigger: 'manual' },
  )

  let loaded = false
  function load() {
    if (loaded) return
    loaded = true
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    gtm.load()
  }

  watch(
    consent,
    (value) => {
      if (value === 'granted') load()
    },
    { immediate: true },
  )
})
