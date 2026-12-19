<script setup lang="ts">
import type { ShippingMethod } from '~/types'

// Ödeme 2. adım: kargo yöntemi. Yöntemler Express API'den gelir; ücret sepet tutarına göre hesaplanır.
const api = useApi()
const cart = useCartStore()
const checkout = useCheckoutStore()
const toast = useToast()

const { data: methods, status, error, refresh } = useAsyncData('shipping-methods', () => api.getData<ShippingMethod[]>('/shipping-methods'), { default: () => [] })
const selected = ref<ShippingMethod['id'] | ''>(checkout.shippingMethod?.id ?? '')
const amount = computed(() => cart.subtotal - cart.totals.discount)

function next() {
  const m = methods.value.find((x) => x.id === selected.value)
  if (!m) return toast.error('Lütfen bir kargo yöntemi seçin.')
  checkout.setShipping(m)
  navigateTo('/odeme/odeme')
}

// Adım başlığı (kullanıcıya özel akış: arama motorlarına kapalı)
useSeoMeta({ title: 'Ödeme - Kargo Seçimi', robots: 'noindex' })
</script>

<template>
  <section>
    <h1 class="checkout-heading">Kargo Yöntemi</h1>
    <div v-if="checkout.address" class="checkout-recap">
      <p><b>Teslimat adresi:</b> {{ checkout.address.firstName }} {{ checkout.address.lastName }}, {{ checkout.address.line1 }}, {{ checkout.address.district }} / {{ checkout.address.city }}</p>
      <NuxtLink to="/odeme/adres" class="link-underline small">Değiştir</NuxtLink>
    </div>
    <DataState :pending="status === 'pending' || status === 'idle'" :error="error" :empty="!methods.length" empty-title="Kargo yöntemi bulunamadı." @retry="refresh()">
      <div class="delivery-options" role="radiogroup" aria-label="Kargo yöntemi">
        <label v-for="m in methods" :key="m.id" class="delivery-card" :class="{ 'is-active': selected === m.id }">
          <input v-model="selected" type="radio" name="shipping" :value="m.id">
          <AppIcon :name="m.id === 'magaza' ? 'store' : 'truck'" :size="22" />
          <b>{{ m.name }}</b>
          <small>{{ m.description }}</small>
          <span class="delivery-card__price">
            {{ shippingPrice(m, amount) === 0 ? 'Ücretsiz' : formatPrice(shippingPrice(m, amount)) }}
            <small v-if="m.freeOver !== null && shippingPrice(m, amount) > 0" class="muted"> · {{ formatPrice(m.freeOver) }} üzeri ücretsiz</small>
          </span>
        </label>
      </div>
    </DataState>
    <div class="checkout-actions">
      <AppButton variant="outline" to="/odeme/adres"><AppIcon name="chevron-left" :size="14" /> Adrese dön</AppButton>
      <AppButton :disabled="!selected" @click="next">Ödeme adımına geç</AppButton>
    </div>
  </section>
</template>
