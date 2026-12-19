<script setup lang="ts">
const props = withDefaults(defineProps<{ price: number; oldPrice?: number | null; large?: boolean }>(), { oldPrice: null, large: false })
const rate = computed(() => discountRate(props.price, props.oldPrice))
</script>

<template>
  <span class="product-price" :class="{ 'summary__price': props.large }">
    <AppPrice v-if="rate" :value="props.oldPrice as number" old />
    <AppPrice :value="props.price" />
    <AppBadge v-if="rate">%{{ rate }}</AppBadge>
  </span>
</template>
