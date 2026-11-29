<script setup lang="ts">
// Hero product shot built in HTML/SVG instead of a screenshot: crisp at any DPR,
// themeable, zero image bytes, and it can't cause layout shift.
const kpis = [
  { label: 'Revenue', value: '$482K', delta: '▲ 12.4%' },
  { label: 'ROAS', value: '4.6×', delta: '▲ 0.8' },
  { label: 'CAC', value: '$38', delta: '▼ 9.1%' },
  { label: 'Conversions', value: '12,904', delta: '▲ 7.2%' },
]
const channels = [
  { name: 'Paid social', pct: 72 },
  { name: 'Search', pct: 58 },
  { name: 'Email', pct: 41 },
  { name: 'Organic', pct: 27 },
]
const navItems = ['Overview', 'Channels', 'Campaigns', 'Attribution', 'Audiences', 'Reports']
</script>

<template>
  <div class="relative">
    <div
      aria-hidden="true"
      class="absolute inset-x-5 bottom-[-20px] top-8 rounded-[40px] bg-gradient-to-r from-brand-indigo to-brand-violet opacity-45 blur-[60px] sm:inset-x-16 sm:blur-[90px]"
    />
    <div
      role="img"
      aria-label="Lumen dashboard showing revenue, ROAS, CAC and conversions, a revenue trend chart and top channels"
      class="relative rounded-[18px] border border-line/10 bg-line/[0.04] p-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,.8)] sm:rounded-[20px] sm:p-2.5"
    >
      <div class="flex h-[340px] overflow-hidden rounded-xl border border-line/[0.06] bg-surface text-left sm:h-[460px] lg:h-[540px]">
        <div class="hidden w-[200px] shrink-0 flex-col gap-1 border-r border-line/[0.06] px-3.5 py-5 text-[13px] text-subtle lg:flex">
          <div class="mb-4 flex items-center gap-2 px-2 font-semibold text-fg">
            <span class="size-[18px] rounded-md bg-gradient-to-br from-brand-indigo to-brand-violet" />Lumen
          </div>
          <div
            v-for="(item, i) in navItems"
            :key="item"
            class="rounded-lg px-2.5 py-2"
            :class="i === 0 && 'bg-brand-violet/15 text-fg'"
          >
            {{ item }}
          </div>
        </div>

        <div class="flex min-w-0 flex-1 flex-col gap-3 p-3.5 sm:gap-4 sm:p-6">
          <div class="flex items-center justify-between">
            <div class="text-sm font-semibold sm:text-base">Overview · Last 30 days</div>
            <div class="hidden rounded-lg border border-line/[0.08] px-3 py-1.5 text-xs text-muted sm:block">Nov 1 – Nov 30</div>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            <div
              v-for="(k, i) in kpis"
              :key="k.label"
              class="rounded-xl border border-line/[0.06] bg-line/[0.03] p-2.5 sm:p-3.5"
              :class="i > 1 && 'hidden sm:block'"
            >
              <div class="text-[11px] text-subtle sm:text-xs">{{ k.label }}</div>
              <div class="mt-1 text-lg font-bold tracking-[-0.02em] sm:mt-1.5 sm:text-[22px]">{{ k.value }}</div>
              <div class="mt-0.5 text-[11px] text-success sm:mt-1 sm:text-xs">{{ k.delta }}</div>
            </div>
          </div>

          <div class="flex min-h-0 flex-1 gap-3">
            <div class="flex flex-[2] flex-col rounded-xl border border-line/[0.06] bg-line/[0.03] p-3 sm:p-4">
              <div class="text-xs text-muted sm:text-[13px]">Revenue by day</div>
              <svg viewBox="0 0 400 160" preserveAspectRatio="none" class="mt-2 w-full flex-1" aria-hidden="true">
                <defs>
                  <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#8B5CF6" stop-opacity=".45" />
                    <stop offset="1" stop-color="#8B5CF6" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 130 C40 120 60 100 90 105 S150 70 180 78 S240 50 270 58 S330 30 360 26 L400 18 L400 160 L0 160Z" fill="url(#hero-area)" />
                <path class="chart-line" pathLength="1" d="M0 130 C40 120 60 100 90 105 S150 70 180 78 S240 50 270 58 S330 30 360 26 L400 18" fill="none" stroke="#A78BFA" stroke-width="2.5" vector-effect="non-scaling-stroke" />
              </svg>
            </div>
            <div class="hidden flex-1 flex-col gap-3 rounded-xl border border-line/[0.06] bg-line/[0.03] p-4 sm:flex">
              <div class="text-[13px] text-muted">Top channels</div>
              <div v-for="c in channels" :key="c.name" class="text-xs">
                <div class="flex justify-between text-fg/80"><span>{{ c.name }}</span><span>{{ c.pct }}%</span></div>
                <div class="mt-1.5 h-1.5 rounded-full bg-line/[0.06]">
                  <div class="h-1.5 rounded-full bg-gradient-to-r from-brand-indigo to-brand-violet" :style="{ width: `${c.pct}%` }" />
                </div>
              </div>
              <div class="mt-auto rounded-[10px] border border-brand-violet/30 bg-brand-violet/[0.12] p-2.5 text-xs leading-normal text-fg/85">
                ✦ Paid social ROAS up 18% after the Nov 12 creative swap.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Line chart draws itself in after the hero words land. */
.chart-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw 1.6s 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
}
@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .chart-line {
    stroke-dashoffset: 0;
  }
}
</style>
