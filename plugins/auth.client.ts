/**
 * Firebase başlatıldıktan sonra oturum dinleyicisini kurar, sepet ve favorileri geri yükler.
 *
 * SSR ile gelen sayfalarda localStorage okuması ve oturum hidrasyondan SONRA (onNuxtReady) uygulanır:
 * sunucu sepeti 0 çizer, istemci hemen ardından günceller; böylece hidrasyon uyuşmazlığı oluşmaz.
 * CSR sayfalarında (sepet, ödeme, hesabım, giriş...) hidrasyon yoktur ve route middleware'leri
 * oturumu/sepeti uygulama açılmadan önce bilmek zorundadır; bu yüzden orada hemen başlatılır.
 */
export default defineNuxtPlugin({
  name: 'auth-init',
  dependsOn: ['firebase'],
  setup(nuxtApp) {
    const start = () => {
      useCartStore().restore()
      useFavoritesStore().restore()
      useAuthStore().init()
    }
    // onNuxtReady: async bileşenler dahil hidrasyon tamamen bittikten sonra çalışır
    // (app:mounted async sayfa/header hidrasyonundan önce tetiklendiği için uyuşmazlığa yol açıyordu)
    if (nuxtApp.payload.serverRendered) onNuxtReady(start)
    else start()
  },
})
