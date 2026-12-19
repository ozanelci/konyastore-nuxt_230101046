/** Ödeme adımları: sepet boşsa sepet sayfasına döner */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  if (useCartStore().isEmpty) {
    useToast().info('Ödeme adımına geçmek için sepetinize ürün ekleyin.')
    return navigateTo('/sepet')
  }
})
