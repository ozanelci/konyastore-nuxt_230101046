import { getApps, initializeApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  configured: boolean
  auth: Auth | null
  db: Firestore | null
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
    const services: FirebaseServices = { configured, auth: null, db: null }
    if (configured) {
      const app = getApps()[0] ?? initializeApp({ ...cfg })
      services.auth = getAuth(app)
      services.db = getFirestore(app)
    }
    return { provide: { firebase: services } }
  },
})
