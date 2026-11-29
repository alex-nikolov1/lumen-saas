import { vReveal } from '~/composables/useReveal'

// Registers v-reveal globally (server + client, so SSR props are applied).
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', vReveal)
})
