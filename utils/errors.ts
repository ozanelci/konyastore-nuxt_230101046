import type { NuxtError } from '#app'

/**
 * Sayfa veri hatasını error.vue'ya iletilecek ölümcül hataya çevirir.
 * HTTP durum satırı yalnızca ASCII karakter taşıyabildiği için statusMessage İngilizce,
 * kullanıcıya gösterilen Türkçe metin message alanındadır.
 */
export function pageError(error: { statusCode?: number; message?: string } | null | undefined, notFoundMessage: string): NuxtError {
  const statusCode = error?.statusCode ?? 500
  return createError({
    statusCode,
    statusMessage: statusCode === 404 ? 'Not Found' : 'Server Error',
    message: statusCode === 404 ? notFoundMessage : (error?.message || 'Beklenmeyen bir hata oluştu.'),
    fatal: true,
  })
}
