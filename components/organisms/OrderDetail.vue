<script setup lang="ts">
import type { Order } from '~/types'

// Sipariş özeti: numara, tarih, durum, ödeme, satırlar, toplamlar ve teslimat adresi (sipariş onayı + hesabım sipariş detayı)
const props = defineProps<{ order: Order }>()
const lines = computed(() => props.order.lines.map((l, i) => ({
  key: i,
  name: l.name,
  quantity: l.quantity,
  total: l.total,
  variant: [l.color, l.size, l.customPrint ? `${l.customPrint.name} ${l.customPrint.number}` : null].filter(Boolean).join(' / ') || null,
})))
const a = computed(() => props.order.address)
</script>

<template>
  <div class="order-detail">
    <ul class="order-overview">
      <li>Sipariş numarası:<b>{{ props.order.orderNo }}</b></li>
      <li>Tarih:<b>{{ formatDate(props.order.createdAt) }}</b></li>
      <li>Durum:<b><AppBadge :tone="props.order.status === 'iptal' ? 'muted' : 'primary'">{{ ORDER_STATUS_LABEL[props.order.status] }}</AppBadge></b></li>
      <li>Toplam:<b>{{ formatPrice(props.order.totals.total) }}</b></li>
      <li>Ödeme yöntemi:<b>{{ PAYMENT_LABEL[props.order.paymentMethod] }}</b></li>
    </ul>
    <h2 class="order-detail__title">Sipariş detayları</h2>
    <OrderSummaryTable :lines="lines" :totals="props.order.totals" :coupon="props.order.coupon" :shipping-label="props.order.shippingMethod" />
    <h2 class="order-detail__title">Teslimat adresi</h2>
    <address class="order-detail__address">
      {{ a.firstName }} {{ a.lastName }}<br>{{ a.line1 }}<br>{{ a.district }} / {{ a.city }} {{ a.postalCode }}<br>{{ a.phone }}<br>{{ props.order.email }}
    </address>
  </div>
</template>
