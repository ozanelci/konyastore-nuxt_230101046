<script setup lang="ts">
import type { FaqItem, StoreLocation } from '~/types'

// İletişim (SSG): iletişim kanalları, mağaza görseli + harita, SSS ve doğrulamalı iletişim formu
const api = useApi()
const { data, status, error, refresh } = await useAsyncData('contact', async () => {
  const [faq, stores] = await Promise.all([api.getData<FaqItem[]>('/faq'), api.getData<StoreLocation[]>('/stores')])
  return { faq, stores }
})
const mainStore = computed(() => data.value?.stores[0] ?? null)
const openIndex = ref<number | null>(null)

usePageSeo({
  title: 'İletişim',
  description: 'Konya Store müşteri hizmetleri telefon, e-posta ve mağaza adresi bilgileri; iletişim formu ile bize yazın.',
})
</script>

<template>
  <div>
    <PageHeader title="İletişim" home-label="Anasayfa" :show-title="false" />
    <div class="container contact">
      <div class="contact__intro">
        <AccentTitle before="Bizimle" accent="İletişime" after="Geçin!" tag="h1" extra-class="accent-title--xl" />
        <p>Haftanın 7 günü hizmetinizdeyiz!</p>
      </div>
      <div class="contact__cols">
        <div class="contact__col">
          <AppIcon name="phone" :size="36" :stroke-width="1" />
          <h3>Bize Ulaşın</h3>
          <p class="contact__phone"><a :href="SITE.phoneHref">{{ SITE.supportPhone }}</a></p>
          <p class="contact__hours">Çalışma Saatleri: {{ SITE.hours }}</p>
          <a :href="SITE.phoneHref" class="btn btn--outline btn--small"><span class="dot" /> İletişime Geç</a>
        </div>
        <div class="contact__col">
          <AppIcon name="mail" :size="36" :stroke-width="1" />
          <h3>Mail Adreslerimiz</h3>
          <p><a :href="`mailto:${SITE.email}`" class="link-underline">{{ SITE.email }}</a></p>
          <dl v-if="data" class="contact__mails">
            <!-- Ana mağaza genel adresi kullanır; diğer mağazaların kendi adresleri listelenir (eski projedeki düzen) -->
            <div v-for="s in data.stores.slice(1)" :key="s.slug"><dt>{{ s.name }}</dt><dd><a :href="`mailto:${s.email}`">{{ s.email }}</a></dd></div>
          </dl>
          <a href="#iletisim-formu" class="btn btn--outline btn--small">İletişim Formu</a>
        </div>
        <div class="contact__col">
          <AppIcon name="user" :size="36" :stroke-width="1" />
          <h3>Mağazamızı Ziyaret Et</h3>
          <p>{{ SITE.address }}</p>
          <a href="#harita" class="btn btn--outline btn--small">Harita Üzerinde Göster</a>
        </div>
      </div>

      <DataState :pending="status === 'pending'" :error="error" @retry="refresh()">
        <div v-if="mainStore" id="harita" class="contact__media">
          <AppImage :src="mainStore.image" :alt="`${mainStore.name} mağaza içi`" ratio="880 / 500" />
          <MapEmbed :query="mainStore.mapQuery" :title="`${mainStore.name} harita`" />
        </div>
        <section class="faq-block">
          <AccentTitle before="Sıkça Sorulan" accent="Sorular" />
          <div class="accordion">
            <AccordionItem
              v-for="(f, i) in data?.faq ?? []" :key="f.question" :title="f.question"
              :open="openIndex === i" @update:open="(v: boolean) => (openIndex = v ? i : null)"
            >
              <p v-for="(p, j) in f.answer" :key="j">{{ p }}</p>
            </AccordionItem>
          </div>
        </section>
      </DataState>
    </div>
    <hr class="sep">
    <section id="iletisim-formu" class="container contact-form-wrap">
      <AccentTitle before="Herhangi Bir Sorunuz Varsa" accent="Formu Doldurun" extra-class="accent-title--left" />
      <ContactForm />
    </section>
  </div>
</template>
