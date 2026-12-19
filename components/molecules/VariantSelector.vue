<script setup lang="ts">
// Beden / renk seçim butonları; stokta olmayan seçenekler devre dışı gösterilir
const model = defineModel<string>({ default: '' })
const props = defineProps<{ label: string; options: Array<{ value: string; label: string; disabled?: boolean; hex?: string }> }>()
</script>

<template>
  <div class="variant">
    <div class="summary__label">{{ props.label }}<template v-if="model">: <b>{{ props.options.find((o) => o.value === model)?.label }}</b></template></div>
    <div class="size-buttons" role="radiogroup" :aria-label="props.label">
      <button
        v-for="o in props.options" :key="o.value" type="button" role="radio" :aria-checked="model === o.value" :disabled="o.disabled"
        class="size-btn" :class="{ 'is-active': model === o.value, 'is-out': o.disabled }" :title="o.disabled ? 'Stokta yok' : o.label"
        @click="model = model === o.value ? '' : o.value"
      >
        <span v-if="o.hex" class="size-btn__swatch" :style="{ background: o.hex }" />{{ o.label }}
      </button>
    </div>
  </div>
</template>
