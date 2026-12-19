<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })
const props = withDefaults(defineProps<{ value: T; name: string; disabled?: boolean }>(), { disabled: false })
</script>

<template>
  <label class="check" :class="{ 'is-disabled': props.disabled }">
    <input v-model="model" type="radio" :name="props.name" :value="props.value" :disabled="props.disabled">
    <span><slot /></span>
  </label>
</template>
