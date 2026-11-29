<script setup lang="ts">
import { logos } from '~/data/site'
</script>

<template>
  <section aria-labelledby="logos-title" class="pb-10 pt-20 sm:pt-24">
    <h2 id="logos-title" class="text-center text-xs uppercase tracking-[0.12em] text-subtle sm:text-[13px]">
      Trusted by marketing teams at
    </h2>
    <!--
      Pure-CSS infinite marquee: the list is rendered twice inside one track and
      the track slides by -50%, so the second copy lands exactly where the first
      started — a seamless loop with no JS. Hovering pauses it; the edge mask
      fades logos in/out. The duplicate copy is aria-hidden so screen readers
      read each name once.
    -->
    <div class="marquee group mt-8 overflow-hidden">
      <div class="marquee-track flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <ul v-for="copy in 2" :key="copy" class="flex shrink-0" :aria-hidden="copy === 2 ? 'true' : undefined">
          <li
            v-for="logo in logos"
            :key="logo.name"
            class="flex items-center gap-2.5 whitespace-nowrap px-8 text-lg font-bold tracking-[-0.03em] text-subtle sm:px-12 sm:text-[22px]"
          >
            <span aria-hidden="true" class="size-[22px] border-[2.5px] border-current" :class="logo.shape" />
            {{ logo.name }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.marquee {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent);
}
</style>
