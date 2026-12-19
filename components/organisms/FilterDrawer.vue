<script setup lang="ts">
// Sabit, şablonda kullanıldığı için açıkça içe aktarılır (Nuxt otomatik içe aktarma taraması bu sabiti yakalamadı)
import { PRICE_RANGES } from '~/composables/useProducts'
import type { Category } from '~/types'

// Mobil/tablet filtre paneli (çekmece): kategori, beden ve fiyat filtreleri
const props = defineProps<{
  categories: Array<Pick<Category, 'slug' | 'name'>>
  sizeOptions: Array<{ value: string; label: string }>
  selectedSizes: string[]
  price: string
}>()
const emit = defineEmits<{ 'toggle-size': [value: string]; 'set-price': [key: string]; clear: [] }>()
const ui = useUiStore()
const close = () => { ui.filterDrawerOpen = false }
</script>

<template>
  <div class="overlay" :class="{ 'is-visible': ui.filterDrawerOpen }" @click="close" />
  <aside v-if="ui.filterDrawerOpen" class="filter-drawer" aria-label="Filtreler">
    <AppCloseButton class="filter-drawer__close" @click="close" />
    <h3>Kategoriler</h3>
    <ul><li v-for="c in props.categories" :key="c.slug"><NuxtLink :to="`/kategori/${c.slug}`" @click="close">{{ c.name }}</NuxtLink></li></ul>
    <h3>Filtrele Beden</h3>
    <ul class="size-filter__chips">
      <li v-for="s in props.sizeOptions" :key="s.value">
        <AppTag :active="props.selectedSizes.includes(s.value)" @click="emit('toggle-size', s.value)">{{ s.label }}</AppTag>
      </li>
    </ul>
    <h3>Fiyat</h3>
    <ul>
      <li v-for="r in PRICE_RANGES" :key="r.key">
        <button :class="{ 'is-active': props.price === r.key }" @click="emit('set-price', r.key); close()">{{ r.label }}</button>
      </li>
    </ul>
    <AppButton variant="outline" block class="mt-20" @click="emit('clear'); close()">Filtreleri temizle</AppButton>
  </aside>
</template>
