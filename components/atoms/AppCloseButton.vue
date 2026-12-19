<script setup lang="ts">
const props = withDefaults(defineProps<{ label?: string; size?: number }>(), { label: 'Kapat', size: 18 })
defineEmits<{ click: [] }>()
</script>

<template>
  <button type="button" class="close-btn" :aria-label="props.label" @click="$emit('click')">
    <AppIcon name="x" :size="props.size" :stroke-width="2" />
  </button>
</template>
