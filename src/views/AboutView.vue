<script setup lang="ts">
import { ref } from 'vue'
import { useMessage } from 'naive-ui'

const message = useMessage()
const value = ref('')
const count = ref(0)

const handleClick = () => {
  count.value++
  message.success(`Clicked ${count.value} time${count.value === 1 ? '' : 's'}`)
}
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="relative wrapper py-20 lg:py-28">
      <span class="text-xs font-mono uppercase tracking-wider text-accent">About</span>
      <h1 class="text-5xl lg:text-6xl font-bold text-heading mt-3 mb-5 leading-[1.05] tracking-tight">
        About Vitely
      </h1>
      <p class="text-body-mute text-lg max-w-2xl">
        An experimental Vue 3 + Vite 8 playground showcasing UnoCSS with oklch
        colors and Naive UI components.
      </p>
    </div>
  </section>

  <section class="border-t border-border">
    <div class="wrapper grid lg:grid-cols-2 lg:divide-x lg:divide-border">
      <div class="py-16 lg:pr-12">
        <span class="text-xs font-mono uppercase tracking-wider text-accent">Demo</span>
        <h2 class="text-3xl font-bold text-heading mt-2 mb-6">Naive UI sandbox</h2>
        <n-card title="Try it out">
          <n-space vertical>
            <n-alert type="info">Naive UI is wired up with auto-import and OS-theme sync.</n-alert>
            <n-input v-model:value="value" placeholder="Type something" />
            <n-button type="primary" @click="handleClick">Click me ({{ count }})</n-button>
          </n-space>
        </n-card>
      </div>

      <div class="py-16 lg:pl-12">
        <span class="text-xs font-mono uppercase tracking-wider text-accent">Stack</span>
        <h2 class="text-3xl font-bold text-heading mt-2 mb-6">Tech stack</h2>
        <div class="grid grid-cols-2 border-t border-l border-border">
          <div
            v-for="tech in [
              { name: 'Vue 3', detail: 'Composition API' },
              { name: 'Vite 8', detail: 'Rolldown build' },
              { name: 'UnoCSS', detail: 'Wind4 + oklch' },
              { name: 'Naive UI', detail: 'Components' },
              { name: 'Pinia', detail: 'State' },
              { name: 'TypeScript', detail: 'v6' },
            ]"
            :key="tech.name"
            class="p-5 border-b border-r border-border hover:bg-bg-soft transition"
          >
            <div class="font-semibold text-heading">{{ tech.name }}</div>
            <div class="text-sm text-body-mute">{{ tech.detail }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
