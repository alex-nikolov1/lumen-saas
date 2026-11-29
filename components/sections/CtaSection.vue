<template>
  <section id="start" aria-labelledby="cta-title" class="container-site scroll-mt-20 pt-28 sm:pt-36">
    <div
      v-reveal
      class="relative overflow-hidden rounded-[28px] border border-[#A78BFA]/35 bg-surface px-5 py-14 text-center [background-image:radial-gradient(80%_120%_at_50%_0%,rgba(139,92,246,.45),rgba(99,102,241,.12)_60%,transparent)] sm:px-10 sm:py-20"
    >
      <h2 id="cta-title" class="mx-auto max-w-[720px] text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-[52px]">
        Stop guessing. Start knowing.
      </h2>
      <p class="mx-auto mt-4 max-w-[480px] text-base leading-relaxed text-fg/80 sm:text-lg">
        Get early access and a short weekly note on what's working in marketing analytics.
      </p>
      <SubscribeForm class="mx-auto mt-8 max-w-[520px]" />
    </div>
  </section>
</template>
