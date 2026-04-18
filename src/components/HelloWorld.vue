<script setup lang="ts">
defineProps<{
  msg: string
}>()
</script>

<template>
  <div>
    <h1
      class="text-brand font-medium text-[2.6rem] leading-tight text-center lg:text-left"
    >
      {{ msg }}
    </h1>
    <h3 class="text-[1.2rem] leading-snug mt-2 text-center lg:text-left">
      You’ve successfully created a project with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
      What's next?
    </h3>
  </div>
</template>
