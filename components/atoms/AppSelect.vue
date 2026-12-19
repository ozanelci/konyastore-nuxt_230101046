<script setup lang="ts">
defineOptions({ inheritAttrs: false })
const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{
  id?: string
  options: Array<{ value: string; label: string }>
  placeholder?: string
  invalid?: boolean
  describedBy?: string
}>(), { id: undefined, placeholder: undefined, invalid: false, describedBy: undefined })
</script>

<template>
  <select
    :id="props.id"
    v-model="model"
    v-bind="$attrs"
    :class="{ 'is-invalid': props.invalid }"
    :aria-invalid="props.invalid || undefined"
    :aria-describedby="props.describedBy"
  >
    <option v-if="props.placeholder" value="">{{ props.placeholder }}</option>
    <option v-for="o in props.options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>
