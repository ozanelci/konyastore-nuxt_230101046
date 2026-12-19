<script setup lang="ts">
const props = defineProps<{ to: string; name: string; image: string | null }>()
</script>

<template>
  <NuxtLink :to="props.to" class="image-box">
    <AppImage :src="props.image ?? '/img/placeholder/kategori.svg'" ratio="1 / 1" contain class="image-box__img" />
    <h3 class="image-box__title">{{ props.name }}</h3>
  </NuxtLink>
</template>
