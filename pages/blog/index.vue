<script setup lang="ts">
import { posts } from '~/data/posts'

usePageSeo({
  title: 'Blog',
  description: 'Practical writing on attribution, reporting and data quality for marketing teams, from the people building Lumen.',
  path: '/blog',
})

const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
</script>

<template>
  <section class="container-site pt-16 sm:pt-24">
    <header class="mx-auto max-w-2xl text-center">
      <p class="rise eyebrow">Blog</p>
      <h1 class="rise mt-3 text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-6xl" style="--i: 1">
        Notes on measuring what matters.
      </h1>
      <p class="rise mt-4 text-base text-muted sm:text-lg" style="--i: 2">
        Attribution, reporting and data quality — written for marketers, not statisticians.
      </p>
    </header>

    <ul class="mt-14 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="(post, i) in sorted" :key="post.slug" v-reveal="{ index: i }">
        <article class="card group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand-violet/50">
          <!--
            NuxtImg: WebP, responsive `sizes` → srcset at the configured
            breakpoints, explicit width/height so the 16:9 box is reserved
            before the image arrives (CLS = 0). First card loads eagerly
            since it's likely in the initial viewport.
          -->
          <NuxtImg
            :src="post.cover.src"
            :alt="post.cover.alt"
            width="800"
            height="450"
            sizes="xs:100vw md:50vw lg:400px"
            format="webp"
            :loading="i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
            class="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div class="flex flex-1 flex-col p-6">
            <p class="flex items-center gap-2 text-xs text-subtle">
              <span class="font-semibold text-accent">{{ post.category }}</span>
              <span aria-hidden="true">·</span>
              <time :datetime="post.date">{{ formatDate(post.date) }}</time>
              <span aria-hidden="true">·</span>
              <span>{{ post.readingMinutes }} min read</span>
            </p>
            <h2 class="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em]">
              <!-- Stretched link: the whole card is clickable, one link in the a11y tree. -->
              <NuxtLink :to="`/blog/${post.slug}`" class="after:absolute after:inset-0 after:content-['']">
                {{ post.title }}
              </NuxtLink>
            </h2>
            <p class="mt-2 text-[15px] leading-relaxed text-muted">{{ post.description }}</p>
            <p class="mt-auto pt-5 text-sm font-medium text-fg/80">{{ post.author.name }}</p>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>
