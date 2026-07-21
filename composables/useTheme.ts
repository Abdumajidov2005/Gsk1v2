export const useTheme = () => {
  const isDark = useState('theme-dark', () => true)

  const toggle = () => {
    isDark.value = !isDark.value
    updateDOM()
    if (import.meta.client) {
      localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    }
  }

  const updateDOM = () => {
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
    }
  }

  const init = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('theme')
      if (saved === 'light') {
        isDark.value = false
      } else {
        isDark.value = true
      }
      updateDOM()
    }
  }

  return { isDark, toggle, init }
}
