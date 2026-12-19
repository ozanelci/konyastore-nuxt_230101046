import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'

export interface FirebaseServices {
  configured: boolean
  app: FirebaseApp | null
  auth: Auth | null
}

/**
 * Firebase yalnızca istemcide başlatılır (*.client.ts). Yapılandırma .env → runtimeConfig.public.firebase
 * üzerinden gelir; anahtarlar koda yazılmaz. Yapılandırma yoksa uygulama çökmez, hesap özellikleri
 * "Firebase yapılandırılmadı" uyarısı gösterir ve sepet tarayıcıda çalışmaya devam eder.
 */
export default defineNuxtPlugin({
  name: 'firebase',
  setup() {
    const cfg = useRuntimeConfig().public.firebase
    const configured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)
    const services: FirebaseServices = { configured, app: null, auth: null }
    if (configured) {
      services.app = getApps()[0] ?? initializeApp({ ...cfg })
      services.auth = getAuth(services.app)
      // Firestore burada başlatılmaz: useFirestore() ilk kullanımda modülü dinamik yükler
    }
    return { provide: { firebase: services } }
  },
})
