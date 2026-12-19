<script setup lang="ts">
// Şifre sıfırlama (CSR, auth layout): Firebase sıfırlama e-postası gönderir
definePageMeta({ layout: 'auth', middleware: ['guest'] })

const auth = useAuthStore()
const sent = ref(false)
const busy = ref(false)
const formError = ref('')
const { values, errors, validate } = useFormValidation(
  { email: '' },
  { email: [rules.required('Lütfen e-posta adresinizi girin.'), rules.email()] },
)

async function submit() {
  formError.value = ''
  if (!validate()) return
  busy.value = true
  try {
    await auth.resetPassword(values.email)
    sent.value = true
  } catch (e) {
    // Güvenlik gereği kayıtlı olmayan e-posta için de aynı başarı mesajı gösterilir
    if ((e as { code?: string }).code === 'auth/user-not-found') sent.value = true
    else formError.value = firebaseMessage(e)
  } finally {
    busy.value = false
  }
}

useSeoMeta({ title: 'Şifremi Unuttum', robots: 'noindex' })
</script>

<template>
  <section>
    <h1 class="auth-card__title">Şifremi Unuttum</h1>
    <div v-if="sent" class="notice notice--success" role="status">
      Bu e-posta adresiyle kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu (ve istenmeyen klasörünü) kontrol edin.
    </div>
    <form v-else class="auth-form" novalidate @submit.prevent="submit">
      <p>Şifrenizi mi unuttunuz? E-posta adresinizi girin; yeni şifre oluşturmanız için bir bağlantı göndereceğiz.</p>
      <div v-if="!auth.configured && auth.ready" class="notice notice--error">Firebase yapılandırılmadı: bu işlem için <code>.env</code> dosyasını doldurun.</div>
      <div v-if="formError" class="notice notice--error" role="alert">{{ formError }}</div>
      <FormField v-slot="f" label="E-posta adresi" required :error="errors.email">
        <AppInput :id="f.id" v-model="values.email" type="email" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <AppButton type="submit" :loading="busy" block>Şifreyi sıfırla</AppButton>
    </form>
    <p class="auth-card__switch"><NuxtLink to="/giris" class="link-underline">← Giriş sayfasına dön</NuxtLink></p>
  </section>
</template>
