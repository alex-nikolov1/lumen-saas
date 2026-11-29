<script setup lang="ts">
const columns = [
  { title: 'Product', links: [{ label: 'Features', to: '/#features' }, { label: 'Pricing', to: '/pricing' }, { label: 'FAQ', to: '/pricing#faq' }] },
  { title: 'Company', links: [{ label: 'Blog', to: '/blog' }, { label: 'Get started', to: '/#start' }] },
  { title: 'Legal', links: [{ label: 'Privacy', to: '/#privacy' }, { label: 'Terms', to: '/#terms' }] },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="container-site pb-12 pt-24">
    <div class="flex flex-wrap justify-between gap-12">
      <div class="max-w-[280px]">
        <LumenLogo />
        <p class="mt-3.5 text-sm leading-relaxed text-subtle">AI analytics for marketing teams.</p>
      </div>
      <div class="grid grid-cols-2 gap-10 text-sm sm:flex sm:gap-[72px]">
        <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
          <h2 class="font-semibold">{{ col.title }}</h2>
          <ul class="mt-3 flex flex-col gap-1">
            <li v-for="l in col.links" :key="l.label">
              <NuxtLink :to="l.to" class="inline-flex min-h-[32px] items-center text-subtle transition-colors hover:text-fg">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <div class="mt-16 flex flex-wrap justify-between gap-3 border-t border-line/[0.07] pt-6 text-[13px] text-subtle">
      <span>© {{ year }} Lumen Labs (fictional)</span>
      <span>Made for marketers</span>
    </div>
  </footer>
</template>
