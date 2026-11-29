<script setup lang="ts">
import { features } from '~/data/site'
</script>

<template>
  <section id="features" aria-labelledby="features-title" class="container-site scroll-mt-20 pt-24 sm:pt-32">
    <div v-reveal class="mx-auto max-w-[640px] text-center">
      <p class="eyebrow">Features</p>
      <h2 id="features-title" class="h-section mt-3">Everything your team needs to read the room.</h2>
    </div>
    <ul class="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      <!-- v-reveal with index → staggered fade-up as the grid enters the viewport -->
      <li v-for="(f, i) in features" :key="f.title" v-reveal="{ index: i % 3 }">
        <FeatureCard v-bind="f" />
      </li>
    </ul>
  </section>
</template>
