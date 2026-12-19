/**
 * KonyaStore katalog API'si — Express + yerel JSON (json-server gibi hazır araç kullanılmadı).
 * Çalıştırma: npm run api  →  http://localhost:3001/api
 */
import { app } from './app'

const PORT = Number(process.env.API_PORT ?? 3001)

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
