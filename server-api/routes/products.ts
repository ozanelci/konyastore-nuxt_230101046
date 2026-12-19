import { Router } from 'express'
import type { Product, SortKey } from '../../types'
import { campaigns, products, toSummary } from '../lib/data'
import { fail, normalize, ok, toInt } from '../lib/respond'

export const productsRouter = Router()

const SORTS: Record<SortKey, (a: Product, b: Product) => number> = {
  popularity: (a, b) => b.salesCount - a.salesCount,
  rating: (a, b) => b.rating - a.rating,
  date: (a, b) => b.createdAt.localeCompare(a.createdAt),
  price: (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

/**
 * GET /api/products — filtre, sıralama ve sayfalama destekli ürün listesi
 * ?category=erkek&brand=tribun&campaign=kis-koleksiyonu&q=forma&sizes=m,l
 * &minPrice=0&maxPrice=2000&inStock=true&sort=price-desc&page=1&limit=24
 */
productsRouter.get('/', (req, res) => {
  const q = req.query
  const page = toInt(q.page, { min: 1, max: 10000 })
  const limit = toInt(q.limit, { min: 1, max: 100 })
  const minPrice = toInt(q.minPrice, { min: 0, max: 1_000_000 })
  const maxPrice = toInt(q.maxPrice, { min: 0, max: 1_000_000 })
  const sort = (q.sort ?? 'date') as SortKey

  const errors: Record<string, string> = {}
  if (page === null) errors.page = 'page 1 veya daha büyük bir tam sayı olmalı'
  if (limit === null) errors.limit = 'limit 1-100 arasında olmalı'
  if (minPrice === null) errors.minPrice = 'minPrice geçersiz'
  if (maxPrice === null) errors.maxPrice = 'maxPrice geçersiz'
  if (!(sort in SORTS)) errors.sort = `sort şunlardan biri olmalı: ${Object.keys(SORTS).join(', ')}`
  if (Object.keys(errors).length) return fail(res, 400, 'Geçersiz sorgu parametresi', errors)

  let list = products
  if (typeof q.category === 'string' && q.category) list = list.filter((p) => p.categories.includes(q.category as string))
  if (typeof q.brand === 'string' && q.brand) list = list.filter((p) => p.brand === q.brand)
  if (typeof q.campaign === 'string' && q.campaign) {
    const c = campaigns.find((x) => x.slug === q.campaign)
    if (!c) return fail(res, 404, 'Kampanya bulunamadı')
    list = list.filter((p) => c.productIds.includes(p.id))
  }
  if (typeof q.q === 'string' && q.q.trim()) {
    const term = normalize(q.q)
    list = list.filter((p) => normalize(p.name).includes(term) || normalize(p.sku).includes(term) || normalize(p.description).includes(term))
  }
  if (typeof q.sizes === 'string' && q.sizes) {
    const wanted = q.sizes.split(',').map(normalize)
    list = list.filter((p) => p.sizes.some((s) => s.inStock && wanted.includes(normalize(s.value))))
  }
  if (minPrice !== undefined && minPrice !== null) list = list.filter((p) => p.price >= minPrice)
  if (maxPrice !== undefined && maxPrice !== null) list = list.filter((p) => p.price <= maxPrice)
  if (q.inStock === 'true') list = list.filter((p) => p.inStock)

  const sorted = [...list].sort(SORTS[sort])
  const per = limit ?? 24
  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / per))
  const current = Math.min(page ?? 1, totalPages)
  const items = sorted.slice((current - 1) * per, current * per).map(toSummary)
  ok(res, items, { page: current, limit: per, total, totalPages })
})

/** GET /api/products/by-ids?ids=1001,1002 — favoriler ve sepet için toplu ürün özeti */
productsRouter.get('/by-ids', (req, res) => {
  const raw = typeof req.query.ids === 'string' ? req.query.ids : ''
  const ids = raw.split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0)
  if (!raw) return ok(res, [])
  if (!ids.length) return fail(res, 400, 'ids virgülle ayrılmış ürün numaraları olmalı')
  ok(res, ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => !!p).map(toSummary))
})

/** GET /api/products/:slug — ürün detayı */
productsRouter.get('/:slug', (req, res) => {
  const product = products.find((p) => p.slug === req.params.slug)
  if (!product) return fail(res, 404, 'Ürün bulunamadı')
  ok(res, product)
})

/** GET /api/products/:slug/related?limit=5 — aynı kategoriden benzer ürünler */
productsRouter.get('/:slug/related', (req, res) => {
  const product = products.find((p) => p.slug === req.params.slug)
  if (!product) return fail(res, 404, 'Ürün bulunamadı')
  const limit = toInt(req.query.limit, { min: 1, max: 20 })
  if (limit === null) return fail(res, 400, 'limit 1-20 arasında olmalı')
  const related = products
    .filter((p) => p.id !== product.id && p.primaryCategory === product.primaryCategory)
    .concat(products.filter((p) => p.id !== product.id && p.brand === product.brand && p.primaryCategory !== product.primaryCategory))
    .slice(0, limit ?? 5)
    .map(toSummary)
  ok(res, related)
})
