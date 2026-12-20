<script setup lang="ts">
import type { ProductSummary } from '~/types'

// Ürün kartı (molecule): store'a erişmez; favori/sepet/önizleme olaylarını yukarı iletir
const props = withDefaults(defineProps<{ product: ProductSummary; favorite?: boolean; withMeta?: boolean; priority?: boolean }>(), {
  favorite: false, withMeta: false, priority: false,
})
const emit = defineEmits<{ 'toggle-favorite': []; 'add-to-cart': []; 'quick-view': [] }>()
const url = computed(() => `/urun/${props.product.slug}`)
const label = computed(() => (props.product.type === 'variable' ? 'Seçenekler' : 'Sepete Ekle'))
</script>

<template>
  <section class="product-card" :class="{ 'product-card--meta': props.withMeta, 'is-out': !props.product.inStock }">
    <div class="product-card__thumb">
      <NuxtLink :to="url" :aria-label="props.product.name"><AppImage :src="props.product.image" :alt="props.product.name" ratio="3 / 4" sizes="(max-width: 767px) 50vw, 25vw" :priority="props.priority" /></NuxtLink>
      <AppBadge v-if="props.product.oldPrice" class="product-card__badge">%{{ discountRate(props.product.price, props.product.oldPrice) }}</AppBadge>
      <AppBadge v-else-if="!props.product.inStock" tone="dark" class="product-card__badge">Tükendi</AppBadge>
      <button
        class="product-card__wish" :class="{ 'is-active': props.favorite }" :aria-pressed="props.favorite"
        aria-label="Beğendiklerime ekle" title="Beğendiklerime ekle" @click.prevent="emit('toggle-favorite')"
      >
        <AppIcon name="heart" :filled="props.favorite" />
      </button>
      <button class="product-card__quick" aria-label="Hızlı önizleme" title="Hızlı önizleme" @click.prevent="emit('quick-view')">
        <AppIcon name="eye" />
      </button>
      <button class="product-card__cta" @click.prevent="emit('add-to-cart')"><AppIcon name="plus" :size="14" :stroke-width="2" /> {{ label }}</button>
    </div>
    <div class="product-card__meta">
      <h3 class="product-card__name"><NuxtLink :to="url">{{ props.product.name }}</NuxtLink></h3>
      <ProductPrice :price="props.product.price" :old-price="props.product.oldPrice" />
      <div class="product-card__actions">
        <button class="product-card__link" @click="emit('add-to-cart')"><AppIcon name="plus" :size="12" :stroke-width="2" /> <span>{{ label }}</span></button>
        <button :class="{ 'is-active': props.favorite }" aria-label="Beğendiklerime ekle" @click="emit('toggle-favorite')">
          <AppIcon name="heart" :size="14" :filled="props.favorite" />
        </button>
      </div>
    </div>
  </section>
</template>
