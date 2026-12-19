<script setup lang="ts">
// Sabit, şablonda kullanıldığı için açıkça içe aktarılır (Nuxt otomatik içe aktarma taraması bu sabiti yakalamadı)
import { PRICE_RANGES } from '~/composables/useProducts'
import type { Category } from '~/types'

// Listeleme organizması: filtre çubuğu, beden filtresi, sıralama, ürün ızgarası, sayfalama ve durum ekranları.
// Veriyi sayfa çeker (useProducts → useAsyncData) ve buraya "listing" olarak verir.
type Listing = ReturnType<typeof useProducts>
const props = withDefaults(defineProps<{ listing: Listing; subcategories?: Array<Pick<Category, 'slug' | 'name'>> }>(), { subcategories: () => [] })
const ui = useUiStore()
const catalog = useCatalogStore()
const api = useApi()
const filtersOpen = ref(false)

const { data: sizeOptions } = await useAsyncData('size-options', () => api.getData<Array<{ value: string; label: string }>>('/sizes'), { default: () => [] })
const categories = computed(() => props.subcategories.length
  ? props.subcategories
  : catalog.menu.map((m) => ({ slug: m.slug, name: m.name })))

const L = props.listing
const sortModel = computed({ get: () => L.sort.value as string, set: (v: string) => L.setSort(v) })
const perModel = computed({ get: () => String(L.perPage.value), set: (v: string) => L.setPerPage(v) })
const items = computed(() => L.data.value?.items ?? [])
const meta = computed(() => L.data.value?.meta)

function goToPage(p: number) {
  L.goToPage(p)
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'instant' })
}
</script>

<template>
  <div class="listing">
    <div class="listing__filterbar">
      <button class="filter-toggle" :aria-expanded="filtersOpen" @click="filtersOpen = !filtersOpen">Filtre</button>
      <FilterDropdown label="Kategoriler">
        <NuxtLink v-for="c in categories" :key="c.slug" :to="`/kategori/${c.slug}`">{{ c.name }}</NuxtLink>
      </FilterDropdown>
      <FilterDropdown label="Fiyat" :active="!!L.price.value">
        <button v-for="r in PRICE_RANGES" :key="r.key" :class="{ 'is-active': L.price.value === r.key }" @click="L.setPrice(r.key)">{{ r.label }}</button>
      </FilterDropdown>
      <button v-if="L.sizes.value.length || L.price.value" class="filter-clear" @click="L.clearFilters()">Filtreleri temizle</button>
    </div>

    <div class="size-filter" :class="{ 'is-open': filtersOpen }">
      <div class="size-filter__head">
        <h3>Filtrele Beden</h3>
        <AppCloseButton class="size-filter__close" @click="filtersOpen = false" />
      </div>
      <ul class="size-filter__chips">
        <li v-for="s in sizeOptions" :key="s.value">
          <AppTag :active="L.sizes.value.includes(s.value)" @click="L.toggleSize(s.value)">{{ s.label }}</AppTag>
        </li>
      </ul>
    </div>

    <div class="listing__toolbar">
      <button class="filter-show show-tablet" @click="ui.filterDrawerOpen = true"><AppIcon name="filter" :size="14" /> Filtreleri göster</button>
      <p v-if="meta" class="listing__count muted small">{{ meta.total }} ürün</p>
      <SortSelect v-model="sortModel" label="Sırala" :options="SORT_OPTIONS.map((s) => ({ value: s.key, label: s.label }))" />
      <SortSelect v-model="perModel" label="Göster" compact :options="PER_PAGE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))" />
    </div>

    <FilterDrawer
      :categories="categories" :size-options="sizeOptions" :selected-sizes="L.sizes.value" :price="L.price.value"
      @toggle-size="L.toggleSize" @set-price="L.setPrice" @clear="L.clearFilters"
    />

    <DataState
      :pending="L.status.value === 'pending' && !L.data.value" :error="L.error.value" :empty="items.length === 0"
      empty-title="Seçiminizle eşleşen ürün bulunamadı." empty-text="Filtreleri değiştirerek tekrar deneyebilirsiniz." @retry="L.refresh()"
    >
      <template #loading><ProductGridSkeleton /></template>
      <template #empty><AppButton variant="outline" size="small" @click="L.clearFilters()">Filtreleri temizle</AppButton></template>
      <ProductGrid :products="items" :class="{ 'is-refreshing': L.status.value === 'pending' }" />
    </DataState>

    <AppPagination v-if="meta" :page="meta.page" :total-pages="meta.totalPages" @change="goToPage" />
  </div>
</template>
