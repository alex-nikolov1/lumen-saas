<script setup lang="ts">
import { testimonials } from '~/data/site'
</script>

<template>
  <section aria-labelledby="quotes-title" class="container-site pt-28 sm:pt-36">
    <h2 id="quotes-title" v-reveal class="mx-auto max-w-3xl text-balance text-center text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[46px]">
      Loved by teams who live in the numbers.
    </h2>
    <ul class="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-5">
      <li v-for="(q, i) in testimonials" :key="q.name" v-reveal="{ index: i }">
        <figure class="card flex h-full flex-col gap-6 p-7">
          <blockquote class="text-base leading-relaxed text-fg/90">“{{ q.text }}”</blockquote>
          <figcaption class="mt-auto flex items-center gap-3">
            <!-- NuxtImg: WebP via IPX, 1x/2x densities for retina, explicit
                 width/height reserve the box so nothing shifts on load. -->
            <NuxtImg
              :src="q.avatar"
              alt=""
              width="40"
              height="40"
              densities="x1 x2"
              format="webp"
              loading="lazy"
              decoding="async"
              class="size-10 rounded-full"
            />
            <span>
              <span class="block text-sm font-semibold">{{ q.name }}</span>
              <span class="block text-[13px] text-subtle">{{ q.role }}</span>
            </span>
          </figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>
