<script setup lang="ts">
import { computed } from 'vue'

// The demo app runs on its own dev server. Change this in one place if the
// port moves before the talk.
const DEMO_ORIGIN = 'http://localhost:3111'

const props = withDefaults(
  defineProps<{
    route: string
    variant?: 'before' | 'after' | 'both'
    height?: string
    /** Keeps the demo nav visible. Off by default so a slide shows only the pattern. */
    chrome?: boolean
  }>(),
  { variant: 'after', height: '380px', chrome: false },
)

// Changing src remounts the demo, which re-fires any entrance animation.
// That is deliberate: clicking to the "after" state replays it.
const src = computed(() => {
  const params = new URLSearchParams({ variant: props.variant })
  if (!props.chrome) params.set('chrome', 'off')
  return `${DEMO_ORIGIN}${props.route}?${params.toString()}`
})
</script>

<template>
  <div class="demo-frame" :style="{ height }">
    <iframe :src="src" loading="lazy" title="Live demo" />
  </div>
</template>

<style scoped>
.demo-frame {
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--slidev-theme-border, rgb(128 128 128 / 0.24));
  border-radius: 12px;
}

iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
