<script setup lang="ts">
// Logo dosyası (SITE.logo) tanımlı değilse veya yüklenemezse aynı kutuda yazı logosu gösterilir; kutu ölçüsü aynıdır
const props = withDefaults(defineProps<{ src?: string }>(), { src: SITE.logo })
const failed = ref(!props.src)
</script>

<template>
  <NuxtLink to="/" class="logo" :aria-label="`${SITE.name} ana sayfa`">
    <span v-if="failed" class="logo__img logo__text">{{ SITE.name }}</span>
    <img v-else :src="props.src" :alt="SITE.name" class="logo__img" style="object-fit: contain" @error="failed = true">
  </NuxtLink>
</template>
