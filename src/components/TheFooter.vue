<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border">
    <div
      class="wrapper py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-body-mute"
    >
      <span>Released under the MIT License.</span>
      <span>© {{ year }} Vitely Team.</span>
    </div>
  </footer>
</template>
