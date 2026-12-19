/**
 * Firebase başlatıldıktan sonra oturum dinleyicisini kurar, sepet ve favorileri geri yükler.
 * localStorage okuması hidrasyondan SONRA (app:mounted) yapılır: SSR'da sepet 0 görünür,
 * istemcide hemen ardından güncellenir; böylece hidrasyon uyuşmazlığı oluşmaz.
 */
export default defineNuxtPlugin({
  name: 'auth-init',
  dependsOn: ['firebase'],
  setup(nuxtApp) {
    nuxtApp.hook('app:mounted', () => {
      useCartStore().restore()
      useFavoritesStore().restore()
      useAuthStore().init()
    })
  },
})
