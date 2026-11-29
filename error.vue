<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: is404.value ? 'Page not found' : 'Something went wrong',
  robots: 'noindex',
})
</script>

<template>
  <NuxtLayout>
    <section class="container-site flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p class="eyebrow">{{ error.statusCode }}</p>
      <h1 class="h-section mt-3">{{ is404 ? 'This page wandered off.' : 'Something went wrong.' }}</h1>
      <p class="mt-4 max-w-md text-muted">
        {{ is404 ? "The page you're looking for doesn't exist or has moved." : 'Please try again in a moment.' }}
      </p>
      <button type="button" class="btn-primary mt-8" @click="clearError({ redirect: '/' })">Back to home</button>
    </section>
  </NuxtLayout>
</template>
