<script setup lang="ts">
import type { ProductSummary } from '~/types'

// Favorilerim: favori ürün numaraları Firestore'da (favorites/{uid}), ürün bilgileri Express API'den gelir
const favorites = useFavoritesStore()
const api = useApi()
const idsParam = computed(() => [...favorites.ids].sort((a, b) => a - b).join(','))

const { data: products, status, error, refresh } = useAsyncData(
  () => `favorites:${idsParam.value}`,
  () => (idsParam.value ? api.getData<ProductSummary[]>('/products/by-ids', { ids: idsParam.value }) : Promise.resolve([])),
  { server: false, default: () => [] },
)

useSeoMeta({ title: 'Favorilerim' })
</script>

<template>
  <section>
    <h1 class="account-title">Favorilerim</h1>
    <DataState
      :pending="status === 'pending' && !products.length" :error="error" :empty="!favorites.count"
      empty-title="Favori listeniz boş." empty-text="Ürünlerdeki kalp simgesine tıklayarak beğendiklerinizi buraya ekleyebilirsiniz." @retry="refresh()"
    >
      <template #empty><AppButton to="/kategori/urunler" size="small">Ürünleri keşfet</AppButton></template>
      <ProductGrid :products="products" :columns="4" />
    </DataState>
  </section>
</template>
