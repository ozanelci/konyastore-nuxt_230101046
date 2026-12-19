import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../server-api/app'

// Express uygulaması rastgele boş bir portta başlatılır, gerçek HTTP istekleriyle test edilir
let server: Server
let base = ''
beforeAll(async () => {
  server = app.listen(0)
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`
})
afterAll(() => new Promise<void>((r) => server.close(() => r())))

const get = async (path: string) => {
  const res = await fetch(base + path)
  return { status: res.status, body: await res.json() }
}

describe('GET /api/products', () => {
  it('sayfalama meta bilgisi döner', async () => {
    const { status, body } = await get('/products?limit=5&page=2')
    expect(status).toBe(200)
    expect(body.success).toBe(true)
    expect(body.data).toHaveLength(5)
    expect(body.meta).toMatchObject({ page: 2, limit: 5 })
    expect(body.meta.total).toBeGreaterThanOrEqual(100)
  })
  it('kategori + fiyat aralığı filtresi ve fiyata göre sıralama', async () => {
    const { body } = await get('/products?category=erkek&minPrice=500&maxPrice=3000&sort=price&limit=100')
    const prices: number[] = body.data.map((p: { price: number }) => p.price)
    expect(prices.length).toBeGreaterThan(0)
    expect(prices.every((p) => p >= 500 && p <= 3000)).toBe(true)
    expect([...prices].sort((a, b) => a - b)).toEqual(prices)
  })
  it('arama terimi Türkçe büyük/küçük harf duyarsız', async () => {
    const upper = await get(`/products?q=${encodeURIComponent('FORMA')}&limit=100`)
    const lower = await get(`/products?q=${encodeURIComponent('forma')}&limit=100`)
    expect(upper.body.meta.total).toBeGreaterThan(0)
    expect(upper.body.meta.total).toBe(lower.body.meta.total)
    // "İç saha" büyük İ ile aranınca da bulunur (tr-TR küçültme)
    const iUpper = await get(`/products?q=${encodeURIComponent('İÇ SAHA')}`)
    expect(iUpper.body.meta.total).toBeGreaterThan(0)
  })
  it('geçersiz parametrede 400 ve alan bazlı hata', async () => {
    const { status, body } = await get('/products?sort=yok&page=0')
    expect(status).toBe(400)
    expect(body.error.code).toBe('BAD_REQUEST')
    expect(Object.keys(body.error.details)).toEqual(expect.arrayContaining(['sort', 'page']))
  })
})

describe('tekil kaynaklar ve hata kodları', () => {
  it('ürün detayı', async () => {
    const { status, body } = await get('/products/ic-saha-mac-formasi-yesil')
    expect(status).toBe(200)
    expect(body.data.gallery.length).toBeGreaterThanOrEqual(1)
  })
  it('olmayan ürün → 404 NOT_FOUND', async () => {
    const { status, body } = await get('/products/olmayan-urun')
    expect(status).toBe(404)
    expect(body.error.code).toBe('NOT_FOUND')
  })
  it('tanımsız uç → 404', async () => {
    expect((await get('/yok-boyle-bir-uc')).status).toBe(404)
  })
})

describe('markalar ve kampanyalar: filtre/sıralama/sayfalama', () => {
  it('markalar ürün sayısına göre sıralanır ve sayfalanır', async () => {
    const { body } = await get('/brands?sort=products&limit=3')
    const counts: number[] = body.data.map((b: { productCount: number }) => b.productCount)
    expect(counts).toHaveLength(3)
    expect([...counts].sort((a, b) => b - a)).toEqual(counts)
    expect(body.meta.total).toBe(8)
  })
  it('kampanya sıralama parametresi doğrulanır', async () => {
    expect((await get('/campaigns?sort=yok')).status).toBe(400)
    const { body } = await get('/campaigns?sort=discount')
    const rates: number[] = body.data.map((c: { discountRate: number }) => c.discountRate)
    expect([...rates].sort((a, b) => b - a)).toEqual(rates)
  })
})

describe('arama önerileri', () => {
  it('boş sorguda yalnızca popüler aramalar', async () => {
    const { body } = await get('/search/suggestions?q=')
    expect(body.data.products).toEqual([])
    expect(body.data.popular).toEqual(['Forma', 'Şort'])
  })
})
