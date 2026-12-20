<script setup lang="ts">
import type { AboutContent } from '~/types'

// Hakkımızda (SSG): içerik API'den build sırasında alınır. Düzen: hero · 2 görsel/metin bloğu · hikâye · 3 değer ·
// "+2000 lisanslı ürün" bandı · 4×2 dama düzeninde istatistik/görsel ızgarası
const api = useApi()
const { data: about, status, error, refresh } = await useAsyncData('about', () => api.getData<AboutContent>('/about'))
// Sayfa sonundaki Instagram şeridi (eski projedeki gibi); yüklenemezse şerit gösterilmez
const { data: instagram } = await useAsyncData('instagram', () => api.getData<string[]>('/instagram'), { default: () => [] })

type Cell = { kind: 'stat' | 'img'; stat: AboutContent['stats'][number] }
const cells = computed<Cell[]>(() => {
  const s = about.value?.stats ?? []
  const order: Array<[Cell['kind'], number]> = [['stat', 0], ['img', 0], ['stat', 1], ['img', 1], ['img', 2], ['stat', 2], ['img', 3], ['stat', 3]]
  return order.filter(([, i]) => s[i]).map(([kind, i]) => ({ kind, stat: s[i]! }))
})
const valueIcons = ['leaf', 'gem', 'award'] as const

usePageSeo({
  title: 'Hakkımızda',
  description: 'Konya Store’un hikâyesi, değerleri ve mağaza ağı: taraftar ürünlerini tek adreste buluşturuyoruz.',
})
</script>

<template>
  <div>
    <PageHeader title="Hakkımızda" home-label="Anasayfa" :show-title="false" />
    <DataState :pending="status === 'pending'" :error="error" @retry="refresh()">
      <template v-if="about">
        <div class="container about">
          <section class="about__hero">
            <h1><template v-for="([t, o], i) in about.hero.lines" :key="i"><span class="line" :class="{ accent: o }">{{ t }}</span>{{ ' ' }}</template></h1>
            <p>{{ about.hero.text }}</p>
          </section>
          <section v-for="(b, i) in about.blocks" :key="i" class="about__split" :class="{ 'about__split--rev': i % 2 === 1 }">
            <!-- Çift sıradaki blokta görsel solda, metin sağda (eski tasarımdaki zikzak düzen) -->
            <AppImage v-if="b.image && i % 2 === 1" :src="b.image" :alt="b.imageAlt" ratio="890 / 700" sizes="(max-width: 767px) 100vw, 50vw" />
            <div class="about__text">
              <h2><template v-for="([t, o], j) in b.lines" :key="j"><span class="line" :class="{ accent: o }">{{ t }}</span>{{ ' ' }}</template></h2>
              <p>{{ b.text }}</p>
            </div>
            <AppImage v-if="b.image && i % 2 === 0" :src="b.image" :alt="b.imageAlt" ratio="890 / 700" sizes="(max-width: 767px) 100vw, 50vw" />
          </section>
          <section class="about__story">
            <h2>HAKKIMIZDA</h2>
            <p v-for="(p, i) in about.story" :key="i">{{ p }}</p>
          </section>
          <section class="about__values">
            <div v-for="(v, i) in about.values" :key="v.title">
              <AppIcon :name="valueIcons[i] ?? 'star'" :size="28" :stroke-width="1.2" />
              <h3>{{ v.title }}</h3>
              <p>{{ v.text }}</p>
            </div>
          </section>
          <div class="about__divider" aria-hidden="true">
            <span /><AppIcon name="goal" :size="26" :stroke-width="1.2" /><AppIcon name="volleyball" :size="26" :stroke-width="1.2" /><AppIcon name="dribbble" :size="26" :stroke-width="1.2" /><span />
          </div>
        </div>
        <hr class="sep about__sep">
        <section class="container about__banner">
          <h2 class="accent">{{ about.banner.title }}</h2>
          <h2>{{ about.banner.subtitle }}</h2>
          <h3><template v-for="([t, o], i) in about.banner.quality" :key="i"><span v-if="o" class="accent">{{ t }}</span><template v-else>{{ t }}</template>{{ ' ' }}</template></h3>
          <p>{{ about.banner.text }}</p>
        </section>
        <section class="container about__stats">
          <template v-for="(c, i) in cells" :key="i">
            <div v-if="c.kind === 'stat'" class="about__stat-num">
              <b>{{ c.stat.prefix }}{{ c.stat.value.toLocaleString('tr-TR') }}{{ c.stat.suffix }}</b><span>{{ c.stat.label }}</span>
            </div>
            <AppImage v-else :src="c.stat.image" :alt="c.stat.imageAlt" ratio="445 / 322" sizes="(max-width: 767px) 100vw, 33vw" />
          </template>
        </section>
        <InstagramStrip v-if="instagram.length" :images="instagram" />
      </template>
    </DataState>
  </div>
</template>
