<script setup lang="ts">
const { isLight, toggle } = useTheme()
</script>

<template>
  <button
    type="button"
    class="relative flex size-11 items-center justify-center rounded-xl border border-line/10 bg-line/[0.04] text-muted transition hover:text-fg"
    :aria-label="isLight ? 'Switch to dark theme' : 'Switch to light theme'"
    :aria-pressed="isLight"
    @click="toggle"
  >
    <!-- Sun / moon cross-fade + rotate; reduced-motion users get an instant swap. -->
    <svg
      class="absolute size-[18px] transition duration-300 ease-out"
      :class="isLight ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'"
      viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
    <svg
      class="absolute size-[18px] transition duration-300 ease-out"
      :class="isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'"
      viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  </button>
</template>
