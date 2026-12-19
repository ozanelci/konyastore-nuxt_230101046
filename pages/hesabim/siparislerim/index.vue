<script setup lang="ts">
// Siparişlerim: kullanıcının Firestore'daki siparişleri, en yeniden eskiye
const auth = useAuthStore()
const { data: orders, status, error, refresh } = useAsyncData(
  () => `orders:${auth.user?.uid ?? ''}`,
  async () => {
    if (!auth.user) return []
    const list = await useFirestore().listOrders(auth.user.uid)
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  { server: false, default: () => [] },
)
const itemCount = (n: Array<{ quantity: number }>) => n.reduce((s, l) => s + l.quantity, 0)

useSeoMeta({ title: 'Siparişlerim' })
</script>

<template>
  <section>
    <h1 class="account-title">Siparişlerim</h1>
    <DataState
      :pending="status === 'pending' || status === 'idle'" :error="error" :empty="!orders.length"
      empty-title="Henüz sipariş vermediniz." empty-text="Beğendiğiniz ürünleri sepete ekleyip ilk siparişinizi oluşturabilirsiniz." @retry="refresh()"
    >
      <template #empty><AppButton to="/kategori/urunler" size="small">Ürünlere göz at</AppButton></template>
      <div class="table-scroll">
        <table class="table-plain orders-table">
          <thead><tr><th>Sipariş</th><th>Tarih</th><th>Durum</th><th>Toplam</th><th>Eylemler</th></tr></thead>
          <tbody>
            <tr v-for="o in orders" :key="o.id">
              <td data-label="Sipariş">#{{ o.orderNo }}</td>
              <td data-label="Tarih">{{ formatDate(o.createdAt) }}</td>
              <td data-label="Durum"><AppBadge :tone="o.status === 'iptal' ? 'muted' : 'primary'">{{ ORDER_STATUS_LABEL[o.status] }}</AppBadge></td>
              <td data-label="Toplam">{{ formatPrice(o.totals.total) }}, {{ itemCount(o.lines) }} ürün için</td>
              <td><AppButton :to="`/hesabim/siparislerim/${o.id}`" size="small">Görüntüle</AppButton></td>
            </tr>
          </tbody>
        </table>
      </div>
    </DataState>
  </section>
</template>
