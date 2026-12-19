<script setup lang="ts">
const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{ value: string; name: string; disabled?: boolean }>(), { disabled: false })
</script>

<template>
  <label class="check" :class="{ 'is-disabled': props.disabled }">
    <input v-model="model" type="radio" :name="props.name" :value="props.value" :disabled="props.disabled">
    <span><slot /></span>
  </label>
</template>
