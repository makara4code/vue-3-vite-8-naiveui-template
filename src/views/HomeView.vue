<script setup lang="ts">
import { computed, ref } from 'vue'
import { useClipboard } from '@vueuse/core'
import HeroStack from '@/components/HeroStack.vue'

const commands: Record<string, string> = {
  npm: 'npm create vitely@latest',
  yarn: 'yarn create vitely',
  pnpm: 'pnpm create vitely@latest',
  bun: 'bun create vitely@latest',
  deno: 'deno run -A npm:create-vitely',
}
const tabs = Object.keys(commands)
const active = ref('npm')

const source = computed(() => commands[active.value] ?? '')
const { copy, copied } = useClipboard({ source })

const message = useMessage()
const handleCopy = async () => {
  await copy()
  message.success('Copied to clipboard')
}

const panels = [
  {
    eyebrow: 'Dev server',
    title: 'Instant server start',
    text: 'On-demand file serving over native ESM — no bundling required. Cold starts stay under a second no matter how big your app grows.',
    mock: 'server',
  },
  {
    eyebrow: 'HMR',
    title: 'Lightning-fast hot reload',
    text: 'HMR stays consistently fast. Updates are reflected the moment you save, regardless of application size.',
    mock: 'hmr',
  },
  {
    eyebrow: 'Build',
    title: 'Optimized production builds',
    text: 'Pre-configured Rolldown builds with multi-page and library mode support. Aggressive tree-shaking, CSS code-splitting, async chunk loading.',
    mock: 'build',
  },
]

const foundations = [
  {
    icon: 'i-mdi-puzzle-outline',
    title: 'Flexible plugin API',
    text: 'Rollup-compatible interface shared between dev and build.',
  },
  {
    icon: 'i-mdi-nodejs',
    title: 'Typed JavaScript API',
    text: 'Programmatic APIs with full TypeScript type definitions.',
  },
  {
    icon: 'i-mdi-server-network',
    title: 'SSR support',
    text: 'Low-level primitives to build performant SSR frameworks.',
  },
  {
    icon: 'i-mdi-chip',
    title: 'Opt-in pre-bundling',
    text: 'esbuild-powered dep pre-bundling keeps dev fast.',
  },
]
</script>

<template>
  <!-- Hero -->
  <section class="relative overflow-hidden">
    <div
      class="relative wrapper py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center lg:divide-x lg:divide-border"
    >
      <div class="flex flex-col gap-8 lg:pr-12">
        <span
          class="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border border-border bg-bg-soft text-xs font-mono uppercase tracking-wider text-body-mute"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
          by void(0)
        </span>

        <h1 class="text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-heading">
          The Build Tool
          <br />
          <span
            class="bg-gradient-to-r from-brand via-accent to-brand bg-clip-text text-transparent"
          >
            for the Web
          </span>
        </h1>

        <p class="text-lg text-body-mute max-w-xl">
          Vitely is a blazing fast frontend build tool powering the next generation of web
          applications. Instant HMR, universal plugins, zero-config TypeScript.
        </p>

        <div class="flex flex-wrap gap-3">
          <n-button type="primary" size="large" round>
            <template #icon>
              <span class="i-mdi-rocket-launch-outline"></span>
            </template>
            Get Started
          </n-button>
          <n-button size="large" round tag="a" href="https://github.com/vuejs/vue" target="_blank">
            <template #icon>
              <span class="i-mdi-github"></span>
            </template>
            View on GitHub
          </n-button>
        </div>

        <div
          class="mt-4 rounded-xl border border-border bg-bg-soft/60 backdrop-blur-sm overflow-hidden"
        >
          <div class="flex items-center justify-between border-b border-border px-2">
            <div class="flex">
              <button
                v-for="tab in tabs"
                :key="tab"
                class="px-3 py-2 text-sm capitalize border-b-2 transition"
                :class="
                  active === tab
                    ? 'border-brand text-heading'
                    : 'border-transparent text-body-mute hover:text-heading'
                "
                @click="active = tab"
              >
                {{ tab }}
              </button>
            </div>
            <span class="text-xs font-mono text-body-mute pr-3">bash</span>
          </div>
          <div class="flex items-center justify-between px-4 py-3 font-mono text-sm">
            <code class="text-heading">
              <span class="text-accent">$</span> {{ commands[active] }}
            </code>
            <button
              class="w-8 h-8 flex items-center justify-center rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
              aria-label="Copy command"
              @click="handleCopy"
            >
              <span
                :class="copied ? 'i-mdi-check text-accent' : 'i-mdi-content-copy'"
                class="text-base"
              ></span>
            </button>
          </div>
        </div>
      </div>

      <div class="relative">
        <HeroStack />
      </div>
    </div>
  </section>

  <!-- Trusted by -->
  <section class="border-y border-border bg-bg-soft/40">
    <div class="wrapper py-10">
      <p class="text-center text-xs font-mono uppercase tracking-wider text-body-mute mb-6">
        Trusted by teams at
      </p>
      <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-body-mute">
        <span
          v-for="brand in ['Nuxt', 'Vuetify', 'Storybook', 'SvelteKit', 'Astro', 'Remix', 'Qwik']"
          :key="brand"
          class="font-semibold text-lg hover:text-heading transition"
        >
          {{ brand }}
        </span>
      </div>
    </div>
  </section>

  <!-- Section heading -->
  <section class="wrapper pt-24 pb-8 text-center">
    <span class="text-xs font-mono uppercase tracking-wider text-accent">Why Vitely</span>
    <h2 class="text-4xl lg:text-5xl font-bold text-heading mt-3 max-w-2xl mx-auto leading-tight">
      Redefining the developer experience
    </h2>
  </section>

  <!-- Alternating feature panels -->
  <section class="wrapper pb-16 flex flex-col gap-20">
    <div
      v-for="(panel, i) in panels"
      :key="panel.title"
      class="grid lg:grid-cols-2 gap-10 lg:gap-0 items-center lg:divide-x lg:divide-border lg:[&>*]:px-12"
      :class="{ 'lg:[&>*:first-child]:order-2': i % 2 === 1 }"
    >
      <div class="flex flex-col gap-4">
        <span class="text-xs font-mono uppercase tracking-wider text-accent">{{
          panel.eyebrow
        }}</span>
        <h3 class="text-3xl lg:text-4xl font-bold text-heading leading-tight">{{ panel.title }}</h3>
        <p class="text-body-mute text-lg max-w-lg">{{ panel.text }}</p>
      </div>

      <div
        class="relative aspect-video rounded-2xl border border-border bg-bg-soft overflow-hidden group"
      >
        <!-- Mock terminal -->
        <div
          v-if="panel.mock === 'server'"
          class="absolute inset-6 rounded-lg border border-border bg-bg/90 backdrop-blur p-4 font-mono text-xs flex flex-col gap-1.5 shadow-2xl shadow-brand/30"
        >
          <div class="flex gap-1.5 mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-green-500/70"></span>
          </div>
          <div class="text-body-mute"><span class="text-accent">$</span> pnpm dev</div>
          <div class="text-body-mute opacity-70">
            VITELY v1.0.0 ready in <span class="text-heading">312 ms</span>
          </div>
          <div class="text-body-mute opacity-70">
            ➜ Local: <span class="text-brand">http://localhost:5173/</span>
          </div>
          <div class="text-body-mute opacity-70">➜ Network: use --host to expose</div>
          <div class="text-body-mute opacity-50 mt-2">press h + enter to show help</div>
        </div>

        <!-- HMR waveform -->
        <div
          v-else-if="panel.mock === 'hmr'"
          class="absolute inset-6 flex flex-col justify-between gap-4 font-mono text-xs"
        >
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-2 text-heading">
              <span class="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
              HelloWorld.vue
            </span>
            <span class="text-body-mute">saved · hot-reloaded in <span class="text-heading">23ms</span></span>
          </div>

          <div class="flex items-end gap-[3px] h-28 w-full">
            <span
              v-for="n in 64"
              :key="n"
              class="flex-1 min-w-[2px] rounded-sm bg-gradient-to-t from-brand/90 to-accent/90"
              :style="{
                height: `${14 + Math.abs(Math.sin(n * 0.42)) * 60 + Math.abs(Math.cos(n * 0.13)) * 20}%`,
              }"
            ></span>
          </div>

          <div class="relative flex justify-between text-body-mute">
            <span class="absolute left-0 right-0 top-1/2 -translate-y-1/2 border-t border-dashed border-border"></span>
            <span class="relative bg-bg-soft px-2">0 ms</span>
            <span class="relative bg-bg-soft px-2 text-accent">⚡ save</span>
            <span class="relative bg-bg-soft px-2 text-brand">↻ patch</span>
            <span class="relative bg-bg-soft px-2">23 ms</span>
          </div>
        </div>

        <!-- Build progress -->
        <div
          v-else
          class="absolute inset-6 rounded-lg border border-border bg-bg/90 backdrop-blur p-4 font-mono text-xs flex flex-col gap-1 shadow-2xl shadow-brand/30"
        >
          <div class="text-heading mb-1">
            vitely v1.0.0 <span class="text-body-mute">building for production…</span>
          </div>
          <div class="text-body-mute">✓ 1284 modules transformed</div>
          <div class="flex justify-between text-body-mute">
            <span>dist/index.html</span><span class="text-heading">0.46 kB</span>
          </div>
          <div class="flex justify-between text-body-mute">
            <span>dist/assets/index.css</span><span class="text-heading">12.8 kB</span>
          </div>
          <div class="flex justify-between text-body-mute">
            <span>dist/assets/index.js</span><span class="text-heading">148.2 kB</span>
          </div>
          <div class="text-accent mt-1">✓ built in 1.02s</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Shared foundation 2x2 grid -->
  <section class="border-t border-border bg-bg-soft/30">
    <div class="wrapper py-24">
      <div class="text-center mb-14">
        <span class="text-xs font-mono uppercase tracking-wider text-accent">Foundation</span>
        <h2 class="text-4xl lg:text-5xl font-bold text-heading mt-3 leading-tight">
          A shared foundation
        </h2>
        <p class="text-body-mute text-lg mt-4 max-w-2xl mx-auto">
          Vitely provides the primitives — frameworks build upon them.
        </p>
      </div>

      <div class="grid md:grid-cols-2 border-t border-l border-border">
        <div
          v-for="f in foundations"
          :key="f.title"
          class="p-8 border-b border-r border-border bg-bg hover:bg-bg-soft transition group"
        >
          <div class="flex items-start gap-5">
            <div
              class="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-brand/30 to-accent/20 flex items-center justify-center group-hover:scale-110 transition"
            >
              <span :class="f.icon" class="text-2xl text-brand"></span>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-heading mb-2">{{ f.title }}</h3>
              <p class="text-body-mute">{{ f.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Final CTA -->
  <section class="border-t border-border">
    <div class="wrapper py-24 text-center flex flex-col items-center gap-6">
      <h2 class="text-4xl lg:text-5xl font-bold text-heading leading-tight max-w-2xl">
        Ready to build something fast?
      </h2>
      <p class="text-body-mute text-lg max-w-xl">
        Join thousands of developers shipping modern web apps with Vitely.
      </p>
      <n-button type="primary" size="large" round>
        <template #icon>
          <span class="i-mdi-rocket-launch-outline"></span>
        </template>
        Start in 60 seconds
      </n-button>
    </div>
  </section>
</template>
