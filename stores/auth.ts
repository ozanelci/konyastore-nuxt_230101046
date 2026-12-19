import { defineStore } from 'pinia'
import {
  browserLocalPersistence, browserSessionPersistence, createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  setPersistence, signInWithEmailAndPassword, signOut,
  updateProfile as updateAuthProfile,
} from 'firebase/auth'
import type { UserProfile } from '~/types'

export interface RegisterInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

/** Firebase Authentication oturumu ve Firestore'daki users/{uid} profili */
export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const ready = ref(false)
  const configured = ref(false)
  let resolveReady: () => void = () => {}
  const readyPromise = new Promise<void>((r) => { resolveReady = r })

  const isLoggedIn = computed(() => user.value !== null)
  const displayName = computed(() => (user.value ? `${user.value.firstName} ${user.value.lastName}`.trim() || user.value.email : ''))

  function markReady() { ready.value = true; resolveReady() }

  function init() {
    const { $firebase } = useNuxtApp()
    configured.value = $firebase.configured
    if (!$firebase.auth) return markReady()
    onAuthStateChanged($firebase.auth, async (fbUser) => {
      if (!fbUser) {
        user.value = null
      } else {
        const fs = useFirestore()
        const profile = await fs.getProfile(fbUser.uid).catch(() => null)
        user.value = profile ?? { uid: fbUser.uid, email: fbUser.email ?? '', firstName: fbUser.displayName ?? '', lastName: '', phone: '', createdAt: new Date().toISOString() }
        // Misafirken eklenen sepet/favoriler hesapla birleştirilir
        await Promise.all([useCartStore().syncWithAccount(fbUser.uid), useFavoritesStore().syncWithAccount(fbUser.uid)])
      }
      markReady()
    })
  }

  /** Route middleware'leri oturum durumu belli olana kadar bekler */
  const waitUntilReady = () => readyPromise

  function auth() {
    const { $firebase } = useNuxtApp()
    if (!$firebase.auth) throw Object.assign(new Error('Firebase yapılandırılmadı'), { code: 'not-configured' })
    return $firebase.auth
  }

  /** remember=false: oturum yalnızca bu sekme/pencere açıkken sürer ("Beni hatırla" işaretsiz) */
  async function login(email: string, password: string, remember = true) {
    await setPersistence(auth(), remember ? browserLocalPersistence : browserSessionPersistence)
    await signInWithEmailAndPassword(auth(), email.trim(), password)
  }

  async function register(input: RegisterInput) {
    const cred = await createUserWithEmailAndPassword(auth(), input.email.trim(), input.password)
    await updateAuthProfile(cred.user, { displayName: `${input.firstName} ${input.lastName}` })
    const profile: UserProfile = {
      uid: cred.user.uid, email: input.email.trim().toLowerCase(), firstName: input.firstName.trim(), lastName: input.lastName.trim(),
      phone: input.phone, createdAt: new Date().toISOString(),
    }
    await useFirestore().saveProfile(profile)
    user.value = profile
  }

  async function logout() {
    await signOut(auth())
    user.value = null
    useCartStore().detachAccount()
    useFavoritesStore().detachAccount()
  }

  const resetPassword = (email: string) => sendPasswordResetEmail(auth(), email.trim())

  async function updateProfile(patch: Pick<UserProfile, 'firstName' | 'lastName' | 'phone'>) {
    if (!user.value) return
    const next = { ...user.value, ...patch }
    await useFirestore().saveProfile(next)
    user.value = next
  }

  return { user, ready, configured, isLoggedIn, displayName, init, waitUntilReady, login, register, logout, resetPassword, updateProfile }
})
