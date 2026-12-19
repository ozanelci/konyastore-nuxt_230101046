import type { FetchError } from 'ofetch'
import type { ApiErrorBody, ApiSuccess } from '~/types'

type Query = Record<string, string | number | boolean | undefined | null>

/**
 * Express katalog API'sine tipli GET istekleri. Hatalar Nuxt hatasına (createError) çevrilir;
 * böylece sayfalar 404'ü error.vue'ya, diğer hataları kendi hata durumlarına yönlendirebilir.
 */
export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase

  async function get<T>(path: string, query?: Query): Promise<ApiSuccess<T>> {
    try {
      const clean = query ? Object.fromEntries(Object.entries(query).filter(([, v]) => v !== undefined && v !== null && v !== '')) : undefined
      return await $fetch<ApiSuccess<T>>(path, { baseURL, query: clean })
    } catch (e) {
      const err = e as FetchError<ApiErrorBody>
      throw createError({
        statusCode: err.statusCode ?? 503,
        // HTTP durum satırı kısa ve ASCII kalır (h3 uyarısı vermesin); Türkçe açıklama message alanında
        statusMessage: err.statusCode ? 'API Error' : 'API Unavailable',
        message: err.data?.error?.message ?? 'Katalog servisine ulaşılamadı. API çalışıyor mu? (npm run api)',
      })
    }
  }

  /** Yalnızca data alanını döndüren kısayol */
  const getData = async <T>(path: string, query?: Query): Promise<T> => (await get<T>(path, query)).data

  return { get, getData }
}
