<script setup lang="ts">
const emit = defineEmits<{ done: [] }>()
const auth = useAuthStore()
const toast = useToast()
const { values, errors, validate } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', password: '', password2: '', terms: false },
  {
    firstName: [rules.required('Ad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
    lastName: [rules.required('Soyad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
    email: [rules.required('E-posta adresi gereklidir.'), rules.email()],
    phone: [rules.required('Telefon gereklidir.'), rules.phoneTR()],
    password: [rules.required('Parola gereklidir.'), rules.password()],
    password2: [rules.required('Parolayı tekrar girin.'), rules.sameAs((): string => values.password)],
    terms: [rules.checked('Üyelik sözleşmesini kabul etmelisiniz.')],
  },
)
const formError = ref('')
const busy = ref(false)

async function submit() {
  formError.value = ''
  if (!validate()) return
  busy.value = true
  try {
    await auth.register({ firstName: values.firstName, lastName: values.lastName, email: values.email, phone: values.phone.replace(/\D/g, ''), password: values.password })
    toast.success('Hesabınız oluşturuldu.')
    emit('done')
  } catch (e) {
    formError.value = firebaseMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="submit">
    <div v-if="!auth.configured && auth.ready" class="notice notice--error">Firebase yapılandırılmadı: kayıt için <code>.env</code> dosyasını doldurun.</div>
    <div v-if="formError" class="notice notice--error" role="alert"><b>Hata:</b> {{ formError }}</div>
    <div class="form-row">
      <FormField v-slot="f" label="Ad" required :error="errors.firstName">
        <AppInput :id="f.id" v-model="values.firstName" autocomplete="given-name" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="Soyad" required :error="errors.lastName">
        <AppInput :id="f.id" v-model="values.lastName" autocomplete="family-name" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
    </div>
    <FormField v-slot="f" label="E-posta adresi" required :error="errors.email">
      <AppInput :id="f.id" v-model="values.email" type="email" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="Cep telefonu" required :error="errors.phone">
      <AppInput :id="f.id" v-model="values.phone" type="tel" placeholder="5xx xxx xx xx" autocomplete="tel" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <div class="form-row">
      <FormField v-slot="f" label="Parola" required :error="errors.password" hint="En az 8 karakter, harf ve rakam">
        <AppInput :id="f.id" v-model="values.password" type="password" autocomplete="new-password" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="Parola (tekrar)" required :error="errors.password2">
        <AppInput :id="f.id" v-model="values.password2" type="password" autocomplete="new-password" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
    </div>
    <FormField :error="errors.terms">
      <AppCheckbox v-model="values.terms" small>
        <NuxtLink to="/sayfa/uyelik-sozlesmesi" class="link-primary">Üyelik sözleşmesini</NuxtLink> ve
        <NuxtLink to="/sayfa/gizlilik-politikasi" class="link-primary">gizlilik politikasını</NuxtLink> okudum, kabul ediyorum. <span class="req">*</span>
      </AppCheckbox>
    </FormField>
    <p class="auth-form__privacy">Kişisel verileriniz bu web sitesindeki deneyiminizi desteklemek, hesabınıza erişimi yönetmek ve <NuxtLink to="/sayfa/gizlilik-politikasi" class="link-primary">gizlilik ilkesi</NuxtLink> açıklanan diğer amaçlar için kullanılacaktır.</p>
    <AppButton type="submit" :loading="busy">Üye Ol</AppButton>
  </form>
</template>
