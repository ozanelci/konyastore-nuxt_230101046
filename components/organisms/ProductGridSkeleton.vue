<script setup lang="ts">
const props = withDefaults(defineProps<{ count?: number; columns?: 4 | 5 }>(), { count: 8, columns: 4 })
</script>

<template>
  <div class="products product-grid" :class="`cols-${props.columns}`" aria-hidden="true">
    <div v-for="n in props.count" :key="n" class="product-card">
      <AppSkeleton ratio="3 / 4" />
      <AppSkeleton width="80%" height="14px" class="mt-10" />
      <AppSkeleton width="40%" height="14px" class="mt-6" />
    </div>
  </div>
</template>
