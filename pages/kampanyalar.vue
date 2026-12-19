<script setup lang="ts">
import type { Campaign } from '~/types'

// Kampanyalar (SSR): yayındaki tüm kampanyalar, bitiş tarihleriyle
const api = useApi()
const { data: campaigns, status, error, refresh } = await useAsyncData('campaigns', () => api.getData<Campaign[]>('/campaigns', { active: true }), { default: () => [] })

usePageSeo({
  title: 'Kampanyalar',
  description: 'Konya Store güncel kampanyaları: indirimli ürünler, 1 alana 1 bedava ve sezon fırsatları.',
})
</script>

<template>
  <div>
    <PageHeader title="Kampanyalar" :crumbs="[{ label: 'Kampanyalar' }]" home-label="Anasayfa" />
    <div class="container">
      <DataState :pending="status === 'pending'" :error="error" :empty="!campaigns.length" empty-title="Şu anda aktif kampanya bulunmuyor." @retry="refresh()">
        <div class="campaign-grid">
          <NuxtLink v-for="c in campaigns" :key="c.id" :to="`/kampanya/${c.slug}`" class="campaign-card">
            <AppImage :src="c.banner" :alt="c.title" ratio="16 / 7" />
            <div class="campaign-card__body">
              <h2 class="campaign-card__title">{{ c.title }}</h2>
              <p>{{ c.subtitle }}</p>
              <p class="muted small">Son gün: {{ formatDate(c.endsAt) }} · {{ c.productIds.length }} ürün</p>
            </div>
          </NuxtLink>
        </div>
      </DataState>
    </div>
  </div>
</template>
