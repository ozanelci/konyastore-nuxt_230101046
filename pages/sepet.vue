<script setup lang="ts">
// Sepet (CSR): ürünler, adet değiştirme, kaldırma, kupon ve sepet toplamı. Kullanıcıya özel olduğu için sunucuda çizilmez.
const cart = useCartStore()
const toast = useToast()
const code = ref('')
const couponMessage = ref<{ type: 'error' | 'success'; text: string } | null>(null)

const url = (slug: string | null) => (slug ? `/urun/${slug}` : '/forma-tasarla')
const remaining = computed(() => Math.max(0, SITE.freeShippingLimit - (cart.subtotal - cart.totals.discount)))

function applyCoupon() {
  const err = cart.applyCoupon(code.value)
  couponMessage.value = err ? { type: 'error', text: err } : { type: 'success', text: 'Kupon kodu başarıyla uygulandı.' }
  if (!err) code.value = ''
}
function remove(key: string, name: string) {
  cart.remove(key)
  toast.info(`“${name}” sepetinizden çıkarıldı.`)
}

useSeoMeta({ title: 'Sepetim', robots: 'noindex' })
</script>

<template>
  <div>
    <PageHeader title="Sepetim" home-label="Anasayfa" />
    <div class="container">
      <div v-if="cart.isEmpty" class="cart-empty">
        <p class="cart-empty__msg">Sepetiniz şu anda boş.</p>
        <AppButton to="/kategori/urunler">Mağazaya geri dön</AppButton>
      </div>
      <div v-else class="cart-layout">
        <div>
          <table class="cart-table">
            <thead><tr><th aria-label="Kaldır" /><th colspan="2">Ürün</th><th>Fiyat</th><th>Adet</th><th>Ara Toplam</th></tr></thead>
            <tbody>
              <tr v-for="item in cart.items" :key="item.key">
                <td class="cart-table__rm">
                  <button :aria-label="`${item.name} ürününü kaldır`" @click="remove(item.key, item.name)"><AppIcon name="x" :size="16" /></button>
                </td>
                <td class="cart-table__img"><NuxtLink :to="url(item.slug)"><AppImage :src="item.image" ratio="3 / 4" /></NuxtLink></td>
                <td class="cart-table__name">
                  <NuxtLink :to="url(item.slug)">{{ item.name }}</NuxtLink>
                  <small v-if="item.color">Renk: {{ item.color }}</small>
                  <small v-if="item.size">Beden: {{ item.size }}</small>
                  <small v-if="item.customPrint">Baskı: {{ item.customPrint.name }} / {{ item.customPrint.number }}</small>
                </td>
                <td data-label="Fiyat">{{ formatPrice(item.unitPrice) }}</td>
                <td data-label="Adet"><QuantitySelector :model-value="item.quantity" @update:model-value="(q: number) => cart.setQuantity(item.key, q)" /></td>
                <td data-label="Ara Toplam"><b>{{ formatPrice(item.unitPrice * item.quantity) }}</b></td>
              </tr>
            </tbody>
          </table>
          <form v-if="!cart.coupon" class="coupon" @submit.prevent="applyCoupon">
            <input v-model="code" placeholder="Kupon kodu" aria-label="Kupon kodu" maxlength="20">
            <AppButton type="submit">Kuponu uygula</AppButton>
          </form>
          <p v-if="couponMessage" class="notice" :class="`notice--${couponMessage.type}`" role="status">{{ couponMessage.text }}</p>
        </div>

        <aside class="cart-totals">
          <h2>Sepet toplamı</h2>
          <dl>
            <div><dt>Ara Toplam</dt><dd>{{ formatPrice(cart.subtotal) }}</dd></div>
            <div v-if="cart.coupon">
              <dt>Kupon: {{ cart.coupon }} <button class="link-underline small" @click="cart.removeCoupon()">[Kaldır]</button></dt>
              <dd>-{{ formatPrice(cart.totals.discount) }}</dd>
            </div>
            <div><dt>Gönderim</dt><dd>{{ remaining === 0 ? 'Ücretsiz gönderim' : 'Kargo adımında hesaplanır' }}</dd></div>
            <div class="total"><dt>Toplam</dt><dd>{{ formatPrice(cart.subtotal - cart.totals.discount) }}</dd></div>
          </dl>
          <p v-if="remaining > 0" class="small muted">Ücretsiz kargo için {{ formatPrice(remaining) }} daha ekleyin.</p>
          <AppButton to="/odeme/adres" block>Ödeme sayfasına git</AppButton>
        </aside>
      </div>
    </div>
  </div>
</template>
