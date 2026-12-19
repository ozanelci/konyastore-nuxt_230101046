import { describe, expect, it } from 'vitest'
import type { ShippingMethod } from '~/types'
import { createOrderNo, shippingPrice } from '~/utils/shipping'

const standart: ShippingMethod = { id: 'kargo', name: 'Standart Kargo', description: '', price: 89, freeOver: 2000, estimatedDays: '2-4' }
const hizli: ShippingMethod = { id: 'hizli-kargo', name: 'Hızlı Kargo', description: '', price: 250, freeOver: null, estimatedDays: '1' }

describe('shippingPrice', () => {
  it('yöntem seçilmediyse 0', () => expect(shippingPrice(null, 500)).toBe(0))
  it('ücretsiz kargo sınırının altında ücret alınır', () => expect(shippingPrice(standart, 1999)).toBe(89))
  it('sınır ve üzerinde ücretsiz', () => expect(shippingPrice(standart, 2000)).toBe(0))
  it('sınırı olmayan yöntem her zaman ücretli', () => expect(shippingPrice(hizli, 10000)).toBe(250))
})

describe('createOrderNo', () => {
  it('KS + yıl + 6 hane biçiminde', () => {
    expect(createOrderNo(new Date('2026-12-19'))).toMatch(/^KS2026-\d{6}$/)
  })
})
