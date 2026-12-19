import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { gorselListesi } from '../scripts/gorseller/liste'

const DATA = resolve(import.meta.dirname, '../server-api/data')
const liste = gorselListesi()
const hedefler = new Set(liste.map((g) => `/${g.hedef}`))

describe('görsel listesi (GORSEL-LISTESI.md kaynağı)', () => {
  it('her ürünün kendi fotoğrafı için bir prompt var', () => {
    const urunler = JSON.parse(readFileSync(resolve(DATA, 'products.json'), 'utf8')) as Array<{ image: string }>
    expect(urunler.length).toBeGreaterThanOrEqual(100)
    for (const u of urunler) expect(hedefler.has(u.image), u.image).toBe(true)
  })

  it('veride geçen her fotoğraf (marka görselleri hariç, arayüzde kullanılmıyor) listede', () => {
    const yollar = new Set<string>()
    for (const dosya of readdirSync(DATA).filter((f) => f.endsWith('.json'))) {
      for (const m of readFileSync(resolve(DATA, dosya), 'utf8').matchAll(/"(\/img\/[^"]+\.webp)"/g)) yollar.add(m[1] as string)
    }
    const eksik = [...yollar].filter((y) => !y.startsWith('/img/marka/') && !hedefler.has(y))
    expect(eksik).toEqual([])
  })

  it('dosya adları benzersiz, GPT ve Gemini yarıları dengeli', () => {
    expect(new Set(liste.map((g) => g.ad)).size).toBe(liste.length)
    const gpt = liste.filter((g) => g.arac === 'GPT').length
    const gemini = liste.filter((g) => g.arac === 'Gemini' && !g.istege).length
    expect(Math.abs(gpt - gemini)).toBeLessThanOrEqual(4)
  })

  it('prompt\'lar gerçek logo/yazı istemiyor (etik kuralı)', () => {
    for (const g of liste) expect(g.prompt).toMatch(/no brand logo/)
  })
})
