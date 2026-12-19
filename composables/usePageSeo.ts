interface SeoInput {
  title: string
  description: string
  image?: string
  type?: 'website' | 'product' | 'article'
}

/** Herkese açık sayfalarda başlık, açıklama ve Open Graph etiketlerini tek yerden tanımlar */
export function usePageSeo(input: MaybeRefOrGetter<SeoInput>) {
  const value = computed(() => toValue(input))
  const route = useRoute()
  const siteUrl = useRuntimeConfig().public.siteUrl
  const canonical = computed(() => `${siteUrl}${route.path}`)
  useHead({ link: [{ rel: 'canonical', href: canonical }] })
  useSeoMeta({
    ogUrl: canonical,
    title: () => value.value.title,
    description: () => value.value.description,
    ogTitle: () => `${value.value.title} - Konya Store`,
    ogDescription: () => value.value.description,
    ogImage: () => value.value.image ?? '/img/placeholder/banner.svg',
    ogType: () => (value.value.type === 'product' ? 'website' : value.value.type ?? 'website'),
    ogLocale: 'tr_TR',
    twitterCard: 'summary_large_image',
  })
}
