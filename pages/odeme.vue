<script setup lang="ts">
// Ödeme akışının üst rotası (iç içe rota): /odeme/adres → /odeme/kargo → /odeme/odeme
// Giriş zorunlu ve sepet boş olmamalı; hangi adıma girilebileceğini checkout-step middleware'i denetler.
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty', 'checkout-step'] })

const cart = useCartStore()
const checkout = useCheckoutStore()
const route = useRoute()

// Adım göstergesi: hangi adımda olunduğu URL'den, tamamlanan adımlar checkout store'undan okunur
const STEPS = [
  { key: 'adres', label: 'Teslimat Adresi', to: '/odeme/adres' },
  { key: 'kargo', label: 'Kargo', to: '/odeme/kargo' },
  { key: 'odeme', label: 'Ödeme', to: '/odeme/odeme' },
] as const
const current = computed(() => route.path.split('/').pop() ?? 'adres')
const completed = computed(() => STEPS.filter((s) => checkout.completed[s.key]).map((s) => s.key))
// Kargo ücreti seçilen yönteme ve indirimli tutara göre her değişiklikte yeniden hesaplanır
watchEffect(() => cart.setShippingPrice(shippingPrice(checkout.shippingMethod, cart.subtotal - cart.totals.discount)))

useSeoMeta({ title: 'Ödeme', robots: 'noindex' })
</script>

<template>
  <div>
    <StepIndicator class="checkout-progress" :steps="[...STEPS]" :current="current" :completed="completed" />
    <div class="checkout-layout">
      <div class="checkout-step">
        <div class="demo-banner" role="note">Bu bir eğitim projesidir: gerçek ödeme alınmaz, kart bilgisi saklanmaz ve hiçbir ödeme kuruluşuna gönderilmez.</div>
        <NuxtPage />
      </div>
      <CheckoutSummary />
    </div>
  </div>
</template>
