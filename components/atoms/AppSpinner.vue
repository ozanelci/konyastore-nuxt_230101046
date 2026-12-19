<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg'; inverse?: boolean; label?: string }>(), {
  size: 'md', inverse: false, label: 'Yükleniyor',
})
</script>

<template>
  <span class="spinner" :class="[`spinner--${props.size}`, { 'spinner--inverse': props.inverse }]" role="status" :aria-label="props.label" />
</template>
