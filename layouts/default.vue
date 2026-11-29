<template>
  <div class="relative flex min-h-dvh flex-col overflow-x-clip">
    <a
      href="#main"
      class="sr-only z-50 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
    <!-- Ambient glow behind the hero; purely decorative. -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute left-1/2 top-[-260px] -z-10 h-[760px] w-[1100px] max-w-[200vw] -translate-x-1/2 rounded-full opacity-100 blur-[40px] [background:radial-gradient(closest-side,rgba(99,102,241,.45),rgba(139,92,246,.22)_55%,transparent)] [.light_&]:opacity-40"
    />
    <AppHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <LazyAppFooter hydrate-on-visible />
  </div>
</template>
