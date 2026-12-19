<script setup lang="ts">
import type { Product, Review } from '~/types'

// Ürün yorumları: Firestore reviews koleksiyonundan okunur; yorum yazmak için giriş gerekir
const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ count: [value: number] }>()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const reviews = ref<Review[]>([])
const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
const busy = ref(false)
const { values, errors, validate, reset } = useFormValidation(
  { rating: 0, text: '' },
  {
    rating: [(v) => (Number(v) >= 1 ? '' : 'Lütfen bir puan seçin.')],
    text: [rules.required('Değerlendirme gereklidir.'), rules.minLen(10, 'En az 10 karakter yazın.'), rules.maxLen(1000)],
  },
)

async function load() {
  if (!auth.configured) { status.value = 'success'; return }
  status.value = 'pending'
  try { reviews.value = await useFirestore().listReviewsByProduct(props.product.id); status.value = 'success' } catch { status.value = 'error' }
}
// Özet kutusundaki "N Yorum" yazısı gerçek yorum sayısını göstersin
watch(() => reviews.value.length, (n) => { if (status.value === 'success') emit('count', n) })
watch(status, (s) => { if (s === 'success') emit('count', reviews.value.length) })
onMounted(async () => { await auth.waitUntilReady(); await load() })

async function submit() {
  if (!validate()) return
  // Firestore kuralları yorumu kullanıcının kimliğine bağlar: giriş yoksa önce giriş penceresi açılır
  if (!auth.user) { ui.openModal('login'); toast.info('Yorumunuzu göndermek için giriş yapın.'); return }
  busy.value = true
  try {
    const review: Omit<Review, 'id'> = {
      uid: auth.user.uid, productId: props.product.id, productSlug: props.product.slug, productName: props.product.name,
      authorName: auth.displayName, rating: Number(values.rating), text: values.text.trim(), createdAt: new Date().toISOString(),
    }
    const id = await useFirestore().addReview(review)
    reviews.value = [{ id, ...review }, ...reviews.value]
    reset()
    toast.success('Yorumunuz yayınlandı. Teşekkürler!')
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div id="reviews" class="reviews">
    <h2 class="sr-only">Değerlendirmeler ({{ reviews.length }})</h2>
    <DataState :pending="status === 'pending'" :error="status === 'error' ? { message: 'Yorumlar yüklenemedi.' } : null" @retry="load">
      <p v-if="!reviews.length" class="reviews__none">Henüz değerlendirme yapılmadı.</p>
      <ol v-else class="reviews__list"><ReviewItem v-for="r in reviews" :key="r.id" :review="r" /></ol>
    </DataState>

    <form class="review-form" novalidate @submit.prevent="submit">
      <h3 class="review-form__title">{{ reviews.length ? 'Değerlendirme ekle' : `“${props.product.name}” için yorum yapan ilk kişi siz olun` }}</h3>
      <p class="comment-notes">
        <template v-if="auth.isLoggedIn">Yorumunuz hesabınızdaki adla ({{ auth.displayName }}) yayınlanır.</template>
        <template v-else>Yorum yapabilmek için <button type="button" class="link-underline" @click="ui.openModal('login')">giriş yapmalısınız</button>.</template>
        Gerekli alanlar <span class="req">*</span> ile işaretlenmişlerdir
      </p>
      <FormField label="Derecelendirmeniz" required :error="errors.rating" class="field--inline">
        <AppRating v-model="values.rating" editable :size="20" />
      </FormField>
      <FormField v-slot="f" label="Değerlendirmeniz" required :error="errors.text">
        <AppTextarea :id="f.id" v-model="values.text" :rows="6" maxlength="1000" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <AppButton type="submit" :loading="busy">Gönder</AppButton>
    </form>
  </div>
</template>
