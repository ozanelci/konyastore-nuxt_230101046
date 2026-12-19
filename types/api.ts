// Express API'nin tüm yanıtları bu zarflarla döner (tutarlı başarı ve hata biçimi).

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccess<T> {
  success: true
  data: T
  meta?: PaginationMeta
}

export interface ApiErrorBody {
  success: false
  error: {
    code: 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'
    message: string
    details?: Record<string, string>
  }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody

export interface Paginated<T> {
  items: T[]
  meta: PaginationMeta
}
