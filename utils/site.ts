/** Mağaza kimliği ve iş kuralları — iletişim bilgileri eğitim amaçlı yer tutucudur */
export const SITE = {
  name: 'Konya Store',
  /**
   * Logodaki amblem: projeye özgü çift başlı kartal (Konya'nın sembolü). Hedef sitenin logosu telif nedeniyle kullanılmaz
   * (PDF Bölüm 3). Boşsa veya yüklenemezse yalnız yazı logosu gösterilir.
   */
  logo: '/img/logo-kartal.svg',
  heroTop: 'KONYA',
  heroBottom: 'STORE',
  announcement: '2.000 TL üzeri alışverişinizde ücretsiz kargo imkânı!',
  phone: '0332 000 19 22',
  phoneHref: 'tel:+903320001922',
  supportPhone: '(+90) 332 000 19 22',
  email: 'destek@konyastore.example',
  address: 'Örnek Mah. Stadyum Cad. No:1 Selçuklu - KONYA',
  hours: '09:00-20:00',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    x: 'https://x.com/',
    whatsapp: 'https://wa.me/',
  },
  freeShippingLimit: 2000,
  coupons: { TARAFTAR10: 0.1, OKUL15: 0.15 } as Record<string, number>,
  topLinks: [
    { to: '/kampanyalar', label: 'Kampanyalar' },
    { to: '/sikca-sorulan-sorular', label: 'SSS' },
    { to: '/iletisim', label: 'Bize Sorun' },
    { to: '/hesabim/siparislerim', label: 'Kargom Nerede?' },
  ],
  // Eski projedeki footer sütunlarıyla aynı sıra ve etiketler
  footerColumns: [
    { title: 'Kurumsal', links: [['Hakkımızda', '/hakkimizda'], ['İnsan Kaynakları', '/sayfa/insan-kaynaklari'], ['Mağazalarımız', '/magazalarimiz'], ['Bize Ulaşın', '/iletisim']] },
    { title: 'Sözleşmeler', links: [['Gizlilik Politikası', '/sayfa/gizlilik-politikasi'], ['Güvenli Alışveriş', '/sayfa/guvenli-alisveris'], ['Satış Sözleşmesi', '/sayfa/satis-sozlesmesi'], ['Üyelik Sözleşmesi', '/sayfa/uyelik-sozlesmesi']] },
    { title: 'Üyelik Hizmetleri', links: [['Üye Ol', '/kayit'], ['Üyelik Girişi', '/giris'], ['Hesabım', '/hesabim'], ['Siparişlerim', '/hesabim/siparislerim']] },
    { title: 'Müşteri Hizmetleri', links: [['İptal / İade / Değişim Şartları', '/sayfa/iptal-iade-degisim'], ['Kargom Nerede', '/hesabim/siparislerim'], ['Banka Hesaplarımız', '/sayfa/banka-hesap-bilgileri'], ['Yurt Dışı Kargo Bilgilendirme', '/sayfa/yurt-disi-kargo-gonderimi']] },
  ] as Array<{ title: string; links: Array<[string, string]> }>,
} as const

/** Forma tasarla beden seçenekleri (bebek, çocuk ve yetişkin) */
export const JERSEY_SIZES = [
  '3-6 AYLIK', '6-9 AYLIK', '9-12 AYLIK', '12-18 AYLIK', '18-24 AYLIK', '104', '116', '128', '140', '152', '164',
  'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL',
] as const

export const SIZE_CHART = {
  head: ['Beden', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'],
  rows: [
    ['Göğüs', 82, 88, 94, 100, 106, 114, 118],
    ['Bel', 64, 70, 76, 82, 88, 94, 100],
    ['Omuz', 71, 72, 74, 75, 77, 79, 82],
    ['Uzunluk', 64, 67, 70, 73, 76, 79, 82],
  ],
} as const

export const CITIES = [
  'Adana', 'Ankara', 'Antalya', 'Bursa', 'Denizli', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'İstanbul', 'İzmir',
  'Kayseri', 'Kocaeli', 'Konya', 'Malatya', 'Mersin', 'Samsun', 'Trabzon',
] as const
