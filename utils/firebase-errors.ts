/** Firebase Auth hata kodlarını kullanıcı dostu Türkçe mesajlara çevirir */
const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'E-posta adresi veya parola hatalı.',
  'auth/wrong-password': 'E-posta adresi veya parola hatalı.',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı bir hesap bulunamadı.',
  'auth/email-already-in-use': 'Bu e-posta adresiyle kayıtlı bir hesap zaten var.',
  'auth/weak-password': 'Parola çok zayıf. En az 8 karakter kullanın.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Ağ bağlantısı kurulamadı.',
  'permission-denied': 'Bu işlem için yetkiniz yok.',
}

export function firebaseMessage(err: unknown): string {
  const code = typeof err === 'object' && err && 'code' in err ? String((err as { code: unknown }).code) : ''
  return MESSAGES[code] ?? 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.'
}
