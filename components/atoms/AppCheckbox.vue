<script setup lang="ts">
const model = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<{ id?: string; small?: boolean }>(), { id: undefined, small: false })
</script>

<template>
  <label class="check" :class="{ small: props.small }">
    <input :id="props.id" v-model="model" type="checkbox">
    <span><slot /></span>
  </label>
</template>
