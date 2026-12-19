<script setup lang="ts">
import type { FaqItem } from '~/types'

// SSS (SSG): sorular API'den build sırasında alınır; akordeon ile açılır
const api = useApi()
const { data: faq, status, error, refresh } = await useAsyncData('faq', () => api.getData<FaqItem[]>('/faq'), { default: () => [] })
// Eski projedeki gibi tüm sorular kapalı başlar
const openIndex = ref<number | null>(null)

usePageSeo({
  title: 'Sıkça Sorulan Sorular',
  description: 'Sipariş, kargo, iade, ödeme ve üyelik hakkında sıkça sorulan sorular ve cevapları.',
})
// SSS için yapılandırılmış veri
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faq.value.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer.join(' ') } })),
    }),
  }],
}))
</script>

<template>
  <div>
    <PageHeader title="Sıkça Sorulan Sorular" home-label="Anasayfa" :show-title="false" />
    <div class="container faq-block faq-page">
      <AccentTitle before="Sıkça Sorulan" accent="Sorular" tag="h1" />
      <DataState :pending="status === 'pending'" :error="error" :empty="!faq.length" empty-title="Henüz soru eklenmedi." @retry="refresh()">
        <div class="accordion">
          <AccordionItem
            v-for="(f, i) in faq" :key="f.question" :title="f.question"
            :open="openIndex === i" @update:open="(v: boolean) => (openIndex = v ? i : null)"
          >
            <p v-for="(p, j) in f.answer" :key="j">{{ p }}</p>
          </AccordionItem>
        </div>
      </DataState>
    </div>
    <hr class="sep sep--bottom">
  </div>
</template>
