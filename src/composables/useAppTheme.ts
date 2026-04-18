import { computed } from 'vue'
import { darkTheme } from 'naive-ui'
import { useDark, useToggle } from '@vueuse/core'

/**
 * Single source of truth for app theme.
 *
 * - Initial value follows the OS preference via `usePreferredDark()` (internally).
 * - User choice persists to localStorage.
 * - Toggles a `.dark` class on <html> so both the CSS variables in base.css
 *   and UnoCSS's `dark:` variants stay in sync.
 */
export function useAppTheme() {
  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    storageKey: 'vitely-color-scheme',
  })
  const toggleDark = useToggle(isDark)
  const theme = computed(() => (isDark.value ? darkTheme : null))

  return { theme, isDark, toggleDark }
}
