import { describe, expect, it } from 'vitest'
import { rules } from '~/utils/validation'

describe('form doğrulama kuralları', () => {
  it('required: boş ve yalnızca boşluk geçersiz', () => {
    expect(rules.required('Gerekli')('')).toBe('Gerekli')
    expect(rules.required('Gerekli')('   ')).toBe('Gerekli')
    expect(rules.required('Gerekli')('a')).toBe('')
  })
  it('email', () => {
    expect(rules.email()('test@konyastore.dev')).toBe('')
    expect(rules.email()('test@')).not.toBe('')
    expect(rules.email()('test konyastore.dev')).not.toBe('')
  })
  it('password: en az 8 karakter, harf ve rakam', () => {
    expect(rules.password()('Test1234!')).toBe('')
    expect(rules.password()('kisa1')).not.toBe('')
    expect(rules.password()('sadeceharf')).not.toBe('')
    expect(rules.password()('12345678')).not.toBe('')
  })
  it('sameAs: diğer alanla karşılaştırır', () => {
    let password = 'Abc12345'
    const rule = rules.sameAs(() => password)
    expect(rule('Abc12345')).toBe('')
    password = 'Baska123'
    expect(rule('Abc12345')).toBe('Parolalar eşleşmiyor.')
  })
  it('phoneTR: 5xx ile başlayan 10 hane (başta 0 olabilir)', () => {
    expect(rules.phoneTR()('532 000 00 00')).toBe('')
    expect(rules.phoneTR()('0532 000 00 00')).toBe('')
    expect(rules.phoneTR()('212 000 00 00')).not.toBe('')
  })
  it('postal: 5 hane', () => {
    expect(rules.postal()('42000')).toBe('')
    expect(rules.postal()('4200')).not.toBe('')
  })
  it('cardNumber: 16 hane, boşluklar yok sayılır', () => {
    expect(rules.cardNumber()('4111 1111 1111 1111')).toBe('')
    expect(rules.cardNumber()('4111 1111')).not.toBe('')
  })
  it('cardExpiry: AA/YY ve geçmiş tarih değil', () => {
    expect(rules.cardExpiry()('12/99')).toBe('')
    expect(rules.cardExpiry()('13/30')).not.toBe('')
    expect(rules.cardExpiry()('01/20')).not.toBe('')
    expect(rules.cardExpiry()('1230')).not.toBe('')
  })
  it('checked: yalnızca true kabul edilir', () => {
    expect(rules.checked()(true)).toBe('')
    expect(rules.checked()(false)).not.toBe('')
  })
})
