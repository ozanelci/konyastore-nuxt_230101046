<script setup lang="ts">
const props = withDefaults(defineProps<{ active?: boolean; disabled?: boolean }>(), { active: false, disabled: false })
defineEmits<{ click: [] }>()
</script>

<template>
  <button type="button" class="chip" :class="{ 'is-active': props.active }" :aria-pressed="props.active" :disabled="props.disabled" @click="$emit('click')">
    <slot />
  </button>
</template>
