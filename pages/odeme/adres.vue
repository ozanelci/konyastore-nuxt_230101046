<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

// Ödeme 1. adım: teslimat adresi. Kayıtlı adreslerden seçilir veya yeni adres girilir (formda istemci doğrulaması).
const auth = useAuthStore()
const checkout = useCheckoutStore()
const toast = useToast()

const addresses = ref<Address[]>([])
const status = ref<'pending' | 'success' | 'error'>('pending')
const selectedId = ref<string | null>(null)
const mode = ref<'list' | 'new'>('list')
const saveToBook = ref(true)
const busy = ref(false)

async function load() {
  if (!auth.user) return
  status.value = 'pending'
  try {
    addresses.value = await useFirestore().listAddresses(auth.user.uid)
    selectedId.value = (addresses.value.find((a) => a.isDefault) ?? addresses.value[0])?.id ?? null
    if (!addresses.value.length) mode.value = 'new'
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}
onMounted(load)

const strip = ({ id: _id, uid: _uid, ...rest }: Address): AddressInput => rest

function continueWithSelected() {
  const a = addresses.value.find((x) => x.id === selectedId.value)
  if (!a) return toast.error('Lütfen bir teslimat adresi seçin.')
  checkout.setAddress(strip(a), auth.user?.email ?? '')
  navigateTo('/odeme/kargo')
}

async function continueWithNew(address: AddressInput, email: string) {
  busy.value = true
  try {
    if (saveToBook.value && auth.user) await useFirestore().saveAddress(auth.user.uid, address)
    checkout.setAddress(address, email)
    await navigateTo('/odeme/kargo')
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    busy.value = false
  }
}

// Adım başlığı (kullanıcıya özel akış: arama motorlarına kapalı)
useSeoMeta({ title: 'Ödeme - Teslimat Adresi', robots: 'noindex' })
</script>

<template>
  <section>
    <h1 class="checkout-heading">Teslimat Adresi</h1>
    <div v-if="status === 'pending'" class="data-state"><AppSpinner /> Adresleriniz yükleniyor…</div>
    <div v-else-if="status === 'error'" class="notice notice--error">
      Adresleriniz yüklenemedi. <button class="link-underline" @click="load">Tekrar dene</button> ya da yeni adres girin.
    </div>

    <template v-if="status !== 'pending' && mode === 'list' && addresses.length">
      <div class="address-grid" role="radiogroup" aria-label="Kayıtlı adresler">
        <AddressCard
          v-for="a in addresses" :key="a.id" :address="a" selectable :selected="a.id === selectedId" :actions="false"
          role="radio" :aria-checked="a.id === selectedId" tabindex="0" @select="selectedId = a.id" @keydown.enter="selectedId = a.id"
        />
      </div>
      <div class="checkout-actions">
        <AppButton variant="outline" @click="mode = 'new'"><AppIcon name="plus" :size="14" /> Yeni adres gir</AppButton>
        <AppButton @click="continueWithSelected">Kargo adımına geç</AppButton>
      </div>
    </template>

    <template v-if="status !== 'pending' && mode === 'new'">
      <button v-if="addresses.length" class="link-underline small" @click="mode = 'list'">← Kayıtlı adreslerime dön</button>
      <AddressForm :initial="checkout.address" :with-email="checkout.email || auth.user?.email || ''" :busy="busy" submit-label="Kargo adımına geç" @submit="continueWithNew">
        <AppCheckbox v-model="saveToBook" small>Bu adresi adres defterime kaydet</AppCheckbox>
      </AddressForm>
    </template>
  </section>
</template>
