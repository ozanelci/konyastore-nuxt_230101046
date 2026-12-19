<script setup lang="ts">
import type { Product } from '~/types'

// Ürün satın alma kutusu: başlık, puan, kod, fiyat, renk/beden seçimi, adet, sepete ekle, favori, soru sor,
// paylaşım ve bilgi akordeonları. Ürün sayfası ve hızlı önizleme modalı ortak kullanır.
const props = withDefaults(defineProps<{ product: Product; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ added: [] }>()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()

const size = ref('')
const color = ref(props.product.colors.length === 1 ? props.product.colors[0]?.value ?? '' : '')
const qty = ref(1)
const error = ref('')
const askOpen = ref(false)
const openSection = ref<string | null>(null)
watch(() => props.product.id, () => { size.value = ''; qty.value = 1; error.value = '' })

const sizeOptions = computed(() => props.product.sizes.map((s) => ({ value: s.value, label: s.label, disabled: !s.inStock })))
const colorOptions = computed(() => props.product.colors.map((c) => ({ value: c.value, label: c.label, hex: c.hex })))
const shareUrl = computed(() => encodeURIComponent(`https://konyastore.example/urun/${props.product.slug}`))

function addToCart() {
  const p = props.product
  if (!p.inStock) return
  if (p.sizes.length && !size.value) { error.value = 'Lütfen sepetinize bu ürünü eklemeden önce beden seçin.'; return }
  error.value = ''
  cart.add({
    productId: p.id, slug: p.slug, name: p.name, image: p.image, unitPrice: p.price, quantity: qty.value,
    size: p.sizes.find((s) => s.value === size.value)?.label ?? null,
    color: p.colors.find((c) => c.value === color.value)?.label ?? null,
    customPrint: null,
  })
  toast.success('Ürün sepetinize eklendi')
  emit('added')
  ui.openMiniCart()
}
function toggleFavorite() {
  const added = favorites.toggle(props.product.id)
  toast.success(added ? 'Ürün beğendiklerinize eklendi' : 'Ürün beğendiklerinizden çıkarıldı')
}
const toggleSection = (key: string) => { openSection.value = openSection.value === key ? null : key }
</script>

<template>
  <div class="summary">
    <component :is="props.compact ? 'h2' : 'h1'" class="product_title">{{ props.product.name }}</component>
    <div class="summary__reviews">
      <AppRating :model-value="props.product.rating" :size="13" />
      <span>{{ props.product.reviewCount }} Yorum</span>
      <a v-if="!props.compact" href="#reviews">Yorum yap</a>
    </div>
    <div class="summary__sku"><span>Ürün Kodu</span><span>{{ props.product.sku }}</span></div>
    <ProductPrice :price="props.product.price" :old-price="props.product.oldPrice" large />

    <div v-if="props.product.sizes.length || props.product.colors.length" class="summary__sizes">
      <VariantSelector v-if="colorOptions.length" v-model="color" label="Renk" :options="colorOptions" />
      <VariantSelector v-if="sizeOptions.length" v-model="size" label="Beden" :options="sizeOptions" @update:model-value="error = ''" />
      <button v-if="size" class="reset_variations" @click="size = ''">Temizle</button>
      <p v-if="error" class="field__error" role="alert">{{ error }}</p>
    </div>

    <div class="summary__label">Adet</div>
    <div class="summary__buy">
      <QuantitySelector v-model="qty" />
      <button class="btn btn--add" :disabled="!props.product.inStock" @click="addToCart">
        <template v-if="props.product.inStock"><AppIcon name="plus" :size="14" :stroke-width="2" /> Sepete Ekle</template>
        <template v-else>Stokta yok</template>
      </button>
    </div>

    <template v-if="!props.compact">
      <NuxtLink to="/kampanya/1-alana-1-bedava" class="summary__promo">1 Alana 1 Bedava ürünleri görmek için tıklayın</NuxtLink>
      <div class="summary__actions">
        <button :class="{ 'is-active': favorites.has(props.product.id) }" @click="toggleFavorite">
          <AppIcon name="heart" :size="13" :filled="favorites.has(props.product.id)" /> Beğendiklerime ekle
        </button>
        <button @click="askOpen = true"><AppIcon name="mail" :size="13" /> Ürün hakkında soru sor</button>
      </div>
      <div class="share-row" aria-label="Paylaş">
        <a :href="`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`" target="_blank" rel="noopener" aria-label="Facebook'ta paylaş" class="is-fb"><AppIcon name="facebook" :size="13" /></a>
        <a :href="`https://twitter.com/intent/tweet?url=${shareUrl}`" target="_blank" rel="noopener" aria-label="X'te paylaş"><AppIcon name="twitter" :size="13" /></a>
        <a :href="`https://wa.me/?text=${shareUrl}`" target="_blank" rel="noopener" aria-label="WhatsApp'ta paylaş"><AppIcon name="chat" :size="13" /></a>
      </div>
      <div class="summary__accordions">
        <AccordionItem :open="openSection === 'desc'" title="Açıklama" variant="summary" @update:open="toggleSection('desc')"><p>{{ props.product.description }}</p></AccordionItem>
        <AccordionItem :open="openSection === 'info'" title="Ek bilgi" variant="summary" @update:open="toggleSection('info')">
          <table class="table-plain"><tbody><tr v-for="[k, v] in props.product.info" :key="k"><th>{{ k }}</th><td>{{ v }}</td></tr></tbody></table>
        </AccordionItem>
        <AccordionItem v-if="props.product.sizes.length" :open="openSection === 'size'" title="Beden & Ölçü" variant="summary" @update:open="toggleSection('size')">
          <div class="table-scroll">
            <table class="size-table">
              <thead><tr><th v-for="h in SIZE_CHART.head" :key="h">{{ h }}</th></tr></thead>
              <tbody><tr v-for="r in SIZE_CHART.rows" :key="r[0]"><template v-for="(c, i) in r" :key="i"><th v-if="i === 0">{{ c }}</th><td v-else>{{ c }}</td></template></tr></tbody>
            </table>
          </div>
        </AccordionItem>
      </div>
      <AskQuestionModal :open="askOpen" :product-name="props.product.name" @close="askOpen = false" />
    </template>
    <NuxtLink v-else :to="`/urun/${props.product.slug}`" class="link-underline small" @click="ui.closeModal()">Ürün detayına git</NuxtLink>
  </div>
</template>
