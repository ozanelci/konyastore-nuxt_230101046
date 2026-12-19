<script setup lang="ts">
import type { Address } from '~/types'

// Adreslerim: Firestore addresses koleksiyonu. Ekle/düzenle penceresi (AddressModal) ui store üzerinden açılır.
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const removingId = ref<string | null>(null)

const { data: addresses, status, error, refresh } = useAsyncData(
  () => `addresses:${auth.user?.uid ?? ''}`,
  () => (auth.user ? useFirestore().listAddresses(auth.user.uid) : Promise.resolve([] as Address[])),
  { server: false, default: () => [] },
)
// Pencerede kayıt yapılınca liste yenilenir
watch(() => ui.addressesVersion, () => refresh())

async function remove(a: Address) {
  try {
    await useFirestore().deleteAddress(a.id)
    toast.info(`“${a.title}” adresi silindi.`)
    removingId.value = null
    await refresh()
  } catch (e) {
    toast.error(firebaseMessage(e))
  }
}

useSeoMeta({ title: 'Adreslerim' })
</script>

<template>
  <section>
    <div class="account-head">
      <h1 class="account-title">Adreslerim</h1>
      <AppButton size="small" @click="ui.openAddressModal()"><AppIcon name="plus" :size="14" /> Yeni Adres Ekle</AppButton>
    </div>
    <DataState
      :pending="status === 'pending' || status === 'idle'" :error="error" :empty="!addresses.length"
      empty-title="Kayıtlı adresiniz yok." empty-text="Siparişlerinizi daha hızlı tamamlamak için bir teslimat adresi ekleyin." @retry="refresh()"
    >
      <div class="address-grid">
        <div v-for="a in addresses" :key="a.id">
          <AddressCard :address="a" @edit="ui.openAddressModal(a)" @remove="removingId = a.id" />
          <p v-if="removingId === a.id" class="notice small">
            Bu adres silinsin mi?
            <AppButton size="small" @click="remove(a)">Sil</AppButton>
            <AppButton variant="link" size="small" @click="removingId = null">Vazgeç</AppButton>
          </p>
        </div>
      </div>
    </DataState>
  </section>
</template>
