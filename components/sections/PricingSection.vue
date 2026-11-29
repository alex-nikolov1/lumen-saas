<script setup lang="ts">
import { plans, type Plan } from '~/data/site'

withDefaults(defineProps<{ headingLevel?: 'h1' | 'h2' }>(), { headingLevel: 'h2' })

type Period = 'monthly' | 'yearly'
const periods: Period[] = ['monthly', 'yearly']
const period = ref<Period>('monthly')
const { track, trackCta } = useAnalytics()

function setPeriod(p: Period) {
  if (p === period.value) return
  period.value = p
  track('pricing_toggle', { period: p })
}

const price = (plan: Plan) => (period.value === 'yearly' ? plan.yearly : plan.monthly)
</script>

<template>
  <section id="pricing" aria-labelledby="pricing-title" class="container-site scroll-mt-20 pt-28 text-center sm:pt-36">
    <p v-reveal class="eyebrow">Pricing</p>
    <component :is="headingLevel" id="pricing-title" v-reveal="80" class="h-section mt-3">
      Simple plans that scale with you.
    </component>

    <!--
      Billing toggle: two real buttons with aria-pressed. The "pill" is a
      single absolutely-positioned element that slides between them with a
      transform (compositor-only, no layout).
    -->
    <div
      v-reveal="160"
      role="group"
      aria-label="Billing period"
      class="relative mx-auto mt-8 inline-grid grid-cols-2 rounded-full border border-line/10 bg-line/5 p-1"
    >
      <span
        aria-hidden="true"
        class="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-fg shadow-md transition-transform duration-300 ease-out"
        :class="period === 'yearly' ? 'translate-x-full' : 'translate-x-0'"
      />
      <button
        v-for="p in periods"
        :key="p"
        type="button"
        class="relative z-10 flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold capitalize transition-colors duration-300"
        :class="period === p ? 'text-bg' : 'text-muted hover:text-fg'"
        :aria-pressed="period === p"
        @click="setPeriod(p)"
      >
        {{ p }}
        <span
          v-if="p === 'yearly'"
          class="text-xs font-bold transition-colors"
          :class="period === 'yearly' ? 'text-brand-violet' : 'text-success'"
        >−20%</span>
      </button>
    </div>

    <ul class="mt-12 grid items-center gap-6 text-left sm:mt-14 lg:grid-cols-3 lg:gap-5">
      <li
        v-for="(plan, i) in plans"
        :key="plan.name"
        v-reveal="{ index: i }"
        class="relative rounded-3xl border p-6 sm:p-8"
        :class="
          plan.featured
            ? 'border-[#A78BFA]/55 bg-gradient-to-b from-brand-indigo/20 to-brand-violet/[0.06] pt-9 shadow-[0_30px_80px_-30px_rgba(139,92,246,.7)] lg:py-10'
            : 'card'
        "
      >
        <span
          v-if="plan.featured"
          class="absolute -top-3 left-6 rounded-full bg-gradient-to-br from-brand-indigo to-brand-violet px-3 py-1 text-xs font-semibold text-white sm:left-8"
        >Most popular</span>
        <h3 class="text-lg font-semibold">{{ plan.name }}</h3>
        <p class="mt-1.5 text-sm text-muted">{{ plan.blurb }}</p>

        <p class="mt-6 flex items-baseline gap-1.5 sm:mt-7">
          <!-- Screen readers get one stable sentence; the animated digits are decorative. -->
          <span class="sr-only">{{ `$${price(plan)} per month, billed ${period}` }}</span>
          <span aria-hidden="true" class="inline-flex overflow-hidden text-[42px] font-extrabold tabular-nums tracking-[-0.04em] sm:text-5xl">
            $<Transition name="price" mode="out-in"><span :key="price(plan)" class="inline-block">{{ price(plan) }}</span></Transition>
          </span>
          <span aria-hidden="true" class="text-sm text-muted">/mo</span>
        </p>
        <p aria-hidden="true" class="h-[18px] text-[13px] text-subtle">Billed {{ period }}</p>

        <NuxtLink
          :to="plan.cta.to"
          class="mt-6 w-full"
          :class="plan.featured ? 'btn-light' : 'btn-ghost'"
          @click="trackCta(plan.cta.label, `pricing_${plan.name.toLowerCase()}`)"
        >
          {{ plan.cta.label }}
        </NuxtLink>

        <ul class="mt-7 flex flex-col gap-3 text-sm text-fg/85">
          <li v-for="f in plan.features" :key="f" class="flex gap-2.5">
            <svg class="mt-0.5 size-4 flex-none text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
            {{ f }}
          </li>
        </ul>
      </li>
    </ul>
    <p class="mt-8 text-[13px] text-subtle">All plans include a 14-day free trial.</p>
  </section>
</template>

<style scoped>
/* Price swap: old number slides up and blurs out, new one rises in. */
.price-enter-active,
.price-leave-active {
  transition:
    transform 0.22s cubic-bezier(0.2, 0.7, 0.2, 1),
    opacity 0.22s ease,
    filter 0.22s ease;
}
.price-enter-from {
  transform: translateY(60%);
  opacity: 0;
  filter: blur(4px);
}
.price-leave-to {
  transform: translateY(-60%);
  opacity: 0;
  filter: blur(4px);
}
</style>
