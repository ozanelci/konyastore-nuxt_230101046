<script setup lang="ts">
import type { Banner, HomeTabs } from '~/types'

// Ana sayfa (SSR): hero, kategori bannerları, kategori kutuları, ürün sekmeleri, banner slider, Instagram, kapanış
const api = useApi()
const catalog = useCatalogStore()

const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [banners, tabs, instagram] = await Promise.all([
    api.getData<Banner[]>('/banners'), api.getData<HomeTabs>('/home'), api.getData<string[]>('/instagram'),
  ])
  return { banners, tabs, instagram }
})
const byPlacement = (p: Banner['placement']) => data.value?.banners.filter((b) => b.placement === p) ?? []
const hero = computed(() => byPlacement('hero')[0] ?? null)
const closing = computed(() => byPlacement('closing')[0] ?? null)
// Instagram şeridi: /api/instagram (gerçek hesabın fotoğrafları kullanılmaz)
const instagram = computed(() => data.value?.instagram ?? [])

usePageSeo({
  title: 'Anasayfa',
  description: 'Konya Store: forma, eşofman, sweatshirt, atkı ve taraftar ürünlerinde yeni sezon koleksiyonu. 2.000 TL üzeri ücretsiz kargo.',
  image: hero.value?.image,
})
</script>

<template>
  <div class="home">
    <DataState :pending="status === 'pending'" :error="error" @retry="refresh">
      <template #loading><AppSkeleton height="600px" /></template>
      <HeroSection :banner="hero" />

      <div class="cat-banners">
        <NuxtLink v-for="b in byPlacement('category-strip')" :key="b.id" :to="b.link" class="cat-banner" :aria-label="b.title">
          <AppImage :src="b.image" :alt="b.title" ratio="1 / 1" sizes="(max-width: 767px) 100vw, 33vw" />
          <span class="cat-banner__title">{{ b.title }}</span>
        </NuxtLink>
      </div>

      <section class="container home-cats">
        <h2 class="home-cats__title">Kategoriler</h2>
        <div class="home-cats__grid">
          <CategoryTile v-for="c in catalog.menu" :key="c.slug" :to="c.link" :name="c.name" :image="c.icon" />
        </div>
      </section>

      <hr class="home-divider">
      <ProductTabs v-if="data" :tabs="data.tabs" />
      <HeroCarousel :slides="byPlacement('slider')" />
      <InstagramStrip :images="instagram" />
      <ClosingBanner :banner="closing" />
    </DataState>
  </div>
</template>
