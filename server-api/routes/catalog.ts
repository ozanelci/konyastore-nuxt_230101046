import { Router } from 'express'
import type { HomeTabs, SearchSuggestion } from '../../types'
import { banners, brands, campaigns, categoryIndex, categoryTree, jerseyTemplates, menu, products, toSummary } from '../lib/data'
import { fail, normalize, ok } from '../lib/respond'

export const catalogRouter = Router()

/** GET /api/categories — kategori ağacı */
catalogRouter.get('/categories', (_req, res) => ok(res, categoryTree))

/** GET /api/categories/:slug — tek kategori ve alt kategorileri */
catalogRouter.get('/categories/:slug', (req, res) => {
  const category = categoryIndex.get(req.params.slug)
  if (!category) return fail(res, 404, 'Kategori bulunamadı')
  ok(res, category)
})

/** GET /api/menu — header ve mobil menü için gezinme ağacı */
catalogRouter.get('/menu', (_req, res) => ok(res, menu))

/** GET /api/brands — tüm markalar */
catalogRouter.get('/brands', (_req, res) => ok(res, brands))

/** GET /api/brands/:slug — marka detayı */
catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug)
  if (!brand) return fail(res, 404, 'Marka bulunamadı')
  ok(res, brand)
})

/** GET /api/campaigns?active=true — kampanyalar */
catalogRouter.get('/campaigns', (req, res) => {
  const today = new Date().toISOString().slice(0, 10)
  const list = req.query.active === 'true' ? campaigns.filter((c) => c.startsAt <= today && c.endsAt >= today) : campaigns
  ok(res, list)
})

/** GET /api/campaigns/:slug — kampanya detayı */
catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) return fail(res, 404, 'Kampanya bulunamadı')
  ok(res, campaign)
})

/** GET /api/banners?placement=hero|category-strip|slider|popup|closing */
catalogRouter.get('/banners', (req, res) => {
  const placement = req.query.placement
  if (placement !== undefined && typeof placement !== 'string') return fail(res, 400, 'placement tek bir değer olmalı')
  ok(res, placement ? banners.filter((b) => b.placement === placement) : banners)
})

/** GET /api/home — ana sayfa ürün sekmeleri (en yeniler, çok satanlar, öne çıkanlar) */
catalogRouter.get('/home', (_req, res) => {
  const inStock = products.filter((p) => p.inStock)
  const tabs: HomeTabs = {
    newest: [...inStock].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 10).map(toSummary),
    bestsellers: [...inStock].sort((a, b) => b.salesCount - a.salesCount).slice(0, 10).map(toSummary),
    featured: [...inStock].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount).slice(0, 10).map(toSummary),
  }
  ok(res, tabs)
})

/** GET /api/search/suggestions?q=for — arama kutusu önerileri */
catalogRouter.get('/search/suggestions', (req, res) => {
  const raw = typeof req.query.q === 'string' ? req.query.q : ''
  const term = normalize(raw)
  const popular = ['Forma', 'Şort'] // eski projedeki popüler aramalar
  if (term.length < 2) {
    const empty: SearchSuggestion = { products: [], categories: [], popular }
    return ok(res, empty)
  }
  const result: SearchSuggestion = {
    products: products.filter((p) => normalize(p.name).includes(term) || normalize(p.sku).includes(term)).slice(0, 6).map(toSummary),
    categories: [...categoryIndex.values()].filter((c) => normalize(c.name).includes(term)).slice(0, 4).map((c) => ({ slug: c.slug, name: c.name })),
    popular,
  }
  ok(res, result)
})

/** GET /api/sizes — filtre panelindeki beden seçenekleri */
catalogRouter.get('/sizes', (_req, res) => {
  const seen = new Map<string, string>()
  for (const p of products) for (const s of p.sizes) if (!seen.has(s.value)) seen.set(s.value, s.label)
  ok(res, [...seen].map(([value, label]) => ({ value, label })))
})

/** GET /api/jersey-templates — "Formanı Kişiselleştir" sayfasındaki forma şablonları */
catalogRouter.get('/jersey-templates', (_req, res) => ok(res, jerseyTemplates))
