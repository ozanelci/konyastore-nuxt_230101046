<script setup lang="ts">
const open = defineModel<boolean>('open', { default: false })
const props = withDefaults(defineProps<{ title: string; variant?: 'faq' | 'summary' }>(), { variant: 'faq' })
const bodyId = useId()
</script>

<template>
  <div :class="props.variant === 'summary' ? ['ts-accordion', { 'is-open': open }] : ['accordion__item', { 'is-open': open }]">
    <button
      :class="props.variant === 'summary' ? 'ts-accordion__title' : 'accordion__title'" :aria-expanded="open" :aria-controls="bodyId"
      @click="open = !open"
    >
      <span>{{ props.title }}</span><AppIcon name="chevron-down" :size="12" :stroke-width="2.5" />
    </button>
    <div v-show="open" :id="bodyId" :class="props.variant === 'summary' ? 'ts-accordion__body' : 'accordion__body'"><slot /></div>
  </div>
</template>
