<script setup lang="ts">
import { getPost, posts } from '~/data/posts'

const route = useRoute()
const post = getPost(String(route.params.slug))

// Unknown slug → real 404 status (not a soft 404 that search engines would index).
if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

// SEO: article-specific OG type + published time, canonical per slug, and the
// post's own cover as the social preview image.
const { url, origin } = usePageSeo({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  image: post.cover.src,
  imageAlt: post.cover.alt,
  type: 'article',
  publishedTime: post.date,
  author: post.author.name,
})

// JSON-LD BlogPosting: makes the post eligible for article rich results
// (headline, date, author, image) in Google Search.
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.description,
  image: `${origin}${post.cover.src}`,
  datePublished: post.date,
  dateModified: post.date,
  author: { '@type': 'Person', name: post.author.name, jobTitle: post.author.role },
  publisher: { '@type': 'Organization', name: 'Lumen', logo: { '@type': 'ImageObject', url: `${origin}/favicon.svg` } },
  mainEntityOfPage: { '@type': 'WebPage', '@id': url },
})

const formatted = new Date(post.date).toLocaleDateString('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
})
const more = posts.filter(p => p.slug !== post.slug).slice(0, 2)
const { trackCta } = useAnalytics()
</script>

<template>
  <article v-if="post" class="container-site max-w-[760px] pt-12 sm:pt-20">
    <nav aria-label="Breadcrumb" class="rise text-sm text-subtle">
      <ol class="flex items-center gap-2">
        <li><NuxtLink to="/blog" class="hover:text-fg">Blog</NuxtLink></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" class="truncate text-muted">{{ post.category }}</li>
      </ol>
    </nav>

    <header class="mt-6">
      <h1 class="rise text-balance text-[34px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl" style="--i: 1">
        {{ post.title }}
      </h1>
      <p class="rise mt-4 text-lg leading-relaxed text-muted" style="--i: 2">{{ post.description }}</p>
      <p class="rise mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-subtle" style="--i: 3">
        <span class="font-medium text-fg">{{ post.author.name }}</span>
        <span>· {{ post.author.role }}</span>
        <span aria-hidden="true">·</span>
        <time :datetime="post.date">{{ formatted }}</time>
        <span aria-hidden="true">·</span>
        <span>{{ post.readingMinutes }} min read</span>
      </p>
    </header>

    <!-- Hero image is the LCP element: eager + high fetch priority, preloaded. -->
    <NuxtImg
      :src="post.cover.src"
      :alt="post.cover.alt"
      width="1520"
      height="855"
      sizes="xs:100vw md:728px"
      format="webp"
      loading="eager"
      fetchpriority="high"
      preload
      class="rise mt-10 aspect-video w-full rounded-3xl border border-line/[0.08] object-cover"
      style="--i: 4"
    />

    <div class="prose-lumen mt-10">
      <template v-for="(block, i) in post.body" :key="i">
        <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>
        <ul v-else-if="block.type === 'ul'">
          <li v-for="item in block.items" :key="item">{{ item }}</li>
        </ul>
        <blockquote v-else-if="block.type === 'quote'">“{{ block.text }}”</blockquote>
        <p v-else>{{ block.text }}</p>
      </template>
    </div>

    <aside class="card mt-14 p-6 text-center sm:p-8" aria-labelledby="post-cta">
      <h2 id="post-cta" class="text-2xl font-bold tracking-[-0.03em]">See it on your own data</h2>
      <p class="mt-2 text-muted">Connect a channel in five minutes. 14-day free trial.</p>
      <NuxtLink to="/#start" class="btn-primary mt-5" @click="trackCta('Start free trial', 'blog_post')">Start free trial</NuxtLink>
    </aside>

    <section v-if="more.length" class="mt-16" aria-labelledby="more-title">
      <h2 id="more-title" class="text-sm font-semibold uppercase tracking-[0.12em] text-subtle">Keep reading</h2>
      <ul class="mt-4 grid gap-3 sm:grid-cols-2">
        <li v-for="p in more" :key="p.slug">
          <NuxtLink :to="`/blog/${p.slug}`" class="card block h-full p-5 transition hover:border-brand-violet/50">
            <span class="text-xs font-semibold text-accent">{{ p.category }}</span>
            <span class="mt-1.5 block font-semibold leading-snug">{{ p.title }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.prose-lumen {
  font-size: 1.0625rem;
  line-height: 1.75;
  color: rgb(var(--fg) / 0.85);
}
.prose-lumen > * + * {
  margin-top: 1.25em;
}
.prose-lumen h2 {
  margin-top: 2em;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: rgb(var(--fg));
}
.prose-lumen ul {
  list-style: disc;
  padding-left: 1.25em;
}
.prose-lumen li + li {
  margin-top: 0.5em;
}
.prose-lumen li::marker {
  color: #8b5cf6;
}
.prose-lumen blockquote {
  border-radius: 16px;
  background: rgb(139 92 246 / 0.1);
  padding: 1.25rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 500;
  color: rgb(var(--fg));
}
</style>
