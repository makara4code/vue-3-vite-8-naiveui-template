<template>
  <section class="relative overflow-hidden">
    <div class="relative wrapper py-20 lg:py-28">
      <span class="text-xs font-mono uppercase tracking-wider text-accent">Reference</span>
      <h1 class="text-5xl lg:text-6xl font-bold text-heading mt-3 mb-5 leading-[1.05] tracking-tight">
        Docs
      </h1>
      <p class="text-body-mute text-lg max-w-2xl">
        Complete API reference for configuration, plugins, and runtime helpers.
      </p>
    </div>
  </section>

  <section class="border-t border-border">
    <div class="wrapper py-16">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        <a
          v-for="item in [
            { title: 'Config', icon: 'i-mdi-cog-outline', text: 'vite.config.ts reference with every option documented.' },
            { title: 'Plugin API', icon: 'i-mdi-puzzle-outline', text: 'Build Rollup-compatible plugins with Vite extensions.' },
            { title: 'CLI', icon: 'i-mdi-console', text: 'Command-line flags for dev, build, preview, optimize.' },
            { title: 'SSR', icon: 'i-mdi-server-network', text: 'Server-side rendering primitives and best practices.' },
          ]"
          :key="item.title"
          href="#"
          class="p-8 border-b border-r border-border hover:bg-bg-soft transition group block"
        >
          <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-brand/30 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <span :class="item.icon" class="text-xl text-brand"></span>
          </div>
          <h3 class="text-lg font-semibold text-heading mb-1">{{ item.title }}</h3>
          <p class="text-sm text-body-mute">{{ item.text }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
