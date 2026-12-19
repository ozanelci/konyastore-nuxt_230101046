<script setup lang="ts">
// Arama sonuçları (SSR): /arama?q=terim — aynı listeleme organizması (filtre/sıralama/sayfalama) kullanılır
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim().slice(0, 60) : ''))

const listing = useProducts(() => ({ q: q.value || undefined }))
await listing.ready()

const title = computed(() => (q.value ? `Arama sonuçları: “${q.value}”` : 'Arama'))
usePageSeo(() => ({
  title: title.value,
  description: q.value ? `“${q.value}” için Konya Store ürün arama sonuçları.` : 'Konya Store ürünleri içinde arama yapın.',
}))
// Arama sonuç sayfaları arama motorlarında indekslenmez
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
</script>

<template>
  <div>
    <PageHeader :title="title" :crumbs="[{ label: title }]" />
    <div class="container">
      <EmptyState
        v-if="!q"
        icon="search"
        title="Aramak istediğiniz ürünü yazın"
        text="Üst menüdeki arama kutusunu kullanarak ürün adı, kategori veya ürün koduna göre arama yapabilirsiniz."
        action-label="Tüm ürünler"
        action-to="/kategori/urunler"
      />
      <ProductListing v-else :listing="listing" />
    </div>
  </div>
</template>
