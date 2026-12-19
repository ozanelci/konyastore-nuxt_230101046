<script setup lang="ts">
// Etiketli açılır seçim ("Sırala", "Göster") — listeleme araç çubuğunda kullanılır
const model = defineModel<string>({ required: true })
const props = withDefaults(defineProps<{ label: string; options: Array<{ value: string; label: string }>; compact?: boolean }>(), { compact: false })
</script>

<template>
  <label class="select-box" :class="{ 'select-box--per': props.compact }">
    <span>{{ props.label }}</span>
    <select v-model="model">
      <option v-for="o in props.options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <AppIcon name="chevron-down" :size="12" :stroke-width="2" />
  </label>
</template>
