<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; old?: boolean }>(), { old: false })
</script>

<template>
  <del v-if="props.old" class="price price--old">{{ formatPrice(props.value) }}</del>
  <span v-else class="price">{{ formatPrice(props.value) }}</span>
</template>
