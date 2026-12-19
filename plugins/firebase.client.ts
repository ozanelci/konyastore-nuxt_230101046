import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'

export interface FirebaseServices {
  configured: boolean
  app: FirebaseApp | null
  auth: Auth | null
  /** Yerel emülatör kullanılıyor mu (Auth: 9099, Firestore: 8080) */
  emulator: boolean
}

/**
 * Firebase yalnızca istemcide başlatılır (*.client.ts). Yapılandırma .env → runtimeConfig.public.firebase
 * üzerinden gelir; anahtarlar koda yazılmaz. Yapılandırma yoksa uygulama çökmez, hesap özellikleri
 * "Firebase yapılandırılmadı" uyarısı gösterir ve sepet tarayıcıda çalışmaya devam eder.
 */
export default defineNuxtPlugin({
  name: 'firebase',
  setup() {
    const { useEmulator, ...cfg } = useRuntimeConfig().public.firebase
    const emulator = String(useEmulator) === 'true'
    const configured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)
    const services: FirebaseServices = { configured, app: null, auth: null, emulator }
    if (configured) {
      services.app = getApps()[0] ?? initializeApp({ ...cfg })
      services.auth = getAuth(services.app)
      if (emulator) connectAuthEmulator(services.auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      // Firestore burada başlatılmaz: useFirestore() ilk kullanımda modülü dinamik yükler
    }
    return { provide: { firebase: services } }
  },
})
