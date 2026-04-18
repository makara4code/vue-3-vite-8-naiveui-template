<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)
</script>

<template>
  <div
    v-if="visible"
    class="relative overflow-hidden border-b border-border bg-gradient-to-r from-brand/20 via-accent/15 to-brand/20"
  >
    <div class="relative wrapper py-2.5 flex items-center justify-center text-sm text-heading">
      <a href="#" class="flex items-center gap-2 hover:opacity-80 transition">
        <span class="i-mdi-rocket-launch-outline text-base text-accent"></span>
        <span class="font-mono uppercase tracking-wider text-xs">
          Announcing v1.0 Alpha · Open Source · Next-Gen
        </span>
        <span class="i-mdi-arrow-right text-base"></span>
      </a>
      <button
        class="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded hover:bg-bg-mute transition"
        aria-label="Dismiss"
        @click="visible = false"
      >
        <span class="i-mdi-close text-sm"></span>
      </button>
    </div>
  </div>
</template>
