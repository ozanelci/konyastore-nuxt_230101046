<script setup lang="ts">
import type { Review } from '~/types'

// Yorumlarım: kullanıcının ürünlere yazdığı değerlendirmeler (Firestore reviews, uid ile süzülür)
const auth = useAuthStore()
const toast = useToast()

const { data: reviews, status, error, refresh } = useAsyncData(
  () => `my-reviews:${auth.user?.uid ?? ''}`,
  async () => {
    if (!auth.user) return [] as Review[]
    const list = await useFirestore().listReviewsByUser(auth.user.uid)
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  },
  { server: false, default: () => [] },
)

async function remove(r: Review) {
  try {
    await useFirestore().deleteReview(r.id)
    toast.info('Yorumunuz silindi.')
    await refresh()
  } catch (e) {
    toast.error(firebaseMessage(e))
  }
}

useSeoMeta({ title: 'Yorumlarım' })
</script>

<template>
  <section>
    <h1 class="account-title">Yorumlarım</h1>
    <DataState
      :pending="status === 'pending' || status === 'idle'" :error="error" :empty="!reviews.length"
      empty-title="Henüz değerlendirme yapmadınız." empty-text="Satın aldığınız ürünlerin sayfasından yorum yazabilirsiniz." @retry="refresh()"
    >
      <ol class="reviews__list">
        <ReviewItem v-for="r in reviews" :key="r.id" :review="r" show-product removable @remove="remove(r)" />
      </ol>
    </DataState>
  </section>
</template>
