import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { GPT_HEDEF, gorselListesi } from '../scripts/gorseller/liste'
import { imageSrcset, imageWidth } from '../utils/image'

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

  it('dosya adları benzersiz, araç dağılımı kotaya göre (ChatGPT 48, kalanı Gemini)', () => {
    expect(new Set(liste.map((g) => g.ad)).size).toBe(liste.length)
    expect(liste.filter((g) => g.arac === 'GPT').length).toBe(GPT_HEDEF)
    expect(liste.filter((g) => !g.istege).length).toBe(148)
  })

  it('her forma ürününün arka görünümü var, ön görünümle aynı araçta ve hemen ardından geliyor', () => {
    const arkalar = liste.filter((g) => g.hedef.startsWith('img/urunler/') && g.ad.endsWith('-2'))
    expect(arkalar).toHaveLength(12)
    for (const a of arkalar) {
      const i = liste.indexOf(a)
      const on = liste[i - 1]
      expect(on?.ad).toBe(a.varyant?.kaynak)
      expect(on?.arac).toBe(a.arac)
      expect(a.hedef).toBe(on?.hedef.replace(/\.webp$/, '-2.webp'))
    }
  })

  it('prompt\'lar gerçek logo/yazı istemiyor (etik kuralı)', () => {
    for (const g of liste) expect(g.prompt).toMatch(/no brand logo/)
  })

  it('srcset genişlikleri listedeki hedef genişlikle aynı (küçük "-k" kopyası yarı genişlikte)', () => {
    for (const g of liste) expect(imageWidth(`/${g.hedef}`), g.hedef).toBe(g.genislik)
    expect(imageSrcset('/img/urunler/futbol-topu-yesil.webp')).toBe('/img/urunler/futbol-topu-yesil-k.webp 450w, /img/urunler/futbol-topu-yesil.webp 900w')
    expect(imageSrcset('/img/placeholder/kategori.svg')).toBeUndefined()
    expect(imageSrcset('/img/arka-plan/footer.webp')).toBeUndefined()
  })
})
