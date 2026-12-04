import { routes } from './routes'

export function pageMetadata(path) {
  const { label, description } = routes.find(route => route.path === path)
  const title = label + ' | Ahmed Yousry'
  const origin = process.env.SITE_URL
  return {
    title,
    description,
    ...(origin ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_US',
      ...(origin ? { url: path, images: ['/media/social.webp'] } : {}),
    },
  }
}
