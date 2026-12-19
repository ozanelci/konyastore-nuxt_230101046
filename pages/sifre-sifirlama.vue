<script setup lang="ts">
// Parola sıfırlama (CSR, auth layout; eski projedeki lost-password görünümü): Firebase sıfırlama e-postası gönderir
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

useSeoMeta({ title: 'Parolamı Unuttum', robots: 'noindex' })
</script>

<template>
  <div class="account-narrow">
    <div v-if="sent" class="notice notice--success" role="status">
      Bu e-posta adresiyle kayıtlı bir hesap varsa parola sıfırlama bağlantısı gönderildi. Gelen kutunuzu (ve istenmeyen klasörünü) kontrol edin.
    </div>
    <form v-else class="auth-form narrow-form" novalidate @submit.prevent="submit">
      <p>Parolanızı mı unuttunuz? Lütfen e-posta adresinizi girin. Yeni bir parola oluşturmak için e-posta aracılığıyla bir bağlantı alacaksınız.</p>
      <div v-if="!auth.configured && auth.ready" class="notice notice--error">Firebase yapılandırılmadı: bu işlem için <code>.env</code> dosyasını doldurun.</div>
      <div v-if="formError" class="notice notice--error" role="alert">{{ formError }}</div>
      <FormField v-slot="f" label="E-posta adresi" required :error="errors.email">
        <AppInput :id="f.id" v-model="values.email" type="email" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <AppButton type="submit" :loading="busy">Parolayı sıfırla</AppButton>
    </form>
    <p class="auth-back"><NuxtLink to="/giris" class="link-underline">← Giriş sayfasına dön</NuxtLink></p>
  </div>
</template>
