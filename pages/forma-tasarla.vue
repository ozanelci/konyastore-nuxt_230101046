<script setup lang="ts">
import type { JerseyTemplate } from '~/types'

// Formanı Kişiselleştir (SSR): şablon seç, beden, numara ve sırt ismi gir; önizleme anında güncellenir
const api = useApi()
const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()

const { data: templates, status, error, refresh } = await useAsyncData('jersey-templates', () => api.getData<JerseyTemplate[]>('/jersey-templates'), { default: () => [] })

const selectedId = ref<number | null>(null)
const template = computed(() => templates.value.find((t) => t.id === selectedId.value) ?? templates.value[0] ?? null)
const sizeOptions = JERSEY_SIZES.map((s) => ({ value: s, label: s }))

const { values, errors, validate } = useFormValidation(
  { size: 'M', number: '', name: '' },
  {
    size: [rules.required('Lütfen beden seçin.')],
    number: [rules.required('Lütfen 0-99 arasında bir forma numarası girin.'), (v) => (/^\d{1,2}$/.test(String(v)) ? '' : 'Forma numarası 0-99 arasında olmalıdır.')],
    name: [rules.required('Lütfen sırt ismi girin (en fazla 10 karakter).'), rules.maxLen(10)],
  },
)
// Girişler kısıtlanır: numara yalnızca rakam, isim yalnızca harf/boşluk/nokta
watch(() => values.number, (v) => { const clean = v.replace(/\D/g, '').slice(0, 2); if (clean !== v) values.number = clean })
watch(() => values.name, (v) => { const clean = v.replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ .]/g, '').slice(0, 10); if (clean !== v) values.name = clean })

const printName = computed(() => values.name.toLocaleUpperCase('tr-TR'))
const price = computed(() => (template.value ? template.value.basePrice + (values.number ? template.value.printFee : 0) : 0))

function addToCart() {
  const t = template.value
  if (!t || !validate()) return
  cart.add({
    productId: t.id, slug: null, name: `Kişiselleştirilmiş Forma (${t.name})`, image: t.image, unitPrice: price.value,
    size: values.size, color: null,
    customPrint: { name: printName.value.trim(), number: String(Number(values.number)), extra: t.printFee },
  })
  toast.success('Ürün sepetinize eklendi')
  ui.openMiniCart()
}

usePageSeo({
  title: 'Formanı Kişiselleştir',
  description: 'Forma şablonunu seç, sırt ismini ve numaranı yaz; önizlemeyi anında gör ve kişiselleştirilmiş formanı sepete ekle.',
})
</script>

<template>
  <div>
    <PageHeader title="Formanı Kişiselleştir" :crumbs="[{ label: 'Formanı Kişiselleştir' }]" home-label="Anasayfa" :show-title="false" />
    <DataState :pending="status === 'pending'" :error="error" :empty="!templates.length" empty-title="Şu anda kişiselleştirilebilir forma bulunmuyor." class="container" @retry="refresh()">
      <section v-if="template" class="container wjc-wrapper">
        <div class="wjc-col-left">
          <div class="wjc-preview">
            <div class="wjc-preview-inner">
              <AppImage :src="template.image" :alt="`${template.name} ön`" contain class="wjc-preview-base" eager />
              <div class="wjc-preview-backwrap">
                <AppImage :src="template.back" :alt="`${template.name} arka`" contain class="wjc-preview-back" eager />
                <span class="wjc-preview-name" aria-live="polite">{{ printName }}</span>
                <span class="wjc-preview-number" aria-live="polite">{{ values.number }}</span>
              </div>
            </div>
          </div>
        </div>
        <form class="wjc-col-right" novalidate @submit.prevent="addToCart">
          <h1 class="wjc-title">Formanı Kişiselleştir</h1>
          <p class="wjc-sub">Numara &amp; isim gir, forma görselini seç, bedenini belirle. Önizleme anında güncellenir.</p>
          <span class="wjc-label">Forma Seç</span>
          <div class="wjc-templates" role="radiogroup" aria-label="Forma şablonu">
            <button
              v-for="t in templates" :key="t.id" type="button" role="radio" class="wjc-thumb"
              :class="{ 'is-active': t.id === template.id }" :aria-checked="t.id === template.id" :aria-label="t.name"
              @click="selectedId = t.id"
            >
              <AppImage :src="t.image" :alt="t.name" contain />
            </button>
          </div>
          <div class="wjc-form-grid">
            <FormField v-slot="f" label="Beden" :error="errors.size" class="wjc-field">
              <AppSelect :id="f.id" v-model="values.size" :options="sizeOptions" :invalid="f.invalid" :described-by="f.describedBy" />
            </FormField>
            <FormField v-slot="f" label="Forma Numarası (Max 99)" :error="errors.number" class="wjc-field">
              <AppInput :id="f.id" v-model="values.number" type="tel" inputmode="numeric" maxlength="2" placeholder="Max 99" :invalid="f.invalid" :described-by="f.describedBy" />
            </FormField>
            <FormField v-slot="f" label="Sırt İsmi (Max 10)" :error="errors.name" class="wjc-field">
              <AppInput :id="f.id" v-model="values.name" maxlength="10" placeholder="Max 10 Karakter" :invalid="f.invalid" :described-by="f.describedBy" />
            </FormField>
          </div>
          <div class="wjc-actions">
            <button type="submit" class="wjc-cta">Sepete Ekle</button>
            <div class="wjc-price-tag"><span class="wjc-price-value">{{ formatPrice(price) }}</span></div>
          </div>
          <p class="wjc-note">Numara baskısı {{ formatPrice(template.printFee) }} ek ücretlidir. Kişiselleştirilmiş ürünlerde iade koşulları farklılık gösterebilir.</p>
        </form>
      </section>
    </DataState>
  </div>
</template>
