<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'

// The Worker runs on its own origin. Change this in one place if it moves,
// same as DemoFrame.vue. `.env` overrides it for the deployed deck.
const REACTIONS_ORIGIN = import.meta.env.VITE_REACTIONS_ORIGIN ?? 'http://localhost:8787'
const ROOM = import.meta.env.VITE_REACTIONS_ROOM ?? 'default'

// Must match the allowlist in reactions-server/src/index.ts.
const EMOJI = ['\u{1F525}', '\u{1F44F}', '\u{1F602}', '\u{1F92F}', '\u{2764}\u{FE0F}', '\u{1F914}']

/**
 * Particles are drawn to one canvas, not to DOM nodes. A tap is a small burst,
 * so a lively room is hundreds of things moving at once. That is a canvas job.
 * Technique follows lochie/web-haptics `useParticles`.
 */
/**
 * One mark per tap. Exactly. The screen shows what the room actually did and
 * never inflates it, so counting the marks counts the taps.
 */
const PER_TAP = 1

const MAX_ACTIVE = 260

/**
 * Ceiling on marks one emoji can spawn from a single server frame. A flood
 * guard, not a rate limit, and set well clear of what this room can produce: at
 * a 50ms batch window a dozen people cannot put 24 of the same emoji in one
 * frame, so the one-to-one mapping holds in practice.
 */
const MAX_PER_EMOJI_PER_FRAME = 24
const LIFE_FRAMES = 110
const MAX_DPR = 2

const canvasRef = useTemplateRef<HTMLCanvasElement>('canvas')
const connected = ref(false)
const isPresenter = typeof location !== 'undefined' && location.pathname.includes('presenter')

const reduced =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

type Particle = {
  x: number
  y: number
  xv: number
  yv: number
  /** Rotation in degrees, driven by horizontal velocity so the mark tumbles as it flies. */
  a: number
  /** Scale, springing from 0.2 toward 1. This is the pop. */
  s: number
  opacity: number
  life: number
  size: number
  radius: number
  emoji: string
  flip: boolean
}

const particles: Particle[] = []

let ctx: CanvasRenderingContext2D | null = null
let raf: number | null = null
/** CSS pixels of the slide box to backing-store pixels. Slidev scales the slide, so this is not just dpr. */
let scale = 1
let observer: ResizeObserver | undefined

let socket: WebSocket | null = null
let retry = 0
let retryTimer: ReturnType<typeof setTimeout> | undefined
let heartbeat: ReturnType<typeof setInterval> | undefined
let disposed = false

// --- Emoji glyphs are rasterised once and reused ---

const glyphs = new Map<string, HTMLCanvasElement>()

function glyph(emoji: string): HTMLCanvasElement {
  const cached = glyphs.get(emoji)
  if (cached) return cached

  const px = Math.ceil(64 * Math.min(devicePixelRatio || 1, MAX_DPR))
  // Pad, or glyphs that overflow the em square get clipped.
  const size = Math.ceil(px * 1.5)

  const off = document.createElement('canvas')
  off.width = size
  off.height = size

  const g = off.getContext('2d')!
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `${px}px serif`
  g.fillText(emoji, size / 2, size / 2)

  glyphs.set(emoji, off)
  return off
}

// --- Physics ---

/**
 * Damping and buoyancy are tuned so a mark travels about 250px up and 100px
 * sideways before its life runs out, which keeps the whole thing inside the
 * lower right and lets the fade actually read. The reference accelerates
 * without bound, which is right when particles spawn at a fingertip and wrong
 * when they have a whole slide to cross.
 */
const DRAG_Y = 0.9
const DRAG_X = 0.95
const BUOYANCY = -0.15

function step(p: Particle): boolean {
  p.a += p.xv * 0.5
  p.yv *= DRAG_Y
  p.y += p.yv
  p.xv *= DRAG_X
  p.x += p.xv
  // Exponential approach to full size: no overshoot, ~98% inside 170ms. That is
  // an ease-out under 300ms starting at 0.2, which is what the deck's rules ask
  // for. The bubbliness comes from the physics after it, not from a bouncy curve.
  p.s += (1 - p.s) * 0.3
  p.yv += BUOYANCY

  p.radius = p.size * p.s * 0.5
  p.life--

  const remaining = p.life / LIFE_FRAMES
  if (remaining < 0.25) p.opacity = remaining / 0.25

  return p.life > 0 && p.opacity > 0.01
}

/** Particles push each other apart and swap velocity. This is most of the "bubbly". */
function collide() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i]
      const b = particles[j]

      const dx = b.x - a.x
      const dy = b.y - a.y
      const distSq = dx * dx + dy * dy
      const minDist = a.radius + b.radius
      if (distSq >= minDist * minDist || distSq <= 0.0001) continue

      const dist = Math.sqrt(distSq)
      const nx = dx / dist
      const ny = dy / dist

      const sep = (minDist - dist) * 0.5
      a.x -= nx * sep
      a.y -= ny * sep
      b.x += nx * sep
      b.y += ny * sep

      const dvDotN = (a.xv - b.xv) * nx + (a.yv - b.yv) * ny
      if (dvDotN <= 0) continue

      const impulse = dvDotN * 0.5
      a.xv -= impulse * nx
      a.yv -= impulse * ny
      b.xv += impulse * nx
      b.yv += impulse * ny
    }
  }
}

function spawn(emoji: string) {
  const canvas = canvasRef.value
  if (!canvas || particles.length + PER_TAP > MAX_ACTIVE) return

  resize()

  // Reactions rise from the lower right, clear of centred slide content. The
  // band stops short of the edge because a mark can drift ~100px sideways, and
  // the layer clips: a half-cut emoji on the slide border reads as a bug.
  const originX = canvas.clientWidth * (0.7 + Math.random() * 0.18)
  const originY = canvas.clientHeight * 0.92

  for (let i = 0; i < PER_TAP; i++) {
    particles.push({
      x: originX,
      y: originY,
      xv: reduced ? 0 : Math.random() * 10 - 5,
      // Negative is upward. The reference kicks downward first because it spawns
      // at the tap point, where that reads as a bounce. Spawning at the bottom
      // edge, a downward kick just exits the slide, so these launch straight up.
      // The spread is per mark rather than per index, since a tap is one mark.
      yv: reduced ? 0 : -(3 + Math.random() * 7),
      a: 0,
      s: 0.2,
      opacity: 1,
      life: LIFE_FRAMES,
      size: 22 + Math.ceil(Math.random() * 26),
      radius: 0,
      emoji,
      flip: Math.random() < 0.5,
    })
  }

  start()
}

// --- Render loop ---

/**
 * getBoundingClientRect is post-transform, clientWidth is pre-transform, and
 * their ratio is Slidev's slide scale. The backing store has to include it or
 * the emoji go soft on a projector.
 *
 * Called every frame rather than only from the observer, because ResizeObserver
 * does not fire on transform changes and Slidev scales slides with a transform.
 * The observer's one callback can land while the slide still measures zero, and
 * a zero backing store never recovers on its own. Cheap: the canvas is
 * `contain: strict`, and the loop only runs while particles are alive.
 */
function resize() {
  const canvas = canvasRef.value
  if (!canvas) return

  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(devicePixelRatio || 1, MAX_DPR)
  scale =
    rect.width > 0 && canvas.clientWidth > 0 ? (rect.width / canvas.clientWidth) * dpr : dpr

  const w = Math.round(canvas.clientWidth * scale)
  const h = Math.round(canvas.clientHeight * scale)
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w
    canvas.height = h
  }
}

function start() {
  if (raf !== null || !ctx || !canvasRef.value) return
  raf = requestAnimationFrame(frame)
}

function frame() {
  const canvas = canvasRef.value
  if (!canvas || !ctx) {
    raf = null
    return
  }

  resize()

  for (let i = particles.length - 1; i >= 0; i--) {
    if (!step(particles[i])) {
      particles[i] = particles[particles.length - 1]
      particles.pop()
    }
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Idle costs nothing. A talk is an hour long and mostly quiet.
  if (particles.length === 0) {
    raf = null
    return
  }

  if (!reduced) collide()

  ctx.globalAlpha = 1
  for (const p of particles) {
    ctx.globalAlpha = p.opacity
    const img = glyph(p.emoji)
    const draw = p.size * p.s * 1.5
    const half = draw / 2

    // setTransform directly rather than save/restore, which is slow in Safari.
    const rad = (p.a * Math.PI) / 180
    const cos = Math.cos(rad) * scale
    const sin = Math.sin(rad) * scale
    const fx = p.flip ? -1 : 1
    ctx.setTransform(cos * fx, sin * fx, -sin, cos, p.x * scale, p.y * scale)
    ctx.drawImage(img, -half, -half, draw, draw)
  }

  raf = requestAnimationFrame(frame)
}

// --- Transport ---

function onBurst(counts: Record<string, number>) {
  for (const [emoji, n] of Object.entries(counts)) {
    if (!EMOJI.includes(emoji)) continue // defence in depth, the server also filters
    for (let i = 0; i < Math.min(n, MAX_PER_EMOJI_PER_FRAME); i++) spawn(emoji)
  }
}

function connect() {
  if (disposed) return

  const url = new URL('/ws', REACTIONS_ORIGIN)
  url.protocol = url.protocol === 'https:' ? 'wss:' : 'ws:'
  url.searchParams.set('room', ROOM)

  socket = new WebSocket(url.toString())

  socket.addEventListener('open', () => {
    connected.value = true
    retry = 0
    heartbeat = setInterval(() => socket?.send('ping'), 30_000)
  })

  socket.addEventListener('message', (event) => {
    if (event.data === 'pong') return
    try {
      const data = JSON.parse(event.data as string)
      if (data.type === 'burst') onBurst(data.counts)
    } catch {
      // Malformed frame. Dropping it is the whole recovery.
    }
  })

  socket.addEventListener('close', () => {
    connected.value = false
    clearInterval(heartbeat)
    if (disposed) return
    // Backoff caps at 8s. Conference wifi drops sockets, and a talk is long.
    retryTimer = setTimeout(connect, Math.min(8000, 500 * 2 ** retry++))
  })

  socket.addEventListener('error', () => socket?.close())
}

onMounted(() => {
  const canvas = canvasRef.value
  if (canvas) {
    ctx = canvas.getContext('2d')
    resize()
    observer = new ResizeObserver(resize)
    observer.observe(canvas)
  }
  connect()
})

onUnmounted(() => {
  disposed = true
  clearTimeout(retryTimer)
  clearInterval(heartbeat)
  if (raf !== null) cancelAnimationFrame(raf)
  raf = null
  particles.length = 0
  observer?.disconnect()
  socket?.close()
})
</script>

<template>
  <div class="reaction-layer" aria-hidden="true">
    <canvas ref="canvas" class="reaction-canvas" />
    <!-- Presenter only. The projected deck stays clean. -->
    <div v-if="isPresenter && !connected" class="reaction-status">reactions offline</div>
  </div>
</template>

<style scoped>
.reaction-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 20;
}

.reaction-canvas {
  width: 100%;
  height: 100%;
  contain: strict;
}

.reaction-status {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  opacity: 0.4;
}
</style>
