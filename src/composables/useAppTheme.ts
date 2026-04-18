import { computed } from 'vue'
import { darkTheme } from 'naive-ui'
import { usePreferredDark } from '@vueuse/core'

export function useAppTheme() {
  const isDark = usePreferredDark()
  const theme = computed(() => (isDark.value ? darkTheme : null))

  return { theme, isDark }
}
