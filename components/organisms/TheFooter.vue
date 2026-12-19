<script setup lang="ts">
const catalog = useCatalogStore()
// Header ile aynı anahtar: istek tekrarlanmaz, ama SSR'da footer da menünün gelmesini bekler (hidrasyon uyuşmazlığı olmaz)
await useAsyncData('navigation', () => catalog.fetchNavigation().then(() => true))
const year = new Date().getFullYear()
const footerCategories = computed(() => catalog.menu.map((m) => ({ name: m.name, link: m.link })))
</script>

<template>
  <footer class="site-footer">
    <div class="footer-main">
      <div class="container footer-main__grid">
        <div v-for="col in SITE.footerColumns" :key="col.title" class="footer-col">
          <h3>{{ col.title }}</h3>
          <ul><li v-for="[label, to] in col.links" :key="label"><NuxtLink :to="to">{{ label }}</NuxtLink></li></ul>
        </div>
        <div class="footer-col footer-col--cats">
          <h3>Kategoriler</h3>
          <ul class="two-col"><li v-for="c in footerCategories" :key="c.link"><NuxtLink :to="c.link">{{ c.name }}</NuxtLink></li></ul>
        </div>
        <div class="footer-col">
          <h3>Takip Et</h3>
          <ul>
            <li><a :href="SITE.social.instagram" target="_blank" rel="noopener">Instagram</a></li>
            <li><a :href="SITE.social.facebook" target="_blank" rel="noopener">Facebook</a></li>
            <li><a :href="SITE.social.x" target="_blank" rel="noopener">X</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-info">
      <div class="container footer-info__grid">
        <AppLogo class="footer-info__logo" />
        <p class="footer-info__address"><NuxtLink to="/magazalarimiz">{{ SITE.address }}</NuxtLink></p>
        <div class="footer-info__contact">
          <h2><a :href="SITE.phoneHref" class="footer-info__phone">{{ SITE.phone }}</a></h2>
          <a :href="`mailto:${SITE.email}`" class="footer-info__mail">{{ SITE.email }}</a>
        </div>
        <ul class="trust">
          <li><AppIcon name="shield" /><span>Güvenli<br>Alışveriş</span></li>
          <li><AppIcon name="coins" /><span>Kapıda Ödeme<br>Seçeneği</span></li>
          <li><AppIcon name="refresh" /><span>İade &amp; Değişim<br>Garantisi</span></li>
          <li class="trust__support">
            <a :href="SITE.phoneHref" aria-label="Telefon"><AppIcon name="headphones" /></a><a :href="SITE.phoneHref">{{ SITE.supportPhone }}</a>
            <small>Tüm Sorularınız İçin / {{ SITE.hours }}</small>
          </li>
        </ul>
        <!-- Projeye özgü kurgusal arma (hedef sitenin/kulübün logosu kullanılmaz) -->
        <img src="/img/arma.svg" alt="" class="footer-info__crest" width="75" height="75" loading="lazy">
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom__inner">
        <p>© {{ year }} {{ SITE.name }}. Tüm Hakları Saklıdır.</p>
        <ul>
          <li><NuxtLink to="/sayfa/gizlilik-politikasi">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/sayfa/satis-sozlesmesi">Satış Sözleşmesi</NuxtLink></li>
          <li><NuxtLink to="/sayfa/uyelik-sozlesmesi">Üyelik Sözleşmesi</NuxtLink></li>
          <!-- Gereksinim belgesi Bölüm 7: kullanım koşulları sayfası zorunlu -->
          <li><NuxtLink to="/sayfa/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
        </ul>
        <ul class="payments" aria-label="Ödeme yöntemleri">
          <li>VISA</li><li>Mastercard</li><li>troy</li><li>Kapıda Ödeme</li>
        </ul>
      </div>
    </div>
  </footer>
</template>
