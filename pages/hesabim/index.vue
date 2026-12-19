<script setup lang="ts">
// Profilim: ad, soyad ve telefon güncellenir (Firestore users/{uid}); e-posta değiştirilemez
const auth = useAuthStore()
const toast = useToast()
const busy = ref(false)
const resetBusy = ref(false)

const { values, errors, validate, reset } = useFormValidation(
  { firstName: auth.user?.firstName ?? '', lastName: auth.user?.lastName ?? '', phone: auth.user?.phone ?? '' },
  {
    firstName: [rules.required('Ad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
    lastName: [rules.required('Soyad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
    phone: [rules.required('Telefon gereklidir.'), rules.phoneTR()],
  },
)
// Profil Firestore'dan geç gelirse form doldurulur
watch(() => auth.user, (u) => { if (u) reset({ firstName: u.firstName, lastName: u.lastName, phone: u.phone }) })

async function save() {
  if (!validate()) return
  busy.value = true
  try {
    await auth.updateProfile({ firstName: values.firstName.trim(), lastName: values.lastName.trim(), phone: values.phone.replace(/\D/g, '') })
    toast.success('Hesap bilgileriniz güncellendi.')
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    busy.value = false
  }
}

async function sendReset() {
  if (!auth.user) return
  resetBusy.value = true
  try {
    await auth.resetPassword(auth.user.email)
    toast.success('Parola değiştirme bağlantısı e-posta adresinize gönderildi.')
  } catch (e) {
    toast.error(firebaseMessage(e))
  } finally {
    resetBusy.value = false
  }
}

useSeoMeta({ title: 'Profilim' })
</script>

<template>
  <section>
    <h1 class="account-title">Profilim</h1>
    <p v-if="auth.user">
      Merhaba <b>{{ auth.displayName }}</b>. Hesap panelinizden <NuxtLink to="/hesabim/siparislerim" class="link-underline">son siparişlerinizi</NuxtLink>,
      <NuxtLink to="/hesabim/adreslerim" class="link-underline">adreslerinizi</NuxtLink> ve hesap bilgilerinizi yönetebilirsiniz.
    </p>
    <form class="narrow-form" novalidate @submit.prevent="save">
      <div class="form-row">
        <FormField v-slot="f" label="Ad" required :error="errors.firstName">
          <AppInput :id="f.id" v-model="values.firstName" autocomplete="given-name" :invalid="f.invalid" :described-by="f.describedBy" />
        </FormField>
        <FormField v-slot="f" label="Soyad" required :error="errors.lastName">
          <AppInput :id="f.id" v-model="values.lastName" autocomplete="family-name" :invalid="f.invalid" :described-by="f.describedBy" />
        </FormField>
      </div>
      <FormField v-slot="f" label="Telefon" required :error="errors.phone">
        <AppInput :id="f.id" v-model="values.phone" type="tel" autocomplete="tel" placeholder="5xx xxx xx xx" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="E-posta adresi" hint="E-posta adresi değiştirilemez.">
        <AppInput :id="f.id" :model-value="auth.user?.email ?? ''" disabled />
      </FormField>
      <AppButton type="submit" :loading="busy">Değişiklikleri kaydet</AppButton>
    </form>
    <hr class="sep">
    <h2 class="account-subtitle">Parola</h2>
    <p class="small muted">Güvenliğiniz için parola değişikliği e-posta adresinize gönderilen bağlantıyla yapılır.</p>
    <AppButton variant="outline" size="small" :loading="resetBusy" @click="sendReset">Parola değiştirme bağlantısı gönder</AppButton>
  </section>
</template>
