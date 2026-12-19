<script setup lang="ts">
// İş başvurusu formu (İnsan Kaynakları sayfası). Dosya yalnızca tarayıcıda kontrol edilir; hiçbir yere yüklenmez.
const MAX_SIZE = 5 * 1024 * 1024
const sent = ref(false)
const cv = ref<File | null>(null)
const cvError = ref('')
const departments = ['Satış Danışmanı', 'E-Ticaret', 'Depo Yönetimi', 'Diğer'].map((d) => ({ value: d, label: d }))

const { values, errors, validate } = useFormValidation(
  { name: '', phone: '', email: '', marital: '', letter: '', department: '' },
  {
    name: [rules.required('Bu alan zorunludur.'), rules.minLen(2), rules.lettersOnly()],
    phone: [rules.required('Bu alan zorunludur.'), rules.phoneTR()],
    email: [rules.required('Bu alan zorunludur.'), rules.email()],
    marital: [rules.required('Bu alan zorunludur.')],
    letter: [rules.maxLen(1000)],
    department: [rules.required('Bu alan zorunludur.')],
  },
)

function checkFile(): boolean {
  const f = cv.value
  cvError.value = !f ? 'Bu alan zorunludur.'
    : !/\.(pdf|docx?)$/i.test(f.name) ? 'Yalnızca PDF veya Word dosyası yükleyin.'
      : f.size > MAX_SIZE ? 'Dosya en fazla 5 MB olabilir.' : ''
  return !cvError.value
}
function onFile(e: Event) {
  cv.value = (e.target as HTMLInputElement).files?.[0] ?? null
  checkFile()
}
function submit() {
  const fileOk = checkFile()
  if (!validate() || !fileOk) return
  sent.value = true
}
</script>

<template>
  <div v-if="sent" class="notice notice--success" role="status">Başvurunuz alındı. (Demo: dosya ve bilgiler hiçbir yere gönderilmedi.)</div>
  <form v-else class="hr-form" novalidate @submit.prevent="submit">
    <FormField v-slot="f" label="Ad Soyad" required :error="errors.name">
      <AppInput :id="f.id" v-model="values.name" placeholder="Ad Soyad" autocomplete="name" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="Cep Telefon" required :error="errors.phone">
      <AppInput :id="f.id" v-model="values.phone" type="tel" placeholder="Cep Telefon" autocomplete="tel" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="E-Posta" required :error="errors.email">
      <AppInput :id="f.id" v-model="values.email" type="email" placeholder="E-Posta" autocomplete="email" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField label="Medeni Hali" required :error="errors.marital">
      <div class="radio-row" role="radiogroup" aria-label="Medeni hali">
        <AppRadio v-for="o in ['Evli', 'Bekar']" :key="o" v-model="values.marital" name="marital" :value="o">{{ o }}</AppRadio>
      </div>
    </FormField>
    <FormField v-slot="f" label="Ön yazı" :error="errors.letter">
      <AppTextarea :id="f.id" v-model="values.letter" :rows="4" placeholder="Ön yazı" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="Başvuru Departman" required :error="errors.department">
      <AppSelect :id="f.id" v-model="values.department" :options="departments" placeholder="Seçiniz" :invalid="f.invalid" :described-by="f.describedBy" />
    </FormField>
    <FormField v-slot="f" label="CV Formu" required :error="cvError" hint="PDF veya Word, en fazla 5 MB.">
      <input :id="f.id" type="file" accept=".pdf,.doc,.docx" :aria-invalid="f.invalid" :aria-describedby="f.describedBy" @change="onFile">
    </FormField>
    <AppButton type="submit">Gönder</AppButton>
  </form>
</template>
