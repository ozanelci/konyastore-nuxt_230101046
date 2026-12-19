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

export const normalize = (s: string) => s.toLocaleLowerCase('tr-TR').normalize('NFC').trim()
