<!-- Template: ödeme akışı — sade üst bar (logo + güvenli ödeme), içerik alanı ve kısa alt bilgi.
     Veri/store içermez; adım göstergesi ödeme akışının üst sayfasında (pages/odeme.vue) çizilir. -->
<template>
  <div class="layout layout--checkout">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <header class="checkout-header">
      <div class="container checkout-header__inner">
        <AppLogo />
        <p class="checkout-header__secure"><AppIcon name="shield" /> Güvenli Ödeme</p>
      </div>
    </header>
    <main id="main" class="container checkout-main"><slot /></main>
    <footer class="checkout-footer small muted">© {{ SITE.name }} · Eğitim projesi: gerçek ödeme alınmaz.</footer>
  </div>
</template>
