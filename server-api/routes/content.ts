import { Router } from 'express'
import { about, faq, infoPages, shippingMethods, stores } from '../lib/data'
import { fail, ok } from '../lib/respond'

export const contentRouter = Router()

/** GET /api/pages — statik bilgi sayfalarının listesi */
contentRouter.get('/pages', (_req, res) => ok(res, infoPages.map(({ slug, title }) => ({ slug, title }))))

/** GET /api/pages/:slug — gizlilik, iade, kullanım koşulları vb. */
contentRouter.get('/pages/:slug', (req, res) => {
  const page = infoPages.find((p) => p.slug === req.params.slug)
  if (!page) return fail(res, 404, 'Sayfa bulunamadı')
  ok(res, page)
})

/** GET /api/faq — sıkça sorulan sorular */
contentRouter.get('/faq', (_req, res) => ok(res, faq))

/** GET /api/stores — fiziki mağazalar */
contentRouter.get('/stores', (_req, res) => ok(res, stores))

/** GET /api/shipping-methods — ödeme adımındaki kargo seçenekleri */
contentRouter.get('/shipping-methods', (_req, res) => ok(res, shippingMethods))

/** GET /api/about — Hakkımızda sayfası içeriği (metinler + görseller) */
contentRouter.get('/about', (_req, res) => ok(res, about))
