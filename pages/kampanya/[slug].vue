<script setup lang="ts">
import type { Campaign } from '~/types'

// Kampanya / indirim sayfası (SSR): kampanya bannerı, açıklaması ve kampanyalı ürünler
const route = useRoute()
const api = useApi()
const slug = computed(() => String(route.params.slug))

const { data: campaign, error } = await useAsyncData(() => `campaign:${slug.value}`, () => api.getData<Campaign>(`/campaigns/${slug.value}`))
if (error.value) {
  throw createError({ statusCode: error.value.statusCode ?? 500, statusMessage: error.value.statusCode === 404 ? 'Kampanya bulunamadı' : error.value.statusMessage, fatal: true })
}

const listing = useProducts(() => ({ campaign: slug.value }))
await listing.ready()

usePageSeo(() => ({
  title: campaign.value?.title ?? 'Kampanya',
  description: campaign.value ? `${campaign.value.title}: ${campaign.value.subtitle}` : '',
  image: campaign.value?.banner,
}))
</script>

<template>
  <div v-if="campaign">
    <PageHeader :title="campaign.title.toLocaleUpperCase('tr-TR')" :crumbs="[{ label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" home-label="Ana Sayfa" />
    <div class="container">
      <section class="campaign-hero">
        <AppImage :src="campaign.banner" :alt="campaign.title" ratio="16 / 5" eager />
        <div class="campaign-hero__text">
          <p class="campaign-hero__subtitle">{{ campaign.subtitle }}</p>
          <p class="muted small">Kampanya {{ formatDate(campaign.startsAt) }} – {{ formatDate(campaign.endsAt) }} tarihleri arasında geçerlidir. Stoklarla sınırlıdır.</p>
        </div>
      </section>
      <ProductListing :listing="listing" />
    </div>
  </div>
</template>
