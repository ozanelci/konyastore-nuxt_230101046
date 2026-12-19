<script setup lang="ts">
import type { AddressInput } from '~/types'

// Adres ekle / düzenle penceresi: Firestore addresses koleksiyonuna kaydeder
const emit = defineEmits<{ saved: [] }>()
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const busy = ref(false)
const initial = computed<AddressInput | null>(() => {
  const a = ui.editingAddress
  if (!a) return null
  const { id: _id, uid: _uid, ...rest } = a
  return rest
})

async function save(address: AddressInput) {
  if (!auth.user) return
  busy.value = true
  try {
    await useFirestore().saveAddress(auth.user.uid, address, ui.editingAddress?.id)
    toast.success(ui.editingAddress ? 'Adres güncellendi.' : 'Adres eklendi.')
    ui.closeModal()
    emit('saved')
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <ModalShell :open="ui.activeModal === 'address'" :title="ui.editingAddress ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" wide @close="ui.closeModal()">
    <AddressForm :initial="initial" :busy="busy" @submit="save" />
  </ModalShell>
</template>
