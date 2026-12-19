<script setup lang="ts">
// İletişim formu: istemci taraflı doğrulama. Eğitim projesi olduğu için mesaj hiçbir yere gönderilmez.
const sent = ref(false)
const { values, errors, validate, reset } = useFormValidation(
  { name: '', email: '', subject: '', message: '' },
  {
    name: [rules.required('Lütfen bu alanı doldurun.'), rules.minLen(2), rules.lettersOnly()],
    email: [rules.required('Lütfen bu alanı doldurun.'), rules.email('Girilen e-posta adresi geçersiz.')],
    subject: [rules.required('Lütfen bu alanı doldurun.'), rules.maxLen(120)],
    message: [rules.required('Lütfen bu alanı doldurun.'), rules.minLen(10, 'Mesajınız en az 10 karakter olmalıdır.'), rules.maxLen(2000)],
  },
)
function submit() {
  if (!validate()) return
  sent.value = true
  reset()
}
</script>

<template>
  <div v-if="sent" class="notice notice--success" role="status">
    Mesajınız için teşekkürler. Mesajınız alındı. (Demo: hiçbir yere gönderilmez.)
    <button class="link-underline small" @click="sent = false">Yeni mesaj yaz</button>
  </div>
  <form v-else novalidate @submit.prevent="submit">
    <div class="form-row form-row--3">
      <FormField v-slot="f" label="Adınız" required :error="errors.name">
        <AppInput :id="f.id" v-model="values.name" placeholder="Adınız" autocomplete="name" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="Mail Adresiniz" required :error="errors.email">
        <AppInput :id="f.id" v-model="values.email" type="email" placeholder="Mail Adresiniz" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
      <FormField v-slot="f" label="Konu" required :error="errors.subject">
        <AppInput :id="f.id" v-model="values.subject" placeholder="Konu" :invalid="f.invalid" :described-by="f.describedBy" />
      </FormField>
    </div>
    <FormField v-slot="f" label="Mesaj" required :error="errors.message">
      <AppTextarea :id="f.id" v-model="values.message" :rows="5" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <AppButton type="submit">Gönder</AppButton>
  </form>
</template>
