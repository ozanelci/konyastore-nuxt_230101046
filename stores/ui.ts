import { defineStore } from 'pinia'
import type { Address, ModalName, Toast, ToastType } from '~/types'

/** Modal, çekmece, menü ve bildirim durumu */
export const useUiStore = defineStore('ui', () => {
  const miniCartOpen = ref(false)
  const mobileMenuOpen = ref(false)
  const searchOpen = ref(false)
  const filterDrawerOpen = ref(false)
  const announcementOpen = ref(true)
  const activeModal = ref<ModalName>(null)
  const quickViewSlug = ref<string | null>(null)
  const editingAddress = ref<Address | null>(null)
  const toasts = ref<Toast[]>([])
  /** Adres kaydedilince artar; adres listeleri bunu izleyip yeniden yüklenir */
  const addressesVersion = ref(0)
  let toastId = 0

  const anyOverlayOpen = computed(() => miniCartOpen.value || mobileMenuOpen.value || filterDrawerOpen.value || activeModal.value !== null)

  function closeAll() {
    miniCartOpen.value = false
    mobileMenuOpen.value = false
    searchOpen.value = false
    filterDrawerOpen.value = false
    activeModal.value = null
  }
  function openMiniCart() { closeAll(); miniCartOpen.value = true }
  function toggleMobileMenu() { const next = !mobileMenuOpen.value; closeAll(); mobileMenuOpen.value = next }
  function openSearch() { closeAll(); searchOpen.value = true }
  function openModal(name: Exclude<ModalName, null>) { closeAll(); activeModal.value = name }
  function openQuickView(slug: string) { quickViewSlug.value = slug; openModal('quick-view') }
  function openAddressModal(address: Address | null = null) { editingAddress.value = address; openModal('address') }
  function closeModal() { activeModal.value = null; quickViewSlug.value = null; editingAddress.value = null }

  function pushToast(message: string, type: ToastType = 'success') {
    const id = ++toastId
    toasts.value.push({ id, message, type })
    setTimeout(() => dismissToast(id), 3000)
  }
  function dismissToast(id: number) { toasts.value = toasts.value.filter((t) => t.id !== id) }

  return {
    miniCartOpen, mobileMenuOpen, searchOpen, filterDrawerOpen, announcementOpen, activeModal, quickViewSlug, editingAddress, toasts, addressesVersion,
    anyOverlayOpen, closeAll, openMiniCart, toggleMobileMenu, openSearch, openModal, openQuickView, openAddressModal, closeModal,
    pushToast, dismissToast,
  }
})
