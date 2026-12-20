import type { FormErrors, ValidationSchema } from '~/types'

/**
 * Reaktif form + şema tabanlı istemci doğrulaması.
 *   const { values, errors, validate, validateField, reset } = useFormValidation({ email: '' }, { email: [rules.required()] })
 */
export function useFormValidation<T extends Record<string, unknown>>(initial: T, schema: ValidationSchema<T>) {
  const values = reactive({ ...initial }) as T
  const errors = reactive({}) as FormErrors<T>
  const touched = reactive({}) as Partial<Record<keyof T, boolean>>

  function validateField(key: keyof T): boolean {
    const fieldRules = schema[key] ?? []
    const message = fieldRules.map((rule) => rule(values[key])).find(Boolean) ?? ''
    if (message) errors[key] = message
    else delete errors[key]
    touched[key] = true
    return !message
  }

  function validate(): boolean {
    let valid = true
    for (const key of Object.keys(schema) as Array<keyof T>) valid = validateField(key) && valid
    return valid
  }

  function reset(next: Partial<T> = {}): void {
    Object.assign(values, initial, next)
    for (const key of Object.keys(errors) as Array<keyof T>) delete errors[key]
    // Dokunulmuş bilgisi de sıfırlanır; yoksa izleyici boş değerleri yeniden doğrulayıp hata gösterir
    for (const key of Object.keys(touched) as Array<keyof T>) delete touched[key]
  }

  /** Alan bir kez dokunulduktan sonra her değişiklikte yeniden doğrulanır */
  watch(values, () => {
    for (const key of Object.keys(touched) as Array<keyof T>) if (touched[key]) validateField(key)
  })

  const isValid = computed(() => Object.keys(errors).length === 0)

  return { values, errors, validate, validateField, reset, isValid }
}
