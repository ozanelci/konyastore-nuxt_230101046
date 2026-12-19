<script setup lang="ts">
import type { Category } from '~/types'

// Kategori listeleme (SSR): breadcrumb, başlık, filtre (beden/fiyat), sıralama, sayfalama
const route = useRoute()
const api = useApi()
const slug = computed(() => String(route.params.slug))

const { data: category, error } = await useAsyncData(`category:${slug.value}`, () => api.getData<Category>(`/categories/${slug.value}`), { watch: [slug] })
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })

const listing = useProducts(() => ({ category: slug.value }))
await listing.ready()

const crumbs = computed(() => {
  const c = category.value
  if (!c) return []
  const parent = c.parent ? useCatalogStore().categoryName(c.parent) : null
  return [...(parent && c.parent ? [{ label: parent, to: `/kategori/${c.parent}` }] : []), { label: c.name }]
})
const subcategories = computed(() => (category.value?.children ?? []).filter((c) => c.slug !== slug.value).map((c) => ({ slug: c.slug, name: c.name })))

usePageSeo(() => ({
  title: category.value?.name ?? 'Kategori',
  description: `${category.value?.name ?? ''} kategorisindeki ürünler: beden ve fiyata göre filtreleyin, en yeni ve en çok satanları keşfedin.`,
}))
</script>

<template>
  <div>
    <PageHeader :title="(category?.name ?? '').toLocaleUpperCase('tr-TR')" :crumbs="crumbs" home-label="Ana Sayfa" />
    <div class="container">
      <ProductListing :listing="listing" :subcategories="subcategories" />
    </div>
  </div>
</template>
