import type { Directive, DirectiveBinding } from 'vue'

/**
 * v-reveal — fade-up on scroll, built on a single shared IntersectionObserver.
 *
 *   <div v-reveal>…</div>              // default
 *   <div v-reveal="120">…</div>        // 120ms delay
 *   <li v-for="(x, i) in items" v-reveal="{ index: i }">  // auto-stagger (i * 80ms)
 *
 * SSR: `getSSRProps` renders `data-reveal` + the delay CSS variable into the HTML,
 * so the hidden state is in place before hydration (no flash of visible content).
 * The CSS only hides elements under `html.js` and never under reduced motion.
 */
type RevealValue = number | { delay?: number; index?: number; stagger?: number } | undefined

const STAGGER_MS = 80

function delayOf(value: RevealValue): number {
  if (typeof value === 'number') return value
  if (!value) return 0
  return (value.delay ?? 0) + (value.index ?? 0) * (value.stagger ?? STAGGER_MS)
}

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer!.unobserve(entry.target) // reveal once, then stop observing
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  )
  return observer
}

export const vReveal: Directive<HTMLElement, RevealValue> = {
  getSSRProps(binding: DirectiveBinding<RevealValue>) {
    return { 'data-reveal': '', style: { '--reveal-delay': `${delayOf(binding.value)}ms` } }
  },
  beforeMount(el, binding) {
    el.setAttribute('data-reveal', '')
    el.style.setProperty('--reveal-delay', `${delayOf(binding.value)}ms`)
  },
  mounted(el) {
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-revealed')
      return
    }
    getObserver().observe(el)
  },
  beforeUnmount(el) {
    observer?.unobserve(el)
  },
}

/** Composable form, for programmatic use: `const { vReveal } = useReveal()`. */
export function useReveal() {
  return { vReveal }
}
