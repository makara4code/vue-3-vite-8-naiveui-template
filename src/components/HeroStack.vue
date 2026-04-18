<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { useAppTheme } from '@/composables/useAppTheme'

const canvasRef = useTemplateRef<HTMLCanvasElement>('canvas')
const { isDark } = useAppTheme()
let rafId = 0

const LAYER_COUNT = 5

// Isometric projection for a square floor rotated 45° then tilted forward.
const isoX = Math.cos((30 * Math.PI) / 180) // 0.866
const isoY = Math.sin((30 * Math.PI) / 180) // 0.5

function projectedCorners(half: number) {
  return [
    { x: 0, y: -2 * half * isoY },
    { x: 2 * half * isoX, y: 0 },
    { x: 0, y: 2 * half * isoY },
    { x: -2 * half * isoX, y: 0 },
  ]
}

function roundedDiamond(
  ctx: CanvasRenderingContext2D,
  half: number,
  r: number,
) {
  const c = projectedCorners(half)
  ctx.beginPath()
  for (let i = 0; i < 4; i++) {
    const prev = c[(i + 3) % 4]!
    const curr = c[i]!
    const next = c[(i + 1) % 4]!
    if (i === 0) {
      ctx.moveTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2)
    }
    ctx.arcTo(curr.x, curr.y, next.x, next.y, r)
  }
  ctx.closePath()
}

function render(canvas: HTMLCanvasElement, t: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = window.devicePixelRatio || 1
  const rect = canvas.getBoundingClientRect()
  const w = rect.width
  const h = rect.height

  const targetW = Math.round(w * dpr)
  const targetH = Math.round(h * dpr)
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const cx = w / 2
  const cy = h / 2
  const maxW = Math.min(w * 0.55, h * 0.55)
  const half = maxW / 2
  const layerGap = maxW * 0.12
  const centerIdx = Math.floor(LAYER_COUNT / 2)
  const dark = isDark.value

  const borderColor = dark ? 'oklch(0.55 0.06 168 / 0.4)' : 'oklch(0.60 0.12 158 / 0.4)'
  const centerBorder = dark ? 'oklch(0.83 0.14 168 / 0.9)' : 'oklch(0.52 0.17 158 / 0.9)'

  for (let i = 0; i < LAYER_COUNT; i++) {
    const isCenter = i === centerIdx
    const baseY = (i - centerIdx) * layerGap
    const float = Math.sin(t * 0.0009 + i * 0.7) * 3
    const yOffset = baseY + float

    ctx.save()
    ctx.translate(cx, cy + yOffset)

    if (isCenter) {
      const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, half)
      fill.addColorStop(0, dark ? 'oklch(0.30 0.10 168 / 0.9)' : 'oklch(0.90 0.07 158 / 0.95)')
      fill.addColorStop(1, dark ? 'oklch(0.18 0.03 168 / 0.5)' : 'oklch(0.94 0.03 158 / 0.6)')
      ctx.fillStyle = fill
    } else {
      ctx.fillStyle = dark ? 'oklch(0.22 0.02 168 / 0.35)' : 'oklch(0.97 0.01 158 / 0.5)'
    }
    roundedDiamond(ctx, half, 22)
    ctx.fill()

    ctx.strokeStyle = isCenter ? centerBorder : borderColor
    ctx.lineWidth = isCenter ? 1.5 : 1
    ctx.stroke()

    ctx.restore()
  }
}

function loop() {
  if (canvasRef.value) render(canvasRef.value, performance.now())
  rafId = requestAnimationFrame(loop)
}

onMounted(() => {
  loop()
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="relative w-full h-[560px] touch-none select-none">
    <canvas ref="canvas" class="w-full h-full"></canvas>
  </div>
</template>
