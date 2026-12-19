<script setup lang="ts">
const props = withDefaults(defineProps<{ width?: string; height?: string; ratio?: string; rounded?: boolean }>(), {
  width: '100%', height: undefined, ratio: undefined, rounded: false,
})
</script>

<template>
  <span
    class="skeleton"
    :class="{ 'skeleton--rounded': props.rounded }"
    :style="{ width: props.width, height: props.height, aspectRatio: props.ratio }"
    aria-hidden="true"
  />
</template>
