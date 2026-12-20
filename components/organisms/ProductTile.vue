<script setup lang="ts">
import type { ProductSummary } from '~/types'

// ProductCard molekülünü store'lara bağlayan organizma: favori, sepete ekleme ve hızlı önizleme
const props = withDefaults(defineProps<{ product: ProductSummary; withMeta?: boolean; priority?: boolean }>(), { withMeta: false, priority: false })
const favorites = useFavoritesStore()
const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()

function toggleFavorite() {
  const added = favorites.toggle(props.product.id)
  toast.success(added ? 'Ürün beğendiklerinize eklendi' : 'Ürün beğendiklerinizden çıkarıldı')
}
function addToCart() {
  const p = props.product
  // Bedenli ürünlerde beden seçimi gerekir: eski projedeki gibi ürün sayfasına gidilir
  if (p.type === 'variable' || !p.inStock) return navigateTo(`/urun/${p.slug}`)
  cart.add({ productId: p.id, slug: p.slug, name: p.name, image: p.image, unitPrice: p.price, size: null, color: null, customPrint: null })
  toast.success('Ürün sepetinize eklendi')
  ui.openMiniCart()
}
</script>

<template>
  <ProductCard
    :product="props.product" :favorite="favorites.has(props.product.id)" :with-meta="props.withMeta" :priority="props.priority"
    @toggle-favorite="toggleFavorite" @add-to-cart="addToCart" @quick-view="ui.openQuickView(props.product.slug)"
  />
</template>
