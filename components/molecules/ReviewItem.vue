<script setup lang="ts">
import type { Review } from '~/types'

const props = withDefaults(defineProps<{ review: Review; showProduct?: boolean; removable?: boolean }>(), { showProduct: false, removable: false })
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <li class="review-item">
    <AppRating :model-value="props.review.rating" />
    <p v-if="props.showProduct"><NuxtLink :to="`/urun/${props.review.productSlug}`" class="link-underline">{{ props.review.productName }}</NuxtLink></p>
    <p><b>{{ props.review.authorName }}</b> – <span class="muted">{{ formatDate(props.review.createdAt) }}</span></p>
    <p>{{ props.review.text }}</p>
    <button v-if="props.removable" type="button" class="link-underline small" @click="emit('remove')">Yorumu sil</button>
  </li>
</template>
