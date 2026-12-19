<script setup lang="ts">
// Sipariş detayı (dinamik + iç içe rota): /hesabim/siparislerim/:id. "Hazırlanıyor" durumundaki sipariş iptal edilebilir.
const route = useRoute()
const auth = useAuthStore()
const toast = useToast()
const id = computed(() => String(route.params.id))
const cancelling = ref(false)
const confirmCancel = ref(false)

const { data: order, status, error, refresh } = useAsyncData(
  () => `order:${id.value}`,
  async () => {
    try {
      const o = await useFirestore().getOrder(id.value)
      return o && o.uid === auth.user?.uid ? o : null
    } catch (e) {
      if ((e as { code?: string }).code === 'permission-denied') return null
      throw e
    }
  },
  { server: false, default: () => null },
)

async function cancel() {
  if (!order.value) return
  cancelling.value = true
  try {
    await useFirestore().cancelOrder(order.value.id)
    toast.success('Siparişiniz iptal edildi.')
    confirmCancel.value = false
    await refresh()
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    cancelling.value = false
  }
}

useSeoMeta({ title: () => (order.value ? `Sipariş #${order.value.orderNo}` : 'Sipariş detayı') })
</script>

<template>
  <section>
    <NuxtLink to="/hesabim/siparislerim" class="link-underline small">← Siparişlerime dön</NuxtLink>
    <h1 class="account-title">Sipariş detayı</h1>
    <DataState :pending="status === 'pending' || status === 'idle'" :error="error" :empty="!order" empty-title="Sipariş bulunamadı." empty-text="Bu sipariş size ait değil veya silinmiş olabilir." @retry="refresh()">
      <template v-if="order">
        <OrderDetail :order="order" />
        <div v-if="order.status === 'hazirlaniyor'" class="order-cancel">
          <AppButton v-if="!confirmCancel" variant="outline" size="small" @click="confirmCancel = true">Siparişi iptal et</AppButton>
          <p v-else class="notice">
            Siparişi iptal etmek istediğinize emin misiniz?
            <AppButton size="small" :loading="cancelling" @click="cancel">Evet, iptal et</AppButton>
            <AppButton variant="link" size="small" @click="confirmCancel = false">Vazgeç</AppButton>
          </p>
        </div>
      </template>
    </DataState>
  </section>
</template>
