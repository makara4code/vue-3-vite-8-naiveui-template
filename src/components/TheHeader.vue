<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppTheme } from '@/composables/useAppTheme'

const route = useRoute()
const mobileOpen = ref(false)
const { isDark, toggleDark } = useAppTheme()

const links = [
  { to: '/', label: 'Home' },
  { to: '/guide', label: 'Guide' },
  { to: '/docs', label: 'Docs' },
  { to: '/about', label: 'About' },
]
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full border-b border-border backdrop-blur-md bg-bg/70 transition-colors"
  >
    <div class="wrapper h-16 flex items-center justify-between gap-8">
      <RouterLink to="/" class="flex items-center gap-2.5 font-bold text-lg text-heading hover:opacity-80 transition">
        <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-accent flex items-center justify-center shadow-md shadow-brand/40">
          <span class="i-mdi-lightning-bolt text-lg text-white"></span>
        </span>
        <span class="text-heading tracking-tight">Vitely</span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-1 text-sm">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-3 py-2 rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
          :class="{ '!text-heading !bg-bg-mute': route.path === link.to }"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <n-input
          placeholder="Search..."
          size="small"
          class="hidden sm:block w-48"
          round
        >
          <template #prefix>
            <span class="i-mdi-magnify text-base opacity-60"></span>
          </template>
        </n-input>

        <a
          href="https://github.com/vuejs/vue"
          target="_blank"
          rel="noopener"
          class="w-9 h-9 flex items-center justify-center rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
        >
          <span class="i-mdi-github text-xl"></span>
        </a>

        <button
          type="button"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :aria-pressed="isDark"
          class="w-9 h-9 flex items-center justify-center rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
          @click="toggleDark()"
        >
          <span
            :class="isDark ? 'i-mdi-weather-sunny' : 'i-mdi-weather-night'"
            class="text-xl"
          ></span>
        </button>

        <button
          class="md:hidden w-9 h-9 flex items-center justify-center rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
          @click="mobileOpen = !mobileOpen"
        >
          <span :class="mobileOpen ? 'i-mdi-close' : 'i-mdi-menu'" class="text-xl"></span>
        </button>
      </div>
    </div>

    <nav
      v-if="mobileOpen"
      class="md:hidden border-t border-border bg-bg px-6 py-3 flex flex-col gap-1"
    >
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="px-3 py-2 rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
        :class="{ '!text-heading !bg-bg-mute': route.path === link.to }"
        @click="mobileOpen = false"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>
