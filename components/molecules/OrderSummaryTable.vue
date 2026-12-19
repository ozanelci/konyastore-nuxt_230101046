<script setup lang="ts">
import type { CartTotals } from '~/types'

// Sipariş satırları + ara toplam/indirim/kargo/toplam tablosu (ödeme özeti, sipariş onayı, sipariş detayı)
const props = withDefaults(defineProps<{
  lines: Array<{ key: string | number; name: string; variant?: string | null; quantity: number; total: number }>
  totals: CartTotals
  coupon?: string | null
  shippingLabel?: string
}>(), { coupon: null, shippingLabel: 'Kargo' })
</script>

<template>
  <table class="order-review__table">
    <thead><tr><th>Ürün</th><th>Ara Toplam</th></tr></thead>
    <tbody>
      <tr v-for="l in props.lines" :key="l.key">
        <td>{{ l.name }}<template v-if="l.variant"> - {{ l.variant }}</template> <b>× {{ l.quantity }}</b></td>
        <td>{{ formatPrice(l.total) }}</td>
      </tr>
    </tbody>
    <tfoot>
      <tr><th>Ara Toplam</th><td>{{ formatPrice(props.totals.subtotal) }}</td></tr>
      <tr v-if="props.totals.discount > 0"><th>Kupon<template v-if="props.coupon"> ({{ props.coupon }})</template></th><td>-{{ formatPrice(props.totals.discount) }}</td></tr>
      <tr><th>{{ props.shippingLabel }}</th><td>{{ props.totals.shipping ? formatPrice(props.totals.shipping) : 'Ücretsiz' }}</td></tr>
      <tr class="total"><th>Toplam</th><td>{{ formatPrice(props.totals.total) }}</td></tr>
    </tfoot>
  </table>
</template>
