import { defineStore } from 'pinia'
import type { AddressInput, CheckoutStep, PaymentMethod, ShippingMethod } from '~/types'

const STORAGE_KEY = 'ks-checkout'

/** Çok adımlı ödeme akışının (adres → kargo → ödeme) ara durumu; sekme kapanana kadar sessionStorage'da kalır */
export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<AddressInput | null>(null)
  const email = ref('')
  const shippingMethod = ref<ShippingMethod | null>(null)
  const paymentMethod = ref<PaymentMethod>('kart')

  const completed = computed<Record<CheckoutStep, boolean>>(() => ({
    adres: address.value !== null && email.value !== '',
    kargo: shippingMethod.value !== null,
    odeme: false,
  }))

  function save() {
    if (import.meta.client) sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ address: address.value, email: email.value, shippingMethod: shippingMethod.value }))
  }
  function restore() {
    try {
      const s = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as { address: AddressInput | null; email: string; shippingMethod: ShippingMethod | null } | null
      if (s) { address.value = s.address; email.value = s.email; shippingMethod.value = s.shippingMethod }
    } catch { /* yok say */ }
  }

  function setAddress(a: AddressInput, mail: string) { address.value = a; email.value = mail; save() }
  function setShipping(m: ShippingMethod) { shippingMethod.value = m; save() }
  function reset() { address.value = null; email.value = ''; shippingMethod.value = null; paymentMethod.value = 'kart'; save() }

  return { address, email, shippingMethod, paymentMethod, completed, setAddress, setShipping, restore, reset }
})
