/**
 * Reactive window.scrollY, shared by every caller.
 * - One passive scroll listener for the whole app (not one per component).
 * - Updates are batched into requestAnimationFrame to avoid layout thrash.
 * - SSR-safe: returns 0 on the server.
 */
const scrollY = ref(0)
let listeners = 0
let frame = 0

function update() {
  frame = 0
  scrollY.value = window.scrollY
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

export function useScrollY() {
  onMounted(() => {
    if (listeners++ === 0) {
      update()
      window.addEventListener('scroll', onScroll, { passive: true })
    }
  })
  onBeforeUnmount(() => {
    if (--listeners === 0) {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
  })
  return readonly(scrollY)
}
