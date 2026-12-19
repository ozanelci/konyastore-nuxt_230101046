<script setup lang="ts">
import type { HomeTabs } from '~/types'

// EN YENİLER / ÇOK SATANLAR / ÖNE ÇIKANLAR sekmeli, döngülü ürün kaydırıcısı
const props = defineProps<{ tabs: HomeTabs }>()
const TABS: Array<[keyof HomeTabs, string]> = [['newest', 'EN YENİLER'], ['bestsellers', 'ÇOK SATANLAR'], ['featured', 'ÖNE ÇIKANLAR']]
const active = ref<keyof HomeTabs>('newest')
const offset = ref(0)
const base = computed(() => props.tabs[active.value])
const list = computed(() => {
  const o = offset.value % Math.max(1, base.value.length)
  return base.value.slice(o).concat(base.value.slice(0, o))
})
function go(d: number) { offset.value = (offset.value + d + base.value.length) % base.value.length }
function select(key: keyof HomeTabs) { active.value = key; offset.value = 0 }
</script>

<template>
  <section class="container home-tabs">
    <div class="home-tabs__nav" role="tablist">
      <button
        v-for="[key, label] in TABS" :key="key" role="tab" :aria-selected="active === key" class="home-tabs__tab"
        :class="{ 'is-active': active === key }" @click="select(key)"
      >
        {{ label }}
      </button>
    </div>
    <div class="home-tabs__slider">
      <div class="home-tabs__track" role="tabpanel">
        <div v-for="p in list" :key="p.id" class="home-tabs__item"><ProductTile :product="p" /></div>
      </div>
      <button class="home-tabs__arrow prev" aria-label="Önceki ürünler" @click="go(-1)"><AppIcon name="chevron-left" :size="18" /></button>
      <button class="home-tabs__arrow next" aria-label="Sonraki ürünler" @click="go(1)"><AppIcon name="chevron-right" :size="18" /></button>
    </div>
    <NuxtLink to="/kategori/urunler" class="home-tabs__more">Tüm Ürünleri Göster</NuxtLink>
  </section>
</template>
