<script setup lang="ts">
import type { ProductSummary } from '~/types'

// priorityCount: ilk satırdaki kartların görselleri ekranda ilk görünen (LCP) öğe olduğu için tembel yüklenmez
const props = withDefaults(defineProps<{ products: ProductSummary[]; columns?: 4 | 5; withMeta?: boolean; priorityCount?: number }>(), { columns: 4, withMeta: false, priorityCount: 0 })
</script>

<template>
  <div class="products product-grid" :class="`cols-${props.columns}`">
    <ProductTile v-for="(p, i) in props.products" :key="p.id" :product="p" :with-meta="props.withMeta" :priority="i < props.priorityCount" />
  </div>
</template>
