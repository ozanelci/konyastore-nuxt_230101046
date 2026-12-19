<script setup lang="ts">
import type { Brand } from '~/types'

// Markalar (SSR): mağazadaki tüm markalar ve ürün sayıları
const api = useApi()
const { data: brands, status, error, refresh } = await useAsyncData('brands', () => api.getData<Brand[]>('/brands'), { default: () => [] })

usePageSeo({
  title: 'Markalar',
  description: 'Konya Store’da satılan tüm markalar: forma, eşofman, aksesuar ve taraftar ürünlerini markaya göre inceleyin.',
})
</script>

<template>
  <div>
    <PageHeader title="Markalar" :crumbs="[{ label: 'Markalar' }]" home-label="Anasayfa" />
    <div class="container">
      <DataState :pending="status === 'pending'" :error="error" :empty="!brands.length" empty-title="Henüz marka eklenmedi." @retry="refresh()">
        <ul class="brand-grid">
          <li v-for="b in brands" :key="b.slug">
            <NuxtLink :to="`/marka/${b.slug}`" class="brand-tile">
              <span class="brand-tile__name">{{ b.name }}</span>
              <span class="brand-tile__count">{{ b.productCount }} ürün</span>
            </NuxtLink>
          </li>
        </ul>
      </DataState>
    </div>
  </div>
</template>
