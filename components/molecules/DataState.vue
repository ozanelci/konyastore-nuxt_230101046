<script setup lang="ts">
// Veri çeken her bölüm için ortak yükleme / hata / boş durumu sarmalayıcısı
const props = withDefaults(defineProps<{
  pending: boolean
  error?: { statusMessage?: string; message?: string } | null
  empty?: boolean
  emptyTitle?: string
  emptyText?: string
}>(), { error: null, empty: false, emptyTitle: 'Gösterilecek içerik bulunamadı.', emptyText: undefined })
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div v-if="props.pending" class="data-state data-state--loading" aria-busy="true">
    <slot name="loading"><div class="data-state__spinner"><AppSpinner size="lg" /></div></slot>
  </div>
  <div v-else-if="props.error" class="data-state data-state--error" role="alert">
    <AppIcon name="alert" :size="40" :stroke-width="1.2" />
    <p><b>Veriler yüklenemedi.</b></p>
    <p class="muted">{{ props.error.message || props.error.statusMessage }}</p>
    <AppButton variant="outline" size="small" @click="emit('retry')">Tekrar dene</AppButton>
  </div>
  <EmptyState v-else-if="props.empty" :title="props.emptyTitle" :text="props.emptyText">
    <slot name="empty" />
  </EmptyState>
  <slot v-else />
</template>
