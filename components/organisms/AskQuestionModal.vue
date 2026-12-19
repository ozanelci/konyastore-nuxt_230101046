<script setup lang="ts">
// "Ürün hakkında soru sor" modalı (eski projedeki pencere); mesaj gönderimi simüle edilir
const props = defineProps<{ open: boolean; productName: string }>()
const emit = defineEmits<{ close: [] }>()
const { values, errors, validate, reset } = useFormValidation(
  { name: '', email: '', message: '' },
  {
    name: [rules.required('Adınızı girin.'), rules.minLen(2)],
    email: [rules.required('E-posta gereklidir.'), rules.email()],
    message: [rules.required('Sorunuzu yazın.'), rules.minLen(10, 'Sorunuz en az 10 karakter olmalıdır.'), rules.maxLen(500)],
  },
)
const sent = ref(false)
function submit() { if (validate()) sent.value = true }
function close() { emit('close'); sent.value = false; reset() }
</script>

<template>
  <ModalShell :open="props.open" title="Ürün hakkında soru sor" @close="close">
    <p class="muted small">{{ props.productName }}</p>
    <div v-if="sent" class="notice notice--success">Sorunuz alındı. En kısa sürede e-posta ile yanıtlanacaktır. (Eğitim projesi: gönderim simülasyondur.)</div>
    <form v-else novalidate @submit.prevent="submit">
      <FormField v-slot="f" label="Adınız" required :error="errors.name"><AppInput :id="f.id" v-model="values.name" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField v-slot="f" label="E-posta" required :error="errors.email"><AppInput :id="f.id" v-model="values.email" type="email" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField v-slot="f" label="Sorunuz" required :error="errors.message"><AppTextarea :id="f.id" v-model="values.message" maxlength="500" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <AppButton type="submit" block>Gönder</AppButton>
    </form>
  </ModalShell>
</template>
