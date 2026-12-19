/** Giriş zorunlu sayfalar (hesabım, ödeme): oturum yoksa giriş sayfasına, dönüş adresiyle yönlendirir */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { yonlendir: to.fullPath } })
})
