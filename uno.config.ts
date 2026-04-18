import {
  defineConfig,
  presetIcons,
  presetTypography,
  presetWebFonts,
  presetWind4,
  transformerDirectives,
  transformerVariantGroup,
} from "unocss";

export default defineConfig({
  presets: [
    presetWind4({
      dark: "class",
      preflights: {
        reset: true,
        theme: "on-demand",
      },
    }),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
    presetTypography(),
    presetWebFonts({
      provider: "google",
      fonts: {
        sans: "Inter:400,500,600,700",
        mono: "JetBrains Mono:400,500,700",
      },
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      bg: "var(--color-bg)",
      "bg-soft": "var(--color-bg-soft)",
      "bg-mute": "var(--color-bg-mute)",
      heading: "var(--color-heading)",
      body: "var(--color-text)",
      "body-mute": "var(--color-text-mute)",
      border: "var(--color-border)",
      "border-hover": "var(--color-border-hover)",
      brand: {
        DEFAULT: "var(--color-brand)",
        hover: "var(--color-brand-hover)",
      },
    },
  },
  shortcuts: {
    btn: "inline-block px-4 py-2 rounded-md bg-brand text-white cursor-pointer transition-colors hover:bg-brand-hover disabled:(cursor-default bg-gray-400)",
    link: "text-brand transition-colors duration-400 hover:(bg-brand/20) rounded-sm px-1",
    wrapper: "max-w-[1440px] mx-auto px-6 lg:px-10 border-x border-border",
  },
});
