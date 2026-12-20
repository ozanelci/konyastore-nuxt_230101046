<script setup lang="ts">
// "Bizi Instagram'da Takip Edin" şeridi: gerçek hesabın fotoğrafları yerine ürün görselleri kullanılır
const props = defineProps<{ images: string[] }>()
</script>

<template>
  <section class="container insta">
    <h2 class="insta__title">Bizi Instagram'da <span>Takip Edin</span></h2>
    <div class="insta__grid">
      <a v-for="(src, i) in props.images" :key="i" :href="SITE.social.instagram" target="_blank" rel="noopener" class="insta__item" :aria-label="`Instagram gönderisi ${i + 1}`">
        <AppImage :src="src" ratio="4 / 5" sizes="(max-width: 767px) 33vw, 17vw" />
      </a>
    </div>
  </section>
</template>
