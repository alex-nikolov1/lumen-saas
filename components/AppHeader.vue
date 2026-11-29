<script setup lang="ts">
import { nav } from '~/data/site'

const scrollY = useScrollY()
// Transparent over the hero; frosted glass + hairline border once the page moves.
const scrolled = computed(() => scrollY.value > 8)

const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (menuOpen.value = false))

const { trackCta } = useAnalytics()

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300"
    :class="
      scrolled || menuOpen
        ? 'border-line/[0.07] bg-bg/60 backdrop-blur-xl backdrop-saturate-150'
        : 'border-transparent bg-transparent'
    "
    @keydown="onKeydown"
  >
    <div class="container-site flex h-[68px] items-center justify-between gap-6">
      <NuxtLink to="/" aria-label="Lumen home" class="rounded-lg">
        <LumenLogo />
      </NuxtLink>

      <nav aria-label="Main" class="hidden md:block">
        <ul class="flex gap-8 text-sm font-medium">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink :to="item.to" class="text-muted transition-colors hover:text-fg" :active-class="item.to.includes('#') ? '' : '!text-fg'">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <NuxtLink
          to="/#start"
          class="btn-light hidden !min-h-[40px] !px-[18px] text-sm sm:inline-flex"
          @click="trackCta('Get started', 'header')"
        >
          Get started
        </NuxtLink>
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-xl border border-line/10 bg-line/[0.06] md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <svg class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path class="origin-center transition duration-300" :class="menuOpen ? 'translate-y-[5px] rotate-45' : ''" d="M4 7h16" />
            <path class="transition-opacity duration-200" :class="menuOpen ? 'opacity-0' : ''" d="M4 12h16" />
            <path class="origin-center transition duration-300" :class="menuOpen ? '-translate-y-[5px] -rotate-45' : ''" d="M4 17h16" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <nav v-show="menuOpen" id="mobile-menu" aria-label="Mobile" class="border-t border-line/[0.07] md:hidden">
        <ul class="container-site flex flex-col py-3">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink :to="item.to" class="flex min-h-[48px] items-center text-base font-medium text-fg">{{ item.label }}</NuxtLink>
          </li>
          <li class="pb-2 pt-3">
            <NuxtLink to="/#start" class="btn-primary w-full" @click="trackCta('Get started', 'mobile_menu')">Get started</NuxtLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
