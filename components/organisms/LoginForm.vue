<script setup lang="ts">
// Giriş formu: header açılır paneli, giriş modalı, giriş sayfası ve ödeme adımında ortak
const props = withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ done: [] }>()
const auth = useAuthStore()
const toast = useToast()
const { values, errors, validate } = useFormValidation(
  { email: '', password: '', remember: false },
  { email: [rules.required('E-posta adresi gereklidir.'), rules.email()], password: [rules.required('Parola alanı boş.')] },
)
const formError = ref('')
const show = ref(false)
const busy = ref(false)

async function submit() {
  formError.value = ''
  if (!validate()) return
  busy.value = true
  try {
    await auth.login(values.email, values.password, Boolean(values.remember))
    toast.success('Giriş yapıldı. Hoş geldiniz!')
    emit('done')
  } catch (e) {
    formError.value = firebaseMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="auth-form" :class="{ 'auth-form--compact': props.compact }" novalidate @submit.prevent="submit">
    <div v-if="!auth.configured && auth.ready" class="notice notice--error">Firebase yapılandırılmadı: giriş için <code>.env</code> dosyasını doldurun.</div>
    <div v-if="formError" class="notice notice--error" role="alert"><b>Hata:</b> {{ formError }}</div>
    <FormField v-slot="f" label="E-posta adresi" required :error="errors.email">
      <AppInput :id="f.id" v-model="values.email" type="email" autocomplete="username" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="Parola" required :error="errors.password">
      <div class="input-with-btn">
        <AppInput :id="f.id" v-model="values.password" :type="show ? 'text' : 'password'" autocomplete="current-password" :invalid="f.invalid" :described-by="f.describedBy" />
        <button type="button" :aria-label="show ? 'Parolayı gizle' : 'Parolayı göster'" @click="show = !show"><AppIcon :name="show ? 'eye' : 'eye-off'" :size="18" /></button>
      </div>
    </FormField>
    <div class="auth-form__row">
      <AppButton type="submit" :loading="busy">Giriş Yap</AppButton>
      <AppCheckbox v-model="values.remember" small>Beni hatırla</AppCheckbox>
    </div>
    <NuxtLink to="/sifre-sifirlama" class="auth-form__lost" @click="emit('done')">Parolanızı mı unuttunuz?</NuxtLink>
  </form>
</template>
