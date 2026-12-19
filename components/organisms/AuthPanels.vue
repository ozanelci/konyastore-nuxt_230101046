<script setup lang="ts">
// Misafir "Hesabım" görünümü: solda Giriş Yap, sağda Üye Ol (eski projedeki iki sütunlu düzen).
// focus="register" ise sayfa açılınca kayıt formuna odaklanılır (/kayit).
const props = withDefaults(defineProps<{ focus?: 'login' | 'register' }>(), { focus: 'login' })
const registerEl = ref<HTMLElement | null>(null)
onMounted(() => {
  if (props.focus !== 'register' || !registerEl.value) return
  registerEl.value.scrollIntoView({ block: 'start' })
  registerEl.value.querySelector('input')?.focus({ preventScroll: true })
})
</script>

<template>
  <div class="auth-columns">
    <section aria-labelledby="auth-login-title">
      <h2 id="auth-login-title">Giriş Yap</h2>
      <LoginForm />
    </section>
    <section ref="registerEl" aria-labelledby="auth-register-title">
      <h2 id="auth-register-title">Üye Ol</h2>
      <RegisterForm />
    </section>
  </div>
</template>
