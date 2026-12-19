/**
 * KonyaStore katalog API'si — Express uygulaması (yollar, CORS, hata yönetimi).
 * Sunucuyu başlatan dosya index.ts'dir; testler uygulamayı buradan alıp rastgele portta çalıştırır.
 */
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import { catalogRouter } from './routes/catalog'
import { contentRouter } from './routes/content'
import { productsRouter } from './routes/products'
import { fail, ok } from './lib/respond'
import { products } from './lib/data'

export const app = express()

app.use(cors({ origin: true }))
app.use(express.json())

// Basit istek günlüğü (geliştirme sırasında hangi ucun çağrıldığını görmek için)
app.use((req, _res, next) => {
  if (process.env.NODE_ENV !== 'test') console.log(`[api] ${req.method} ${req.originalUrl}`)
  next()
})

app.get('/api/health', (_req, res) => ok(res, { status: 'ok', products: products.length, time: new Date().toISOString() }))
app.use('/api/products', productsRouter)
app.use('/api', catalogRouter)
app.use('/api', contentRouter)

// Tanımsız uçlar için tutarlı 404
app.use((_req, res) => fail(res, 404, 'Uç nokta bulunamadı'))

// Beklenmeyen hatalar için tutarlı 500
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[api] hata:', err)
  fail(res, 500, 'Sunucu hatası')
})

