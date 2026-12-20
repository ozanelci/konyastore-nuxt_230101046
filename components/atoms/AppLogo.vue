<script setup lang="ts">
// Logo: üstte amblem (SITE.logo), altta site adı. Amblem tanımlı değilse veya yüklenemezse aynı kutuda yalnız yazı logosu
// gösterilir; kutu ölçüsü her durumda aynıdır (header yerleşimi kaymaz)
const props = withDefaults(defineProps<{ src?: string }>(), { src: SITE.logo })
const failed = ref(!props.src)
</script>

<template>
  <NuxtLink to="/" class="logo" :aria-label="`${SITE.name} ana sayfa`">
    <span v-if="failed" class="logo__img logo__text">{{ SITE.name }}</span>
    <span v-else class="logo__img logo__brand">
      <img :src="props.src" alt="" class="logo__mark" width="120" height="80" @error="failed = true">
      <span class="logo__word">{{ SITE.name }}</span>
    </span>
  </NuxtLink>
</template>
