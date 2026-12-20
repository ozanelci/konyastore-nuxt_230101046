<script setup lang="ts">
import type { Banner } from '~/types'

// Ana sayfa hero: tam genişlik arka plan görseli, soldan koyu geçiş, dış hatlı büyük başlık
const props = defineProps<{ banner: Banner | null }>()
</script>

<template>
  <section class="hero">
    <AppImage v-if="props.banner" :src="props.banner.image" class="hero__video" alt="" priority />
    <div class="container hero__inner">
      <h1 class="hero__title"><span class="hero__outline">{{ SITE.heroTop }}</span> <span>{{ SITE.heroBottom }}</span></h1>
      <h3 class="hero__text">{{ props.banner?.subtitle ?? 'Takımının ürünlerine tek adresten ulaş.' }}</h3>
      <NuxtLink :to="props.banner?.link ?? '/kategori/urunler'" class="hero__btn">Ürünleri Gör</NuxtLink>
    </div>
  </section>
</template>
