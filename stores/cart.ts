import { defineStore } from 'pinia'
import type { CartItem, CartTotals } from '~/types'

const STORAGE_KEY = 'ks-cart'
const MAX_QTY = 10

export type AddToCartInput = Omit<CartItem, 'key' | 'quantity'> & { quantity?: number }

const lineKey = (i: Pick<CartItem, 'productId' | 'size' | 'color' | 'customPrint'>) =>
  [i.productId, i.size ?? '-', i.color ?? '-', i.customPrint ? `${i.customPrint.number}-${i.customPrint.name}-${i.customPrint.sponsor ? 's' : ''}` : ''].join('|')

/** Sepet: misafirken localStorage'da, giriş yapınca Firestore carts/{uid} belgesinde tutulur */
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const coupon = ref<string | null>(null)
  const shippingPrice = ref(0)
  const uid = ref<string | null>(null)

  const count = computed(() => items.value.reduce((n, i) => n + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((s, i) => s + i.unitPrice * i.quantity, 0))
  const discount = computed(() => (coupon.value ? Math.round(subtotal.value * (SITE.coupons[coupon.value] ?? 0)) : 0))
  const totals = computed<CartTotals>(() => ({
    count: count.value,
    subtotal: subtotal.value,
    discount: discount.value,
    shipping: shippingPrice.value,
    total: subtotal.value - discount.value + shippingPrice.value,
  }))
  const isEmpty = computed(() => items.value.length === 0)

  function persist() {
    if (import.meta.server) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: items.value, coupon: coupon.value }))
    if (uid.value) useFirestore().saveCart(uid.value, items.value).catch(() => useToast().error('Sepet buluta kaydedilemedi.'))
  }

  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as { items: CartItem[]; coupon: string | null } | null
      if (saved) { items.value = saved.items ?? []; coupon.value = saved.coupon ?? null }
    } catch { /* bozuk kayıt yok sayılır */ }
  }

  function add(input: AddToCartInput) {
    const key = lineKey(input)
    const qty = input.quantity ?? 1
    const existing = items.value.find((i) => i.key === key)
    if (existing) existing.quantity = Math.min(MAX_QTY, existing.quantity + qty)
    else items.value.push({ ...input, key, quantity: Math.min(MAX_QTY, qty) })
    persist()
  }
  function setQuantity(key: string, qty: number) {
    const line = items.value.find((i) => i.key === key)
    if (line) line.quantity = Math.max(1, Math.min(MAX_QTY, qty))
    persist()
  }
  function remove(key: string) { items.value = items.value.filter((i) => i.key !== key); persist() }
  function clear() { items.value = []; coupon.value = null; shippingPrice.value = 0; persist() }

  /** Kupon kodunu uygular; hata varsa mesajını döndürür */
  function applyCoupon(code: string): string {
    const c = code.trim().toUpperCase()
    if (!c) return 'Lütfen bir kupon kodu girin.'
    if (!(c in SITE.coupons)) return 'Geçersiz kupon kodu.'
    coupon.value = c
    persist()
    return ''
  }
  function removeCoupon() { coupon.value = null; persist() }
  function setShippingPrice(price: number) { shippingPrice.value = price }

  /** Girişte bulut sepeti ile yerel sepeti birleştirir */
  async function syncWithAccount(userId: string) {
    uid.value = userId
    const remote = await useFirestore().getCart(userId).catch(() => [] as CartItem[])
    const merged = [...remote]
    for (const local of items.value) {
      const same = merged.find((r) => r.key === local.key)
      if (same) same.quantity = Math.min(MAX_QTY, Math.max(same.quantity, local.quantity))
      else merged.push(local)
    }
    items.value = merged
    persist()
  }
  function detachAccount() { uid.value = null; items.value = []; coupon.value = null; persist() }

  return {
    items, coupon, totals, count, subtotal, isEmpty,
    restore, add, setQuantity, remove, clear, applyCoupon, removeCoupon, setShippingPrice, syncWithAccount, detachAccount,
  }
})
