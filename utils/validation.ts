import type { ValidationRule } from '~/types'

const str = (v: unknown): string => (v === null || v === undefined ? '' : String(v))

/** Form doğrulama kuralları — her kural geçerliyse '' döndürür, değilse hata mesajı */
export const rules = {
  required: (msg = 'Bu alan zorunludur.'): ValidationRule => (v) => (str(v).trim() ? '' : msg),
  minLen: (n: number, msg?: string): ValidationRule => (v) =>
    str(v).trim().length >= n ? '' : msg ?? `En az ${n} karakter olmalıdır.`,
  maxLen: (n: number, msg?: string): ValidationRule => (v) => (str(v).length <= n ? '' : msg ?? `En fazla ${n} karakter olabilir.`),
  email: (msg = 'Geçerli bir e-posta adresi girin.'): ValidationRule => (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str(v).trim()) ? '' : msg,
  phoneTR: (msg = 'Telefon 5xx xxx xx xx biçiminde olmalıdır.'): ValidationRule => (v) =>
    /^5\d{9}$/.test(str(v).replace(/\D/g, '').replace(/^0/, '')) ? '' : msg,
  postal: (msg = 'Posta kodu 5 haneli olmalıdır.'): ValidationRule => (v) => (/^\d{5}$/.test(str(v).trim()) ? '' : msg),
  lettersOnly: (msg = 'Yalnızca harf kullanılabilir.'): ValidationRule => (v) =>
    /^[a-zA-ZçğıöşüÇĞİÖŞÜ\s.'-]*$/.test(str(v)) ? '' : msg,
  password: (msg = 'Parola en az 8 karakter olmalı, harf ve rakam içermelidir.'): ValidationRule => (v) =>
    /^(?=.*[A-Za-zçğıöşüÇĞİÖŞÜ])(?=.*\d).{8,}$/.test(str(v)) ? '' : msg,
  sameAs: (other: () => unknown, msg = 'Parolalar eşleşmiyor.'): ValidationRule => (v) => (str(v) === str(other()) ? '' : msg),
  checked: (msg = 'Devam etmek için onaylamalısınız.'): ValidationRule => (v) => (v === true ? '' : msg),
  cardNumber: (msg = 'Kart numarası 16 haneli olmalıdır.'): ValidationRule => (v) => (/^\d{16}$/.test(str(v).replace(/\s/g, '')) ? '' : msg),
  cardExpiry: (msg = 'Son kullanma tarihi AA/YY biçiminde ve ileri bir tarih olmalıdır.'): ValidationRule => (v) => {
    const m = /^(\d{2})\/(\d{2})$/.exec(str(v).trim())
    if (!m) return msg
    const month = Number(m[1])
    const year = 2000 + Number(m[2])
    if (month < 1 || month > 12) return msg
    const now = new Date()
    return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1) ? '' : msg
  },
  cvc: (msg = 'CVC 3 haneli olmalıdır.'): ValidationRule => (v) => (/^\d{3}$/.test(str(v).trim()) ? '' : msg),
}
