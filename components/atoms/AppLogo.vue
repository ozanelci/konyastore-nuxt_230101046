<script setup lang="ts">
// Logo dosyası (public/img/logo.webp) eklenene kadar yazı logosu gösterilir; kutu ölçüsü aynıdır
const props = withDefaults(defineProps<{ src?: string }>(), { src: '/img/logo.webp' })
const failed = ref(false)
</script>

<template>
  <NuxtLink to="/" class="logo" :aria-label="`${SITE.name} ana sayfa`">
    <span v-if="failed" class="logo__img logo__text">{{ SITE.name }}</span>
    <img v-else :src="props.src" :alt="SITE.name" class="logo__img" style="object-fit: contain" @error="failed = true">
  </NuxtLink>
</template>
