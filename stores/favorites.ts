import { defineStore } from 'pinia'

const STORAGE_KEY = 'ks-favorites'

/** Favoriler (Beğendiklerim): misafirken localStorage, girişliyken Firestore favorites/{uid} */
export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<number[]>([])
  const uid = ref<string | null>(null)

  const count = computed(() => ids.value.length)
  const has = (id: number) => ids.value.includes(id)

  function persist() {
    if (import.meta.server) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.value))
    if (uid.value) useFirestore().saveFavorites(uid.value, ids.value).catch(() => useToast().error('Favoriler kaydedilemedi.'))
  }
  function restore() {
    try { ids.value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as number[] } catch { ids.value = [] }
  }

  /** Ekler veya çıkarır; eklendiyse true döner */
  function toggle(id: number): boolean {
    const added = !has(id)
    ids.value = added ? [...ids.value, id] : ids.value.filter((x) => x !== id)
    persist()
    return added
  }
  function remove(id: number) { ids.value = ids.value.filter((x) => x !== id); persist() }

  async function syncWithAccount(userId: string) {
    uid.value = userId
    const remote = await useFirestore().getFavorites(userId).catch(() => [] as number[])
    ids.value = [...new Set([...remote, ...ids.value])]
    persist()
  }
  function detachAccount() { uid.value = null; ids.value = []; persist() }

  return { ids, count, has, toggle, remove, restore, syncWithAccount, detachAccount }
})
