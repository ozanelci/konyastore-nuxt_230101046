<script setup lang="ts">
const props = withDefaults(defineProps<{ tone?: 'sale' | 'primary' | 'dark' | 'muted' }>(), { tone: 'sale' })
</script>

<template>
  <span class="badge" :class="`badge--${props.tone}`"><slot /></span>
</template>
