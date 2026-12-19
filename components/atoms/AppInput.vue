<script setup lang="ts">
defineOptions({ inheritAttrs: false })
const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{ id?: string; type?: string; invalid?: boolean; describedBy?: string }>(), {
  id: undefined, type: 'text', invalid: false, describedBy: undefined,
})
</script>

<template>
  <input
    :id="props.id"
    v-model="model"
    v-bind="$attrs"
    :type="props.type"
    :class="{ 'is-invalid': props.invalid }"
    :aria-invalid="props.invalid || undefined"
    :aria-describedby="props.describedBy"
  >
</template>
