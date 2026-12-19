/**
 * Bir komutu Express API'si ayaktayken çalıştırır (build/generate sırasında SSR/SSG sayfaları API'den veri çeker).
 * API zaten çalışıyorsa onu kullanır; çalışmıyorsa geçici olarak başlatır ve komut bitince kapatır.
 * Kullanım: tsx scripts/with-api.ts nuxt build
 */
import { spawn, type ChildProcess } from 'node:child_process'

const port = process.env.API_PORT ?? '3001'
const health = `http://localhost:${port}/api/health`
const [cmd, ...args] = process.argv.slice(2)
if (!cmd) {
  console.error('Kullanım: tsx scripts/with-api.ts <komut> [argümanlar]')
  process.exit(1)
}

async function isUp(): Promise<boolean> {
  try { return (await fetch(health)).ok } catch { return false }
}

let api: ChildProcess | null = null
if (await isUp()) {
  console.log(`[with-api] Çalışan API kullanılıyor (${health})`)
} else {
  console.log('[with-api] API başlatılıyor...')
  api = spawn(process.execPath, ['--import', 'tsx', 'server-api/index.ts'], { stdio: 'inherit' })
  api.on('exit', (code) => { if (code) { console.error('[with-api] API başlatılamadı.'); process.exit(code) } })
  for (let i = 0; i < 50 && !(await isUp()); i++) await new Promise((r) => setTimeout(r, 200))
  if (!(await isUp())) { console.error('[with-api] API 10 saniyede yanıt vermedi.'); api.kill(); process.exit(1) }
}

const child = spawn(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' })
child.on('exit', (code) => {
  api?.removeAllListeners('exit')
  api?.kill()
  process.exit(code ?? 1)
})
