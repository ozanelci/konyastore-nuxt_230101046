<script setup lang="ts">
import type { Banner } from '~/types'

// Kampanya pop-up'ı: oturum başına en fazla 4 kez, sağda dikey ortalı (eski projedeki davranış)
const KEY = 'ks-popup-count'
const open = ref(false)
const banner = ref<Banner | null>(null)
const route = useRoute()

onMounted(async () => {
  if (route.path !== '/') return
  const count = Number(sessionStorage.getItem(KEY) ?? 0)
  if (count >= 4) return
  try {
    const list = await useApi().getData<Banner[]>('/banners', { placement: 'popup' })
    banner.value = list[0] ?? null
    if (banner.value) { open.value = true; sessionStorage.setItem(KEY, String(count + 1)) }
  } catch { /* pop-up gösterilmez */ }
})
</script>

<template>
  <div v-if="open && banner" class="campaign-popup" role="dialog" :aria-label="banner.title">
    <button class="campaign-popup__close" aria-label="Kapat" @click="open = false"><AppIcon name="x" :size="20" :stroke-width="2.5" /></button>
    <NuxtLink :to="banner.link" class="campaign-popup__link" @click="open = false">
      <AppImage :src="banner.image" :alt="banner.title" ratio="4 / 5" eager />
      <span class="campaign-popup__text"><b>{{ banner.title }}</b><small>{{ banner.subtitle }}</small></span>
    </NuxtLink>
  </div>
</template>
