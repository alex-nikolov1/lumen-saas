<script setup lang="ts">
import { faqs } from '~/data/site'

const open = ref<number | null>(0)
// useId gives SSR-stable unique ids, so aria-controls / aria-labelledby match
// between the server HTML and the hydrated client.
const uid = useId()

function toggle(i: number) {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <section id="faq" aria-labelledby="faq-title" class="container-site max-w-[760px] scroll-mt-20 pt-28 sm:pt-36">
    <h2 id="faq-title" v-reveal class="text-center text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[46px]">
      Questions, answered.
    </h2>
    <div class="mt-10 flex flex-col gap-3 sm:mt-12">
      <div v-for="(f, i) in faqs" :key="f.q" v-reveal="{ index: i, stagger: 60 }" class="card !rounded-2xl">
        <h3>
          <button
            :id="`${uid}-q-${i}`"
            type="button"
            class="flex min-h-[44px] w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold sm:px-6"
            :aria-expanded="open === i"
            :aria-controls="`${uid}-a-${i}`"
            @click="toggle(i)"
          >
            {{ f.q }}
            <svg
              class="size-[18px] flex-none text-accent transition-transform duration-300"
              :class="open === i && 'rotate-180'"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"
            ><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </h3>
        <!--
          Smooth height without measuring: transitioning grid-template-rows from
          0fr to 1fr animates to the content's intrinsic height. `inert` and
          visibility keep collapsed content out of the tab order / a11y tree.
        -->
        <div
          :id="`${uid}-a-${i}`"
          role="region"
          :aria-labelledby="`${uid}-q-${i}`"
          class="grid transition-[grid-template-rows,visibility] duration-300 ease-out"
          :class="open === i ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'"
          :inert="open !== i || undefined"
        >
          <div class="overflow-hidden">
            <p class="px-5 pb-5 text-[15px] leading-relaxed text-muted sm:px-6">{{ f.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
