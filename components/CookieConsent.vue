<script setup lang="ts">
// Minimal consent banner. Accepting flips shared consent state, which the
// gtm.client.ts plugin watches to load Google Tag Manager via useScript.
const { consent, accept, decline } = useConsent()
const visible = computed(() => consent.value === null)
</script>

<template>
  <Transition
    appear
    enter-active-class="transition duration-500 ease-out delay-700"
    enter-from-class="opacity-0 translate-y-6"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 translate-y-6"
  >
    <aside
      v-if="visible"
      aria-labelledby="consent-title"
      class="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[560px] rounded-2xl border border-line/10 bg-surface/90 p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,.7)] backdrop-blur-xl sm:inset-x-6 sm:bottom-6"
    >
      <h2 id="consent-title" class="text-sm font-semibold">We use cookies for analytics</h2>
      <p class="mt-1.5 text-[13px] leading-relaxed text-muted">
        With your OK we load Google Tag Manager to understand which pages help. Nothing is loaded until you accept.
      </p>
      <div class="mt-4 flex gap-2">
        <button type="button" class="btn-light !min-h-[40px] flex-1 !px-4 text-sm" @click="accept">Accept</button>
        <button type="button" class="btn-ghost !min-h-[40px] flex-1 !px-4 text-sm" @click="decline">Decline</button>
      </div>
    </aside>
  </Transition>
</template>
