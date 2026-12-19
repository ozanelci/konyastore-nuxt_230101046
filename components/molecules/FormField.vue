<script setup lang="ts">
// Etiket + alan + hata mesajı. Slot'a id/invalid/describedBy verilir, böylece erişilebilirlik bağlantıları kurulur.
const props = withDefaults(defineProps<{ label?: string; required?: boolean; error?: string; hint?: string }>(), {
  label: undefined, required: false, error: undefined, hint: undefined,
})
const id = useId()
const errId = `${id}-err`
</script>

<template>
  <div class="field" :class="{ 'has-error': props.error }">
    <label v-if="props.label" :for="id" class="field__label">
      {{ props.label }} <span v-if="props.required" class="req">*</span>
    </label>
    <slot :id="id" :invalid="!!props.error" :described-by="props.error ? errId : undefined" />
    <small v-if="props.hint && !props.error" class="field__hint">{{ props.hint }}</small>
    <small v-if="props.error" :id="errId" class="field__error" role="alert">{{ props.error }}</small>
  </div>
</template>
