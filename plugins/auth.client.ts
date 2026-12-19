/** Firebase başlatıldıktan sonra oturum dinleyicisini kurar, sepet ve favorileri buluta bağlar */
export default defineNuxtPlugin({
  name: 'auth-init',
  dependsOn: ['firebase'],
  setup() {
    useCartStore().restore()
    useFavoritesStore().restore()
    useAuthStore().init()
  },
})
