<script setup lang="ts">
// Ödeme adımlarının sağındaki sipariş özeti: ürünler, kupon, kargo ve toplam
const props = withDefaults(defineProps<{ showCoupon?: boolean }>(), { showCoupon: true })
const cart = useCartStore()
const checkout = useCheckoutStore()
const code = ref('')
const couponError = ref('')
function apply() { couponError.value = cart.applyCoupon(code.value); if (!couponError.value) code.value = '' }
const lines = computed(() => cart.items.map((i) => ({
  key: i.key, name: i.name, quantity: i.quantity, total: i.unitPrice * i.quantity,
  variant: [i.color, i.size, i.customPrint ? `${i.customPrint.name} ${i.customPrint.number}` : null].filter(Boolean).join(' / ') || null,
})))
</script>

<template>
  <aside class="order-review">
    <h2>Siparişiniz</h2>
    <OrderSummaryTable :lines="lines" :totals="cart.totals" :coupon="cart.coupon" :shipping-label="checkout.shippingMethod?.name ?? 'Kargo'" />
    <p v-if="!checkout.shippingMethod" class="small muted">Kargo ücreti kargo adımında hesaplanır.</p>
    <form v-if="props.showCoupon && !cart.coupon" class="coupon coupon--checkout" @submit.prevent="apply">
      <input v-model="code" placeholder="Kupon kodu" aria-label="Kupon kodu" maxlength="20">
      <AppButton type="submit" size="small">Uygula</AppButton>
    </form>
    <p v-if="couponError" class="field__error">{{ couponError }}</p>
    <p v-if="cart.coupon" class="small">Kupon: <b>{{ cart.coupon }}</b> <button class="link-underline small" @click="cart.removeCoupon()">[Kaldır]</button></p>
    <slot />
  </aside>
</template>
