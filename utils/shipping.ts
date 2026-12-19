import type { ShippingMethod } from '~/types'

/** Kargo ücreti: yöntemin ücretsiz kargo sınırı varsa ve (indirim sonrası) tutar sınırı aşıyorsa 0 */
export function shippingPrice(method: ShippingMethod | null, amount: number): number {
  if (!method) return 0
  if (method.freeOver !== null && amount >= method.freeOver) return 0
  return method.price
}

/** Sipariş numarası: KS + yıl + 6 haneli rastgele sayı (ör. KS2026-482913) */
export function createOrderNo(date = new Date()): string {
  return `KS${date.getFullYear()}-${String(Math.floor(100000 + Math.random() * 900000))}`
}

export const ORDER_STATUS_LABEL = {
  hazirlaniyor: 'Hazırlanıyor',
  kargoda: 'Kargoda',
  'teslim-edildi': 'Teslim edildi',
  iptal: 'İptal edildi',
} as const

export const PAYMENT_LABEL = {
  kart: 'Banka / Kredi Kartı (simülasyon)',
  kapida: 'Kapıda Ödeme',
  havale: 'Havale / EFT',
} as const
