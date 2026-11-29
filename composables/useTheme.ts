/**
 * Dark by default, light opt-in. The class lives on <html> and is set before
 * first paint by the inline script in nuxt.config.ts, so prerendered pages
 * never flash the wrong theme.
 */
export function useTheme() {
  const isLight = useState('theme-light', () => false)

  onMounted(() => {
    isLight.value = document.documentElement.classList.contains('light')
  })

  function toggle() {
    isLight.value = !isLight.value
    const root = document.documentElement
    root.classList.toggle('light', isLight.value)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight.value ? '#FAFAFC' : '#07070D')
    try {
      localStorage.setItem('lumen-theme', isLight.value ? 'light' : 'dark')
    } catch {}
  }

  return { isLight: readonly(isLight), toggle }
}
