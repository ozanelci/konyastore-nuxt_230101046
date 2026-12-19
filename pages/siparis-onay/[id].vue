<script setup lang="ts">
import type { Order } from '~/types'

// Sipariş onayı (CSR): Firestore'dan siparişi okur. Güvenlik kuralları yalnızca sipariş sahibinin okumasına izin verir.
definePageMeta({ middleware: ['auth'] })

const route = useRoute()
const auth = useAuthStore()
const order = ref<Order | null>(null)
const status = ref<'pending' | 'success' | 'error' | 'not-found'>('pending')

async function load() {
  status.value = 'pending'
  try {
    const o = await useFirestore().getOrder(String(route.params.id))
    if (!o || o.uid !== auth.user?.uid) { status.value = 'not-found'; return }
    order.value = o
    status.value = 'success'
  } catch (e) {
    // Başkasının siparişi: Firestore kuralı okumayı reddeder → "bulunamadı" gösterilir
    status.value = (e as { code?: string }).code === 'permission-denied' ? 'not-found' : 'error'
  }
}
onMounted(load)

useSeoMeta({ title: 'Sipariş alındı', robots: 'noindex' })
</script>

<template>
  <div>
    <PageHeader title="Sipariş Onayı" home-label="Anasayfa" />
    <div class="container narrow">
      <div v-if="status === 'pending'" class="data-state"><AppSpinner /> Siparişiniz yükleniyor…</div>
      <div v-else-if="status === 'error'" class="data-state">
        <p>Sipariş bilgileri yüklenemedi.</p>
        <AppButton variant="outline" size="small" @click="load">Tekrar dene</AppButton>
      </div>
      <EmptyState v-else-if="status === 'not-found'" icon="alert" title="Sipariş bulunamadı" text="Bu sipariş size ait değil veya silinmiş olabilir." action-label="Siparişlerim" action-to="/hesabim/siparislerim" />
      <template v-else-if="order">
        <div class="notice notice--success big" role="status"><AppIcon name="check-circle" :size="22" /> Teşekkür ederiz. Siparişiniz alındı. (Demo sipariş: ödeme alınmadı.)</div>
        <OrderDetail :order="order" />
        <div class="center order-actions">
          <AppButton variant="outline" :to="`/hesabim/siparislerim/${order.id}`">Siparişi hesabımda gör</AppButton>
          <AppButton to="/">Alışverişe Devam Et</AppButton>
        </div>
      </template>
    </div>
  </div>
</template>
