<script setup lang="ts">
const props = defineProps<{ steps: Array<{ key: string; label: string; to: string }>; current: string; completed: string[] }>()
const currentIndex = computed(() => props.steps.findIndex((s) => s.key === props.current))
</script>

<template>
  <ol class="steps" aria-label="Ödeme adımları">
    <li
      v-for="(s, i) in props.steps" :key="s.key" class="steps__item"
      :class="{ 'is-current': s.key === props.current, 'is-done': props.completed.includes(s.key) && i < currentIndex }"
      :aria-current="s.key === props.current ? 'step' : undefined"
    >
      <NuxtLink v-if="i < currentIndex" :to="s.to" class="steps__link">
        <span class="steps__num"><AppIcon name="check" :size="14" :stroke-width="2.5" /></span>{{ s.label }}
      </NuxtLink>
      <span v-else class="steps__link"><span class="steps__num">{{ i + 1 }}</span>{{ s.label }}</span>
    </li>
  </ol>
</template>
