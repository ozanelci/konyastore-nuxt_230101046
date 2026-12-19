import type { ToastType } from '~/types'

/** Bildirim (toast) göstermek için kısayol; durumu ui store'da tutulur */
export function useToast() {
  const ui = useUiStore()
  return {
    show: (message: string, type: ToastType = 'success') => ui.pushToast(message, type),
    success: (message: string) => ui.pushToast(message, 'success'),
    error: (message: string) => ui.pushToast(message, 'error'),
    info: (message: string) => ui.pushToast(message, 'info'),
  }
}
