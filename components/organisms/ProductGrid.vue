<script setup lang="ts">
import type { ProductSummary } from '~/types'

const props = withDefaults(defineProps<{ products: ProductSummary[]; columns?: 4 | 5; withMeta?: boolean }>(), { columns: 4, withMeta: false })
</script>

<template>
  <div class="products product-grid" :class="`cols-${props.columns}`">
    <ProductTile v-for="p in props.products" :key="p.id" :product="p" :with-meta="props.withMeta" />
  </div>
</template>
