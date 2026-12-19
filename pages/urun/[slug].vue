<script setup lang="ts">
import type { Product, ProductSummary } from '~/types'

// Ürün detay (SSR): galeri, varyant (beden/renk), sepete ekleme, yorumlar (Firestore), benzer ürünler ve en çok satanlar
const route = useRoute()
const api = useApi()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))

const { data: product, error } = await useAsyncData(() => `product:${slug.value}`, () => api.getData<Product>(`/products/${slug.value}`))
if (error.value) throw pageError(error.value, 'Ürün bulunamadı')

// Alt bölümler sayfanın ilk çizimini bekletmez (lazy): kendi yükleme/hata durumları var
const { data: related, status: relatedStatus } = useAsyncData(
  () => `related:${slug.value}`,
  () => api.getData<ProductSummary[]>(`/products/${slug.value}/related`, { limit: 5 }),
  { lazy: true, default: () => [] },
)
const { data: bestSellers, status: bestStatus } = useAsyncData(
  'best-sellers',
  () => api.getData<ProductSummary[]>('/products', { sort: 'popularity', limit: 5 }),
  { lazy: true, default: () => [] },
)

// Yorum sayısı Firestore'dan gelir (ProductReviews yükleyince bildirir); ürün değişince sıfırlanır
const reviewCount = ref<number | null>(null)
watch(slug, () => { reviewCount.value = null })
const shareUrl = computed(() => `${useRuntimeConfig().public.siteUrl}/urun/${slug.value}`)

const crumbs = computed(() => {
  const p = product.value
  if (!p) return []
  return [{ label: catalog.categoryName(p.primaryCategory) || 'Ürünler', to: `/kategori/${p.primaryCategory}` }, { label: p.name }]
})

usePageSeo(() => ({
  title: product.value?.name ?? 'Ürün',
  description: product.value ? `${product.value.name} - ${product.value.description}`.slice(0, 160) : '',
  image: product.value?.image,
  type: 'product',
}))
// Ürün için yapılandırılmış veri (arama motorları)
useHead(() => ({
  script: product.value
    ? [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Product', name: product.value.name, sku: product.value.sku,
          offers: { '@type': 'Offer', priceCurrency: 'TRY', price: product.value.price, availability: product.value.inStock ? 'InStock' : 'OutOfStock' },
        }),
      }]
    : [],
}))
</script>

<template>
  <div v-if="product" class="product-page">
    <div class="container">
      <AppBreadcrumb :items="crumbs" home-label="Ana Sayfa" />
      <div class="product-layout">
        <ProductGallery :images="product.gallery" :name="product.name" />
        <ProductBuyBox :key="product.id" :product="product" :review-count="reviewCount" />
        <ShareLinks :url="shareUrl" variant="rail" />
      </div>
      <ProductReviews :key="product.id" :product="product" @count="reviewCount = $event" />
    </div>

    <section class="related container">
      <h2 class="related__title">Benzer Ürünler</h2>
      <ProductGridSkeleton v-if="relatedStatus === 'pending'" :count="5" />
      <p v-else-if="relatedStatus === 'error'" class="muted">Benzer ürünler yüklenemedi.</p>
      <p v-else-if="!related.length" class="muted">Bu ürüne benzer ürün bulunamadı.</p>
      <ProductGrid v-else :products="related" :columns="5" with-meta class="product-row" />
    </section>

    <section class="related container">
      <h2 class="related__title">En Çok Satanlar</h2>
      <ProductGridSkeleton v-if="bestStatus === 'pending'" :count="5" />
      <p v-else-if="bestStatus === 'error'" class="muted">Ürünler yüklenemedi.</p>
      <ProductGrid v-else :products="bestSellers" :columns="5" with-meta class="product-row" />
    </section>
  </div>
</template>
