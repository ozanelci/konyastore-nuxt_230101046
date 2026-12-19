<script setup lang="ts">
import type { ProductSummary } from '~/types'

// Beğendiklerim (CSR): üye olmadan da kullanılabilen favori tablosu (localStorage; girişliyse Firestore ile eşitlenir)
const favorites = useFavoritesStore()
const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()
const api = useApi()
const idsParam = computed(() => [...favorites.ids].sort((a, b) => a - b).join(','))

const { data: products, status, error, refresh } = useAsyncData(
  () => `wishlist:${idsParam.value}`,
  () => (idsParam.value ? api.getData<ProductSummary[]>('/products/by-ids', { ids: idsParam.value }) : Promise.resolve([])),
  { server: false, default: () => [] },
)

function addToCart(p: ProductSummary) {
  cart.add({ productId: p.id, slug: p.slug, name: p.name, image: p.image, unitPrice: p.price, size: null, color: null, customPrint: null })
  toast.success('Ürün sepetinize eklendi')
  ui.openMiniCart()
}
function remove(p: ProductSummary) {
  favorites.remove(p.id)
  toast.info('Ürün beğendiklerinizden çıkarıldı')
}

useSeoMeta({ title: 'Beğendiklerim', robots: 'noindex' })
</script>

<template>
  <div>
    <PageHeader title="Beğendiklerim" home-label="Anasayfa" :show-title="false" />
    <div class="container wishlist">
      <h1 class="sr-only">Beğendiklerim</h1>
      <div v-if="status === 'pending' && favorites.count && !products.length" class="data-state"><AppSpinner /> Yükleniyor…</div>
      <div v-else-if="error" class="data-state">
        <p>Ürünler yüklenemedi.</p>
        <AppButton variant="outline" size="small" @click="refresh()">Tekrar dene</AppButton>
      </div>
      <div v-else class="table-scroll">
        <table class="wishlist-table">
          <thead><tr><th class="wishlist-table__name" colspan="3">Ürün Adı</th><th>Fiyat</th><th>Stok Durumu</th><th /></tr></thead>
          <tbody>
            <tr v-if="!favorites.count"><td colspan="6" class="wishlist-table__empty">Beğendiklerime hiç ürün eklenmedi</td></tr>
            <tr v-for="p in products" :key="p.id">
              <td class="wishlist-table__rm"><button :aria-label="`${p.name} ürününü kaldır`" @click="remove(p)"><AppIcon name="x" :size="14" /></button></td>
              <td class="wishlist-table__img"><NuxtLink :to="`/urun/${p.slug}`"><AppImage :src="p.image" ratio="3 / 4" /></NuxtLink></td>
              <td><NuxtLink :to="`/urun/${p.slug}`">{{ p.name }}</NuxtLink></td>
              <td><ProductPrice :price="p.price" :old-price="p.oldPrice" /></td>
              <td>{{ p.inStock ? 'Stokta' : 'Stokta yok' }}</td>
              <td>
                <AppButton v-if="p.type === 'variable'" :to="`/urun/${p.slug}`" size="small">Seçenekler</AppButton>
                <AppButton v-else size="small" :disabled="!p.inStock" @click="addToCart(p)">Sepete Ekle</AppButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
