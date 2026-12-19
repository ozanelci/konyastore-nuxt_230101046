/** Giriş/kayıt/şifre sıfırlama: zaten girişliyse hesabım sayfasına (veya dönüş adresine) yönlendirir */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (auth.isLoggedIn) {
    const back = typeof to.query.yonlendir === 'string' && to.query.yonlendir.startsWith('/') ? to.query.yonlendir : '/hesabim'
    return navigateTo(back)
  }
})
