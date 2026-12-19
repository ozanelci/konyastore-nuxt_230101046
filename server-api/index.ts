/**
 * KonyaStore katalog API'si — Express + yerel JSON (json-server gibi hazır araç kullanılmadı).
 * Çalıştırma: npm run api  →  http://localhost:3001/api
 */
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import { catalogRouter } from './routes/catalog'
import { contentRouter } from './routes/content'
import { productsRouter } from './routes/products'
import { fail, ok } from './lib/respond'
import { products } from './lib/data'

const app = express()
const PORT = Number(process.env.API_PORT ?? 3001)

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

const server = app.listen(PORT, (err?: Error) => {
  if (err) return // hata aşağıdaki 'error' dinleyicisinde açıklanır
  console.log(`[api] KonyaStore API http://localhost:${PORT}/api adresinde çalışıyor`)
})
server.on('error', (err: NodeJS.ErrnoException) => {
  console.error(err.code === 'EADDRINUSE'
    ? `[api] ${PORT} portu kullanımda: API zaten çalışıyor olabilir (ya da API_PORT ile başka bir port seçin).`
    : `[api] sunucu başlatılamadı: ${err.message}`)
  process.exit(1)
})
