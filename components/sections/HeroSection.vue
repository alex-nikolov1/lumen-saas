<script setup lang="ts">
const { trackCta } = useAnalytics()

// Each word becomes its own inline-block span with an index-based delay
// (`--i`), producing a staggered reveal that starts on first paint — pure CSS,
// no JS needed, so it also runs on the prerendered HTML before hydration.
const lines = [
  { text: 'Marketing analytics', gradient: false },
  { text: 'that explains itself.', gradient: true },
]
let i = 0
const headline = lines.map(line => ({
  gradient: line.gradient,
  words: line.text.split(' ').map(w => ({ w, i: i++ })),
}))
const after = (n: number) => ({ '--i': i + n })
</script>

<template>
  <section aria-labelledby="hero-title" class="container-site relative pt-20 text-center sm:pt-28">
    <NuxtLink
      to="/blog/weekly-report-in-five-minutes"
      class="rise inline-flex items-center gap-2 rounded-full border border-brand-violet/35 bg-brand-violet/10 px-3.5 py-1.5 text-xs text-accent sm:text-[13px]"
      style="--i: 0"
    >
      <span class="size-1.5 rounded-full bg-[#A78BFA]" aria-hidden="true" />
      New: Lumen Copilot for campaign reports
      <span aria-hidden="true">→</span>
    </NuxtLink>

    <h1
      id="hero-title"
      class="mx-auto mt-6 max-w-[920px] text-balance text-[40px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:mt-7 sm:text-6xl lg:text-[76px] lg:leading-[1.02]"
    >
      <span v-for="(line, li) in headline" :key="li" class="block" :class="line.gradient && 'pb-1'">
        <template v-for="(word, wi) in line.words" :key="word.i">
          <span class="word" :class="line.gradient && 'text-gradient'" :style="{ '--i': word.i }">{{ word.w }}</span>
          <template v-if="wi < line.words.length - 1">{{ ' ' }}</template>
        </template>
      </span>
    </h1>

    <p class="rise mx-auto mt-5 max-w-[580px] text-base leading-relaxed text-muted sm:mt-6 sm:text-[19px]" :style="after(0)">
      Lumen connects every channel, finds what's driving growth, and tells your team what to do next — in plain English.
    </p>

    <div class="rise mt-7 flex flex-col justify-center gap-3 sm:mt-9 sm:flex-row" :style="after(1)">
      <NuxtLink to="/#start" class="btn-primary" @click="trackCta('Start free trial', 'hero')">Start free trial</NuxtLink>
      <NuxtLink to="/pricing" class="btn-ghost" @click="trackCta('See pricing', 'hero')">See pricing</NuxtLink>
    </div>
    <p class="rise mt-4 text-[13px] text-subtle" :style="after(2)">14-day trial · No credit card</p>

    <div class="rise relative mx-auto mt-14 max-w-[1080px] sm:mt-[72px]" :style="after(4)">
      <DashboardMockup />
    </div>
  </section>
</template>
