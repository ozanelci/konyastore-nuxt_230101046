<script setup lang="ts">
import type { Order, PaymentMethod, ValidationRule } from '~/types'

// Ödeme 3. adım: ödeme yöntemi + (simüle) kart formu + sözleşme onayı → sipariş Firestore "orders" koleksiyonuna yazılır.
// Kart bilgileri yalnızca istemcide doğrulanır; hiçbir yere kaydedilmez veya gönderilmez.
const auth = useAuthStore()
const cart = useCartStore()
const checkout = useCheckoutStore()
const toast = useToast()
const busy = ref(false)
const formError = ref('')

const onlyForCard = (rule: ValidationRule): ValidationRule => (v) => (form.values.method === 'kart' ? rule(v) : '')
const form = useFormValidation(
  { method: checkout.paymentMethod as PaymentMethod, cardName: '', cardNumber: '', expiry: '', cvc: '', note: '', terms: false },
  {
    method: [(v) => (checkout.shippingMethod?.id === 'magaza' && v === 'kapida' ? 'Mağazadan teslimde kapıda ödeme seçilemez.' : '')],
    cardName: [onlyForCard(rules.required('Kart üzerindeki isim gereklidir.')), onlyForCard(rules.lettersOnly())],
    cardNumber: [onlyForCard(rules.required('Kart numarası gereklidir.')), onlyForCard(rules.cardNumber())],
    expiry: [onlyForCard(rules.required('Son kullanma tarihi gereklidir.')), onlyForCard(rules.cardExpiry())],
    cvc: [onlyForCard(rules.required('CVC gereklidir.')), onlyForCard(rules.cvc())],
    note: [rules.maxLen(500)],
    terms: [rules.checked('Satış sözleşmesini ve ön bilgilendirme formunu onaylamalısınız.')],
  },
)
const { values, errors } = form

// Kart numarası 4'lü gruplar, son kullanma AA/YY biçiminde yazılır
watch(() => values.cardNumber, (v) => {
  const clean = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
  if (clean !== v) values.cardNumber = clean
})
watch(() => values.expiry, (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  const clean = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  if (clean !== v) values.expiry = clean
})
watch(() => values.cvc, (v) => { const clean = v.replace(/\D/g, '').slice(0, 3); if (clean !== v) values.cvc = clean })
watch(() => values.method, (m) => { checkout.paymentMethod = m })

const methods: Array<{ value: PaymentMethod; label: string; icon: 'card' | 'coins' | 'package' }> = [
  { value: 'kart', label: PAYMENT_LABEL.kart, icon: 'card' },
  { value: 'havale', label: PAYMENT_LABEL.havale, icon: 'coins' },
  { value: 'kapida', label: PAYMENT_LABEL.kapida, icon: 'package' },
]

async function placeOrder() {
  formError.value = ''
  if (!form.validate()) {
    document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  if (!auth.user || !checkout.address || !checkout.shippingMethod) return navigateTo('/odeme/adres')
  busy.value = true
  try {
    const order: Omit<Order, 'id'> = {
      uid: auth.user.uid,
      orderNo: createOrderNo(),
      status: 'hazirlaniyor',
      lines: cart.items.map((i) => ({
        productId: i.productId, name: i.name, image: i.image, size: i.size, color: i.color,
        quantity: i.quantity, unitPrice: i.unitPrice, total: i.unitPrice * i.quantity, customPrint: i.customPrint,
      })),
      address: checkout.address,
      email: checkout.email,
      shippingMethod: checkout.shippingMethod.name,
      paymentMethod: values.method,
      coupon: cart.coupon,
      totals: { ...cart.totals },
      createdAt: new Date().toISOString(),
    }
    const id = await useFirestore().createOrder(order)
    // Önce onay sayfasına geçilir (boşalan form/sepet ekranda görünmesin), sonra kart alanları bellekten de temizlenir
    await navigateTo(`/siparis-onay/${id}`, { replace: true })
    form.reset()
    cart.clear()
    checkout.reset()
  } catch (e) {
    formError.value = firebaseMessage(e)
  } finally {
    busy.value = false
  }
}

// Adım başlığı (kullanıcıya özel akış: arama motorlarına kapalı)
useSeoMeta({ title: 'Ödeme - Ödeme Bilgileri', robots: 'noindex' })
</script>

<template>
  <form novalidate @submit.prevent="placeOrder">
    <h1 class="checkout-heading">Ödeme</h1>
    <div v-if="checkout.address && checkout.shippingMethod" class="checkout-recap">
      <p><b>Teslimat:</b> {{ checkout.address.firstName }} {{ checkout.address.lastName }}, {{ checkout.address.district }} / {{ checkout.address.city }} · {{ checkout.shippingMethod.name }}</p>
      <NuxtLink to="/odeme/kargo" class="link-underline small">Değiştir</NuxtLink>
    </div>
    <div v-if="formError" class="notice notice--error" role="alert"><b>Sipariş oluşturulamadı:</b> {{ formError }}</div>

    <FormField :error="errors.method">
      <div class="payment-methods" role="radiogroup" aria-label="Ödeme yöntemi">
        <AppRadio
          v-for="m in methods" :key="m.value" v-model="values.method" name="payment" :value="m.value"
          :disabled="m.value === 'kapida' && checkout.shippingMethod?.id === 'magaza'"
        >
          <AppIcon :name="m.icon" :size="16" /> {{ m.label }}
        </AppRadio>
      </div>
    </FormField>

    <fieldset v-if="values.method === 'kart'" class="card-form">
      <legend class="sr-only">Kart bilgileri</legend>
      <FormField v-slot="f" label="Kart üzerindeki isim" required :error="errors.cardName">
        <AppInput :id="f.id" v-model="values.cardName" autocomplete="off" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="Kart numarası" required :error="errors.cardNumber" hint="Test için 16 haneli herhangi bir numara yazabilirsiniz (ör. 4111 1111 1111 1111).">
        <AppInput :id="f.id" v-model="values.cardNumber" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" maxlength="19" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <div class="form-row">
        <FormField v-slot="f" label="Son kullanma (AA/YY)" required :error="errors.expiry">
          <AppInput :id="f.id" v-model="values.expiry" inputmode="numeric" autocomplete="off" placeholder="AA/YY" maxlength="5" :invalid="f.invalid" :described-by="f.describedBy" />
        </FormField>
        <FormField v-slot="f" label="CVC" required :error="errors.cvc">
          <AppInput :id="f.id" v-model="values.cvc" type="password" inputmode="numeric" autocomplete="off" placeholder="•••" maxlength="3" :invalid="f.invalid" :described-by="f.describedBy" />
        </FormField>
      </div>
    </fieldset>
    <div v-else-if="values.method === 'havale'" class="notice">
      Siparişiniz oluşturulduktan sonra <NuxtLink to="/sayfa/banka-hesap-bilgileri" class="link-underline">banka hesaplarımıza</NuxtLink> sipariş numaranızı açıklamaya yazarak ödeme yapabilirsiniz (örnek bilgiler).
    </div>
    <div v-else class="notice">Ödemeyi teslimat sırasında kuryeye nakit veya kartla yapabilirsiniz.</div>

    <FormField v-slot="f" label="Sipariş notu (isteğe bağlı)" :error="errors.note">
      <AppTextarea :id="f.id" v-model="values.note" :rows="3" placeholder="Siparişinizle ilgili notlar, örn. teslimat için özel notlar." :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>

    <p class="small muted">
      Kişisel verileriniz siparişinizi işlemek ve <NuxtLink to="/sayfa/gizlilik-politikasi" class="link-underline">gizlilik politikası</NuxtLink> sayfasında açıklanan amaçlar için kullanılacaktır.
    </p>
    <FormField :error="errors.terms">
      <AppCheckbox v-model="values.terms" small>
        <NuxtLink to="/sayfa/satis-sozlesmesi" class="link-underline" target="_blank">Mesafeli satış sözleşmesini</NuxtLink> okudum ve kabul ediyorum <span class="req">*</span>
      </AppCheckbox>
    </FormField>

    <div class="checkout-actions">
      <AppButton variant="outline" to="/odeme/kargo"><AppIcon name="chevron-left" :size="14" /> Kargoya dön</AppButton>
      <AppButton type="submit" :loading="busy">Siparişi Onayla · {{ formatPrice(cart.totals.total) }}</AppButton>
    </div>
  </form>
</template>
