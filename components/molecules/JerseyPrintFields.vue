<script setup lang="ts">
// Forma ürün sayfasındaki kişiselleştirme alanları (gerçek sitedeki gibi fiyatın üstünde):
// sırt ismi (en fazla 10 harf), forma numarası (0–99) ve sponsor seçimi. Yalnızca v-model ile çalışır; mağazaya dokunmaz.
const name = defineModel<string>('name', { default: '' })
const number = defineModel<string>('number', { default: '' })
const sponsor = defineModel<string>('sponsor', { default: 'yok' })
const props = withDefaults(defineProps<{ sponsorFee?: number }>(), { sponsorFee: 300 })

const sponsorOptions = computed(() => [
  { value: 'yok', label: 'Sponsor Yok' },
  { value: 'var', label: `Sponsor Var (+${props.sponsorFee} ₺)` },
])

// Girişler yazarken temizlenir: isim yalnızca harf/boşluk/nokta ve büyük harf, numara yalnızca 2 rakam (0–99)
watch(name, (v) => { const clean = v.replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ .]/g, '').slice(0, 10).toLocaleUpperCase('tr-TR'); if (clean !== v) name.value = clean })
watch(number, (v) => { const clean = v.replace(/\D/g, '').slice(0, 2); if (clean !== v) number.value = clean })
</script>

<template>
  <div class="kit-fields">
    <FormField v-slot="f" label="Sırt İsmi (Max. 10 Karakter)" class="kit-field">
      <AppInput :id="f.id" v-model="name" maxlength="10" placeholder="Örn: KONYA" autocomplete="off" />
    </FormField>
    <FormField v-slot="f" label="Forma Numarası (Max. 99)" class="kit-field">
      <AppInput :id="f.id" v-model="number" maxlength="2" inputmode="numeric" placeholder="0–99" autocomplete="off" />
    </FormField>
    <FormField v-slot="f" label="Sponsor Seçimi" class="kit-field">
      <AppSelect :id="f.id" v-model="sponsor" :options="sponsorOptions" />
    </FormField>
  </div>
</template>
