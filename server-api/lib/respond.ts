import type { Response } from 'express'
import type { ApiErrorBody, ApiSuccess, PaginationMeta } from '../../types'

export function ok<T>(res: Response, data: T, meta?: PaginationMeta): void {
  const body: ApiSuccess<T> = meta ? { success: true, data, meta } : { success: true, data }
  res.json(body)
}

export function fail(
  res: Response,
  status: 400 | 404 | 500,
  message: string,
  details?: Record<string, string>,
): void {
  const code = status === 400 ? 'BAD_REQUEST' : status === 404 ? 'NOT_FOUND' : 'INTERNAL_ERROR'
  const body: ApiErrorBody = { success: false, error: { code, message, ...(details ? { details } : {}) } }
  res.status(status).json(body)
}

/** Sorgu parametresini güvenli biçimde sayıya çevirir; geçersizse undefined döner */
export function toInt(value: unknown, { min, max }: { min: number; max: number }): number | undefined | null {
  if (value === undefined || value === '') return undefined
  const n = Number(value)
  if (!Number.isInteger(n) || n < min || n > max) return null
  return n
}

/**
 * Genel sayfalama yardımcısı: ?page & ?limit doğrulanır, liste dilimlenir ve meta üretilir.
 * Parametre hatalıysa null döner (çağıran 400 yanıtı verir).
 */
export function paginate<T>(list: T[], query: Record<string, unknown>, defaultLimit: number): { items: T[]; meta: PaginationMeta } | { errors: Record<string, string> } {
  const page = toInt(query.page, { min: 1, max: 10000 })
  const limit = toInt(query.limit, { min: 1, max: 100 })
  const errors: Record<string, string> = {}
  if (page === null) errors.page = 'page 1 veya daha büyük bir tam sayı olmalı'
  if (limit === null) errors.limit = 'limit 1-100 arasında olmalı'
  if (Object.keys(errors).length) return { errors }
  const per = limit ?? defaultLimit
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / per))
  const current = Math.min(page ?? 1, totalPages)
  return { items: list.slice((current - 1) * per, current * per), meta: { page: current, limit: per, total, totalPages } }
}

export const normalize = (s: string) => s.toLocaleLowerCase('tr-TR').normalize('NFC').trim()
