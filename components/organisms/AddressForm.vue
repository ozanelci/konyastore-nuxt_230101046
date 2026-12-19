<script setup lang="ts">
import type { AddressInput } from '~/types'

// Adres formu: adres ekle/düzenle modalı ve ödemenin adres adımı ortak kullanır
const props = withDefaults(defineProps<{ initial?: AddressInput | null; submitLabel?: string; busy?: boolean; withEmail?: string | null }>(), {
  initial: null, submitLabel: 'Adresi Kaydet', busy: false, withEmail: null,
})
const emit = defineEmits<{ submit: [address: AddressInput, email: string] }>()

const empty: AddressInput & { email: string } = {
  title: 'Ev', firstName: '', lastName: '', phone: '', city: '', district: '', line1: '', postalCode: '', isDefault: false, email: props.withEmail ?? '',
}
const { values, errors, validate, reset } = useFormValidation({ ...empty, ...(props.initial ?? {}) }, {
  title: [rules.required('Adres başlığı gereklidir.'), rules.maxLen(30)],
  firstName: [rules.required('Ad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
  lastName: [rules.required('Soyad gereklidir.'), rules.minLen(2), rules.lettersOnly()],
  phone: [rules.required('Telefon gereklidir.'), rules.phoneTR()],
  city: [rules.required('Lütfen şehir seçin.')],
  district: [rules.required('İlçe / semt gereklidir.')],
  line1: [rules.required('Açık adres gereklidir.'), rules.minLen(10, 'Adres en az 10 karakter olmalıdır.')],
  postalCode: [rules.required('Posta kodu gereklidir.'), rules.postal()],
  ...(props.withEmail !== null ? { email: [rules.required('E-posta adresi gereklidir.'), rules.email()] } : {}),
})
watch(() => props.initial, (a) => reset({ ...(a ?? {}) }))

function submit() {
  if (!validate()) return
  const { email, ...address } = values
  emit('submit', { ...address, phone: address.phone.replace(/\D/g, '') }, email)
}
const cityOptions = CITIES.map((c) => ({ value: c, label: c }))
</script>

<template>
  <form class="address-form" novalidate @submit.prevent="submit">
    <FormField v-slot="f" label="Adres başlığı" required :error="errors.title">
      <AppInput :id="f.id" v-model="values.title" placeholder="Ev, İş..." :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <div class="form-row">
      <FormField v-slot="f" label="Ad" required :error="errors.firstName"><AppInput :id="f.id" v-model="values.firstName" autocomplete="given-name" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField v-slot="f" label="Soyad" required :error="errors.lastName"><AppInput :id="f.id" v-model="values.lastName" autocomplete="family-name" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
    </div>
    <div class="form-row">
      <FormField v-slot="f" label="Telefon" required :error="errors.phone"><AppInput :id="f.id" v-model="values.phone" type="tel" placeholder="5xx xxx xx xx" autocomplete="tel" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField v-if="props.withEmail !== null" v-slot="f" label="E-posta adresi" required :error="errors.email"><AppInput :id="f.id" v-model="values.email" type="email" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
    </div>
    <div class="form-row">
      <FormField v-slot="f" label="Şehir" required :error="errors.city"><AppSelect :id="f.id" v-model="values.city" :options="cityOptions" placeholder="Bir şehir seçin…" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField v-slot="f" label="İlçe / Semt" required :error="errors.district"><AppInput :id="f.id" v-model="values.district" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
    </div>
    <FormField v-slot="f" label="Açık adres" required :error="errors.line1"><AppTextarea :id="f.id" v-model="values.line1" :rows="3" placeholder="Mahalle, sokak, bina ve daire numarası" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
    <div class="form-row">
      <FormField v-slot="f" label="Posta kodu" required :error="errors.postalCode"><AppInput :id="f.id" v-model="values.postalCode" inputmode="numeric" maxlength="5" autocomplete="postal-code" :invalid="f.invalid" :described-by="f.describedBy" /></FormField>
      <FormField label=" "><AppCheckbox v-model="values.isDefault" small>Varsayılan adresim olsun</AppCheckbox></FormField>
    </div>
    <!-- Sayfaya özel ek seçenekler (ör. ödeme adımında "adres defterime kaydet") -->
    <slot />
    <AppButton type="submit" :loading="props.busy">{{ props.submitLabel }}</AppButton>
  </form>
</template>
