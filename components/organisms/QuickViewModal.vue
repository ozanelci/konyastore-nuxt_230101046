<script setup lang="ts">
import type { Product } from '~/types'

// Hızlı ürün önizleme: ürün kartındaki göz ikonu; ürünü API'den çekip galeri + satın alma kutusu gösterir
const ui = useUiStore()
const api = useApi()
const product = ref<Product | null>(null)
const status = ref<'pending' | 'success' | 'error'>('pending')

async function load(slug: string) {
  status.value = 'pending'
  try { product.value = await api.getData<Product>(`/products/${slug}`); status.value = 'success' } catch { status.value = 'error' }
}
watch(() => ui.quickViewSlug, (slug) => { if (slug) load(slug) })
</script>

<template>
  <ModalShell :open="ui.activeModal === 'quick-view'" wide @close="ui.closeModal()">
    <DataState :pending="status === 'pending'" :error="status === 'error' ? { message: 'Ürün yüklenemedi.' } : null" @retry="ui.quickViewSlug && load(ui.quickViewSlug)">
      <div v-if="product" class="quick-view">
        <AppImage :src="product.image" :alt="product.name" ratio="3 / 4" />
        <ProductBuyBox :product="product" compact @added="ui.closeModal()" />
      </div>
    </DataState>
  </ModalShell>
</template>
