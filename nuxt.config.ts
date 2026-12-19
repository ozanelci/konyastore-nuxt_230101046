// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],

  typescript: {
    strict: true,
    typeCheck: false, // tip denetimi `npm run typecheck` (vue-tsc) ile ayrıca yapılır
  },

  // Atomic Design: components/atoms|molecules|organisms. Klasör adı bileşen adına eklenmez
  // (AppButton, SearchBar, TheHeader...) — isimler zaten katmana göre öneklidir.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/base.css', '~/assets/css/layout.css', '~/assets/css/components.css', '~/assets/css/pages.css', '~/assets/css/nuxt.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s - Konya Store',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#13875A' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Gizli bilgiler .env'den okunur (bkz. .env.example). NUXT_PUBLIC_* değişkenleri bu alanları ezer.
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      /** Sitenin kök adresi: canonical/og:url ve paylaşım bağlantıları için (NUXT_PUBLIC_SITE_URL) */
      siteUrl: 'http://localhost:3000',
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: '',
        /** "true" ise yerel Firebase Emulator'a bağlanılır (npm run emulators); gerçek proje gerekmez */
        useEmulator: '',
      },
    },
  },

  /**
   * Render stratejisi (README'de gerekçeleriyle tablo halinde):
   *  SSR  → SEO ve sık değişen içerik: ana sayfa, kategori, ürün, arama, marka, kampanya
   *  SSG  → nadiren değişen içerik, build sırasında HTML üretilir: kurumsal ve bilgi sayfaları
   *  CSR  → kullanıcıya özel, giriş gerektiren içerik: sepet, ödeme, hesap, favoriler, giriş/kayıt
   */
  routeRules: {
    // SSR (varsayılan ssr: true; açıkça yazıldı)
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/marka/**': { ssr: true },
    '/markalar': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/forma-tasarla': { ssr: true },
    // SSG (prerender)
    '/hakkimizda': { prerender: true },
    '/sikca-sorulan-sorular': { prerender: true },
    '/iletisim': { prerender: true },
    '/magazalarimiz': { prerender: true },
    '/sayfa/**': { prerender: true },
    // CSR (ssr: false)
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/begendiklerim': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirlama': { ssr: false },
  },

  // Global CSS her HTML yanıtına gömülmek yerine ayrı (önbelleğe alınabilir, sıkıştırılmış) dosya olarak gelir
  features: { inlineStyles: false },
  hooks: {
    // JS/CSS dosyaları build sırasında gzip + brotli olarak da üretilir; sunucu sıkıştırılmış halini gönderir.
    // (Nuxt'ın nitro tip tanımında bu seçenek görünmediği için hook ile ayarlanır.)
    'nitro:config'(nitroConfig) { Object.assign(nitroConfig, { compressPublicAssets: true }) },
  },
  nitro: {
    prerender: {
      // Statik bilgi sayfaları da build sırasında üretilir (dinamik rota olduğu için tek tek yazıldı)
      routes: [
        '/sayfa/gizlilik-politikasi', '/sayfa/iptal-iade-degisim', '/sayfa/kullanim-kosullari',
        '/sayfa/satis-sozlesmesi', '/sayfa/uyelik-sozlesmesi', '/sayfa/guvenli-alisveris',
        '/sayfa/banka-hesap-bilgileri', '/sayfa/yurt-disi-kargo-gonderimi', '/sayfa/insan-kaynaklari',
      ],
      crawlLinks: false,
    },
  },
})
