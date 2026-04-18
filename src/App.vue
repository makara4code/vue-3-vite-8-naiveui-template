<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppProviders from '@/components/AppProviders.vue'
import TheAnnouncementBar from '@/components/TheAnnouncementBar.vue'
import TheHeader from '@/components/TheHeader.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>

<template>
  <AppProviders>
    <div class="flex flex-col min-h-screen">
      <TheAnnouncementBar />
      <TheHeader />
      <main class="flex-1">
        <RouterView />
      </main>
      <TheFooter />
    </div>
  </AppProviders>
</template>
