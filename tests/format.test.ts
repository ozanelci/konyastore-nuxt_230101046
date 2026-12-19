import { describe, expect, it } from 'vitest'
import { discountRate, formatPrice } from '~/utils/format'

describe('formatPrice', () => {
  it('Türkçe binlik ayırıcı ve ₺ ile biçimler (eski projedeki gibi)', () => {
    expect(formatPrice(1250)).toBe('1.250₺')
    expect(formatPrice(450)).toBe('450₺')
  })
  it('en fazla 2 ondalık basamak gösterir', () => {
    expect(formatPrice(1949.99)).toBe('1.949,99₺')
  })
})

describe('discountRate', () => {
  it('eski fiyat yoksa ya da düşükse 0 döner', () => {
    expect(discountRate(1000, null)).toBe(0)
    expect(discountRate(1000, 900)).toBe(0)
  })
  it('indirim yüzdesini yuvarlar', () => {
    expect(discountRate(700, 1000)).toBe(30)
    expect(discountRate(1680, 2400)).toBe(30)
  })
})
