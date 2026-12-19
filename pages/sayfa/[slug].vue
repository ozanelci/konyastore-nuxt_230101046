<script setup lang="ts">
import type { InfoPage } from '~/types'

// Bilgi / sözleşme sayfaları (SSG): build sırasında API'den okunup statik HTML olarak üretilir.
// Metin blokları: "## " ile başlayan satır alt başlık, "[FORM]" iş başvurusu formu, diğerleri paragraf.
const route = useRoute()
const api = useApi()
const slug = computed(() => String(route.params.slug))

const { data: page, error } = await useAsyncData(() => `page:${slug.value}`, () => api.getData<InfoPage>(`/pages/${slug.value}`))
if (error.value) {
  throw createError({ statusCode: error.value.statusCode ?? 500, statusMessage: error.value.statusCode === 404 ? 'Sayfa bulunamadı' : error.value.statusMessage, fatal: true })
}

usePageSeo(() => ({
  title: page.value?.title ?? 'Bilgi',
  description: (page.value?.blocks.find((b) => !b.startsWith('## ') && b !== '[FORM]') ?? '').slice(0, 160),
  type: 'article',
}))
</script>

<template>
  <div v-if="page">
    <PageHeader :title="page.title" home-label="Anasayfa" />
    <div class="container prose">
      <template v-for="(b, i) in page.blocks" :key="i">
        <HrApplicationForm v-if="b === '[FORM]'" />
        <h2 v-else-if="b.startsWith('## ')">{{ b.slice(3) }}</h2>
        <p v-else>{{ b }}</p>
      </template>
      <p class="muted small">Son güncelleme: {{ formatDate(page.updatedAt) }}</p>
    </div>
  </div>
</template>
