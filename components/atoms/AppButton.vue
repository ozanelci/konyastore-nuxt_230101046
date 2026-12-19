<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'outline' | 'link'
  size?: 'md' | 'small'
  block?: boolean
  to?: string
  type?: 'button' | 'submit'
  loading?: boolean
  disabled?: boolean
}>(), { variant: 'primary', size: 'md', block: false, to: undefined, type: 'button', loading: false, disabled: false })

const classes = computed(() => [
  props.variant === 'link' ? 'link-underline' : 'btn',
  props.variant === 'outline' && 'btn--outline',
  props.size === 'small' && 'btn--small',
  props.block && 'btn--block',
])
</script>

<template>
  <NuxtLink v-if="props.to" :to="props.to" :class="classes"><slot /></NuxtLink>
  <button v-else :type="props.type" :class="classes" :disabled="props.disabled || props.loading" :aria-busy="props.loading">
    <AppSpinner v-if="props.loading" size="sm" inverse />
    <slot />
  </button>
</template>
