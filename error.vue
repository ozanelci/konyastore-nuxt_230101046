<script setup lang="ts">
import type { NuxtError } from '#app'

// Sistem sayfaları: 404 (sayfa/ürün/kategori bulunamadı) ve genel hata ekranı. Header ve footer'lı varsayılan yerleşimde gösterilir.
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
// Nuxt'ın kendi 404'ünde (eşleşmeyen rota) İngilizce varsayılan mesaj gelir; Türkçe metin kullanılır
const notFoundText = computed(() => {
  const m = props.error.message
  return m && !/not found/i.test(m) ? (m.endsWith('.') ? m : `${m}.`) : 'Aradığınız sayfa bulunamadı.'
})
const title = computed(() => (is404.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu'))

useSeoMeta({ title, robots: 'noindex' })
const retry = () => clearError({ redirect: useRoute().fullPath })
</script>

<template>
  <NuxtLayout name="default">
    <div class="container not-found">
      <h1>{{ is404 ? '404' : props.error.statusCode || 'Hata' }}</h1>
      <p v-if="is404">{{ notFoundText }} Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.</p>
      <template v-else>
        <p>Beklenmeyen bir sorun oluştu. Lütfen biraz sonra tekrar deneyin.</p>
        <p class="muted small">{{ props.error.message || props.error.statusMessage }}</p>
      </template>
      <div class="not-found__actions">
        <AppButton v-if="!is404" variant="outline" @click="retry">Tekrar dene</AppButton>
        <AppButton @click="clearError({ redirect: '/' })">Ana Sayfaya Dön</AppButton>
      </div>
      <SearchBar v-if="is404" :suggestions="null" class="not-found__search" @search="(q: string) => clearError({ redirect: `/arama?q=${encodeURIComponent(q)}` })" />
    </div>
  </NuxtLayout>
</template>
