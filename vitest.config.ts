import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Birim testleri: saf yardımcı fonksiyonlar (utils/) ve Express API (server-api/). Nuxt çalışma zamanı gerekmez.
export default defineConfig({
  resolve: { alias: { '~': fileURLToPath(new URL('./', import.meta.url)) } },
  test: { include: ['tests/**/*.test.ts'], environment: 'node', env: { NODE_ENV: 'test' } },
})
