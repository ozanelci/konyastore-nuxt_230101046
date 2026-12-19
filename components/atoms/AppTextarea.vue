<script setup lang="ts">
defineOptions({ inheritAttrs: false })
const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{ id?: string; rows?: number; invalid?: boolean; describedBy?: string }>(), {
  id: undefined, rows: 4, invalid: false, describedBy: undefined,
})
</script>

<template>
  <textarea
    :id="props.id"
    v-model="model"
    v-bind="$attrs"
    :rows="props.rows"
    :class="{ 'is-invalid': props.invalid }"
    :aria-invalid="props.invalid || undefined"
    :aria-describedby="props.describedBy"
  />
</template>
