<script setup lang="ts">
import type { Brand } from '~/types'

// Marka sayfası (SSR): marka tanıtımı + o markanın ürünleri (filtre, sıralama, sayfalama)
const route = useRoute()
const api = useApi()
const slug = computed(() => String(route.params.slug))

const { data: brand, error } = await useAsyncData(() => `brand:${slug.value}`, () => api.getData<Brand>(`/brands/${slug.value}`))
if (error.value) {
  throw createError({ statusCode: error.value.statusCode ?? 500, statusMessage: error.value.statusCode === 404 ? 'Marka bulunamadı' : error.value.statusMessage, fatal: true })
}

const listing = useProducts(() => ({ brand: slug.value }))
await listing.ready()

usePageSeo(() => ({
  title: brand.value?.name ?? 'Marka',
  description: brand.value ? `${brand.value.name}: ${brand.value.description}` : '',
}))
</script>

<template>
  <div v-if="brand">
    <PageHeader :title="brand.name.toLocaleUpperCase('tr-TR')" :crumbs="[{ label: 'Markalar', to: '/markalar' }, { label: brand.name }]" home-label="Ana Sayfa" />
    <div class="container">
      <section class="brand-hero">
        <p class="brand-hero__name">{{ brand.name }}</p>
        <p class="brand-hero__text">{{ brand.description }}</p>
        <p class="muted small">{{ brand.productCount }} ürün</p>
      </section>
      <ProductListing :listing="listing" />
    </div>
  </div>
</template>
