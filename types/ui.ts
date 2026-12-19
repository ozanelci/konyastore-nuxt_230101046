// Arayüz durumu ve form yardımcı tipleri.

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
}

export type ModalName = 'login' | 'address' | 'quick-view' | null

export type CheckoutStep = 'adres' | 'kargo' | 'odeme'

export type ValidationRule = (value: unknown) => string

export type ValidationSchema<T> = Partial<Record<keyof T, ValidationRule[]>>

export type FormErrors<T> = Partial<Record<keyof T, string>>

export interface BreadcrumbItem {
  label: string
  to?: string
}
