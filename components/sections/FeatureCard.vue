<script setup lang="ts">
defineProps<{ title: string; body: string; icon: string }>()

/**
 * Framer-style hover: the card lifts and tilts toward the cursor.
 * - Pointer position → CSS custom properties (--rx/--ry/--mx/--my); the
 *   browser does the transform on the compositor, Vue never re-renders.
 * - Updates are coalesced into one requestAnimationFrame per frame.
 * - Mouse/pen only (touch has no hover), and skipped under reduced motion.
 */
const card = ref<HTMLElement | null>(null)
const reduced = usePrefersReducedMotion()
const MAX_TILT = 7 // degrees
let frame = 0

function onMove(e: PointerEvent) {
  if (reduced.value || e.pointerType === 'touch' || !card.value) return
  const el = card.value
  const { clientX, clientY } = e
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const r = el.getBoundingClientRect()
    const px = (clientX - r.left) / r.width // 0 → 1
    const py = (clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(px - 0.5) * MAX_TILT * 2}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * MAX_TILT * 2}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  })
}

function onLeave() {
  cancelAnimationFrame(frame)
  card.value?.style.setProperty('--rx', '0deg')
  card.value?.style.setProperty('--ry', '0deg')
}
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <article
    ref="card"
    class="tilt-card card group relative h-full overflow-hidden p-7"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <!-- Cursor-following spotlight -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style="background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(139, 92, 246, 0.14), transparent 60%)"
    />
    <div class="relative flex size-11 items-center justify-center rounded-xl border border-brand-violet/30 bg-brand-violet/15">
      <svg class="size-[22px] text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path :d="icon" />
      </svg>
    </div>
    <h3 class="relative mt-5 text-[19px] font-semibold tracking-[-0.02em]">{{ title }}</h3>
    <p class="relative mt-2 text-[15px] leading-relaxed text-muted">{{ body }}</p>
  </article>
</template>

<style scoped>
.tilt-card {
  transform: perspective(900px) translateY(0) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition:
    transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
    border-color 0.35s,
    box-shadow 0.35s;
  will-change: transform;
}
.tilt-card:hover {
  transform: perspective(900px) translateY(-6px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition-duration: 0.15s, 0.35s, 0.35s;
  border-color: rgb(139 92 246 / 0.5);
  box-shadow: 0 24px 60px -24px rgb(99 102 241 / 0.6);
}
</style>
