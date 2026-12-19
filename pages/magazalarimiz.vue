<script setup lang="ts">
import type { StoreLocation } from '~/types'

// Mağazalarımız (SSG): her mağaza için görsel, adres/saat bilgisi ve tıklayınca yüklenen harita
const api = useApi()
const { data: stores, status, error, refresh } = await useAsyncData('stores', () => api.getData<StoreLocation[]>('/stores'), { default: () => [] })
const split = (name: string) => { const [first, ...rest] = name.split(' '); return { first: first ?? '', rest: rest.join(' ') } }

usePageSeo({
  title: 'Mağazalarımız',
  description: 'Konya Store fiziki mağazalarının adresleri, çalışma saatleri ve harita konumları.',
})
</script>

<template>
  <div>
    <PageHeader title="Mağazalarımız" home-label="Anasayfa" :show-title="false" />
    <div class="container stores">
      <h1 class="sr-only">Mağazalarımız</h1>
      <DataState :pending="status === 'pending'" :error="error" :empty="!stores.length" empty-title="Mağaza bilgisi bulunamadı." @retry="refresh()">
        <section v-for="s in stores" :key="s.slug" class="store">
          <AccentTitle :before="split(s.name).first" :accent="split(s.name).rest" />
          <p class="store__info muted small"><AppIcon name="pin" :size="13" /> {{ s.address }} · <AppIcon name="phone" :size="13" /> {{ s.phone }} · {{ s.hours }}</p>
          <div class="store__media">
            <AppImage :src="s.image" :alt="s.name" class="store__img" />
            <MapEmbed :query="s.mapQuery" :title="`${s.name} harita`" extra-class="store__map" />
          </div>
        </section>
      </DataState>
    </div>
  </div>
</template>
