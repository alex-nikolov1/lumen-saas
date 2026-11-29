<script setup lang="ts">
import { attributionBars, benefits } from '~/data/site'
</script>

<template>
  <section aria-labelledby="why-title" class="container-site grid items-center gap-14 pt-28 sm:pt-36 lg:grid-cols-[1.1fr_1fr] lg:gap-[72px]">
    <div
      v-reveal
      role="img"
      aria-label="Multi-touch attribution chart: $1.24M attributed revenue, up 22%, with video as the strongest channel"
      class="relative flex min-h-[360px] flex-col gap-4 rounded-3xl border border-line/[0.08] bg-surface p-6 [background-image:radial-gradient(120%_90%_at_0%_0%,rgba(99,102,241,.25),transparent_60%)] sm:min-h-[440px] sm:p-8"
    >
      <div class="text-sm text-muted">Multi-touch attribution</div>
      <div class="text-3xl font-extrabold tracking-[-0.03em] sm:text-[40px]">
        $1.24M <span class="text-[15px] font-medium text-success">+22%</span>
      </div>
      <div class="mt-auto flex h-[220px] items-end gap-2 pt-3 sm:h-[280px] sm:gap-3.5">
        <div v-for="(b, i) in attributionBars" :key="b.l" class="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <div
            class="bar w-full rounded-t-[10px] rounded-b bg-gradient-to-b from-brand-violet to-brand-indigo/25"
            :style="{ height: `${b.h}%`, transitionDelay: `${i * 70 + 200}ms` }"
          />
          <span class="text-[10px] text-subtle sm:text-[11px]">{{ b.l }}</span>
        </div>
      </div>
      <div
        class="absolute -right-2 top-24 max-w-[200px] rounded-2xl border border-line/10 bg-surface/85 p-3.5 text-[13px] leading-normal shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)] backdrop-blur-md sm:-right-5 sm:max-w-[220px]"
      >
        <span class="font-semibold text-accent">Copilot</span><br />
        Shift 12% of search budget to email — projected +$38K.
      </div>
    </div>

    <div>
      <p v-reveal class="eyebrow">Why Lumen</p>
      <h2 id="why-title" v-reveal="80" class="mt-3 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[46px]">
        From dashboards to decisions.
      </h2>
      <ul class="mt-10 flex flex-col gap-7">
        <li v-for="(b, i) in benefits" :key="b.t" v-reveal="{ index: i, delay: 160 }" class="flex gap-4">
          <span aria-hidden="true" class="flex size-7 flex-none items-center justify-center rounded-full bg-gradient-to-br from-brand-indigo to-brand-violet">
            <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7" /></svg>
          </span>
          <div>
            <h3 class="text-lg font-semibold tracking-[-0.01em]">{{ b.t }}</h3>
            <p class="mt-1.5 text-[15px] leading-relaxed text-muted">{{ b.d }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Bars grow from the baseline once the parent card is revealed by v-reveal. */
.bar {
  transform-origin: bottom;
  transform: scaleY(0.05);
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}
:global(html:not(.js)) .bar,
.is-revealed .bar {
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .bar {
    transform: none;
  }
}
</style>
