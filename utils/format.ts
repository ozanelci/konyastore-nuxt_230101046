/** 1250 → "1.250₺" (eski projedeki biçimle aynı) */
export const formatPrice = (n: number): string =>
  `${Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 })}₺`

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })

export const discountRate = (price: number, oldPrice: number | null): number =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0
