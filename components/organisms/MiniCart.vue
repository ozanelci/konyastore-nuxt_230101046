<script setup lang="ts">
// Sağdan açılan mini sepet çekmecesi
const ui = useUiStore()
const cart = useCartStore()
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') ui.miniCartOpen = false }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
const close = () => { ui.miniCartOpen = false }
</script>

<template>
  <div class="overlay" :class="{ 'is-visible': ui.miniCartOpen }" @click="close" />
  <aside class="drawer" :class="{ 'is-open': ui.miniCartOpen }" :aria-hidden="!ui.miniCartOpen" aria-label="Sepet">
    <div class="drawer__head">
      <h2>Sepetiniz ({{ cart.count }} Ürün)</h2>
      <button aria-label="Kapat" @click="close"><AppIcon name="x" :size="16" :stroke-width="2.5" /></button>
    </div>
    <div v-if="cart.isEmpty" class="drawer__empty">
      <div class="drawer__empty-msg">
        <AppIcon name="cart" :size="56" :stroke-width="1" />
        <p>Alışveriş Sepeti Boş</p>
      </div>
      <AppButton block @click="close">Alışveriş Yapmaya Devam Et</AppButton>
    </div>
    <template v-else>
      <ul class="drawer__list">
        <CartItemRow
          v-for="item in cart.items" :key="item.key" :item="item"
          @quantity="(q) => cart.setQuantity(item.key, q)" @remove="cart.remove(item.key)" @navigate="close"
        />
      </ul>
      <div class="drawer__foot">
        <div class="drawer__total"><span>Ara Toplam:</span><b>{{ formatPrice(cart.subtotal) }}</b></div>
        <p v-if="cart.subtotal < SITE.freeShippingLimit" class="small muted">Ücretsiz kargo için {{ formatPrice(SITE.freeShippingLimit - cart.subtotal) }} daha ekleyin.</p>
        <AppButton to="/sepet" variant="outline" block @click="close">Sepeti Görüntüle</AppButton>
        <AppButton to="/odeme/adres" block @click="close">Ödeme</AppButton>
      </div>
    </template>
  </aside>
</template>
