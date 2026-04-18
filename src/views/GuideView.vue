<template>
  <section class="relative overflow-hidden">
    <div class="relative wrapper py-20 lg:py-28">
      <span class="text-xs font-mono uppercase tracking-wider text-accent">Getting started</span>
      <h1 class="text-5xl lg:text-6xl font-bold text-heading mt-3 mb-5 leading-[1.05] tracking-tight">
        Guide
      </h1>
      <p class="text-body-mute text-lg max-w-2xl">
        Learn how to scaffold your first Vitely project in under a minute.
      </p>
    </div>
  </section>

  <section class="border-t border-border">
    <div class="wrapper grid lg:grid-cols-[280px_1fr] lg:divide-x lg:divide-border">
      <aside class="py-10 lg:pr-10 flex flex-col gap-1 text-sm">
        <span class="text-xs font-mono uppercase tracking-wider text-body-mute mb-3">On this page</span>
        <a
          v-for="item in ['Install', 'Configure', 'Develop', 'Build', 'Deploy']"
          :key="item"
          href="#"
          class="px-3 py-1.5 rounded-md text-body-mute hover:(text-heading bg-bg-mute) transition"
        >
          {{ item }}
        </a>
      </aside>

      <div class="py-10 lg:pl-10 flex flex-col gap-10">
        <n-card title="Scaffold">
          <n-steps vertical :current="1">
            <n-step title="Install" description="Run the create command in your terminal." />
            <n-step title="Configure" description="Pick a template and package manager." />
            <n-step title="Develop" description="Start the dev server with instant HMR." />
          </n-steps>
        </n-card>

        <div class="grid md:grid-cols-2 border-t border-l border-border">
          <div
            v-for="tip in [
              { title: 'TypeScript', text: 'Zero-config TS support — just rename .js to .ts.' },
              { title: 'Env vars', text: 'Use .env files prefixed with VITE_ for client access.' },
              { title: 'CSS Modules', text: 'Any *.module.css file becomes a CSS Module.' },
              { title: 'Static assets', text: 'Drop files in /public and reference by absolute path.' },
            ]"
            :key="tip.title"
            class="p-6 border-b border-r border-border hover:bg-bg-soft transition"
          >
            <h3 class="text-base font-semibold text-heading mb-1">{{ tip.title }}</h3>
            <p class="text-sm text-body-mute">{{ tip.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
