<script setup lang="ts">
// Template: ödeme akışı — logo, adım göstergesi, içerik. Hangi adımda olunduğu URL'den okunur.
const route = useRoute()
const checkout = useCheckoutStore()
const STEPS = [
  { key: 'adres', label: 'Teslimat Adresi', to: '/odeme/adres' },
  { key: 'kargo', label: 'Kargo', to: '/odeme/kargo' },
  { key: 'odeme', label: 'Ödeme', to: '/odeme/odeme' },
]
const current = computed(() => route.path.split('/').pop() ?? 'adres')
const completed = computed(() => STEPS.filter((s) => checkout.completed[s.key as 'adres' | 'kargo' | 'odeme']).map((s) => s.key))
</script>

<template>
  <div class="layout layout--checkout">
    <header class="checkout-header">
      <div class="container checkout-header__inner">
        <AppLogo />
        <p class="checkout-header__secure"><AppIcon name="shield" /> Güvenli Ödeme</p>
      </div>
      <div class="container"><StepIndicator :steps="STEPS" :current="current" :completed="completed" /></div>
    </header>
    <main id="main" class="container checkout-main"><slot /></main>
    <footer class="auth-footer small muted">© {{ SITE.name }} · Eğitim projesi: gerçek ödeme alınmaz.</footer>
  </div>
</template>
