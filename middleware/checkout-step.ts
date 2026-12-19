import type { CheckoutStep } from '~/types'

const ORDER: CheckoutStep[] = ['adres', 'kargo', 'odeme']

/** Ödeme adımları sırayla geçilir: önceki adım tamamlanmadan sonraki adıma URL ile atlanamaz */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const checkout = useCheckoutStore()
  checkout.restore()
  const step = to.path.split('/').pop() as CheckoutStep
  const index = ORDER.indexOf(step)
  for (let i = 0; i < index; i++) {
    const required = ORDER[i] as CheckoutStep
    if (!checkout.completed[required]) return navigateTo(`/odeme/${required}`)
  }
})
