<script setup lang="ts">
type Status = 'idle' | 'loading' | 'success' | 'error'

const email = ref('')
const company = ref('') // honeypot — real users never see or fill this
const status = ref<Status>('idle')
const error = ref('')
const { track } = useAnalytics()
const uid = useId()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

async function submit() {
  error.value = ''
  // Client-side check for instant feedback; the server validates again.
  if (!EMAIL_RE.test(email.value.trim())) {
    error.value = 'Please enter a valid email address.'
    status.value = 'error'
    return
  }
  status.value = 'loading'
  try {
    await $fetch('/api/subscribe', {
      method: 'POST',
      body: { email: email.value.trim(), company: company.value },
    })
    status.value = 'success'
    track('form_submit', { form: 'newsletter', status: 'success' })
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; statusMessage?: string } }
    error.value = err.data?.message || err.data?.statusMessage || 'Something went wrong. Please try again.'
    status.value = 'error'
    track('form_submit', { form: 'newsletter', status: 'error' })
  }
}
</script>

<template>
  <div>
    <Transition
      mode="out-in"
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2 scale-[.98]"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="status === 'success'" key="ok" class="flex flex-col items-center gap-3" role="status">
        <span class="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-indigo to-brand-violet">
          <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
        </span>
        <p class="text-lg font-semibold">You're on the list.</p>
        <p class="text-sm text-fg/75">Check your inbox to confirm — it should arrive in a minute.</p>
      </div>

      <form v-else key="form" novalidate class="text-left" @submit.prevent="submit">
        <label :for="`${uid}-email`" class="sr-only">Work email</label>
        <div class="flex flex-col gap-3 sm:flex-row">
          <input
            :id="`${uid}-email`"
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            inputmode="email"
            required
            placeholder="you@company.com"
            :aria-invalid="status === 'error' || undefined"
            :aria-describedby="`${uid}-msg`"
            class="min-h-[48px] flex-1 rounded-full border border-line/15 bg-bg/60 px-5 text-[15px] text-fg placeholder:text-subtle focus:border-brand-violet"
            @input="status === 'error' && (status = 'idle')"
          />
          <!-- Honeypot: hidden from people and assistive tech, bots fill it. -->
          <input v-model="company" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />
          <button type="submit" class="btn-light min-h-[48px] shrink-0" :disabled="status === 'loading'">
            <svg v-if="status === 'loading'" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
            </svg>
            {{ status === 'loading' ? 'Joining…' : 'Get early access' }}
          </button>
        </div>
        <p :id="`${uid}-msg`" aria-live="polite" class="mt-3 min-h-5 text-center text-sm" :class="status === 'error' ? 'text-red-400 [.light_&]:text-red-700' : 'text-fg/70'">
          {{ status === 'error' ? error : 'No spam. Unsubscribe anytime.' }}
        </p>
      </form>
    </Transition>
  </div>
</template>
