<script setup lang="ts">
import type { IconName } from '~/components/atoms/AppIcon.vue'

const props = withDefaults(defineProps<{ icon?: IconName; title: string; text?: string; actionLabel?: string; actionTo?: string }>(), {
  icon: 'info', text: undefined, actionLabel: undefined, actionTo: undefined,
})
</script>

<template>
  <div class="empty-state">
    <AppIcon :name="props.icon" :size="48" :stroke-width="1" />
    <p class="empty-state__title">{{ props.title }}</p>
    <p v-if="props.text" class="muted">{{ props.text }}</p>
    <AppButton v-if="props.actionLabel && props.actionTo" :to="props.actionTo">{{ props.actionLabel }}</AppButton>
    <slot />
  </div>
</template>
